//! Run real CLI processes with isolated credentials and a local Developers server.
#![cfg(unix)]
use serde_json::{Value, json};
use sha2::{Digest, Sha256};
use std::io::Write;
use std::os::unix::fs::{OpenOptionsExt, PermissionsExt};
use std::path::{Path, PathBuf};
use std::process::{Output, Stdio};
use std::time::{Duration, SystemTime, UNIX_EPOCH};
use thru_base::tn_tools::Pubkey;
use wiremock::matchers::{body_json, header, method, path};
use wiremock::{Mock, MockServer, ResponseTemplate};

const RPC: &str = "https://rpc.betanet.thru.org";
const KEY: &str = "thru_test_api_key";
const OBSOLETE_KEY: &str = "thru_obsolete_key";
/// Access token of the login [`save_login`] seeds.
const LOGIN_ACCESS: &str = "saved_login_access";

/// The CLI with isolated credentials and Developers at `server`, without
/// selecting an RPC endpoint.
fn base(home: &Path, server: &MockServer, args: &[&str]) -> tokio::process::Command {
    let mut command = tokio::process::Command::new(env!("CARGO_BIN_EXE_thru"));
    command
        .args(["--json", "--quiet"])
        .args(args)
        .env("HOME", home)
        .env("THRU_DEVELOPERS_URL", server.uri())
        .env("THRU_DEVELOPERS_CREDENTIAL_STORE", "file")
        .env_remove("THRU_API_KEY")
        .env_remove("THRU_DEVELOPERS_SEND_API_KEY")
        // This old variable must no longer authenticate CLI requests.
        .env("THRU_DEVELOPERS_API_KEY", OBSOLETE_KEY)
        .current_dir(home)
        .stdin(Stdio::null())
        .kill_on_drop(true);
    command
}

fn cli(home: &Path, server: &MockServer, endpoint: &str, args: &[&str]) -> tokio::process::Command {
    let mut command = base(home, server, &["--url", endpoint]);
    command.args(args);
    command
}

/// Owner-only credential file for `server`'s origin, as the CLI names it.
fn credential_file(home: &Path, server: &MockServer, extension: &str) -> PathBuf {
    let mut directory = home.to_path_buf();
    for part in [".thru", "cli", "auth"] {
        directory.push(part);
        std::fs::create_dir_all(&directory).unwrap();
        std::fs::set_permissions(&directory, std::fs::Permissions::from_mode(0o700)).unwrap();
    }
    let origin = hex::encode(Sha256::digest(server.uri().as_bytes()));
    directory.join(format!("{origin}.{extension}"))
}

fn write_private(path: &Path, contents: &[u8]) {
    let mut file = std::fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .mode(0o600)
        .open(path)
        .unwrap();
    file.write_all(contents).unwrap();
}

/// Seeds an unexpired `thru auth login` login for `server` in `home`.
fn save_login(home: &Path, server: &MockServer) {
    let expires_at = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_secs()
        + 600;
    let login = json!({
        "origin": server.uri(),
        "access_token": LOGIN_ACCESS,
        "refresh_token": "saved_login_refresh",
        "expires_at": expires_at,
    });
    write_private(
        &credential_file(home, server, "json"),
        login.to_string().as_bytes(),
    );
}

/// Seeds the key `thru auth login` provisions, without a login.
fn save_provisioned_key(home: &Path, server: &MockServer) {
    let metadata = json!({
        "origin": server.uri(),
        "id": "key-1",
        "name": "thru-cli: test",
        "prefix": "thru_live_test",
        "organization_id": "org-1",
        "organization_name": "Acme Labs",
    });
    write_private(
        &credential_file(home, server, "cli-key-secret"),
        b"thru_live_provisioned_secret",
    );
    write_private(
        &credential_file(home, server, "cli-key"),
        metadata.to_string().as_bytes(),
    );
}

