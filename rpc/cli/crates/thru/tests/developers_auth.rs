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
use wiremock::matchers::{body_json, body_partial_json, header, method, path};
use wiremock::{Mock, MockServer, ResponseTemplate};

const RPC: &str = "https://rpc.betanet.thru.org";
const KEY: &str = "thru_test_api_key";
const OBSOLETE_KEY: &str = "thru_obsolete_key";
/// Access token of the login [`save_login`] seeds.
const LOGIN_ACCESS: &str = "saved_login_access";

/// The CLI with isolated credentials and Developers at `server`, without
/// selecting an RPC endpoint or output format.
fn command(home: &Path, server: &MockServer, args: &[&str]) -> tokio::process::Command {
    let mut command = tokio::process::Command::new(env!("CARGO_BIN_EXE_thru"));
    command
        .arg("--quiet")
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

/// [`command`] with `--json`.
fn base(home: &Path, server: &MockServer, args: &[&str]) -> tokio::process::Command {
    let mut command = command(home, server, &["--json"]);
    command.args(args);
    command
}

/// [`cli`] without `--json`: the output a person reads.
fn plain_cli(
    home: &Path,
    server: &MockServer,
    endpoint: &str,
    args: &[&str],
) -> tokio::process::Command {
    let mut command = command(home, server, &["--url", endpoint]);
    command.args(args);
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
        // What the Developers faucet answers for an unknown or revoked key.
        .respond_with(ResponseTemplate::new(401).set_body_json(json!({
            "success": false,
            "transactionSignature": null,
            "error": {"code": "INVALID_API_KEY", "message": "A valid faucet API key is required."},
        })))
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
    let failure = error(&output);
    assert_eq!(failure["error"]["code"], "INVALID_API_KEY");
    // The login cannot fix a rejected key, so the message names the key.
    let message = failure["error"]["message"].as_str().unwrap();
    assert!(message.contains("rejected THRU_API_KEY"), "{message}");
    assert!(message.contains("Replace THRU_API_KEY"), "{message}");
    assert!(message.contains("unset it"), "{message}");
    assert!(!message.contains("thru auth status"), "{message}");
    assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));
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

#[tokio::test]
async fn keys_create_sends_scopes_and_renders_the_servers_rejection() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    Mock::given(method("POST"))
        .and(path("/api/cli/key-requests"))
        .and(body_partial_json(
            json!({"name":"fetch","scopes":["token-api","nope"]}),
        ))
        .respond_with(ResponseTemplate::new(400).set_body_json(json!({"error":{
            "code":"UNKNOWN_SURFACE","message":"Surface \"nope\" does not exist."
        }})))
        .expect(2)
        .mount(&server)
        .await;
    let args = [
        "auth",
        "keys",
        "create",
        "--name",
        "fetch",
        "--scope",
        "token-api",
        "--scope",
        "nope",
        "--no-wait",
    ];
    let failed = error(&run(&mut cli(home.path(), &server, RPC, &args)).await);
    assert_eq!(failed["error"]["code"], "UNKNOWN_SURFACE");
    assert_eq!(
        failed["error"]["message"],
        "Surface \"nope\" does not exist."
    );

    /* Plain output shows the server's message, not its JSON body. */
    let output = run(&mut plain_cli(home.path(), &server, RPC, &args)).await;
    assert!(!output.status.success());
    let text = format!(
        "{}{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
    assert!(text.contains("Surface \"nope\" does not exist."), "{text}");
    assert!(!text.contains('{'), "{text}");
}

#[tokio::test]
async fn keys_create_checks_scope_ids_before_any_request() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    for args in [
        &[
            "auth",
            "keys",
            "create",
            "--name",
            "x",
            "--scope",
            "Token_API",
        ][..],
        &[
            "auth", "keys", "create", "--agent", "codex", "--scope", "rpc",
        ][..],
    ] {
        let output = run(&mut cli(home.path(), &server, RPC, args)).await;
        assert!(!output.status.success(), "{args:?}");
    }
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn only_the_value_1_opts_in_to_sending_the_key_to_another_origin() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    // Nothing listens at this origin; only the opted-in run tries to reach it.
    let other = "https://developers.example.invalid";
    for (value, code) in [
        ("true", "API_KEY_WITHHELD"),
        ("yes", "API_KEY_WITHHELD"),
        ("0", "API_KEY_WITHHELD"),
        ("", "API_KEY_WITHHELD"),
        ("1", "FUNDING_STATUS_UNKNOWN"),
    ] {
        let output = run(cli(
            home.path(),
            &server,
            RPC,
            &["faucet", "withdraw", "thru", &address, "1"],
        )
        .env("THRU_DEVELOPERS_URL", other)
        .env("THRU_DEVELOPERS_SEND_API_KEY", value)
        .env("THRU_API_KEY", KEY))
        .await;
        assert_eq!(error(&output)["error"]["code"], code, "{value:?}");
        assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));
    }
}

