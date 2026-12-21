//! End-to-end CLI tests for `thru feature-gates create-entry` and `arm` against
//! a loopback gRPC RPC fixture.
//!
//! Verifies both negative cases (active initial values for `kind = "feature-gate"`
//! are rejected before any RPC call, direct submission, or `--via-multisig`
//! proposal) and positive cases (inactive aliases, nonzero chain parameters, and
//! scheduled activation via `arm` submit the expected instruction bytes to the
//! direct submission or multisig proposal boundary).
#![cfg(unix)]

use std::collections::HashMap;
use std::convert::Infallible;
use std::os::unix::fs::PermissionsExt;
use std::path::Path;
use std::process::{Output, Stdio};
use std::sync::{Arc, Mutex};
use std::task::{Context, Poll};
use std::time::Duration;
use thru_base::bootstrap_addresses::{
    FEATURE_GATE_GLOBAL_ACCOUNT_BYTES, FEATURE_GATE_PROGRAM_BYTES, MULTISIG_PROGRAM_BYTES,
};
use thru_base::multisig::{
    ACCOUNT_TYPE_MULTISIG_V1, ACCOUNT_TYPE_REQUEST_V1, INSTR_CREATE_REQUEST, InvokePayload,
    KIND_INVOKE, MULTISIG_ACCOUNT_SZ, REQUEST_HEADER_SZ, REQUEST_STATUS_OPEN, RequestPayload,
};
use thru_base::tn_tools::{KeyPair, Pubkey};
use thru_base::txn_lib::Transaction;
use thru_client::proto::{common::v1 as common, core::v1 as core, services::v1 as services};
use tonic::{
    Request, Response, Status,
    body::Body,
    codegen::{BoxFuture, Service, http},
};

const ACTIVE_VALUES: [&str; 4] = ["active", "on", "true", "1"];
const INACTIVE_VALUES: [&str; 4] = ["inactive", "off", "false", "0"];

const FEATURE_GATE_ACCOUNT_TYPE_GATE_V1: u8 = 1;
const FEATURE_GATE_ACCOUNT_HEADER_SIZE: usize = 241;
const FEATURE_GATE_ENTRY_SIZE: usize = 152;
const FEATURE_GATE_VALUE_SIZE: usize = 64;
const FEATURE_GATE_ARMED_SLOT_SENTINEL: u64 = u64::MAX;
const FEATURE_GATE_ARMED_INDEX_SENTINEL: u32 = u32::MAX;
const FEATURE_GATE_CHANGE_SLOT_SENTINEL: u64 = u64::MAX;

const FEATURE_GATE_INSTR_CREATE_GATE: u32 = 0;
const FEATURE_GATE_INSTR_ARM: u32 = 1;
const FEATURE_GATE_GLOBAL_ACCOUNT_IDX: u16 = 2;
const FEATURE_GATE_AUTHORITY_ACCOUNT_IDX: u16 = 0;

struct MockRpcState {
    fee_payer_pubkey: [u8; 32],
    gate_account_data: Vec<u8>,
    multisig_pubkey: [u8; 32],
    multisig_account_data: Vec<u8>,
    requests: HashMap<[u8; 32], Vec<u8>>,
    submitted_txs: Vec<Vec<u8>>,
    rpc_calls: usize,
}

impl MockRpcState {
    fn new(
        fee_payer_pubkey: [u8; 32],
        multisig_pubkey: [u8; 32],
        gate_account_data: Vec<u8>,
    ) -> Self {
        let mut members = [fee_payer_pubkey, [0x99u8; 32]];
        members.sort();
        let multisig_account_data = encode_multisig_account(&members, 1);
        Self {
            fee_payer_pubkey,
            gate_account_data,
            multisig_pubkey,
            multisig_account_data,
            requests: HashMap::new(),
            submitted_txs: Vec::new(),
            rpc_calls: 0,
        }
    }

    fn take_single_tx(&mut self) -> Transaction {
        assert_eq!(
            self.submitted_txs.len(),
            1,
            "expected exactly one submitted transaction, got {}",
            self.submitted_txs.len()
        );
        let wire = self.submitted_txs.remove(0);
        Transaction::from_wire(&wire).expect("submitted wire transaction parses")
    }
}

fn encode_gate_account(entry_count: u32, admin: &[u8; 32]) -> Vec<u8> {
    let mut data = vec![
        0u8;
        FEATURE_GATE_ACCOUNT_HEADER_SIZE
            + entry_count as usize * FEATURE_GATE_ENTRY_SIZE
    ];
    data[0] = FEATURE_GATE_ACCOUNT_TYPE_GATE_V1;
    data[1..5].copy_from_slice(&entry_count.to_le_bytes());
    data[5..37].copy_from_slice(admin);
    data[69..101].copy_from_slice(admin);
    data[133..165].copy_from_slice(admin);
    data[229..233].copy_from_slice(&FEATURE_GATE_ARMED_INDEX_SENTINEL.to_le_bytes());
    data[233..241].copy_from_slice(&FEATURE_GATE_CHANGE_SLOT_SENTINEL.to_le_bytes());
    for i in 0..entry_count as usize {
        let base = FEATURE_GATE_ACCOUNT_HEADER_SIZE + i * FEATURE_GATE_ENTRY_SIZE;
        data[base + 128..base + 136]
            .copy_from_slice(&FEATURE_GATE_ARMED_SLOT_SENTINEL.to_le_bytes());
        data[base + 136..base + 144]
            .copy_from_slice(&FEATURE_GATE_CHANGE_SLOT_SENTINEL.to_le_bytes());
    }
    data
}