/// Mounts a successful funding response for `bearer`, expected `times` times.
async fn mount_funding(server: &MockServer, bearer: &str, times: u64) {
    Mock::given(method("POST"))
        .and(path("/api/faucet/fund"))
        .and(header("authorization", format!("Bearer {bearer}")))
        .respond_with(
            ResponseTemplate::new(200)
                .set_body_json(json!({"success":true,"transactionSignature":"ts_test_funding"})),
        )
        .expect(times)
        .mount(server)
        .await;
}

fn stderr(output: &Output) -> String {
    String::from_utf8_lossy(&output.stderr).into_owned()
}

async fn run(command: &mut tokio::process::Command) -> Output {
    tokio::time::timeout(Duration::from_secs(30), command.output())
        .await
        .expect("CLI timed out")
        .unwrap()
}

fn success(output: &Output) -> Value {
    assert!(
        output.status.success(),
        "stdout: {}\nstderr: {}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
    serde_json::from_slice(&output.stdout).unwrap()
}

fn error(output: &Output) -> Value {
    assert!(!output.status.success());
    serde_json::from_slice(&output.stdout).unwrap()
}

#[tokio::test]
async fn one_environment_key_configures_rpc_and_funds_both_assets_without_login() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let key = format!("  {KEY}  ");
    let output =
        run(cli(home.path(), &server, RPC, &["auth", "status"]).env("THRU_API_KEY", &key)).await;
    let status = success(&output);
    assert_eq!(status["auth"]["status"], "api_key_configured");
    assert_eq!(status["auth"]["rpc_api_key_used"], true);
    assert_eq!(status["auth"]["api_key_validated"], false);
    assert_eq!(status["auth"]["faucet_credential"], "api_key");
    assert!(server.received_requests().await.unwrap().is_empty());

    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    for asset in ["thru", "uusd"] {
        let payload = if asset == "thru" {
            json!({"asset":"thru","network":"betanet","recipientAddress":address,"amount":"1"})
        } else {
            json!({"network":"betanet","tokenAddress":address,"amount":"1"})
        };
        Mock::given(method("POST"))
            .and(path("/api/faucet/fund"))
            .and(header("authorization", format!("Bearer {KEY}")))
            .and(body_json(payload))
            .respond_with(
                ResponseTemplate::new(200).set_body_json(
                    json!({"success":true,"transactionSignature":"ts_test_funding"}),
                ),
            )
            .expect(1)
            .mount(&server)
            .await;
        let output = run(cli(
            home.path(),
            &server,
            RPC,
            &["faucet", "withdraw", asset, &address, "1"],
        )
        .env("THRU_API_KEY", &key))
        .await;
        let result = success(&output);
        assert_eq!(result["faucet_fund"]["asset"], asset);
        assert_eq!(
            result["faucet_fund"]["result"]["transactionSignature"],
            "ts_test_funding"
        );
        assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));
        assert!(!String::from_utf8_lossy(&output.stderr).contains(KEY));
    }
    assert_eq!(server.received_requests().await.unwrap().len(), 2);
}