#[tokio::test]
async fn non_unicode_api_key_is_malformed_not_unset() {
    use std::os::unix::ffi::OsStrExt;
    let server = MockServer::start().await;
    // A usable login is saved; a malformed key must not fall back to it.
    let home = tempfile::tempdir().unwrap();
    save_login(home.path(), &server);
    mount_funding(&server, LOGIN_ACCESS, 0).await;
    let key = std::ffi::OsStr::from_bytes(b"thru_\xff_key");
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    let output = run(cli(
        home.path(),
        &server,
        RPC,
        &["faucet", "withdraw", "thru", &address, "1"],
    )
    .env("THRU_API_KEY", key))
    .await;
    assert_eq!(error(&output)["error"]["code"], "INVALID_API_KEY");
    assert!(server.received_requests().await.unwrap().is_empty());

    let home = tempfile::tempdir().unwrap();
    let output =
        run(cli(home.path(), &server, RPC, &["auth", "status"]).env("THRU_API_KEY", key)).await;
    let status = error(&output);
    assert_eq!(status["auth"]["status"], "api_key_malformed");
    assert_eq!(status["auth"]["faucet_credential"], "api_key_malformed");
    // RPC would send the key to the official endpoint, but cannot.
    assert_eq!(status["auth"]["rpc_credential"], "api_key_malformed");
    assert_eq!(status["auth"]["rpc_api_key_used"], false);
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn non_unicode_api_key_fails_rpc_before_any_request_naming_the_variable() {
    use std::os::unix::ffi::OsStrExt;
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    let key = std::ffi::OsStr::from_bytes(b"thru_\xff_key");
    // The official endpoint, the only one THRU_API_KEY is sent to; the CLI
    // must fail before building a client for it.
    let output = run(cli(home.path(), &server, RPC, &["getheight"]).env("THRU_API_KEY", key)).await;
    let message = error(&output)["error"]["message"]
        .as_str()
        .unwrap()
        .to_owned();
    assert!(
        message.contains("THRU_API_KEY is not valid UTF-8"),
        "{message}"
    );
    assert!(!message.contains("invalid auth token"), "{message}");
    assert!(server.received_requests().await.unwrap().is_empty());
}

#[tokio::test]
async fn network_token_in_the_api_key_variable_is_never_sent_to_developers() {
    let server = MockServer::start().await;
    let home = tempfile::tempdir().unwrap();
    save_login(home.path(), &server);
    mount_funding(&server, LOGIN_ACCESS, 0).await;
    // Token-shaped, but not a Thru API key.
    let token = "tk_private_network_token_0123456789";
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    let output = run(cli(
        home.path(),
        &server,
        RPC,
        &["faucet", "withdraw", "thru", &address, "1"],
    )
    .env("THRU_API_KEY", token))
    .await;
    assert_eq!(error(&output)["error"]["code"], "INVALID_API_KEY");
    assert!(!String::from_utf8_lossy(&output.stdout).contains(token));
    assert!(server.received_requests().await.unwrap().is_empty());

    let home = tempfile::tempdir().unwrap();
    let output =
        run(cli(home.path(), &server, RPC, &["auth", "status"]).env("THRU_API_KEY", token)).await;
    let status = error(&output);
    assert_eq!(status["auth"]["status"], "api_key_malformed");
    assert!(!String::from_utf8_lossy(&output.stdout).contains(token));
    assert!(server.received_requests().await.unwrap().is_empty());
}

/// The edge's gRPC denial for a key whose scopes exclude `rpc`: a
/// trailers-only response with `PERMISSION_DENIED`.
async fn mount_rpc_scope_denial(rpc: &MockServer) {
    Mock::given(method("POST"))
        .respond_with(
            ResponseTemplate::new(200)
                .insert_header("content-type", "application/grpc")
                .insert_header("grpc-status", "7")
                .insert_header(
                    "grpc-message",
                    "this API key is not scoped to the \"rpc\" surface. Use a key whose scopes include rpc (or *)",
                ),
        )
        .mount(rpc)
        .await;
}

#[tokio::test]
async fn rpc_scope_denial_prints_a_hint_without_the_key() {
    let developers = MockServer::start().await;
    let rpc = MockServer::start().await;
    mount_rpc_scope_denial(&rpc).await;
    let home = tempfile::tempdir().unwrap();
    let added = run(&mut base(
        home.path(),
        &developers,
        &[
            "network",
            "add",
            "scoped",
            "--url",
            &rpc.uri(),
            "--auth-token",
            KEY,
        ],
    ))
    .await;
    success(&added);
    let output = run(base(
        home.path(),
        &developers,
        &["--network", "scoped", "getheight"],
    )
    .env("THRU_API_KEY", KEY))
    .await;
    let failure = error(&output);
    let hint = failure["error"]["hint"].as_str().unwrap();
    assert!(hint.contains("not scoped to rpc"), "{hint}");
    // The network's token was sent, not THRU_API_KEY: unsetting THRU_API_KEY
    // would change nothing.
    assert!(
        hint.contains("thru network set <NAME> --auth-token"),
        "{hint}"
    );
    assert!(!hint.contains("unset THRU_API_KEY"), "{hint}");
    assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));
    assert!(!stderr(&output).contains(KEY));
    assert!(!rpc.received_requests().await.unwrap().is_empty());

    // Other permission denials get no scope hint.
    rpc.reset().await;
    Mock::given(method("POST"))
        .respond_with(
            ResponseTemplate::new(200)
                .insert_header("content-type", "application/grpc")
                .insert_header("grpc-status", "7")
                .insert_header("grpc-message", "origin not allowed for this API key"),
        )
        .mount(&rpc)
        .await;
    let output = run(&mut base(
        home.path(),
        &developers,
        &["--network", "scoped", "getheight"],
    ))
    .await;
    assert!(error(&output)["error"].get("hint").is_none());
}