fn encode_multisig_account(members: &[[u8; 32]], threshold: u16) -> Vec<u8> {
    let mut data = vec![0u8; MULTISIG_ACCOUNT_SZ];
    data[0] = ACCOUNT_TYPE_MULTISIG_V1;
    data[2..4].copy_from_slice(&(members.len() as u16).to_le_bytes());
    data[4..6].copy_from_slice(&threshold.to_le_bytes());
    for (i, member) in members.iter().enumerate() {
        let off = 24 + i * 32;
        data[off..off + 32].copy_from_slice(member);
    }
    data
}

fn encode_request_account(
    kind: u8,
    multisig: &[u8; 32],
    proposer: &[u8; 32],
    request_data: &[u8],
) -> Vec<u8> {
    let mut data = vec![0u8; REQUEST_HEADER_SZ + request_data.len()];
    data[0] = ACCOUNT_TYPE_REQUEST_V1;
    data[1] = kind;
    data[2] = REQUEST_STATUS_OPEN;
    data[4..6].copy_from_slice(&2u16.to_le_bytes());
    data[6..8].copy_from_slice(&1u16.to_le_bytes());
    data[32..40].copy_from_slice(&(request_data.len() as u64).to_le_bytes());
    data[40..72].copy_from_slice(multisig);
    data[72..104].copy_from_slice(proposer);
    data[REQUEST_HEADER_SZ..].copy_from_slice(request_data);
    data
}

fn tx_account_at(tx: &Transaction, idx: u16) -> Option<[u8; 32]> {
    let idx = idx as usize;
    if idx == 0 {
        return Some(tx.fee_payer);
    }
    if idx == 1 {
        return Some(tx.program);
    }
    let mut offset = 2;
    if let Some(rw) = &tx.rw_accs {
        if idx < offset + rw.len() {
            return Some(rw[idx - offset]);
        }
        offset += rw.len();
    }
    if let Some(ro) = &tx.r_accs
        && idx < offset + ro.len()
    {
        return Some(ro[idx - offset]);
    }
    None
}

fn decode_create_request_invoke(tx: &Transaction) -> InvokePayload {
    assert_eq!(
        tx.program, MULTISIG_PROGRAM_BYTES,
        "expected multisig program transaction"
    );
    let instr = tx
        .instructions
        .as_deref()
        .expect("multisig CREATE_REQUEST instruction data");
    assert!(
        instr.len() >= 60,
        "CREATE_REQUEST too short: {}",
        instr.len()
    );
    assert_eq!(
        u32::from_le_bytes(instr[0..4].try_into().unwrap()),
        INSTR_CREATE_REQUEST,
        "expected CREATE_REQUEST instruction"
    );
    let kind = instr[10];
    assert_eq!(kind, KIND_INVOKE, "expected KIND_INVOKE request");
    let data_len = u64::from_le_bytes(instr[44..52].try_into().unwrap()) as usize;
    let request_data = &instr[60..60 + data_len];
    match RequestPayload::decode(kind, request_data).expect("invoke payload decodes") {
        RequestPayload::Invoke(inv) => inv,
        other => panic!("expected Invoke payload, got {other:?}"),
    }
}

fn record_multisig_request_if_any(state: &mut MockRpcState, wire: &[u8]) {
    let Some(tx) = Transaction::from_wire(wire) else {
        return;
    };
    if tx.program != MULTISIG_PROGRAM_BYTES {
        return;
    }
    let Some(instr) = tx.instructions.as_deref() else {
        return;
    };
    if instr.len() < 60
        || u32::from_le_bytes(instr[0..4].try_into().unwrap()) != INSTR_CREATE_REQUEST
    {
        return;
    }
    let request_idx = u16::from_le_bytes(instr[6..8].try_into().unwrap());
    let kind = instr[10];
    let data_len = u64::from_le_bytes(instr[44..52].try_into().unwrap()) as usize;
    if instr.len() < 60 + data_len {
        return;
    }
    if let Some(rk) = tx_account_at(&tx, request_idx) {
        let encoded = encode_request_account(
            kind,
            &state.multisig_pubkey,
            &tx.fee_payer,
            &instr[60..60 + data_len],
        );
        state.requests.insert(rk, encoded);
    }
}

#[derive(Clone)]
struct MockQuery {
    state: Arc<Mutex<MockRpcState>>,
}

impl tonic::server::NamedService for MockQuery {
    const NAME: &'static str = "thru.services.v1.QueryService";
}

impl Service<http::Request<Body>> for MockQuery {
    type Response = http::Response<Body>;
    type Error = Infallible;
    type Future = BoxFuture<Self::Response, Self::Error>;