#[tokio::test]
async fn status_distinguishes_configuration_from_login_and_endpoint_eligibility() {
    let server = MockServer::start().await;
    for (key, endpoint, insecure, used) in [
        (KEY, RPC, false, true),
        (KEY, "https://example.com", false, false),
        (KEY, RPC, true, false),
    ] {
        let home = tempfile::tempdir().unwrap();
        let mut command = cli(home.path(), &server, endpoint, &["auth", "status"]);
        command.env("THRU_API_KEY", key);
        if insecure {
            command.arg("--insecure");
        }
        let output = run(&mut command).await;
        let result = success(&output);
        let auth = &result["auth"];
        assert_eq!(auth["status"], "api_key_configured");
        assert_eq!(auth["credential_kind"], "api_key");
        assert_eq!(auth["api_key_override_configured"], true);
        assert_eq!(auth["api_key_override_malformed"], false);
        assert_eq!(auth["rpc_api_key_used"], used);
        assert_eq!(auth["rpc_endpoint"], endpoint);
        assert_eq!(auth["api_key_validated"], false);
        assert_eq!(auth["faucet_credential"], "api_key");
        assert!(auth.get("account").is_none());
        assert!(auth.get("organization").is_none());
        assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));
        assert!(!String::from_utf8_lossy(&output.stderr).contains(KEY));
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn status_without_a_login_or_api_key_fails_as_not_logged_in() {
    let server = MockServer::start().await;
    for key in [None, Some(" \t ")] {
        let home = tempfile::tempdir().unwrap();
        let mut command = cli(home.path(), &server, RPC, &["auth", "status"]);
        if let Some(key) = key {
            command.env("THRU_API_KEY", key);
        }
        let output = run(&mut command).await;
        assert_eq!(error(&output)["error"]["code"], "NOT_LOGGED_IN");
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn network_auth_token_is_not_reported_as_an_api_key() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let added = run(&mut base(
        home.path(),
        &server,
        &[
            "network",
            "add",
            "private",
            "--url",
            "https://node.example.com",
            "--auth-token",
            "x",
        ],
    ))
    .await;
    success(&added);
    let output = run(&mut base(
        home.path(),
        &server,
        &["--network", "private", "auth", "status"],
    ))
    .await;
    let failure = error(&output);
    assert_eq!(failure["error"]["code"], "NOT_LOGGED_IN");
    assert!(!String::from_utf8_lossy(&output.stdout).contains("api_key_configured"));
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn provisioned_key_without_login_reports_that_the_faucet_needs_a_login() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    save_provisioned_key(home.path(), &server);
    let output = run(&mut cli(home.path(), &server, RPC, &["auth", "status"])).await;
    let status = success(&output);
    let auth = &status["auth"];
    assert_eq!(auth["status"], "api_key_configured");
    assert_eq!(auth["credential_kind"], "api_key");
    assert_eq!(auth["rpc_api_key"]["present"], true);
    assert_eq!(auth["rpc_api_key_used"], true);
    assert_eq!(auth["rpc_credential"], "provisioned_api_key");
    assert_eq!(auth["api_key_override_configured"], false);
    assert_eq!(auth["faucet_credential"], "login_required");
    let note = auth["faucet_note"].as_str().unwrap();
    assert!(note.contains("thru auth login") && note.contains("THRU_API_KEY"));
    assert!(!String::from_utf8_lossy(&output.stdout).contains("provisioned_secret"));
    assert!(server.received_requests().await.unwrap().is_empty());
}

/// `thru auth keys show` as a script runs it: no `--json`, stdout captured.
fn plain_keys_show(home: &Path, server: &MockServer) -> tokio::process::Command {
    let mut command = tokio::process::Command::new(env!("CARGO_BIN_EXE_thru"));
    command
        .args(["auth", "keys", "show"])
        .env("HOME", home)
        .env("THRU_DEVELOPERS_URL", server.uri())
        .env_remove("THRU_API_KEY")
        .env_remove("THRU_DEVELOPERS_API_KEY")
        .current_dir(home)
        .stdin(Stdio::null())
        .kill_on_drop(true);
    command
}

#[tokio::test]
async fn keys_show_prints_only_the_stored_key() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let json_show = || base(home.path(), &server, &["auth", "keys", "show"]);

    // Signed out: a failing exit and nothing a script could take for a key.
    let output = run(&mut plain_keys_show(home.path(), &server)).await;
    assert!(!output.status.success());
    assert!(
        output.stdout.is_empty(),
        "{}",
        String::from_utf8_lossy(&output.stdout)
    );
    assert_eq!(
        error(&run(&mut json_show()).await)["error"]["code"],
        "NOT_LOGGED_IN"
    );

    save_provisioned_key(home.path(), &server);
    let output = run(&mut plain_keys_show(home.path(), &server)).await;
    assert!(output.status.success(), "{}", stderr(&output));
    assert_eq!(output.stdout, b"thru_live_provisioned_secret\n");
    assert!(output.stderr.is_empty(), "{}", stderr(&output));
    assert_eq!(
        success(&run(&mut json_show()).await),
        json!({"auth_key": {"plaintext": "thru_live_provisioned_secret"}})
    );

    // A stored key that fails validation is never printed.
    std::fs::write(
        credential_file(home.path(), &server, "cli-key-secret"),
        "not a key",
    )
    .unwrap();
    let output = run(&mut plain_keys_show(home.path(), &server)).await;
    assert!(!output.status.success());
    assert!(
        output.stdout.is_empty(),
        "{}",
        String::from_utf8_lossy(&output.stdout)
    );

    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn status_reports_a_malformed_api_key_and_fails() {
    let server = MockServer::start().await;
    for key in ["Bearer thru_test_api_key", "thru_key\ninjected"] {
        let home = tempfile::tempdir().unwrap();
        let output =
            run(cli(home.path(), &server, RPC, &["auth", "status"]).env("THRU_API_KEY", key)).await;
        let status = error(&output);
        let auth = &status["auth"];
        assert_eq!(auth["status"], "api_key_malformed");
        assert!(auth["credential_kind"].is_null());
        assert_eq!(auth["api_key_override_configured"], false);
        assert_eq!(auth["api_key_override_malformed"], true);
        assert_eq!(auth["faucet_credential"], "api_key_malformed");
        assert!(!String::from_utf8_lossy(&output.stdout).contains("thru_test_api_key"));
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn obsolete_variable_warns_on_every_command_without_its_value() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let hex = "07".repeat(32);
    for args in [
        &["util", "convert", "pubkey", "hex-to-thrufmt", &hex][..],
        &["auth", "status"][..],
    ] {
        let output = run(&mut cli(home.path(), &server, RPC, args)).await;
        let stderr = stderr(&output);
        assert_eq!(
            stderr
                .matches("THRU_DEVELOPERS_API_KEY is no longer read")
                .count(),
            1,
            "{stderr}"
        );
        assert!(stderr.contains("set THRU_API_KEY"));
        assert!(!stderr.contains(OBSOLETE_KEY));
        assert!(!String::from_utf8_lossy(&output.stdout).contains(OBSOLETE_KEY));
        // Its value is not used: status stays not logged in.
        if args[0] == "auth" {
            assert_eq!(error(&output)["error"]["code"], "NOT_LOGGED_IN");
        }
    }
    // THRU_API_KEY takes over, so there is nothing to warn about.
    let output =
        run(cli(home.path(), &server, RPC, &["auth", "status"]).env("THRU_API_KEY", KEY)).await;
    success(&output);
    assert!(!stderr(&output).contains("THRU_DEVELOPERS_API_KEY"));
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn api_key_is_withheld_from_other_developers_origins_unless_opted_in() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    let other = "https://developers.example.invalid";
    let output = run(cli(
        home.path(),
        &server,
        RPC,
        &["faucet", "withdraw", "thru", &address, "1"],
    )
    .env("THRU_DEVELOPERS_URL", other)
    .env("THRU_API_KEY", KEY))
    .await;
    let failure = error(&output);
    assert_eq!(failure["error"]["code"], "API_KEY_WITHHELD");
    let message = failure["error"]["message"].as_str().unwrap();
    assert!(message.contains(other));
    assert!(message.contains("THRU_DEVELOPERS_SEND_API_KEY=1"));
    assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));

    // Status, which sends nothing without a login, reports the same decision.
    for (opt_in, credential) in [(None, "api_key_withheld"), (Some("1"), "api_key")] {
        let mut command = cli(home.path(), &server, RPC, &["auth", "status"]);
        command
            .env("THRU_DEVELOPERS_URL", other)
            .env("THRU_API_KEY", KEY);
        if let Some(value) = opt_in {
            command.env("THRU_DEVELOPERS_SEND_API_KEY", value);
        }
        let status = success(&run(&mut command).await);
        assert_eq!(status["auth"]["faucet_credential"], credential);
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn api_key_does_not_authorize_listing_or_revoking_keys() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    for args in [
        &["auth", "keys", "list"][..],
        &["auth", "keys", "revoke", "key-1"][..],
    ] {
        let output = run(cli(home.path(), &server, RPC, args).env("THRU_API_KEY", KEY)).await;
        assert_eq!(error(&output)["error"]["code"], "NOT_LOGGED_IN");
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn missing_and_malformed_keys_do_not_send_funding_requests() {
    let server = MockServer::start().await;
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    for (key, code) in [
        (None, "NOT_LOGGED_IN"),
        (Some("   "), "NOT_LOGGED_IN"),
        (Some("Bearer thru_test_api_key"), "INVALID_API_KEY"),
        (Some("thru_key\ninjected"), "INVALID_API_KEY"),
    ] {
        let home = tempfile::tempdir().unwrap();
        let mut command = cli(
            home.path(),
            &server,
            RPC,
            &["faucet", "withdraw", "thru", &address, "1"],
        );
        if let Some(key) = key {
            command.env("THRU_API_KEY", key);
        }
        assert_eq!(error(&run(&mut command).await)["error"]["code"], code);
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

/// Paths and bearers of every request `server` received.
async fn requests(server: &MockServer) -> Vec<(String, Option<String>)> {
    server
        .received_requests()
        .await
        .unwrap()
        .iter()
        .map(|request| {
            (
                request.url.path().to_owned(),
                request
                    .headers
                    .get("authorization")
                    .map(|value| value.to_str().unwrap().to_owned()),
            )
        })
        .collect()
}

#[tokio::test]
async fn rejected_api_key_is_not_retried_or_replaced_by_login() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    // A usable login is saved; the CLI must still not fall back to it.
    save_login(home.path(), &server);
    Mock::given(method("POST"))
        .and(path("/api/faucet/fund"))
        .and(header("authorization", format!("Bearer {KEY}")))
        .respond_with(ResponseTemplate::new(401).set_body_json(json!({"error":"AUTH_REQUIRED"})))
        .expect(1)
        .mount(&server)
        .await;
    mount_funding(&server, LOGIN_ACCESS, 0).await;
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    let output = run(cli(
        home.path(),
        &server,
        RPC,
        &["faucet", "withdraw", "thru", &address, "1"],
    )
    .env("THRU_API_KEY", KEY))
    .await;
    assert_eq!(error(&output)["error"]["code"], "AUTH_REQUIRED");
    let received = requests(&server).await;
    assert_eq!(
        received,
        vec![("/api/faucet/fund".to_owned(), Some(format!("Bearer {KEY}")))]
    );
    assert!(
        !received
            .iter()
            .any(|(path, _)| path.contains("oauth2/token"))
    );
}

#[tokio::test]
async fn api_key_overrides_a_saved_login_for_the_faucet() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    save_login(home.path(), &server);
    mount_funding(&server, KEY, 1).await;
    mount_funding(&server, LOGIN_ACCESS, 0).await;
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    let output = run(cli(
        home.path(),
        &server,
        RPC,
        &["faucet", "withdraw", "thru", &address, "1"],
    )
    .env("THRU_API_KEY", KEY))
    .await;
    let result = success(&output);
    assert_eq!(
        result["faucet_fund"]["result"]["transactionSignature"],
        "ts_test_funding"
    );
    assert_eq!(
        requests(&server).await,
        vec![("/api/faucet/fund".to_owned(), Some(format!("Bearer {KEY}")))]
    );

    // Without THRU_API_KEY, the same saved login funds the request.
    server.reset().await;
    mount_funding(&server, LOGIN_ACCESS, 1).await;
    let output = run(&mut cli(
        home.path(),
        &server,
        RPC,
        &["faucet", "withdraw", "thru", &address, "1"],
    ))
    .await;
    success(&output);
    assert_eq!(
        requests(&server).await,
        vec![(
            "/api/faucet/fund".to_owned(),
            Some(format!("Bearer {LOGIN_ACCESS}"))
        )]
    );
}