/// A home whose `scoped` network points at `rpc` with [`KEY`] as its token.
async fn home_with_scoped_network(developers: &MockServer, rpc: &MockServer) -> tempfile::TempDir {
    let home = tempfile::tempdir().unwrap();
    let added = run(&mut base(
        home.path(),
        developers,
        &[
            "network",
            "add",
            "scoped",
            "--url",
            &rpc.uri(),
            "--auth-token",
            KEY,
        ],
    ))
    .await;
    success(&added);
    home
}

/// `getaccountinfo` reports RPC failures in its own words, but a scope denial
/// still says which credential to replace.
#[tokio::test]
async fn getaccountinfo_scope_denial_has_the_hint_in_json() {
    let developers = MockServer::start().await;
    let rpc = MockServer::start().await;
    mount_rpc_scope_denial(&rpc).await;
    let home = home_with_scoped_network(&developers, &rpc).await;
    let address = Pubkey::from_bytes(&[7; 32]).to_string();
    let args = ["--network", "scoped", "getaccountinfo", &address];

    let output = run(&mut base(home.path(), &developers, &args)).await;
    let failure = error(&output);
    let hint = failure["error"]["hint"].as_str().unwrap_or_default();
    assert!(
        hint.contains("thru network set <NAME> --auth-token"),
        "{failure}"
    );
    assert_eq!(failure["error"]["type"], "rpc");
    assert!(!String::from_utf8_lossy(&output.stdout).contains(KEY));

    // Any other failure keeps the command's own report, without a hint.
    rpc.reset().await;
    Mock::given(method("POST"))
        .respond_with(
            ResponseTemplate::new(200)
                .insert_header("content-type", "application/grpc")
                .insert_header("grpc-status", "7")
                .insert_header("grpc-message", "origin not allowed for this API key"),
        )
        .mount(&rpc)
        .await;
    let output = run(&mut base(home.path(), &developers, &args)).await;
    let failure = error(&output);
    assert!(failure["error"].get("hint").is_none(), "{failure}");
    assert!(
        failure["error"]["message"]
            .as_str()
            .unwrap()
            .starts_with("Failed to get account info: "),
        "{failure}"
    );
}

#[tokio::test]
async fn getaccountinfo_scope_denial_has_the_hint_in_text() {
    let developers = MockServer::start().await;
    let rpc = MockServer::start().await;
    mount_rpc_scope_denial(&rpc).await;
    let home = home_with_scoped_network(&developers, &rpc).await;
    let address = Pubkey::from_bytes(&[7; 32]).to_string();

    let output = run(tokio::process::Command::new(env!("CARGO_BIN_EXE_thru"))
        .args(["--quiet", "--network", "scoped", "getaccountinfo", &address])
        .env("HOME", home.path())
        .env_remove("THRU_API_KEY")
        .env_remove("THRU_DEVELOPERS_API_KEY")
        .current_dir(home.path())
        .stdin(Stdio::null())
        .kill_on_drop(true))
    .await;
    assert_eq!(output.status.code(), Some(1));
    let text = stderr(&output);
    assert_eq!(
        text.matches("this API key is not scoped").count(),
        1,
        "{text}"
    );
    assert!(
        text.contains("hint: the auth token configured for this network is not scoped to rpc"),
        "{text}"
    );
    assert!(!text.contains(KEY));
}