    fn poll_ready(&mut self, _: &mut Context<'_>) -> Poll<Result<(), Self::Error>> {
        Poll::Ready(Ok(()))
    }

    fn call(&mut self, request: http::Request<Body>) -> Self::Future {
        let state = self.state.clone();
        state.lock().unwrap().rpc_calls += 1;
        Box::pin(async move {
            match request.uri().path() {
                "/thru.services.v1.QueryService/GetAccount" => {
                    let mut grpc = tonic::server::Grpc::new(tonic_prost::ProstCodec::default());
                    struct GetAccount(Arc<Mutex<MockRpcState>>);
                    impl tonic::server::UnaryService<services::GetAccountRequest> for GetAccount {
                        type Response = core::Account;
                        type Future = BoxFuture<Response<Self::Response>, Status>;

                        fn call(
                            &mut self,
                            request: Request<services::GetAccountRequest>,
                        ) -> Self::Future {
                            let state = self.0.clone();
                            Box::pin(async move {
                                let req = request.into_inner();
                                let address = req.address.clone();
                                let raw = address
                                    .as_ref()
                                    .map(|p| p.value.as_slice())
                                    .unwrap_or_default();
                                let addr: [u8; 32] = raw
                                    .try_into()
                                    .map_err(|_| Status::invalid_argument("bad pubkey"))?;
                                let s = state.lock().unwrap();

                                if addr == FEATURE_GATE_GLOBAL_ACCOUNT_BYTES {
                                    return Ok(Response::new(core::Account {
                                        address,
                                        meta: Some(core::AccountMeta {
                                            owner: Some(common::Pubkey {
                                                value: FEATURE_GATE_PROGRAM_BYTES.to_vec(),
                                            }),
                                            data_size: s.gate_account_data.len() as u32,
                                            ..Default::default()
                                        }),
                                        data: Some(core::AccountData {
                                            data: Some(s.gate_account_data.clone()),
                                            ..Default::default()
                                        }),
                                        ..Default::default()
                                    }));
                                }
                                if addr == s.multisig_pubkey {
                                    return Ok(Response::new(core::Account {
                                        address,
                                        meta: Some(core::AccountMeta {
                                            owner: Some(common::Pubkey {
                                                value: MULTISIG_PROGRAM_BYTES.to_vec(),
                                            }),
                                            data_size: s.multisig_account_data.len() as u32,
                                            ..Default::default()
                                        }),
                                        data: Some(core::AccountData {
                                            data: Some(s.multisig_account_data.clone()),
                                            ..Default::default()
                                        }),
                                        ..Default::default()
                                    }));
                                }
                                if let Some(req_data) = s.requests.get(&addr).cloned() {
                                    return Ok(Response::new(core::Account {
                                        address,
                                        meta: Some(core::AccountMeta {
                                            owner: Some(common::Pubkey {
                                                value: MULTISIG_PROGRAM_BYTES.to_vec(),
                                            }),
                                            data_size: req_data.len() as u32,
                                            ..Default::default()
                                        }),
                                        data: Some(core::AccountData {
                                            data: Some(req_data),
                                            ..Default::default()
                                        }),
                                        ..Default::default()
                                    }));
                                }
                                if addr == s.fee_payer_pubkey {
                                    return Ok(Response::new(core::Account {
                                        address,
                                        meta: Some(core::AccountMeta {
                                            owner: Some(common::Pubkey { value: vec![0; 32] }),
                                            nonce: 7,
                                            ..Default::default()
                                        }),
                                        ..Default::default()
                                    }));
                                }

                                Err(Status::not_found("account not found"))
                            })
                        }
                    }
                    Ok(grpc.unary(GetAccount(state), request).await)
                }
                "/thru.services.v1.QueryService/GetHeight" => {
                    let mut grpc = tonic::server::Grpc::new(tonic_prost::ProstCodec::default());
                    struct GetHeight;
                    impl tonic::server::UnaryService<services::GetHeightRequest> for GetHeight {
                        type Response = services::GetHeightResponse;
                        type Future = BoxFuture<Response<Self::Response>, Status>;

                        fn call(&mut self, _: Request<services::GetHeightRequest>) -> Self::Future {
                            Box::pin(async move {
                                Ok(Response::new(services::GetHeightResponse {
                                    finalized: 20,
                                    locally_executed: 20,
                                    cluster_executed: 20,
                                }))
                            })
                        }
                    }
                    Ok(grpc.unary(GetHeight, request).await)
                }
                "/thru.services.v1.QueryService/GetChainInfo" => {
                    let mut grpc = tonic::server::Grpc::new(tonic_prost::ProstCodec::default());
                    struct GetChainInfo;
                    impl tonic::server::UnaryService<services::GetChainInfoRequest> for GetChainInfo {
                        type Response = services::GetChainInfoResponse;
                        type Future = BoxFuture<Response<Self::Response>, Status>;

                        fn call(
                            &mut self,
                            _: Request<services::GetChainInfoRequest>,
                        ) -> Self::Future {
                            Box::pin(async move {
                                Ok(Response::new(services::GetChainInfoResponse {
                                    chain_id: 42,
                                    ..Default::default()
                                }))
                            })
                        }
                    }
                    Ok(grpc.unary(GetChainInfo, request).await)
                }
                "/thru.services.v1.QueryService/GenerateStateProof" => {
                    let mut grpc = tonic::server::Grpc::new(tonic_prost::ProstCodec::default());
                    struct GenProof;
                    impl tonic::server::UnaryService<services::GenerateStateProofRequest> for GenProof {
                        type Response = services::GenerateStateProofResponse;
                        type Future = BoxFuture<Response<Self::Response>, Status>;

                        fn call(
                            &mut self,
                            _: Request<services::GenerateStateProofRequest>,
                        ) -> Self::Future {
                            Box::pin(async move {
                                Ok(Response::new(services::GenerateStateProofResponse {
                                    proof: Some(core::StateProof {
                                        proof: vec![0u8; 64],
                                        slot: 20,
                                    }),
                                }))
                            })
                        }
                    }
                    Ok(grpc.unary(GenProof, request).await)
                }
                "/thru.services.v1.QueryService/GetTransaction" => {
                    let mut grpc = tonic::server::Grpc::new(tonic_prost::ProstCodec::default());
                    struct GetTx(Arc<Mutex<MockRpcState>>);
                    impl tonic::server::UnaryService<services::GetTransactionRequest> for GetTx {
                        type Response = core::Transaction;
                        type Future = BoxFuture<Response<Self::Response>, Status>;

                        fn call(
                            &mut self,
                            request: Request<services::GetTransactionRequest>,
                        ) -> Self::Future {
                            let state = self.0.clone();
                            Box::pin(async move {
                                let sig_bytes = request
                                    .into_inner()
                                    .signature
                                    .map(|s| s.value)
                                    .unwrap_or_else(|| vec![0u8; 64]);
                                let s = state.lock().unwrap();
                                let wire = s
                                    .submitted_txs
                                    .iter()
                                    .rev()
                                    .find(|w| w.len() >= 64 && w[w.len() - 64..] == sig_bytes[..])
                                    .cloned()
                                    .ok_or_else(|| Status::not_found("tx not found"))?;
                                let parsed = Transaction::from_wire(&wire)
                                    .ok_or_else(|| Status::internal("bad recorded wire tx"))?;
                                Ok(Response::new(core::Transaction {
                                    signature: Some(common::Signature {
                                        value: sig_bytes.clone(),
                                    }),
                                    header: Some(core::TransactionHeader {
                                        fee_payer_signature: Some(common::Signature {
                                            value: sig_bytes,
                                        }),
                                        fee_payer_pubkey: Some(common::Pubkey {
                                            value: parsed.fee_payer.to_vec(),
                                        }),
                                        program_pubkey: Some(common::Pubkey {
                                            value: parsed.program.to_vec(),
                                        }),
                                        ..Default::default()
                                    }),
                                    slot: Some(21),
                                    execution_result: Some(core::TransactionExecutionResult {
                                        execution_result: 0,
                                        vm_error: 0,
                                        user_error_code: 0,
                                        ..Default::default()
                                    }),
                                    ..Default::default()
                                }))
                            })
                        }
                    }
                    Ok(grpc.unary(GetTx(state), request).await)
                }
                _ => Ok(http::Response::builder()
                    .status(200)
                    .header("grpc-status", "12")
                    .header("content-type", "application/grpc")
                    .body(Body::empty())
                    .unwrap()),
            }
        })
    }
}

#[derive(Clone)]
struct MockCommand {
    state: Arc<Mutex<MockRpcState>>,
}

impl tonic::server::NamedService for MockCommand {
    const NAME: &'static str = "thru.services.v1.CommandService";
}

impl Service<http::Request<Body>> for MockCommand {
    type Response = http::Response<Body>;
    type Error = Infallible;
    type Future = BoxFuture<Self::Response, Self::Error>;

    fn poll_ready(&mut self, _: &mut Context<'_>) -> Poll<Result<(), Self::Error>> {
        Poll::Ready(Ok(()))
    }

    fn call(&mut self, request: http::Request<Body>) -> Self::Future {
        let state = self.state.clone();
        state.lock().unwrap().rpc_calls += 1;
        Box::pin(async move {
            let mut grpc = tonic::server::Grpc::new(tonic_prost::ProstCodec::default());
            match request.uri().path() {
                "/thru.services.v1.CommandService/SendAndTrackTxn" => {
                    struct SendAndTrack(Arc<Mutex<MockRpcState>>);
                    impl tonic::server::ServerStreamingService<services::SendAndTrackTxnRequest> for SendAndTrack {
                        type Response = services::SendAndTrackTxnResponse;
                        type ResponseStream =
                            tokio_stream::Iter<std::vec::IntoIter<Result<Self::Response, Status>>>;
                        type Future = BoxFuture<Response<Self::ResponseStream>, Status>;

                        fn call(
                            &mut self,
                            request: Request<services::SendAndTrackTxnRequest>,
                        ) -> Self::Future {
                            let state = self.0.clone();
                            Box::pin(async move {
                                let wire = request.into_inner().transaction;
                                let sig_bytes = if wire.len() >= 64 {
                                    wire[wire.len() - 64..].to_vec()
                                } else {
                                    vec![0u8; 64]
                                };
                                {
                                    let mut s = state.lock().unwrap();
                                    record_multisig_request_if_any(&mut s, &wire);
                                    s.submitted_txs.push(wire);
                                }
                                let resp = services::SendAndTrackTxnResponse {
                                    status: services::SubmissionStatus::Accepted as i32,
                                    signature: Some(common::Signature { value: sig_bytes }),
                                    consensus_status: common::ConsensusStatus::Included as i32,
                                    execution_result: Some(core::TransactionExecutionResult {
                                        execution_result: 0,
                                        vm_error: 0,
                                        user_error_code: 0,
                                        ..Default::default()
                                    }),
                                };
                                Ok(Response::new(tokio_stream::iter(vec![Ok(resp)])))
                            })
                        }
                    }
                    Ok(grpc.server_streaming(SendAndTrack(state), request).await)
                }
                _ => Ok(http::Response::builder()
                    .status(200)
                    .header("grpc-status", "12")
                    .header("content-type", "application/grpc")
                    .body(Body::empty())
                    .unwrap()),
            }
        })
    }
}

struct TestHarness {
    home: tempfile::TempDir,
    url: String,
    state: Arc<Mutex<MockRpcState>>,
    fee_payer_ref: String,
    multisig_pubkey: [u8; 32],
    multisig_address: String,
    _shutdown: tokio::sync::oneshot::Sender<()>,
}

impl TestHarness {
    async fn start(gate_entry_count: u32) -> Self {
        let home = tempfile::tempdir().unwrap();
        std::fs::set_permissions(home.path(), std::fs::Permissions::from_mode(0o700)).unwrap();

        let seed = hex::encode([0x42u8; 32]);
        let key_path = home.path().join("admin.key");
        std::fs::write(&key_path, &seed).unwrap();
        std::fs::set_permissions(&key_path, std::fs::Permissions::from_mode(0o600)).unwrap();

        let keypair = KeyPair::from_hex_private_key("admin", &seed).unwrap();
        let multisig_pubkey = [0x11u8; 32];
        let multisig_address = Pubkey::from_bytes(&multisig_pubkey).to_string();
        let gate_data = encode_gate_account(gate_entry_count, &keypair.public_key);

        let state = Arc::new(Mutex::new(MockRpcState::new(
            keypair.public_key,
            multisig_pubkey,
            gate_data,
        )));

        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let url = format!("http://{}", listener.local_addr().unwrap());
        let (shutdown, done) = tokio::sync::oneshot::channel();
        let q_state = state.clone();
        let c_state = state.clone();
        tokio::spawn(async move {
            tonic::transport::Server::builder()
                .add_service(MockQuery { state: q_state })
                .add_service(MockCommand { state: c_state })
                .serve_with_incoming_shutdown(
                    tokio_stream::wrappers::TcpListenerStream::new(listener),
                    async {
                        let _ = done.await;
                    },
                )
                .await
                .unwrap();
        });

        Self {
            home,
            url,
            state,
            fee_payer_ref: "file:admin.key".to_string(),
            multisig_pubkey,
            multisig_address,
            _shutdown: shutdown,
        }
    }

    async fn run(&self, args: &[&str]) -> Output {
        run_cli(self.home.path(), &self.url, args).await
    }
}

async fn run_cli(home: &Path, url: &str, args: &[&str]) -> Output {
    let child = tokio::process::Command::new(env!("CARGO_BIN_EXE_thru"))
        .args(["--quiet", "--url", url])
        .args(args)
        .env("HOME", home)
        .env("THRU_DEVELOPERS_CREDENTIAL_STORE", "file")
        .env("NO_COLOR", "1")
        .env_remove("THRU_API_KEY")
        .env_remove("THRU_DEVELOPERS_API_KEY")
        .current_dir(home)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .kill_on_drop(true)
        .spawn()
        .expect("spawn thru");

    tokio::time::timeout(Duration::from_secs(30), child.wait_with_output())
        .await
        .expect("thru timed out")
        .expect("wait thru")
}

fn assert_success(output: &Output, context: &str) {
    assert!(
        output.status.success(),
        "{context} failed (code {:?}):\nstdout: {}\nstderr: {}",
        output.status.code(),
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
}

#[tokio::test]
async fn create_entry_help_explains_safe_sequence() {
    let home = tempfile::tempdir().unwrap();
    let output = tokio::process::Command::new(env!("CARGO_BIN_EXE_thru"))
        .args(["feature-gates", "create-entry", "--help"])
        .env("HOME", home.path())
        .env("NO_COLOR", "1")
        .stdin(Stdio::null())
        .output()
        .await
        .expect("run thru feature-gates create-entry --help");

    let stdout = String::from_utf8_lossy(&output.stdout);
    assert!(output.status.success(), "{stdout}");
    assert!(
        stdout.contains("create-entry <gate> --value inactive"),
        "help missing safe create-entry step:\n{stdout}"
    );
    assert!(
        stdout.contains("arm <gate> --value active --slot <N>"),
        "help missing safe arm step:\n{stdout}"
    );
    assert!(
        !stdout.contains("active/inactive for gates"),
        "help --value should not advertise active for gates:\n{stdout}"
    );
}

#[tokio::test]
async fn rejects_active_feature_gate_direct_and_via_multisig_without_rpc_or_submission() {
    let harness = TestHarness::start(0).await;

    for target in ["parallel_exec", "0"] {
        for value in ACTIVE_VALUES {
            for via_multisig in [false, true] {
                let mut text_args = vec![
                    "feature-gates",
                    "create-entry",
                    target,
                    "--value",
                    value,
                    "--fee-payer",
                    harness.fee_payer_ref.as_str(),
                ];
                if via_multisig {
                    text_args.extend(["--via-multisig", harness.multisig_address.as_str()]);
                }

                let output = harness.run(&text_args).await;
                let stderr = String::from_utf8_lossy(&output.stderr);
                assert_eq!(output.status.code(), Some(1), "{text_args:?}: {stderr}");
                assert!(
                    output.stdout.is_empty(),
                    "{text_args:?}: {:?}",
                    output.stdout
                );
                assert!(
                    stderr.contains("Validation error:"),
                    "{text_args:?}: expected validation error, got:\n{stderr}"
                );
                assert!(
                    stderr.contains("create-entry parallel_exec --value inactive"),
                    "{text_args:?}: missing create-entry guidance:\n{stderr}"
                );
                assert!(
                    stderr.contains("arm parallel_exec --value active --slot <N>"),
                    "{text_args:?}: missing arm guidance:\n{stderr}"
                );

                let mut json_args = vec!["--json"];
                json_args.extend(&text_args);
                let json_output = harness.run(&json_args).await;
                let stdout = String::from_utf8_lossy(&json_output.stdout);
                assert_eq!(
                    json_output.status.code(),
                    Some(1),
                    "{json_args:?}: {stdout}"
                );
                let report: serde_json::Value = serde_json::from_str(&stdout).unwrap_or_else(|e| {
                    panic!("{json_args:?}: stdout is not JSON ({e}):\n{stdout}")
                });
                assert_eq!(
                    report["error"]["type"], "validation",
                    "{json_args:?}: {report}"
                );
                let msg = report["error"]["message"].as_str().unwrap_or_default();
                assert!(
                    msg.contains("create-entry parallel_exec --value inactive")
                        && msg.contains("arm parallel_exec --value active --slot <N>"),
                    "{json_args:?}: {msg}"
                );
            }
        }
    }

    let state = harness.state.lock().unwrap();
    assert_eq!(
        state.rpc_calls, 0,
        "rejected create-entry commands must not hit RPC"
    );
    assert!(
        state.submitted_txs.is_empty(),
        "rejected create-entry commands must not submit or propose transactions"
    );
}

#[tokio::test]
async fn rejects_active_custom_registry_gate_and_checks_reserved_status_first() {
    let harness = TestHarness::start(0).await;

    let reserved_registry = harness.home.path().join("reserved.toml");
    std::fs::write(
        &reserved_registry,
        r#"
[[entry]]
index = 0
name = "vm_anon_seg_resize_v2"
kind = "feature-gate"
description = "Test gate"
status = "reserved"
tracking = "test"
"#,
    )
    .unwrap();
    let reserved_path = reserved_registry.to_str().unwrap();

    for target in ["vm_anon_seg_resize_v2", "0"] {
        let args = [
            "feature-gates",
            "--registry",
            reserved_path,
            "create-entry",
            target,
            "--value",
            "active",
        ];
        let output = harness.run(&args).await;
        let stderr = String::from_utf8_lossy(&output.stderr);
        assert_eq!(output.status.code(), Some(1), "{args:?}: {stderr}");
        assert!(
            stderr.contains("create-entry vm_anon_seg_resize_v2 --value inactive")
                && stderr.contains("arm vm_anon_seg_resize_v2 --value active --slot <N>"),
            "{args:?}: {stderr}"
        );
    }

    let deployed_registry = harness.home.path().join("deployed.toml");
    std::fs::write(
        &deployed_registry,
        r#"
[[entry]]
index = 0
name = "already_deployed_gate"
kind = "feature-gate"
description = "Deployed gate"
status = "deployed"
tracking = "test"
"#,
    )
    .unwrap();
    let deployed_path = deployed_registry.to_str().unwrap();

    for target in ["already_deployed_gate", "0"] {
        let args = [
            "feature-gates",
            "--registry",
            deployed_path,
            "create-entry",
            target,
            "--value",
            "active",
        ];
        let output = harness.run(&args).await;
        let stderr = String::from_utf8_lossy(&output.stderr);
        assert_eq!(output.status.code(), Some(1), "{args:?}: {stderr}");
        assert!(
            stderr.contains("must have registry status 'reserved'"),
            "{args:?}: expected status error, got:\n{stderr}"
        );
        assert!(
            !stderr.contains("--value inactive"),
            "{args:?}: must not suggest inactive retry for non-reserved gate:\n{stderr}"
        );
    }

    let state = harness.state.lock().unwrap();
    assert_eq!(state.rpc_calls, 0);
    assert!(state.submitted_txs.is_empty());
}

#[tokio::test]
async fn create_entry_submits_inactive_aliases_direct_and_via_multisig() {
    let harness = TestHarness::start(0).await;

    for target in ["parallel_exec", "0"] {
        for value in INACTIVE_VALUES {
            let output = harness
                .run(&[
                    "feature-gates",
                    "create-entry",
                    target,
                    "--value",
                    value,
                    "--next-change-lead-slots",
                    "12",
                    "--fee-payer",
                    harness.fee_payer_ref.as_str(),
                ])
                .await;
            assert_success(
                &output,
                &format!("direct create-entry {target} --value {value}"),
            );

            let tx = harness.state.lock().unwrap().take_single_tx();
            assert_eq!(tx.program, FEATURE_GATE_PROGRAM_BYTES);
            assert_eq!(tx.rw_accs, Some(vec![FEATURE_GATE_GLOBAL_ACCOUNT_BYTES]));
            let instr = tx.instructions.as_deref().expect("instruction bytes");
            assert_eq!(instr.len(), 80);
            assert_eq!(&instr[0..4], &FEATURE_GATE_INSTR_CREATE_GATE.to_le_bytes());
            assert_eq!(&instr[4..6], &FEATURE_GATE_GLOBAL_ACCOUNT_IDX.to_le_bytes());
            assert_eq!(
                &instr[6..8],
                &FEATURE_GATE_AUTHORITY_ACCOUNT_IDX.to_le_bytes()
            );
            assert_eq!(&instr[8..72], &[0u8; FEATURE_GATE_VALUE_SIZE]);
            assert_eq!(&instr[72..80], &12u64.to_le_bytes());
        }
    }

    for (target, value) in [("parallel_exec", "inactive"), ("0", "0")] {
        harness.state.lock().unwrap().requests.clear();
        let output = harness
            .run(&[
                "feature-gates",
                "create-entry",
                target,
                "--value",
                value,
                "--next-change-lead-slots",
                "12",
                "--fee-payer",
                harness.fee_payer_ref.as_str(),
                "--via-multisig",
                harness.multisig_address.as_str(),
                "--no-approve",
            ])
            .await;
        assert_success(
            &output,
            &format!("multisig create-entry {target} --value {value}"),
        );

        let tx = harness.state.lock().unwrap().take_single_tx();
        let inv = decode_create_request_invoke(&tx);
        assert_eq!(inv.target_program, FEATURE_GATE_PROGRAM_BYTES);
        assert_eq!(inv.instr_data.len(), 80);
        assert_eq!(
            &inv.instr_data[0..4],
            &FEATURE_GATE_INSTR_CREATE_GATE.to_le_bytes()
        );
        let global_idx = u16::from_le_bytes(inv.instr_data[4..6].try_into().unwrap());
        let auth_idx = u16::from_le_bytes(inv.instr_data[6..8].try_into().unwrap());
        assert!(
            inv.refs
                .contains(&(global_idx, FEATURE_GATE_GLOBAL_ACCOUNT_BYTES))
        );
        assert!(inv.refs.contains(&(auth_idx, harness.multisig_pubkey)));
        assert_eq!(&inv.instr_data[8..72], &[0u8; FEATURE_GATE_VALUE_SIZE]);
        assert_eq!(&inv.instr_data[72..80], &12u64.to_le_bytes());
    }
}

#[tokio::test]
async fn create_entry_submits_nonzero_chain_params_direct_and_via_multisig() {
    // Index 2 in the bundled registry is `max_compute_units_per_txn` (u64 chain-param).
    let harness = TestHarness::start(2).await;

    for (target, value_str, expected) in [
        ("max_compute_units_per_txn", "1", 1u64),
        ("2", "1234", 1234u64),
    ] {
        let output = harness
            .run(&[
                "feature-gates",
                "create-entry",
                target,
                "--value",
                value_str,
                "--next-change-lead-slots",
                "5",
                "--fee-payer",
                harness.fee_payer_ref.as_str(),
            ])
            .await;
        assert_success(
            &output,
            &format!("direct chain-param create-entry {target} --value {value_str}"),
        );

        let tx = harness.state.lock().unwrap().take_single_tx();
        assert_eq!(tx.program, FEATURE_GATE_PROGRAM_BYTES);
        assert_eq!(tx.rw_accs, Some(vec![FEATURE_GATE_GLOBAL_ACCOUNT_BYTES]));
        let instr = tx.instructions.as_deref().expect("instruction bytes");
        assert_eq!(instr.len(), 80);
        assert_eq!(&instr[0..4], &FEATURE_GATE_INSTR_CREATE_GATE.to_le_bytes());
        assert_eq!(&instr[8..16], &expected.to_le_bytes());
        assert!(instr[16..72].iter().all(|&b| b == 0));
        assert_eq!(&instr[72..80], &5u64.to_le_bytes());
    }

    let output = harness
        .run(&[
            "feature-gates",
            "create-entry",
            "max_compute_units_per_txn",
            "--value",
            "1234",
            "--next-change-lead-slots",
            "5",
            "--fee-payer",
            harness.fee_payer_ref.as_str(),
            "--via-multisig",
            harness.multisig_address.as_str(),
            "--no-approve",
        ])
        .await;
    assert_success(&output, "multisig chain-param create-entry");

    let tx = harness.state.lock().unwrap().take_single_tx();
    let inv = decode_create_request_invoke(&tx);
    assert_eq!(inv.target_program, FEATURE_GATE_PROGRAM_BYTES);
    assert_eq!(inv.instr_data.len(), 80);
    assert_eq!(
        &inv.instr_data[0..4],
        &FEATURE_GATE_INSTR_CREATE_GATE.to_le_bytes()
    );
    let global_idx = u16::from_le_bytes(inv.instr_data[4..6].try_into().unwrap());
    let auth_idx = u16::from_le_bytes(inv.instr_data[6..8].try_into().unwrap());
    assert!(
        inv.refs
            .contains(&(global_idx, FEATURE_GATE_GLOBAL_ACCOUNT_BYTES))
    );
    assert!(inv.refs.contains(&(auth_idx, harness.multisig_pubkey)));
    assert_eq!(&inv.instr_data[8..16], &1234u64.to_le_bytes());
    assert!(inv.instr_data[16..72].iter().all(|&b| b == 0));
    assert_eq!(&inv.instr_data[72..80], &5u64.to_le_bytes());
}

#[tokio::test]
async fn arm_submits_scheduled_feature_gate_activation_direct_and_via_multisig() {
    // 1-entry account has index 0 (`parallel_exec`) created inactive and unarmed.
    let harness = TestHarness::start(1).await;

    let mut expected_active = [0u8; FEATURE_GATE_VALUE_SIZE];
    expected_active[0] = 1;

    for target in ["parallel_exec", "0"] {
        for value in ACTIVE_VALUES {
            let output = harness
                .run(&[
                    "feature-gates",
                    "arm",
                    target,
                    "--value",
                    value,
                    "--slot",
                    "500",
                    "--fee-payer",
                    harness.fee_payer_ref.as_str(),
                ])
                .await;
            assert_success(&output, &format!("direct arm {target} --value {value}"));

            let tx = harness.state.lock().unwrap().take_single_tx();
            assert_eq!(tx.program, FEATURE_GATE_PROGRAM_BYTES);
            assert_eq!(tx.rw_accs, Some(vec![FEATURE_GATE_GLOBAL_ACCOUNT_BYTES]));
            let instr = tx.instructions.as_deref().expect("instruction bytes");
            assert_eq!(instr.len(), 84);
            assert_eq!(&instr[0..4], &FEATURE_GATE_INSTR_ARM.to_le_bytes());
            assert_eq!(&instr[4..6], &FEATURE_GATE_GLOBAL_ACCOUNT_IDX.to_le_bytes());
            assert_eq!(
                &instr[6..8],
                &FEATURE_GATE_AUTHORITY_ACCOUNT_IDX.to_le_bytes()
            );
            assert_eq!(&instr[8..16], &500u64.to_le_bytes());
            assert_eq!(&instr[16..20], &0u32.to_le_bytes());
            assert_eq!(&instr[20..84], &expected_active);
        }
    }

    for (target, value, slot) in [("parallel_exec", "active", 500u64), ("0", "1", 777u64)] {
        harness.state.lock().unwrap().requests.clear();
        let slot_str = slot.to_string();
        let output = harness
            .run(&[
                "feature-gates",
                "arm",
                target,
                "--value",
                value,
                "--slot",
                &slot_str,
                "--fee-payer",
                harness.fee_payer_ref.as_str(),
                "--via-multisig",
                harness.multisig_address.as_str(),
                "--no-approve",
            ])
            .await;
        assert_success(&output, &format!("multisig arm {target} --value {value}"));

        let tx = harness.state.lock().unwrap().take_single_tx();
        let inv = decode_create_request_invoke(&tx);
        assert_eq!(inv.target_program, FEATURE_GATE_PROGRAM_BYTES);
        assert_eq!(inv.instr_data.len(), 84);
        assert_eq!(&inv.instr_data[0..4], &FEATURE_GATE_INSTR_ARM.to_le_bytes());
        let global_idx = u16::from_le_bytes(inv.instr_data[4..6].try_into().unwrap());
        let auth_idx = u16::from_le_bytes(inv.instr_data[6..8].try_into().unwrap());
        assert!(
            inv.refs
                .contains(&(global_idx, FEATURE_GATE_GLOBAL_ACCOUNT_BYTES))
        );
        assert!(inv.refs.contains(&(auth_idx, harness.multisig_pubkey)));
        assert_eq!(&inv.instr_data[8..16], &slot.to_le_bytes());
        assert_eq!(&inv.instr_data[16..20], &0u32.to_le_bytes());
        assert_eq!(&inv.instr_data[20..84], &expected_active);
    }
}
