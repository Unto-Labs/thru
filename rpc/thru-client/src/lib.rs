//! High-level gRPC client library for the Thru blockchain
//!
//! This crate provides a convenient wrapper around the low-level `thru-grpc-client`
//! generated code, offering a more ergonomic API for interacting with Thru nodes.
//!
//! # Example
//!
//! ```no_run
//! use thru_client::{Client, ClientBuilder};
//! use thru_base::tn_tools::Pubkey;
//! use std::time::Duration;
//!
//! # async fn example() -> Result<(), Box<dyn std::error::Error>> {
//! let client = ClientBuilder::new()
//!     .http_endpoint(url::Url::parse("http://127.0.0.1:8472")?)
//!     .timeout(Duration::from_secs(30))
//!     .build()?;
//!
//! let height = client.get_block_height().await?;
//! println!("Current height: {}", height.locally_executed_height);
//! # Ok(())
//! # }
//! ```

mod compression;
pub mod error;
pub use compression::{
    ACCOUNT_COMPRESSION_COOLDOWN, AccountDecompressionPreparation, AccountState,
    PreparedAccountDecompression,
};

use std::collections::HashMap;
use std::sync::Arc;
use std::time::{Duration, Instant};

use base64::{Engine as _, engine::general_purpose};
use prost_types::Duration as ProstDuration;
use tokio::time;
use tonic::{
    Request,
    metadata::MetadataValue,
    transport::{Channel, ClientTlsConfig, Endpoint},
};
use tonic_health::pb::{HealthCheckRequest, HealthCheckResponse, health_client::HealthClient};

use std::convert::TryFrom;

use thru_base::rpc_types::{MakeStateProofConfig, ProofType};
use thru_base::tn_signature_encoding::tn_signature_to_string;
use thru_base::tn_tools::{Pubkey, Signature};
use thru_base::txn_lib::TN_TXN_SIGNATURE_SZ;
use thru_grpc_client::thru::{
    common::v1 as commonv1,
    core::v1 as corev1,
    services::v1::{
        self as servicesv1, command_service_client::CommandServiceClient,
        debug_service_client::DebugServiceClient, query_service_client::QueryServiceClient,
        streaming_service_client::StreamingServiceClient,
    },
};

pub use error::{ClientError, GET_KEY_URL, escape_controls};
pub use thru_grpc_client::thru as proto;

/* Convenience type alias for Result */
pub type Result<T> = std::result::Result<T, ClientError>;

const POLL_INTERVAL: Duration = Duration::from_millis(500);
/* About 5 s at POLL_INTERVAL: a node's durable cursor trails finalized by a few slots. */
const PINNED_READ_RETRIES: u32 = 10;
/* Rate-limit backoff: 0.5 s doubling to 8 s, about 30 s across all retries. */
const RATE_LIMIT_RETRIES: u32 = 6;
/* Sends retry briefly (0.5 s + 1 s): a signed transaction expires a few
slots after its start slot, so a long wait would only end in an expiry. */
const RATE_LIMIT_SEND_RETRIES: u32 = 2;
const RATE_LIMIT_INITIAL_BACKOFF: Duration = Duration::from_millis(500);
const RATE_LIMIT_MAX_BACKOFF: Duration = Duration::from_secs(8);
/* ListAccounts caps a page at 1000 accounts. */
const LIST_ACCOUNTS_MAX_PAGE_SIZE: u32 = 1000;
const OWNER_FILTER_EXPRESSION: &str = "account.meta.owner.value == params.owner_bytes";

/// Builder used to construct a gRPC client with configuration.
#[derive(Debug, Clone)]
pub struct ClientBuilder {
    endpoint: Endpoint,
    timeout: Duration,
    auth_token: Option<String>,
    insecure: bool,
    /// Whether the configured endpoint uses TLS (`https://`). TLS is applied in
    /// [`build`](Self::build) so the builder methods are order-independent.
    https: bool,
    announce_pending_signature: bool,
    retry_rate_limits: bool,
}

impl ClientBuilder {
    /// Create a new builder with default settings.
    pub fn new() -> Self {
        let default_endpoint =
            Endpoint::from_static("http://127.0.0.1:8472").timeout(Duration::from_secs(30));
        Self {
            endpoint: default_endpoint,
            timeout: Duration::from_secs(30),
            auth_token: None,
            insecure: false,
            https: false,
            announce_pending_signature: false,
            retry_rate_limits: false,
        }
    }

    /// Skip TLS certificate verification for HTTPS endpoints.
    ///
    /// When enabled, the server's certificate is accepted without validation.
    /// This is required to reach nodes that present a self-signed or otherwise
    /// non-publicly-trusted certificate (e.g. a validator's envoy reached
    /// directly by IP rather than through the load balancer). It disables peer
    /// authentication and exposes the connection to man-in-the-middle attacks,
    /// so only use it against endpoints you trust by other means.
    ///
    /// Has no effect on plaintext (`http://`) endpoints. Order-independent with
    /// respect to the other builder methods — TLS is configured in
    /// [`build`](Self::build).
    pub fn insecure(mut self, insecure: bool) -> Self {
        self.insecure = insecure;
        self
    }

    /// Set the HTTP (gRPC) endpoint.
    ///
    /// TLS for `https://` endpoints is configured later, in [`build`](Self::build),
    /// so this may be called before or after [`insecure`](Self::insecure).
    pub fn http_endpoint(mut self, url: url::Url) -> Self {
        let endpoint = Endpoint::from_shared(url.to_string())
            .expect("invalid gRPC endpoint URL provided to ClientBuilder")
            .timeout(self.timeout);

        self.https = url.scheme() == "https";
        self.endpoint = endpoint;
        self
    }

    /// Set the request timeout.
    pub fn timeout(mut self, timeout: Duration) -> Self {
        self.timeout = timeout;
        self.endpoint = self.endpoint.clone().timeout(timeout);
        self
    }

    /// Set the optional authorization token.
    pub fn auth_token(mut self, token: Option<String>) -> Self {
        self.auth_token = token;
        self
    }

    /// Enable printing the transaction signature to stderr just before a
    /// transaction is sent (see [`Client::execute_transaction`]). Off by
    /// default so library consumers are unaffected; the CLI opts in.
    pub fn announce_pending_signature(mut self, enabled: bool) -> Self {
        self.announce_pending_signature = enabled;
        self
    }

    /// Retry calls the node or its edge refused for a rate limit. Off by
    /// default: a refusal is returned at once, so a caller without an API key
    /// sees the hint to create one right away, and no consumer adds load to a
    /// saturated edge unless it asks to.
    ///
    /// When on, reads, state proofs and batch sends back off and retry up to
    /// 6 times (0.5 s doubling to 8 s), a send or send-and-track open is
    /// resent with the same signed bytes up to twice, and the transaction
    /// pollers keep polling through refusals until their deadline. A wait the
    /// edge asks for past 8 s, or past the call's deadline, returns the
    /// refusal instead.
    pub fn retry_rate_limits(mut self, enabled: bool) -> Self {
        self.retry_rate_limits = enabled;
        self
    }

    /// Build the client.
    pub fn build(self) -> Result<Client> {
        // Configure TLS here (not in `http_endpoint`) so `insecure` takes effect
        // regardless of the order in which the builder methods were called.
        let mut endpoint = self.endpoint;
        if self.https {
            endpoint = if self.insecure {
                // Replace the default WebPKI verifier with one that accepts any
                // certificate. See `ClientBuilder::insecure`.
                endpoint
                    .tls_config_with_verifier(
                        ClientTlsConfig::new(),
                        Arc::new(danger::NoCertVerifier),
                    )
                    .map_err(|e| {
                        ClientError::Validation(format!("failed to configure insecure TLS: {}", e))
                    })?
            } else {
                endpoint
                    .tls_config(ClientTlsConfig::new().with_enabled_roots())
                    .map_err(|e| {
                        ClientError::Validation(format!("failed to configure TLS: {}", e))
                    })?
            };
        }

        let channel = endpoint.connect_lazy();

        let auth_header =
            match self.auth_token {
                Some(token) => {
                    let header_value = format!("Bearer {}", token);
                    Some(MetadataValue::try_from(header_value).map_err(|e| {
                        ClientError::Validation(format!("invalid auth token: {}", e))
                    })?)
                }
                None => None,
            };

        Ok(Client {
            channel,
            timeout: self.timeout,
            auth_header,
            announce_pending_signature: self.announce_pending_signature,
            retry_rate_limits: self.retry_rate_limits,
        })
    }
}

impl Default for ClientBuilder {
    fn default() -> Self {
        Self::new()
    }
}

/// TLS verifier used only when [`ClientBuilder::insecure`] is enabled.
mod danger {
    use tokio_rustls::rustls::{
        DigitallySignedStruct, Error as TlsError, SignatureScheme,
        client::danger::{HandshakeSignatureValid, ServerCertVerified, ServerCertVerifier},
        pki_types::{CertificateDer, ServerName, UnixTime},
    };

    /// A [`ServerCertVerifier`] that accepts any server certificate without
    /// validation. Installed in place of the default WebPKI verifier when the
    /// client is built with `insecure(true)`. This intentionally disables peer
    /// authentication — never use it against an untrusted network.
    #[derive(Debug)]
    pub(super) struct NoCertVerifier;

    impl ServerCertVerifier for NoCertVerifier {
        fn verify_server_cert(
            &self,
            _end_entity: &CertificateDer<'_>,
            _intermediates: &[CertificateDer<'_>],
            _server_name: &ServerName<'_>,
            _ocsp_response: &[u8],
            _now: UnixTime,
        ) -> Result<ServerCertVerified, TlsError> {
            Ok(ServerCertVerified::assertion())
        }

        fn verify_tls12_signature(
            &self,
            _message: &[u8],
            _cert: &CertificateDer<'_>,
            _dss: &DigitallySignedStruct,
        ) -> Result<HandshakeSignatureValid, TlsError> {
            Ok(HandshakeSignatureValid::assertion())
        }

        fn verify_tls13_signature(
            &self,
            _message: &[u8],
            _cert: &CertificateDer<'_>,
            _dss: &DigitallySignedStruct,
        ) -> Result<HandshakeSignatureValid, TlsError> {
            Ok(HandshakeSignatureValid::assertion())
        }

        fn supported_verify_schemes(&self) -> Vec<SignatureScheme> {
            // Mirror the schemes rustls' own WebPKI verifier advertises;
            // deprecated SHA-1 schemes are intentionally omitted.
            vec![
                SignatureScheme::RSA_PKCS1_SHA256,
                SignatureScheme::ECDSA_NISTP256_SHA256,
                SignatureScheme::RSA_PKCS1_SHA384,
                SignatureScheme::ECDSA_NISTP384_SHA384,
                SignatureScheme::RSA_PKCS1_SHA512,
                SignatureScheme::ECDSA_NISTP521_SHA512,
                SignatureScheme::RSA_PSS_SHA256,
                SignatureScheme::RSA_PSS_SHA384,
                SignatureScheme::RSA_PSS_SHA512,
                SignatureScheme::ED25519,
                SignatureScheme::ED448,
            ]
        }
    }
}

/// High-level gRPC client for the Thru blockchain.
pub struct Client {
    channel: Channel,
    timeout: Duration,
    auth_header: Option<MetadataValue<tonic::metadata::Ascii>>,
    announce_pending_signature: bool,
    retry_rate_limits: bool,
}

impl Client {
    /// Start building a new client.
    pub fn builder() -> ClientBuilder {
        ClientBuilder::new()
    }

    /// Get full account information for a given public key.
    ///
    /// # Arguments
    /// * `pubkey` - The public key of the account
    /// * `view` - Account view type (defaults to Full if None)
    /// * `version_context` - Version context for the query (defaults to CurrentOrHistorical if None)
    pub async fn get_account_info(
        &self,
        pubkey: &Pubkey,
        view: Option<AccountView>,
        version_context: Option<VersionContext>,
    ) -> Result<Option<Account>> {
        let client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let pubkey_bytes = pubkey_bytes(pubkey)?;

        let view_value = view.unwrap_or(AccountView::Full);
        let version_ctx = version_context.unwrap_or(VersionContext::CurrentOrHistorical);

        let request = servicesv1::GetAccountRequest {
            address: Some(commonv1::Pubkey {
                value: pubkey_bytes.to_vec(),
            }),
            view: Some(view_value.to_proto() as i32),
            version_context: Some(version_ctx.to_proto()),
            data_slice: None,
        };

        let result = self
            .with_rate_limit_retry(self.rate_limit_retries(RATE_LIMIT_RETRIES), || {
                let request = self.request(request.clone(), self.timeout);
                let mut client = client.clone();
                async move { client.get_account(request).await }
            })
            .await;
        match result {
            Ok(account) => Ok(Some(Account::from_proto(account)?)),
            Err(status) if status.code() == tonic::Code::NotFound => Ok(None),
            Err(status) => Err(ClientError::from(status)),
        }
    }

    /// Get the balance for a given public key.
    pub async fn get_balance(&self, pubkey: &Pubkey) -> Result<u64> {
        match self.get_account_info(pubkey, None, None).await? {
            Some(account) => Ok(account.balance),
            None => Err(ClientError::AccountNotFound(pubkey.to_string())),
        }
    }

    /// Get account information at a specific slot.
    ///
    /// This queries historical account state from the ClickHouse database.
    /// Returns the account state as it was at the beginning of the specified slot.
    ///
    /// A node refuses a slot above its durable cursor with FAILED_PRECONDITION
    /// until it commits that slot, so a read near the head retries briefly.
    pub async fn get_account_at_slot(&self, pubkey: &Pubkey, slot: u64) -> Result<Option<Account>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024)
            .max_encoding_message_size(128 * 1024 * 1024);
        let pubkey_bytes = pubkey_bytes(pubkey)?;

        let request = servicesv1::GetAccountRequest {
            address: Some(commonv1::Pubkey {
                value: pubkey_bytes.to_vec(),
            }),
            view: Some(corev1::AccountView::Full as i32),
            version_context: Some(slot_version_context(slot)),
            data_slice: None,
        };

        let mut retries = 0;
        loop {
            let mut grpc_request = Request::new(request.clone());
            self.apply_metadata(&mut grpc_request);
            grpc_request.set_timeout(self.timeout);

            match client.get_account(grpc_request).await {
                Ok(response) => {
                    let account = response.into_inner();
                    return Ok(Some(Account::from_proto(account)?));
                }
                Err(status) if status.code() == tonic::Code::NotFound => return Ok(None),
                Err(status)
                    if status.code() == tonic::Code::FailedPrecondition
                        && retries < PINNED_READ_RETRIES =>
                {
                    retries += 1;
                    time::sleep(POLL_INTERVAL).await;
                }
                Err(status) => return Err(ClientError::from(status)),
            }
        }
    }

    /// Get version information from the node.
    pub async fn get_version(&self) -> Result<HashMap<String, String>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let mut request = Request::new(servicesv1::GetVersionRequest {});
        self.apply_metadata(&mut request);
        request.set_timeout(self.timeout);

        let response = client.get_version(request).await?;
        Ok(response.into_inner().versions)
    }

    /// Get chain information including chain ID.
    pub async fn get_chain_info(&self) -> Result<ChainInfo> {
        let client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let message = self
            .with_rate_limit_retry(self.rate_limit_retries(RATE_LIMIT_RETRIES), || {
                let request = self.request(servicesv1::GetChainInfoRequest {}, self.timeout);
                let mut client = client.clone();
                async move { client.get_chain_info(request).await }
            })
            .await?;
        Ok(ChainInfo {
            chain_id: message.chain_id as u16,
            min_lock_time: message.min_lock_time,
        })
    }

    /// Get health information from the node.
    pub async fn get_health(&self) -> Result<HealthCheckResponse> {
        let mut client = HealthClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let mut request = Request::new(HealthCheckRequest {
            service: String::new(),
        });
        self.apply_metadata(&mut request);
        request.set_timeout(self.timeout);

        let response = client.check(request).await?;
        Ok(response.into_inner())
    }

    /// Get the current block heights.
    pub async fn get_block_height(&self) -> Result<BlockHeight> {
        let client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let message = self
            .with_rate_limit_retry(self.rate_limit_retries(RATE_LIMIT_RETRIES), || {
                let request = self.request(servicesv1::GetHeightRequest {}, self.timeout);
                let mut client = client.clone();
                async move { client.get_height(request).await }
            })
            .await?;
        Ok(BlockHeight {
            finalized_height: message.finalized,
            executed_height: message.locally_executed,
            locally_executed_height: message.locally_executed,
            cluster_executed_height: message.cluster_executed,
        })
    }

    /// List transactions that involve the specified account.
    pub async fn list_transactions_for_account(
        &self,
        account: &Pubkey,
        page_size: Option<u32>,
        page_token: Option<String>,
    ) -> Result<AccountTransactionsPage> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let pubkey_bytes = pubkey_bytes(account)?;

        let has_token = page_token
            .as_ref()
            .map(|token| !token.is_empty())
            .unwrap_or(false);
        let page = if page_size.is_some() || has_token {
            Some(commonv1::PageRequest {
                page_size: Some(page_size.unwrap_or(0)),
                page_token: Some(page_token.unwrap_or_default()),
                order_by: Some(String::new()),
            })
        } else {
            None
        };

        let request = servicesv1::ListTransactionsForAccountRequest {
            account: Some(commonv1::Pubkey {
                value: pubkey_bytes.to_vec(),
            }),
            page,
            filter: None,
        };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.list_transactions_for_account(grpc_request).await?;
        let message = response.into_inner();

        let mut signatures = Vec::with_capacity(message.transactions.len());
        for txn in message.transactions {
            if let Some(sig) = txn.signature {
                let sig_bytes =
                    array_from_vec::<64>(sig.value, "signature").map_err(ClientError::Rpc)?;
                signatures.push(signature_from_bytes(&sig_bytes)?);
            }
        }

        let next_page_token = message
            .page
            .and_then(|page| page.next_page_token.filter(|token| !token.is_empty()));

        Ok(AccountTransactionsPage {
            signatures,
            next_page_token,
        })
    }

    /// Lists live accounts owned by `owner`, following pagination until done
    /// or `limit` accounts have been collected.
    ///
    /// Equivalent to [`Client::list_accounts_by_owner_in_state`] with
    /// [`AccountStateFilter::Live`]: compressed accounts are not included.
    pub async fn list_accounts_by_owner(
        &self,
        owner: &Pubkey,
        limit: Option<usize>,
    ) -> Result<Vec<ListedAccount>> {
        self.list_accounts_by_owner_in_state(owner, AccountStateFilter::Live, limit)
            .await
    }

    /// Lists accounts owned by `owner` in the selected account `state`,
    /// following pagination until done or `limit` accounts have been collected.
    ///
    /// Uses `QueryService.ListAccounts` with the CEL filter
    /// `account.meta.owner.value == params.owner_bytes`. The node's listing
    /// returns metadata only, so each account with a non-empty body is then
    /// read with `GetAccount` to fill [`ListedAccount::data`]. An account
    /// deleted between the listing and that read is omitted. Results are
    /// ordered by address.
    ///
    /// Including compressed accounts (`Compressed`/`All`) scans the archive
    /// and a node may refuse it with "account listing database budget
    /// exceeded"; that error is returned, not retried. Rate limiting and
    /// transient listing-capacity refusals are retried with exponential
    /// backoff a bounded number of times.
    pub async fn list_accounts_by_owner_in_state(
        &self,
        owner: &Pubkey,
        state: AccountStateFilter,
        limit: Option<usize>,
    ) -> Result<Vec<ListedAccount>> {
        let listed = self
            .list_account_protos_by_owner(owner, state, limit)
            .await?;
        let mut accounts = Vec::with_capacity(listed.len());
        for proto in listed {
            let address = proto_pubkey(proto.address.as_ref(), "account address")?;
            let has_data = proto.data.as_ref().is_some_and(|data| data.data.is_some());
            let data_size = proto.meta.as_ref().map_or(0, |meta| meta.data_size);
            let proto = if has_data || data_size == 0 {
                proto
            } else {
                match self.get_account_proto(&address).await? {
                    Some(full) => full,
                    None => continue,
                }
            };
            accounts.push(ListedAccount::from_proto(address, proto)?);
        }
        Ok(accounts)
    }

    /// Page through `ListAccounts` for accounts owned by `owner`, returning the
    /// raw protos (metadata, plus data only if the node chose to include it).
    async fn list_account_protos_by_owner(
        &self,
        owner: &Pubkey,
        state: AccountStateFilter,
        limit: Option<usize>,
    ) -> Result<Vec<corev1::Account>> {
        let client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let owner_bytes = pubkey_bytes(owner)?;

        let mut accounts = Vec::new();
        let mut page_token: Option<String> = None;
        loop {
            let remaining = limit.map(|limit| limit.saturating_sub(accounts.len()));
            if remaining == Some(0) {
                break;
            }
            let request =
                list_accounts_by_owner_request(&owner_bytes, state, remaining, page_token);
            let message = self
                .with_rate_limit_retry(RATE_LIMIT_RETRIES, || {
                    let request = self.request(request.clone(), self.timeout);
                    let mut client = client.clone();
                    async move { client.list_accounts(request).await }
                })
                .await?;

            accounts.extend(message.accounts);
            if let Some(limit) = limit {
                accounts.truncate(limit);
            }

            page_token = message
                .page
                .and_then(|page| page.next_page_token.filter(|token| !token.is_empty()));
            if page_token.is_none() {
                break;
            }
        }
        Ok(accounts)
    }

    /// Fetch a full account (metadata and data) as a raw proto, `None` when the
    /// account does not exist.
    async fn get_account_proto(&self, pubkey: &Pubkey) -> Result<Option<corev1::Account>> {
        let client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let request = servicesv1::GetAccountRequest {
            address: Some(commonv1::Pubkey {
                value: pubkey_bytes(pubkey)?.to_vec(),
            }),
            view: Some(corev1::AccountView::Full as i32),
            version_context: Some(current_or_historical_version_context()),
            data_slice: None,
        };
        let result = self
            .with_rate_limit_retry(RATE_LIMIT_RETRIES, || {
                let request = self.request(request.clone(), self.timeout);
                let mut client = client.clone();
                async move { client.get_account(request).await }
            })
            .await;
        match result {
            Ok(account) => Ok(Some(account)),
            Err(status) if status.code() == tonic::Code::NotFound => Ok(None),
            Err(status) => Err(ClientError::Rpc(status.to_string())),
        }
    }

    /// `retries` when [`ClientBuilder::retry_rate_limits`] is on, else 0.
    fn rate_limit_retries(&self, retries: u32) -> u32 {
        if self.retry_rate_limits { retries } else { 0 }
    }

    /// Run a unary call, retrying with exponential backoff while the node or
    /// its edge reports rate limiting. A refused call was not executed, so
    /// this is safe for sends too.
    async fn with_rate_limit_retry<T, F, Fut>(
        &self,
        max_retries: u32,
        call: F,
    ) -> std::result::Result<T, tonic::Status>
    where
        F: FnMut() -> Fut,
        Fut: std::future::Future<Output = std::result::Result<tonic::Response<T>, tonic::Status>>,
    {
        self.with_rate_limit_retry_until(max_retries, Instant::now() + self.timeout, call)
            .await
    }

    /// As [`with_rate_limit_retry`](Self::with_rate_limit_retry), but no wait
    /// ends past `deadline`: a refusal whose wait would is returned as is.
    async fn with_rate_limit_retry_until<T, F, Fut>(
        &self,
        max_retries: u32,
        deadline: Instant,
        mut call: F,
    ) -> std::result::Result<T, tonic::Status>
    where
        F: FnMut() -> Fut,
        Fut: std::future::Future<Output = std::result::Result<tonic::Response<T>, tonic::Status>>,
    {
        let mut backoff = RATE_LIMIT_INITIAL_BACKOFF;
        let mut retries = 0;
        loop {
            let status = match call().await {
                Ok(response) => return Ok(response.into_inner()),
                Err(status) => status,
            };
            if !is_rate_limited(&status) || retries >= max_retries {
                return Err(status);
            }
            let Some(wait) = rate_limit_wait(&status, backoff, Instant::now(), deadline) else {
                return Err(status);
            };
            retries += 1;
            time::sleep(wait).await;
            backoff = (backoff * 2).min(RATE_LIMIT_MAX_BACKOFF);
        }
    }

    /// Get transaction details by signature.
    pub async fn get_transaction(
        &self,
        signature: &Signature,
        timeout: Duration,
        max_attempts: u32,
    ) -> Result<Option<TransactionDetails>> {
        let signature_bytes = signature
            .to_bytes()
            .map_err(|e| ClientError::Validation(format!("Invalid signature: {}", e)))?;

        let transaction_proto = self
            .fetch_transaction_details(&signature_bytes, timeout, max_attempts)
            .await?;

        match transaction_proto {
            Some(proto) => Self::parse_transaction_proto(proto, signature),
            None => Ok(None),
        }
    }

    /// Read the actual execution result, without treating a missing result as success.
    /// NotFound returns None; transport and server errors remain errors.
    pub async fn get_transaction_execution(
        &self,
        signature: &Signature,
    ) -> Result<Option<corev1::TransactionExecutionResult>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024);
        let bytes = signature
            .to_bytes()
            .map_err(|e| ClientError::Validation(e.to_string()))?;
        let mut request = Request::new(servicesv1::GetTransactionRequest {
            signature: Some(commonv1::Signature {
                value: bytes.to_vec(),
            }),
            view: Some(corev1::TransactionView::Full as i32),
            version_context: Some(current_version_context()),
            min_consensus: Some(commonv1::ConsensusStatus::Included as i32),
        });
        self.apply_metadata(&mut request);
        request.set_timeout(self.timeout);
        match client.get_transaction(request).await {
            Ok(response) => Ok(response.into_inner().execution_result),
            Err(status) if status.code() == tonic::Code::NotFound => Ok(None),
            Err(status) => Err(status.into()),
        }
    }

    /// Parse a Transaction proto into TransactionDetails.
    fn parse_transaction_proto(
        transaction_proto: corev1::Transaction,
        signature: &Signature,
    ) -> Result<Option<TransactionDetails>> {
        let header = transaction_proto
            .header
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("transaction missing header".into()))?;

        let fee_payer_sig_bytes = header
            .fee_payer_signature
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("header missing fee_payer_signature".into()))?
            .value
            .clone();
        let fee_payer_signature = signature_from_bytes(
            &array_from_vec::<64>(fee_payer_sig_bytes, "fee_payer_signature")
                .map_err(ClientError::Validation)?,
        )?;

        let fee_payer_pubkey_bytes = header
            .fee_payer_pubkey
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("header missing fee_payer_pubkey".into()))?
            .value
            .clone();
        let fee_payer_pubkey = Pubkey::from_bytes(
            &array_from_vec::<32>(fee_payer_pubkey_bytes, "fee_payer_pubkey")
                .map_err(ClientError::Validation)?,
        );

        let program_pubkey_bytes = header
            .program_pubkey
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("header missing program_pubkey".into()))?
            .value
            .clone();
        let program_pubkey = Pubkey::from_bytes(
            &array_from_vec::<32>(program_pubkey_bytes, "program_pubkey")
                .map_err(ClientError::Validation)?,
        );

        let transaction_slot = transaction_proto.slot.unwrap_or(0);
        let execution_proto = transaction_proto.execution_result.clone();
        let execution = execution_proto.unwrap_or_default();

        let execution_result = execution.execution_result;
        let vm_error = execution.vm_error as i32;
        let user_error_code = execution.user_error_code;
        let fee_payer_expected_nonce = execution.fee_payer_expected_nonce;

        let rw_accounts = execution
            .readwrite_accounts
            .iter()
            .map(|pk| {
                let bytes =
                    array_from_vec::<32>(pk.value.clone(), "readwrite account").map_err(|e| {
                        ClientError::Validation(format!("invalid readwrite account pubkey: {}", e))
                    })?;
                Ok(Pubkey::from_bytes(&bytes))
            })
            .collect::<Result<Vec<_>>>()?;

        let ro_accounts = execution
            .readonly_accounts
            .iter()
            .map(|pk| {
                let bytes =
                    array_from_vec::<32>(pk.value.clone(), "readonly account").map_err(|e| {
                        ClientError::Validation(format!("invalid readonly account pubkey: {}", e))
                    })?;
                Ok(Pubkey::from_bytes(&bytes))
            })
            .collect::<Result<Vec<_>>>()?;

        let events = execution
            .events
            .into_iter()
            .map(|event| {
                let program = event
                    .program
                    .and_then(|pk| array_from_vec::<32>(pk.value, "event program").ok())
                    .map(|bytes| Pubkey::from_bytes(&bytes));
                Event {
                    call_idx: event.call_idx,
                    program_idx: event.program_idx,
                    data: event.payload,
                    event_id: if event.event_id.is_empty() {
                        None
                    } else {
                        Some(event.event_id)
                    },
                    program,
                }
            })
            .collect::<Vec<_>>();

        Ok(Some(TransactionDetails {
            compute_units_consumed: execution.consumed_compute_units as u64,
            memory_units_consumed: execution.consumed_memory_units,
            state_units_consumed: execution.consumed_state_units as u64,
            events_cnt: if execution.events_count != 0 {
                execution.events_count
            } else {
                events.len() as u32
            },
            events_sz: execution.events_size,
            execution_result,
            pages_used: execution.pages_used,
            user_error_code,
            vm_error,
            fee_payer_expected_nonce,
            rw_accounts,
            ro_accounts,
            events,
            fee_payer_signature,
            version: header.version,
            flags: header.flags,
            readwrite_accounts_count: header.readwrite_accounts_count,
            readonly_accounts_count: header.readonly_accounts_count,
            instruction_data_size: header.instruction_data_size,
            requested_compute_units: header.requested_compute_units,
            requested_state_units: header.requested_state_units,
            requested_memory_units: header.requested_memory_units,
            expiry_after: header.expiry_after,
            fee: header.fee,
            nonce: header.nonce,
            start_slot: header.start_slot,
            fee_payer_pubkey,
            program_pubkey,
            signature: signature.clone(),
            body: transaction_proto.body,
            slot: transaction_slot,
            block_offset: transaction_proto.block_offset,
            proof_slot: transaction_slot,
        }))
    }

    /// Poll for a transaction that was just sent until it is fetched.
    /// Polls twice per second (every 500ms) until the transaction is found or timeout is reached.
    pub async fn track_transaction_polling(
        &self,
        signature: &[u8; 64],
        timeout: Duration,
    ) -> Result<TransactionDetails> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let deadline = Instant::now() + timeout;
        let mut last_refusal = None;

        loop {
            if Instant::now() >= deadline {
                /* Refused until the deadline is not "not found". */
                return Err(last_refusal.map(ClientError::from).unwrap_or_else(|| {
                    ClientError::TransactionVerification(
                        "Transaction not found within timeout".to_string(),
                    )
                }));
            }

            let request = servicesv1::GetTransactionRequest {
                signature: Some(commonv1::Signature {
                    value: signature.to_vec(),
                }),
                view: Some(corev1::TransactionView::Full as i32),
                version_context: Some(current_version_context()),
                min_consensus: Some(commonv1::ConsensusStatus::Included as i32),
            };

            let mut grpc_request = Request::new(request);
            self.apply_metadata(&mut grpc_request);
            grpc_request.set_timeout(self.timeout);

            match client.get_transaction(grpc_request).await {
                Ok(response) => {
                    last_refusal = None;
                    let transaction_proto = response.into_inner();
                    if transaction_proto.slot.unwrap_or(0) != 0 {
                        return self
                            .transaction_proto_to_details(transaction_proto, signature)
                            .await;
                    }
                }
                Err(status) => {
                    if !is_retryable_poll(&status, self.retry_rate_limits) {
                        return Err(ClientError::from(status));
                    }
                    last_refusal = is_rate_limited(&status).then_some(status);
                }
            }

            let wait = last_refusal.as_ref().map_or(POLL_INTERVAL, |status| {
                POLL_INTERVAL.max(retry_after(status).min(RATE_LIMIT_MAX_BACKOFF))
            });
            time::sleep(wait.min(deadline.saturating_duration_since(Instant::now()))).await;
        }
    }

    /// Print the pending transaction signature to stderr before submission,
    /// when enabled via [`ClientBuilder::announce_pending_signature`].
    ///
    /// The fee-payer signature is the trailing 64 bytes of the signed wire
    /// transaction (`Transaction::to_wire`), so it is known locally before the
    /// network is contacted. It is written to stderr (never the stdout payload),
    /// so it is safe in `--json` mode; the CLI leaves the flag off in
    /// `--json`/`--quiet` modes so it cannot interfere with machine-readable
    /// consumers that merge streams.
    fn print_pending_signature(&self, transaction: &[u8]) {
        if !self.announce_pending_signature || transaction.len() < TN_TXN_SIGNATURE_SZ {
            return;
        }
        let mut signature = [0u8; TN_TXN_SIGNATURE_SZ];
        signature.copy_from_slice(&transaction[transaction.len() - TN_TXN_SIGNATURE_SZ..]);
        eprintln!(
            "Submitting transaction: {}",
            tn_signature_to_string(&signature)
        );
    }

    /// Submit a transaction and wait for execution or timeout.
    /// Uses server-side streaming, then polls for full transaction details.
    /// If that lookup fails, [`ClientError::TransactionDetailsUnavailable`]
    /// retains the signature and streamed outcome, including execution failures.
    pub async fn execute_transaction(
        &self,
        transaction: &[u8],
        timeout: Duration,
    ) -> Result<TransactionDetails> {
        let start = Instant::now();
        self.print_pending_signature(transaction);
        let signature_bytes = transaction_signature_from_wire(transaction)?;
        let track_resp = match self.send_and_track_transaction(transaction, timeout).await {
            Ok(track_resp) => track_resp,
            Err(err)
                if is_track_transaction_timeout(&err)
                    || is_possibly_submitted_tracking_error(&err) =>
            {
                let fallback_budget =
                    Duration::from_secs(60).max(timeout.saturating_sub(start.elapsed()));
                return self
                    .track_transaction_polling(&signature_bytes, fallback_budget)
                    .await;
            }
            Err(err) => return Err(err),
        };

        let details = async {
            let remaining = timeout
                .saturating_sub(start.elapsed())
                .saturating_sub(Duration::from_millis(100));
            let transaction_proto = self
                .fetch_transaction_details(&signature_bytes, remaining, 3)
                .await?
                .ok_or_else(|| {
                    ClientError::TransactionVerification(
                        "Transaction not found in query within timeout".to_string(),
                    )
                })?;
            let mut details = self
                .transaction_proto_to_details(transaction_proto, &signature_bytes)
                .await?;
            /* Nonce rejects persist no expected-nonce column in ClickHouse;
            the streamed value is authoritative (UNTO-2619). */
            if details.fee_payer_expected_nonce.is_none() {
                details.fee_payer_expected_nonce = track_resp
                    .execution_result
                    .as_ref()
                    .and_then(|exec| exec.fee_payer_expected_nonce);
            }
            Ok(details)
        }
        .await;

        details.map_err(|source| ClientError::TransactionDetailsUnavailable {
            signature: tn_signature_to_string(&signature_bytes),
            outcome: Box::new(track_resp),
            source: Box::new(source),
        })
    }

    async fn send_and_track_transaction(
        &self,
        transaction: &[u8],
        timeout: Duration,
    ) -> Result<servicesv1::SendAndTrackTxnResponse> {
        let client = CommandServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let request = servicesv1::SendAndTrackTxnRequest {
            transaction: transaction.to_vec(),
            timeout: Some(ProstDuration {
                seconds: timeout.as_secs() as i64,
                nanos: timeout.subsec_nanos() as i32,
            }),
            /* Unset: the server closes at the first execution result, which
            carries its own consensus level (usually INCLUDED). */
            min_consensus: None,
        };

        /* One deadline covers the rate-limit retries and the stream, so a
        retried open does not extend the caller's timeout. */
        let deadline = Instant::now() + timeout;
        let mut stream = self
            .with_rate_limit_retry_until(
                self.rate_limit_retries(RATE_LIMIT_SEND_RETRIES),
                deadline,
                || {
                    let request = self.request(request.clone(), self.timeout + timeout);
                    let mut client = client.clone();
                    async move { client.send_and_track_txn(request).await }
                },
            )
            .await?;

        while Instant::now() < deadline {
            let remaining = deadline.saturating_duration_since(Instant::now());
            let next = time::timeout(remaining, stream.message()).await;

            match next {
                Ok(Ok(Some(message))) => {
                    /* Complete on any execution result, success or failure. The
                    result's level (usually INCLUDED) says nothing about whether
                    it is final; a status without a result is not completion. */
                    if message.execution_result.is_some() {
                        return Ok(message);
                    }
                }
                Ok(Ok(None)) => break,
                Ok(Err(status)) => return Err(ClientError::from(status)),
                Err(_) => break,
            }
        }

        Err(ClientError::TransactionVerification(
            "Transaction confirmation timed out".to_string(),
        ))
    }

    /// Generate a state proof using the gRPC service.
    pub async fn make_state_proof(
        &self,
        account_pubkey: &Pubkey,
        config: &MakeStateProofConfig,
    ) -> Result<Vec<u8>> {
        let client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let pubkey_bytes = pubkey_bytes(account_pubkey)?;
        let proof_type = match config.proof_type {
            ProofType::Creating => corev1::StateProofType::Creating,
            ProofType::Updating => corev1::StateProofType::Updating,
            ProofType::Existing => corev1::StateProofType::Existing,
        } as i32;

        let request = servicesv1::GenerateStateProofRequest {
            request: Some(corev1::StateProofRequest {
                address: Some(commonv1::Pubkey {
                    value: pubkey_bytes.to_vec(),
                }),
                proof_type,
                target_slot: Some(config.slot.unwrap_or(0)),
            }),
        };

        let response = self
            .with_rate_limit_retry(self.rate_limit_retries(RATE_LIMIT_RETRIES), || {
                let request = self.request(request.clone(), self.timeout);
                let mut client = client.clone();
                async move { client.generate_state_proof(request).await }
            })
            .await?;
        let proof_message = response.proof.ok_or_else(|| {
            ClientError::TransactionSubmission("empty state proof response".into())
        })?;

        Ok(proof_message.proof)
    }

    /// Prepare account decompression by fetching raw account bytes and a state proof.
    pub async fn prepare_account_decompression(
        &self,
        account_pubkey: &Pubkey,
    ) -> Result<PrepareAccountDecompressionResponse> {
        let raw_account = self.get_raw_account(account_pubkey).await?;
        let mut account_data = raw_account.raw_meta.clone();
        if let Some(ref raw_data) = raw_account.raw_data {
            account_data.extend_from_slice(raw_data);
        }

        if account_data.is_empty() {
            return Err(ClientError::Validation(format!(
                "Account {} has no data to decompress",
                account_pubkey
            )));
        }

        let state_proof_bytes = self
            .make_state_proof(
                account_pubkey,
                &MakeStateProofConfig {
                    proof_type: ProofType::Existing,
                    slot: None,
                },
            )
            .await?;

        let account_data_b64 = general_purpose::STANDARD.encode(account_data);
        let state_proof_b64 = general_purpose::STANDARD.encode(&state_proof_bytes);

        Ok(PrepareAccountDecompressionResponse {
            account_data: account_data_b64,
            state_proof: state_proof_b64,
        })
    }

    /// Get up to 257 state roots ending at the specified slot.
    ///
    /// Returns state roots for transaction replay and state proof verification.
    /// If slot is not specified, returns state roots ending at the latest available slot.
    /// Returns state roots in ascending slot order, from (slot - 256) to slot (inclusive).
    pub async fn get_state_roots(&self, slot: Option<u64>) -> Result<Vec<StateRootEntry>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024)
            .max_encoding_message_size(128 * 1024 * 1024);

        let request = servicesv1::GetStateRootsRequest { slot };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.get_state_roots(grpc_request).await?;
        let state_roots = response
            .into_inner()
            .state_roots
            .into_iter()
            .map(|entry| StateRootEntry {
                slot: entry.slot,
                state_root: entry.state_root,
            })
            .collect();

        Ok(state_roots)
    }

    /// Get active state hashes for a range of slots.
    ///
    /// Returns active state hashes (SHA256 of accumulated LTHash and state root).
    /// Unlike state roots (zero for the first 512 slots), active state hashes are
    /// meaningful from slot 1.
    pub async fn get_state_hashes(
        &self,
        start_slot: Option<u64>,
        end_slot: Option<u64>,
    ) -> Result<Vec<StateHashEntry>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024)
            .max_encoding_message_size(128 * 1024 * 1024);

        let request = servicesv1::GetActiveStateHashesRequest {
            end_slot,
            start_slot,
        };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.get_active_state_hashes(grpc_request).await?;
        let hashes = response
            .into_inner()
            .active_state_hashes
            .into_iter()
            .map(|entry| StateHashEntry {
                slot: entry.slot,
                state_hash: entry.active_state_hash,
            })
            .collect();

        Ok(hashes)
    }

    /// Get slot-level metrics for a specific slot.
    ///
    /// Returns metrics including global state counters and distributed (absent-producer + claimed) fees for the specified slot.
    pub async fn get_slot_metrics(&self, slot: u64) -> Result<SlotMetrics> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024)
            .max_encoding_message_size(128 * 1024 * 1024);

        let request = servicesv1::GetSlotMetricsRequest { slot };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.get_slot_metrics(grpc_request).await?;
        let metrics = response.into_inner();

        Ok(SlotMetrics::from_proto(metrics))
    }

    /// List slot-level metrics for a range of slots.
    ///
    /// Returns metrics for slots in the range [start_slot, end_slot].
    /// If end_slot is not specified, only the start_slot metrics are returned.
    pub async fn list_slot_metrics(
        &self,
        start_slot: u64,
        end_slot: Option<u64>,
        limit: Option<u32>,
    ) -> Result<Vec<SlotMetrics>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024)
            .max_encoding_message_size(128 * 1024 * 1024);

        let request = servicesv1::ListSlotMetricsRequest {
            start_slot,
            end_slot,
            limit,
        };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.list_slot_metrics(grpc_request).await?;
        let metrics = response
            .into_inner()
            .metrics
            .into_iter()
            .map(SlotMetrics::from_proto)
            .collect();

        Ok(metrics)
    }

    /// Re-execute a transaction in a simulated environment for debugging.
    pub async fn debug_re_execute(
        &self,
        signature: &[u8; 64],
        include_state_before: bool,
        include_state_after: bool,
        include_account_data: bool,
        include_memory_dump: bool,
    ) -> Result<servicesv1::DebugReExecuteResponse> {
        let mut client = DebugServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024)
            .max_encoding_message_size(128 * 1024 * 1024);

        let request = servicesv1::DebugReExecuteRequest {
            signature: Some(commonv1::Signature {
                value: signature.to_vec(),
            }),
            include_state_before,
            include_state_after,
            include_account_data,
            include_memory_dump,
        };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.debug_re_execute(grpc_request).await?;
        Ok(response.into_inner())
    }

    fn apply_metadata<T>(&self, request: &mut Request<T>) {
        if let Some(header) = &self.auth_header {
            request
                .metadata_mut()
                .insert("authorization", header.clone());
        }
    }

    /// A request for `message` with this client's metadata and `timeout`.
    fn request<T>(&self, message: T, timeout: Duration) -> Request<T> {
        let mut request = Request::new(message);
        self.apply_metadata(&mut request);
        request.set_timeout(timeout);
        request
    }

    pub async fn send_transaction(&self, transaction: &[u8]) -> Result<[u8; 64]> {
        let client = CommandServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let response = self
            .with_rate_limit_retry(self.rate_limit_retries(RATE_LIMIT_SEND_RETRIES), || {
                let request = self.request(
                    servicesv1::SendTransactionRequest {
                        raw_transaction: transaction.to_vec(),
                    },
                    self.timeout,
                );
                let mut client = client.clone();
                async move { client.send_transaction(request).await }
            })
            .await?;
        let signature = response.signature.ok_or_else(|| {
            ClientError::TransactionSubmission("missing signature in response".into())
        })?;
        let signature_bytes =
            array_from_vec(signature.value, "signature").map_err(ClientError::Validation)?;
        Ok(signature_bytes)
    }

    /// Submit many pre-signed transactions in a single request **without**
    /// waiting for confirmation.
    ///
    /// Returns `(signature, accepted)` for each transaction, in the same order
    /// as `transactions`. `accepted` reflects whether the forwarder took the
    /// transaction (via UDS); `num_retries` controls how many times the server
    /// retries UDS acceptance per transaction. Use [`Client::stream_confirmations`]
    /// to observe when the accepted transactions actually land on-chain.
    pub async fn batch_send_transactions(
        &self,
        transactions: &[Vec<u8>],
        num_retries: i32,
    ) -> Result<Vec<([u8; 64], bool)>> {
        let client = CommandServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        /* Full retries: batched writes are re-signed at a fresh slot by the
        caller when they stall, so an expired write is not lost. */
        let response = self
            .with_rate_limit_retry(self.rate_limit_retries(RATE_LIMIT_RETRIES), || {
                let request = self.request(
                    servicesv1::BatchSendTransactionsRequest {
                        raw_transactions: transactions.to_vec(),
                        num_retries,
                    },
                    self.timeout,
                );
                let mut client = client.clone();
                async move { client.batch_send_transactions(request).await }
            })
            .await?;

        let accepted = response.accepted;
        let mut out = Vec::with_capacity(response.signatures.len());
        for (i, sig) in response.signatures.into_iter().enumerate() {
            let sig_bytes =
                array_from_vec::<64>(sig.value, "signature").map_err(ClientError::Validation)?;
            out.push((sig_bytes, accepted.get(i).copied().unwrap_or(false)));
        }
        Ok(out)
    }

    /// Open a live server stream of `INCLUDED` transaction confirmations paid
    /// for by `fee_payer`.
    ///
    /// This lets a caller track many in-flight transactions over a single
    /// connection instead of one tracking stream per transaction. The returned
    /// [`ConfirmationStream`] yields a [`Confirmation`] per matching transaction
    /// as it is included on-chain.
    pub async fn stream_confirmations(&self, fee_payer: &Pubkey) -> Result<ConfirmationStream> {
        let mut client = StreamingServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */

        let fee_payer_bytes = pubkey_bytes(fee_payer)?;
        let mut params = HashMap::new();
        params.insert(
            "fee_payer".to_string(),
            commonv1::FilterParamValue {
                kind: Some(commonv1::filter_param_value::Kind::BytesValue(
                    fee_payer_bytes.to_vec(),
                )),
            },
        );

        let request = servicesv1::StreamTransactionsRequest {
            filter: Some(commonv1::Filter {
                expression: Some(
                    "has(transaction.header.fee_payer_pubkey) && \
                     transaction.header.fee_payer_pubkey.value == params.fee_payer"
                        .to_string(),
                ),
                params,
            }),
            min_consensus: Some(commonv1::ConsensusStatus::Included as i32),
        };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        /* No per-request timeout: this is a long-lived subscription. */

        let stream = client.stream_transactions(grpc_request).await?.into_inner();
        Ok(ConfirmationStream { inner: stream })
    }

    /// Open a live stream of per-slot metrics, optionally carrying the slot's
    /// state commitments.
    ///
    /// The commitments are opt-in on the wire, so a caller that does not need
    /// them pays nothing for them; ask only for what you will read.
    ///
    /// This is a best-effort, live-only feed. One message is published per slot
    /// terminator -- normally an executed block, but also the account-bootstrap
    /// marker the node emits when a PERSISTENCE consumer attaches without a
    /// durable marker, which carries zeroed counters and no commitments.
    /// Subscribing here does not trigger one; it is the indexer's own
    /// connection to the node that does. Publication is ahead of the indexer persisting the slot,
    /// and there is no replay: a reconnect leaves a gap that must be filled
    /// through the query service.
    pub async fn stream_slot_metrics(
        &self,
        include_compressed_state_root: bool,
        include_active_state_hash: bool,
    ) -> Result<SlotMetricsStream> {
        let mut client = StreamingServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */

        let request =
            slot_metrics_request(include_compressed_state_root, include_active_state_hash);

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        /* No per-request timeout: this is a long-lived subscription. */

        let stream = client
            .stream_slot_metrics(grpc_request)
            .await
            .map_err(map_stream_status)?
            .into_inner();
        Ok(SlotMetricsStream { inner: stream })
    }

    async fn fetch_transaction_details(
        &self,
        signature: &[u8; 64],
        timeout: Duration,
        _max_attempts: u32,
    ) -> Result<Option<corev1::Transaction>> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let deadline = Instant::now() + timeout;
        let mut last_refusal = None;

        loop {
            if Instant::now() >= deadline {
                /* Refused until the deadline is not "not found". */
                return last_refusal.map_or(Ok(None), |status| Err(ClientError::from(status)));
            }

            let request = servicesv1::GetTransactionRequest {
                signature: Some(commonv1::Signature {
                    value: signature.to_vec(),
                }),
                view: Some(corev1::TransactionView::Full as i32),
                version_context: Some(current_version_context()),
                min_consensus: Some(commonv1::ConsensusStatus::Included as i32),
            };

            let mut grpc_request = Request::new(request);
            self.apply_metadata(&mut grpc_request);
            grpc_request.set_timeout(self.timeout);

            match client.get_transaction(grpc_request).await {
                Ok(response) => {
                    last_refusal = None;
                    let transaction = response.into_inner();
                    if transaction.slot.unwrap_or(0) != 0 {
                        return Ok(Some(transaction));
                    }
                }

                Err(status) => {
                    if !is_retryable_poll(&status, self.retry_rate_limits) {
                        return Err(ClientError::from(status));
                    }
                    last_refusal = is_rate_limited(&status).then_some(status);
                }
            }

            let wait = last_refusal.as_ref().map_or(POLL_INTERVAL, |status| {
                POLL_INTERVAL.max(retry_after(status).min(RATE_LIMIT_MAX_BACKOFF))
            });
            time::sleep(wait.min(deadline.saturating_duration_since(Instant::now()))).await;
        }
    }

    async fn transaction_proto_to_details(
        &self,
        transaction_proto: corev1::Transaction,
        signature_bytes: &[u8; 64],
    ) -> Result<TransactionDetails> {
        let signature = signature_from_bytes(signature_bytes)?;

        /* Extract header fields */
        let header = transaction_proto
            .header
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("transaction missing header".into()))?;

        let fee_payer_sig_bytes = header
            .fee_payer_signature
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("header missing fee_payer_signature".into()))?
            .value
            .clone();
        let fee_payer_signature = signature_from_bytes(
            &array_from_vec::<64>(fee_payer_sig_bytes, "fee_payer_signature")
                .map_err(ClientError::Validation)?,
        )?;

        let fee_payer_pubkey_bytes = header
            .fee_payer_pubkey
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("header missing fee_payer_pubkey".into()))?
            .value
            .clone();
        let fee_payer_pubkey = Pubkey::from_bytes(
            &array_from_vec::<32>(fee_payer_pubkey_bytes, "fee_payer_pubkey")
                .map_err(ClientError::Validation)?,
        );

        let program_pubkey_bytes = header
            .program_pubkey
            .as_ref()
            .ok_or_else(|| ClientError::Rpc("header missing program_pubkey".into()))?
            .value
            .clone();
        let program_pubkey = Pubkey::from_bytes(
            &array_from_vec::<32>(program_pubkey_bytes, "program_pubkey")
                .map_err(ClientError::Validation)?,
        );

        /* Extract execution result fields */
        let transaction_slot = transaction_proto.slot.unwrap_or(0);
        let execution_proto = transaction_proto.execution_result.clone();
        let execution = execution_proto.unwrap_or_default();

        let execution_result = execution.execution_result;
        let vm_error = execution.vm_error as i32;
        let user_error_code = execution.user_error_code;
        let fee_payer_expected_nonce = execution.fee_payer_expected_nonce;

        let rw_accounts = execution
            .readwrite_accounts
            .iter()
            .map(|pk| {
                let bytes =
                    array_from_vec::<32>(pk.value.clone(), "readwrite account").map_err(|e| {
                        ClientError::Validation(format!("invalid readwrite account pubkey: {}", e))
                    })?;
                Ok(Pubkey::from_bytes(&bytes))
            })
            .collect::<Result<Vec<_>>>()?;

        let ro_accounts = execution
            .readonly_accounts
            .iter()
            .map(|pk| {
                let bytes =
                    array_from_vec::<32>(pk.value.clone(), "readonly account").map_err(|e| {
                        ClientError::Validation(format!("invalid readonly account pubkey: {}", e))
                    })?;
                Ok(Pubkey::from_bytes(&bytes))
            })
            .collect::<Result<Vec<_>>>()?;

        let events = execution
            .events
            .into_iter()
            .map(|event| {
                let program = event
                    .program
                    .and_then(|pk| array_from_vec::<32>(pk.value, "event program").ok())
                    .map(|bytes| Pubkey::from_bytes(&bytes));
                Event {
                    call_idx: event.call_idx,
                    program_idx: event.program_idx,
                    data: event.payload,
                    event_id: if event.event_id.is_empty() {
                        None
                    } else {
                        Some(event.event_id)
                    },
                    program,
                }
            })
            .collect::<Vec<_>>();

        Ok(TransactionDetails {
            /* Execution result fields */
            compute_units_consumed: execution.consumed_compute_units as u64,
            memory_units_consumed: execution.consumed_memory_units,
            state_units_consumed: execution.consumed_state_units as u64,
            events_cnt: if execution.events_count != 0 {
                execution.events_count
            } else {
                events.len() as u32
            },
            events_sz: execution.events_size,
            execution_result,
            pages_used: execution.pages_used,
            user_error_code,
            vm_error,
            fee_payer_expected_nonce,
            rw_accounts,
            ro_accounts,
            events,

            /* Transaction header fields */
            fee_payer_signature,
            version: header.version,
            flags: header.flags,
            readwrite_accounts_count: header.readwrite_accounts_count,
            readonly_accounts_count: header.readonly_accounts_count,
            instruction_data_size: header.instruction_data_size,
            requested_compute_units: header.requested_compute_units,
            requested_state_units: header.requested_state_units,
            requested_memory_units: header.requested_memory_units,
            expiry_after: header.expiry_after,
            fee: header.fee,
            nonce: header.nonce,
            start_slot: header.start_slot,
            fee_payer_pubkey,
            program_pubkey,

            /* Transaction metadata */
            signature,
            body: transaction_proto.body,
            slot: transaction_slot,
            block_offset: transaction_proto.block_offset,

            /* Legacy field */
            proof_slot: transaction_slot,
        })
    }

    /// Get the node's operational status.
    pub async fn get_node_status(&self) -> Result<NodeStatus> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let mut grpc_request = Request::new(servicesv1::GetNodeStatusRequest {});
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client.get_node_status(grpc_request).await?;
        let msg = response.into_inner();
        Ok(NodeStatus::from_proto(msg))
    }

    async fn get_raw_account(&self, pubkey: &Pubkey) -> Result<corev1::RawAccount> {
        let mut client = QueryServiceClient::new(self.channel.clone())
            .max_decoding_message_size(128 * 1024 * 1024) /* 128 MB */
            .max_encoding_message_size(128 * 1024 * 1024); /* 128 MB */
        let pubkey_bytes = pubkey_bytes(pubkey)?;

        let request = servicesv1::GetRawAccountRequest {
            address: Some(commonv1::Pubkey {
                value: pubkey_bytes.to_vec(),
            }),
            view: Some(corev1::AccountView::Full as i32),
            version_context: Some(current_or_historical_version_context()),
        };

        let mut grpc_request = Request::new(request);
        self.apply_metadata(&mut grpc_request);
        grpc_request.set_timeout(self.timeout);

        let response = client
            .get_raw_account(grpc_request)
            .await
            .map_err(|status| {
                if status.code() == tonic::Code::NotFound {
                    ClientError::AccountNotFound(pubkey.to_string())
                } else {
                    ClientError::from(status)
                }
            })?;
        Ok(response.into_inner())
    }
}

/// Account view options for get_account_info
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum AccountView {
    /// Full account data
    #[default]
    Full,
}

impl AccountView {
    fn to_proto(self) -> corev1::AccountView {
        match self {
            AccountView::Full => corev1::AccountView::Full,
        }
    }
}

/// Which account states `ListAccounts` scans.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum AccountStateFilter {
    /// Live (uncompressed) accounts only.
    #[default]
    Live,
    /// Compressed accounts only (requires retained compression archives).
    Compressed,
    /// Live and compressed accounts.
    All,
}

impl AccountStateFilter {
    fn to_proto(self) -> servicesv1::AccountStateFilter {
        match self {
            AccountStateFilter::Live => servicesv1::AccountStateFilter::Live,
            AccountStateFilter::Compressed => servicesv1::AccountStateFilter::Compressed,
            AccountStateFilter::All => servicesv1::AccountStateFilter::All,
        }
    }
}

/// Version context for queries
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum VersionContext {
    /// Current version only
    Current,
    /// Current or historical version (default)
    #[default]
    CurrentOrHistorical,
    /// Identifies the exact account version written in `slot` carrying
    /// per-account sequence `seq`. A bare seq is not a version key -- it
    /// restarts across account incarnations -- so it is only meaningful
    /// scoped to a slot.
    SlotSeq { slot: u64, seq: u64 },
}

impl VersionContext {
    fn to_proto(self) -> commonv1::VersionContext {
        match self {
            VersionContext::Current => commonv1::VersionContext {
                version: Some(commonv1::version_context::Version::Current(
                    commonv1::CurrentVersion {},
                )),
            },
            VersionContext::CurrentOrHistorical => commonv1::VersionContext {
                version: Some(commonv1::version_context::Version::CurrentOrHistorical(
                    commonv1::CurrentOrHistoricalVersion {},
                )),
            },
            VersionContext::SlotSeq { slot, seq } => commonv1::VersionContext {
                version: Some(commonv1::version_context::Version::SlotSeq(
                    commonv1::SlotSeq { slot, seq },
                )),
            },
        }
    }
}

fn current_version_context() -> commonv1::VersionContext {
    commonv1::VersionContext {
        version: Some(commonv1::version_context::Version::Current(
            commonv1::CurrentVersion {},
        )),
    }
}

fn current_or_historical_version_context() -> commonv1::VersionContext {
    commonv1::VersionContext {
        version: Some(commonv1::version_context::Version::CurrentOrHistorical(
            commonv1::CurrentOrHistoricalVersion {},
        )),
    }
}

fn slot_version_context(slot: u64) -> commonv1::VersionContext {
    commonv1::VersionContext {
        version: Some(commonv1::version_context::Version::Slot(slot)),
    }
}

/// Builds a version context that identifies the exact account version
/// written in `slot` carrying per-account sequence `seq`. A bare seq is not
/// a version key -- it restarts across account incarnations -- so it is
/// only meaningful scoped to a slot.
pub fn slot_seq_version_context(slot: u64, seq: u64) -> commonv1::VersionContext {
    commonv1::VersionContext {
        version: Some(commonv1::version_context::Version::SlotSeq(
            commonv1::SlotSeq { slot, seq },
        )),
    }
}

fn is_track_transaction_timeout(err: &ClientError) -> bool {
    match err {
        ClientError::Rpc(msg) => msg.contains("track transaction timeout"),
        ClientError::TransactionVerification(msg) => {
            msg.contains("Transaction confirmation timed out")
        }
        _ => false,
    }
}

fn is_possibly_submitted_tracking_error(err: &ClientError) -> bool {
    match err {
        ClientError::Rpc(msg) | ClientError::Transport(msg) => {
            msg.contains("Timeout expired")
                || msg.contains("operation was cancelled")
                || msg.contains("send transaction: node busy")
                || msg.contains("track transaction timeout")
        }
        _ => false,
    }
}

/// A single confirmed transaction observed on a [`Client::stream_confirmations`]
/// stream.
#[derive(Debug, Clone)]
pub struct Confirmation {
    /// The transaction's signature.
    pub signature: [u8; 64],
    /// VM error code (`0` == success).
    pub vm_error: i32,
    /// Runtime execution result (`0` == success).
    pub execution_result: u64,
    /// Slot the transaction was included in.
    pub slot: u64,
    /// The nonce the runtime requires for the next transaction from this fee
    /// payer. `Some` only when `vm_error` is a nonce reject; `None` otherwise.
    /// Retry against this value -- treat it as a correction, not a reservation
    /// (UNTO-2619).
    pub fee_payer_expected_nonce: Option<u64>,
}

/// One slot's metrics, with the state commitments the server actually sent.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SlotMetricsUpdate {
    /// Slot these metrics describe.
    pub slot: u64,
    /// Fees credited to the absent-block-producer fee receiver this block
    /// because no eligible producer exists (absent/non-live or live but
    /// receipt-ineligible). Disjoint from
    /// `claimed_fees`; total block fees = `absent_block_producer_fees` +
    /// `claimed_fees`.
    pub absent_block_producer_fees: u64,
    /// Fees credited to an eligible block-producer account this block.
    pub claimed_fees: u64,
    /// Running total of activated state across all accounts.
    pub global_activated_state_counter: u64,
    /// Running total of deactivated state across all accounts.
    pub global_deactivated_state_counter: u64,
    /// Block timestamp, when the server reported one.
    pub block_timestamp: Option<std::time::SystemTime>,
    /// Total compute units consumed in the slot.
    pub consumed_compute_units: u64,
    /// Total state units consumed in the slot.
    pub consumed_state_units: u32,
    /// The compressed-state trie root as of this slot.
    ///
    /// `None` when it was not requested; when the node reported no execution
    /// state for the slot; when the server predates the field; when the NODE
    /// behind a supporting server is older than the wire flag that marks a
    /// terminator as post-execution; or when that terminator was truncated.
    /// Those cases are not distinguishable from each other on the wire.
    ///
    /// An all-zero value is NOT the same as `None`: the compressed trie is
    /// empty until compression warms up, so zero is a real root.
    pub compressed_state_root: Option<[u8; 32]>,
    /// The active-state hash as of this slot, with the same presence rules.
    ///
    /// This hash covers the block context, which itself contains the
    /// compressed-state root, so it transitively commits to
    /// `compressed_state_root`; the two agreeing is not an independent check.
    pub active_state_hash: Option<[u8; 32]>,
}

/// A live stream of per-slot metrics.
pub struct SlotMetricsStream {
    inner: tonic::codec::Streaming<servicesv1::StreamSlotMetricsResponse>,
}

impl SlotMetricsStream {
    /// Await the next slot's metrics.
    ///
    /// - `Ok(Some(m))` — metrics arrived.
    /// - `Ok(None)`    — the server closed the stream.
    /// - `Err(_)`      — the stream failed. A `RESOURCE_EXHAUSTED` status is
    ///   reported as [`ClientError::StreamLagged`]: the server drops a
    ///   subscriber that cannot keep up rather than skipping messages, so the
    ///   subscription is over and re-subscribing leaves a gap. The exception
    ///   is an edge rate limit (a message starting with `rate limit`), which
    ///   is reported as [`ClientError::RateLimited`].
    pub async fn next(&mut self) -> Result<Option<SlotMetricsUpdate>> {
        match self.inner.message().await {
            Ok(Some(resp)) => Ok(Some(slot_metrics_from_response(resp)?)),
            Ok(None) => Ok(None),
            Err(status) => Err(map_stream_status(status)),
        }
    }
}

/// Map a subscription's gRPC status to a client error.
///
/// `RESOURCE_EXHAUSTED` is not a transient hiccup: it is terminal for the
/// subscription, so the caller has a gap and must fill it through the query
/// service rather than simply resubscribing. A caller that retried it as a
/// generic RPC error would silently lose slots.
///
/// The overwhelmingly common cause is the server dropping a subscriber that
/// cannot keep up -- it disconnects rather than skipping messages -- which is
/// why the variant is named for lag. The code is not exclusively that, though:
/// a proxy quota or a message-size limit surfaces the same way, and this maps on
/// the code alone rather than matching server text, which would be brittle.
///
/// The one cause told apart by text is the edge's rate limit, which the edge
/// contract marks with a message that starts with `rate limit`. Reporting that
/// as lag would send the caller after a slow consumer instead of an API key, so
/// it becomes [`ClientError::RateLimited`].
///
/// Both paths funnel through here -- rejected while opening the stream, and
/// raised once it is running -- because the meaning is the same either way. The
/// crate's blanket `From<tonic::Status>` maps every other `RESOURCE_EXHAUSTED` to
/// [`ClientError::Rpc`], which is why the open path maps explicitly rather than
/// leaning on `?`.
fn map_stream_status(status: tonic::Status) -> ClientError {
    if let Some(err) = ClientError::rate_limited_from_status(&status) {
        return err;
    }
    if status.code() == tonic::Code::ResourceExhausted {
        return ClientError::StreamLagged(status.message().to_string());
    }
    ClientError::Rpc(status.to_string())
}

/// Build the subscription request. Split out so the opt-in flags can be tested
/// without standing up a server: silently dropping one would leave the caller
/// waiting for a commitment that is never sent.
fn slot_metrics_request(
    include_compressed_state_root: bool,
    include_active_state_hash: bool,
) -> servicesv1::StreamSlotMetricsRequest {
    servicesv1::StreamSlotMetricsRequest {
        start_slot: None,
        include_compressed_state_root,
        include_active_state_hash,
    }
}

/// Convert a wire response, rejecting a commitment that is present but not 32
/// bytes. Truncating or zero-padding it would hand the caller a hash that is
/// not the one the node published.
fn slot_metrics_from_response(
    resp: servicesv1::StreamSlotMetricsResponse,
) -> Result<SlotMetricsUpdate> {
    let commitment = |value: Option<Vec<u8>>, label: &str| -> Result<Option<[u8; 32]>> {
        match value {
            None => Ok(None),
            Some(bytes) => array_from_vec::<32>(bytes, label)
                .map(Some)
                .map_err(ClientError::Validation),
        }
    };

    Ok(SlotMetricsUpdate {
        slot: resp.slot,
        absent_block_producer_fees: resp.absent_block_producer_fees,
        claimed_fees: resp.claimed_fees,
        global_activated_state_counter: resp.global_activated_state_counter,
        global_deactivated_state_counter: resp.global_deactivated_state_counter,
        block_timestamp: match resp.block_timestamp {
            /* A timestamp the server sent but that will not convert is bad
            data, not an absent field. Folding it into None would report it
            as "the server said nothing", which is a different claim. */
            Some(ts) => Some(ts.try_into().map_err(|err| {
                ClientError::Validation(format!("invalid block timestamp: {err}"))
            })?),
            None => None,
        },
        consumed_compute_units: resp.consumed_compute_units,
        consumed_state_units: resp.consumed_state_units,
        compressed_state_root: commitment(resp.compressed_state_root, "compressed state root")?,
        active_state_hash: commitment(resp.active_state_hash, "active state hash")?,
    })
}

/// A live stream of transaction confirmations for a fee payer.
///
/// Returned by [`Client::stream_confirmations`]. Drop it to unsubscribe.
pub struct ConfirmationStream {
    inner: tonic::codec::Streaming<servicesv1::StreamTransactionsResponse>,
}

impl ConfirmationStream {
    /// Await the next confirmation.
    ///
    /// - `Ok(Some(c))` — a confirmed transaction arrived.
    /// - `Ok(None)`    — no confirmation arrived within `timeout`; the caller may
    ///   keep waiting or resend outstanding transactions.
    /// - `Err(_)`      — the underlying stream ended or errored.
    pub async fn next(&mut self, timeout: Duration) -> Result<Option<Confirmation>> {
        /* One deadline for the whole call: `timeout` bounds the total wait, not
        each individual `message()` fetch. Without this, a steady trickle of
        not-yet-includable messages would restart the budget every iteration and
        block far longer than the caller asked — unbounded in the worst case.
        The `while Instant::now() < deadline` guard also guarantees termination
        even if such messages arrive already-ready (a zero `remaining` would let
        `time::timeout` return the ready value rather than elapse). */
        let deadline = Instant::now() + timeout;
        while Instant::now() < deadline {
            let remaining = deadline.saturating_duration_since(Instant::now());
            match time::timeout(remaining, self.inner.message()).await {
                Ok(Ok(Some(resp))) => {
                    if let Some(tx) = resp.transaction {
                        if let Some(c) = confirmation_from_transaction(&tx) {
                            return Ok(Some(c));
                        }
                        /* Not yet includable (no slot/sig) — keep reading. */
                    }
                }
                Ok(Ok(None)) => {
                    return Err(ClientError::TransactionVerification(
                        "confirmation stream closed by server".to_string(),
                    ));
                }
                Ok(Err(status)) => return Err(ClientError::from(status)),
                Err(_) => return Ok(None), /* timed out waiting for a message */
            }
        }
        Ok(None) /* deadline reached without a confirmation */
    }
}

fn confirmation_from_transaction(tx: &corev1::Transaction) -> Option<Confirmation> {
    let slot = tx.slot.unwrap_or(0);
    if slot == 0 {
        return None;
    }
    let sig = tx.signature.as_ref()?;
    let signature = <[u8; 64]>::try_from(sig.value.as_slice()).ok()?;
    /* Require an execution result before reporting a confirmation. The same
    stream also carries block-inclusion copies (consensus INCLUDED) that have
    a slot and signature but no execution result yet; those must NOT be
    collapsed into a `(vm_error, execution_result) == (0, 0)` success, which
    `Confirmation` documents as executed-successfully. Treat the absent result
    like the not-yet-includable case above and keep reading — the copy that
    carries an execution result (at any level) holds the real outcome. */
    let result = tx.execution_result.as_ref()?;
    let (vm_error, execution_result) = (result.vm_error, result.execution_result);
    Some(Confirmation {
        signature,
        vm_error,
        execution_result,
        slot,
        fee_payer_expected_nonce: result.fee_payer_expected_nonce,
    })
}

/// Extract the fee-payer signature (trailing 64 bytes) from a signed wire
/// transaction produced by `Transaction::to_wire`.
pub fn signature_from_wire(transaction: &[u8]) -> Result<[u8; 64]> {
    transaction_signature_from_wire(transaction)
}

fn transaction_signature_from_wire(transaction: &[u8]) -> Result<[u8; 64]> {
    let signature = transaction
        .get(transaction.len().saturating_sub(64)..)
        .filter(|bytes| bytes.len() == TN_TXN_SIGNATURE_SZ)
        .ok_or_else(|| {
            ClientError::Validation(
                "transaction must include 64-byte signature at the end".to_string(),
            )
        })?;
    array_from_vec(signature.to_vec(), "signature").map_err(ClientError::Validation)
}

/// Build one `ListAccounts` page request filtering on `owner_bytes`. The page
/// size is the remaining limit, capped at the server maximum.
fn list_accounts_by_owner_request(
    owner_bytes: &[u8; 32],
    state: AccountStateFilter,
    remaining: Option<usize>,
    page_token: Option<String>,
) -> servicesv1::ListAccountsRequest {
    let page_size = remaining.map_or(LIST_ACCOUNTS_MAX_PAGE_SIZE, |remaining| {
        u32::try_from(remaining)
            .unwrap_or(u32::MAX)
            .clamp(1, LIST_ACCOUNTS_MAX_PAGE_SIZE)
    });
    let params = HashMap::from([(
        "owner_bytes".to_string(),
        commonv1::FilterParamValue {
            kind: Some(commonv1::filter_param_value::Kind::BytesValue(
                owner_bytes.to_vec(),
            )),
        },
    )]);
    servicesv1::ListAccountsRequest {
        view: Some(corev1::AccountView::Full as i32),
        version_context: None,
        filter: Some(commonv1::Filter {
            expression: Some(OWNER_FILTER_EXPRESSION.to_string()),
            params,
        }),
        page: Some(commonv1::PageRequest {
            page_size: Some(page_size),
            page_token,
            order_by: None,
        }),
        min_consensus: None,
        state: state.to_proto() as i32,
    }
}

/// How long to wait before retrying a rate-limited call: the larger of the
/// local backoff and the edge's `retry-after`. None returns the refusal
/// instead: the edge asked for more than `RATE_LIMIT_MAX_BACKOFF`, or the
/// wait would end past the caller's deadline.
fn rate_limit_wait(
    status: &tonic::Status,
    backoff: Duration,
    now: Instant,
    deadline: Instant,
) -> Option<Duration> {
    let asked = retry_after(status);
    if asked > RATE_LIMIT_MAX_BACKOFF {
        return None;
    }
    let wait = backoff.max(asked);
    (now + wait <= deadline).then_some(wait)
}

/// The edge's `retry-after` (whole seconds) on a refusal, zero when absent.
fn retry_after(status: &tonic::Status) -> Duration {
    status
        .metadata()
        .get("retry-after")
        .and_then(|value| value.to_str().ok())
        .and_then(|value| value.trim().parse::<u64>().ok())
        .map_or(Duration::ZERO, Duration::from_secs)
}

/// True when a transaction poll should try again before its deadline: the
/// transaction is not found yet, or the call was refused for a rate limit and
/// `retry_rate_limits` is on.
fn is_retryable_poll(status: &tonic::Status, retry_rate_limits: bool) -> bool {
    status.code() == tonic::Code::NotFound || (retry_rate_limits && is_rate_limited(status))
}

/// True when a status reports a transient refusal worth retrying: rate
/// limiting ("rate limit exceeded") or `RESOURCE_EXHAUSTED` such as "account
/// listing capacity exhausted; retry later". A database budget overrun is
/// deterministic for the request, so it is not retried.
fn is_rate_limited(status: &tonic::Status) -> bool {
    let message = status.message().to_ascii_lowercase();
    if message.contains("budget exceeded") {
        return false;
    }
    message.contains("rate limit") || status.code() == tonic::Code::ResourceExhausted
}

/// Decode a required 32-byte proto pubkey.
fn proto_pubkey(pubkey: Option<&commonv1::Pubkey>, label: &str) -> Result<Pubkey> {
    let bytes = pubkey
        .ok_or_else(|| ClientError::Rpc(format!("{label} missing")))?
        .value
        .clone();
    let array = array_from_vec::<32>(bytes, label)
        .map_err(|e| ClientError::Rpc(format!("invalid {label}: {e}")))?;
    Ok(Pubkey::from_bytes(&array))
}

fn pubkey_bytes(pubkey: &Pubkey) -> Result<[u8; 32]> {
    pubkey
        .to_bytes()
        .map_err(|e| ClientError::Validation(format!("Invalid pubkey: {}", e)))
}

fn signature_from_bytes(bytes: &[u8; 64]) -> Result<Signature> {
    Ok(Signature::from_bytes(bytes))
}

fn array_from_vec<const N: usize>(
    value: Vec<u8>,
    label: &str,
) -> std::result::Result<[u8; N], String> {
    if value.len() != N {
        return Err(format!(
            "Expected {} bytes for {}, received {}",
            N,
            label,
            value.len()
        ));
    }
    let mut array = [0u8; N];
    array.copy_from_slice(&value);
    Ok(array)
}

/// Account information returned by the gRPC helper.
#[derive(Debug, Clone)]
pub struct Account {
    pub balance: u64,
    pub data: Option<String>,
    pub owner: Pubkey,
    /// Exact wire capability bits, including pin/compression/native receipt.
    pub flags: u8,
    pub program: bool,
    pub data_size: u64,
    pub nonce: u64,
    pub seq: u64,
    pub is_new: bool,
    pub is_ephemeral: bool,
    pub is_deleted: bool,
    pub is_privileged: bool,
    pub is_uncompressable: bool,
    /// Raw native-receipt opt-in bit; EOAs can receive without it.
    pub is_native_receiver: bool,
    pub slot: Option<u64>,
    pub block_timestamp: Option<std::time::SystemTime>,
    /// Per-account sequence number of the version resolved by the query's
    /// `VersionContext` (distinct from `seq` above, which is the account's
    /// current per-account sequence from `AccountMeta`).
    pub version_seq: Option<u64>,
    /// Block offset of the transaction that wrote the resolved version.
    pub block_offset: Option<u32>,
}

impl Account {
    fn from_proto(account: corev1::Account) -> Result<Self> {
        let meta = account
            .meta
            .ok_or_else(|| ClientError::Rpc("account missing metadata".into()))?;
        let owner_bytes = meta
            .owner
            .ok_or_else(|| ClientError::Rpc("account missing owner".into()))?
            .value;
        let owner_array = array_from_vec(owner_bytes, "owner")
            .map_err(|e| ClientError::Rpc(format!("invalid owner pubkey: {}", e)))?;
        let owner = Pubkey::from_bytes(&owner_array);

        let program = meta.flags.as_ref().map_or(false, |flags| flags.is_program);
        let is_new = meta.flags.as_ref().map_or(false, |flags| flags.is_new);
        let is_ephemeral = meta
            .flags
            .as_ref()
            .map_or(false, |flags| flags.is_ephemeral);
        let is_deleted = meta.flags.as_ref().map_or(false, |flags| flags.is_deleted);
        let is_privileged = meta
            .flags
            .as_ref()
            .map_or(false, |flags| flags.is_privileged);
        let is_uncompressable = meta
            .flags
            .as_ref()
            .map_or(false, |flags| flags.is_uncompressable);
        let is_native_receiver = meta
            .flags
            .as_ref()
            .map_or(false, |flags| flags.is_native_receiver);
        let flags = meta.flags.as_ref().map_or(0, |f| {
            u8::from(f.is_program)
                | (u8::from(f.is_privileged) << 1)
                | (u8::from(f.is_uncompressable) << 2)
                | (u8::from(f.is_ephemeral) << 3)
                | (u8::from(f.is_deleted) << 4)
                | (u8::from(f.is_new) << 5)
                | (u8::from(f.is_compressed) << 6)
                | (u8::from(f.is_native_receiver) << 7)
        });

        let data = account.data.and_then(|data| {
            data.data.and_then(|d| {
                if d.is_empty() {
                    None
                } else {
                    Some(general_purpose::STANDARD.encode(d))
                }
            })
        });

        let (slot, block_timestamp, version_seq, block_offset) = account
            .version_context
            .map(|vc| {
                let slot = vc.slot.filter(|&s| s != 0);
                let timestamp = vc.block_timestamp.and_then(|ts| ts.try_into().ok());
                (slot, timestamp, vc.seq, vc.block_offset)
            })
            .unwrap_or((None, None, None, None));

        Ok(Account {
            balance: meta.balance,
            data,
            owner,
            flags,
            program,
            data_size: meta.data_size as u64,
            nonce: meta.nonce,
            seq: meta.seq,
            is_new,
            is_ephemeral,
            is_deleted,
            is_privileged,
            is_uncompressable,
            is_native_receiver,
            slot,
            block_timestamp,
            version_seq,
            block_offset,
        })
    }
}

/// An account returned by [`Client::list_accounts_by_owner`].
#[derive(Debug, Clone)]
pub struct ListedAccount {
    /// The account's address.
    pub address: Pubkey,
    /// The program that owns the account.
    pub owner: Pubkey,
    /// The full raw account data (empty when the account has no data).
    pub data: Vec<u8>,
    /// Metadata (balance, flags, seq, nonce, version context). Its `data`
    /// field holds the same bytes base64-encoded.
    pub account: Account,
}

impl ListedAccount {
    fn from_proto(address: Pubkey, proto: corev1::Account) -> Result<Self> {
        let data = proto
            .data
            .as_ref()
            .and_then(|data| data.data.clone())
            .unwrap_or_default();
        let account = Account::from_proto(proto)?;
        Ok(ListedAccount {
            address,
            owner: account.owner.clone(),
            data,
            account,
        })
    }
}

/// Placeholder for account info configuration (retained for API compatibility).
#[derive(Debug, Clone, Default)]
pub struct AccountInfoConfig {}

/// Block height information mirroring the legacy JSON-RPC response.
#[derive(Debug, Clone)]
pub struct BlockHeight {
    pub finalized_height: u64,
    pub executed_height: u64,
    pub locally_executed_height: u64,
    pub cluster_executed_height: u64,
}

/// Node operational mode as exposed by the query service.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum NodeMode {
    Unknown,
    Regular,
    Catastrophic,
}

impl NodeMode {
    fn from_i32(value: i32) -> Self {
        match servicesv1::NodeMode::try_from(value) {
            Ok(servicesv1::NodeMode::Regular) => NodeMode::Regular,
            Ok(servicesv1::NodeMode::Catastrophic) => NodeMode::Catastrophic,
            _ => NodeMode::Unknown,
        }
    }

    pub fn as_str(&self) -> &'static str {
        match self {
            NodeMode::Unknown => "unknown",
            NodeMode::Regular => "regular",
            NodeMode::Catastrophic => "catastrophic",
        }
    }
}

/// Consensus subsystem state.
#[derive(Debug, Clone)]
pub struct NodeConsensusStatus {
    pub active: bool,
    pub mode: NodeMode,
    pub frontier: u64,
}

/// Repair subsystem state.
#[derive(Debug, Clone)]
pub struct NodeRepairStatus {
    pub active: bool,
}

/// Node operational status returned by the query service.
#[derive(Debug, Clone)]
pub struct NodeStatus {
    pub ready: bool,
    pub consensus: NodeConsensusStatus,
    pub repair: NodeRepairStatus,
    pub finalized_slot: u64,
    pub locally_executed_slot: u64,
}

impl NodeStatus {
    fn from_proto(proto: servicesv1::GetNodeStatusResponse) -> Self {
        let consensus = proto.consensus.unwrap_or_default();
        let repair = proto.repair.unwrap_or_default();
        Self {
            ready: proto.ready,
            consensus: NodeConsensusStatus {
                active: consensus.active,
                mode: NodeMode::from_i32(consensus.mode),
                frontier: consensus.frontier,
            },
            repair: NodeRepairStatus {
                active: repair.active,
            },
            finalized_slot: proto.finalized_slot,
            locally_executed_slot: proto.locally_executed_slot,
        }
    }
}

/// Chain information including chain ID.
#[derive(Debug, Clone)]
pub struct ChainInfo {
    /// Chain identifier, unique per network (similar to Ethereum chain ID).
    /// Used to prevent transaction replay across different chains.
    pub chain_id: u16,
    /// Minimum timestamp (nanoseconds since epoch) at which 4f+1 validator weight
    /// has reported advancement. Zero if not yet available.
    pub min_lock_time: u64,
}

/// State root entry for a specific slot.
#[derive(Debug, Clone)]
pub struct StateRootEntry {
    pub slot: u64,
    pub state_root: Vec<u8>,
}

/// Active state hash entry for a specific slot.
#[derive(Debug, Clone)]
pub struct StateHashEntry {
    pub slot: u64,
    pub state_hash: Vec<u8>,
}

/// Slot-level metrics including state counters and fees.
#[derive(Debug, Clone)]
pub struct SlotMetrics {
    pub slot: u64,
    pub global_activated_state_counter: u64,
    pub global_deactivated_state_counter: u64,
    /// Fees credited to the absent-block-producer fee receiver this block
    /// because no eligible producer exists (absent/non-live or live but
    /// receipt-ineligible). Disjoint from
    /// `claimed_fees`.
    pub absent_block_producer_fees: u64,
    /// Fees credited to an eligible block-producer account this block.
    pub claimed_fees: u64,
    pub block_timestamp: Option<std::time::SystemTime>,
}

impl SlotMetrics {
    fn from_proto(proto: servicesv1::GetSlotMetricsResponse) -> Self {
        let block_timestamp = proto.block_timestamp.and_then(|ts| ts.try_into().ok());
        Self {
            slot: proto.slot,
            global_activated_state_counter: proto.global_activated_state_counter,
            global_deactivated_state_counter: proto.global_deactivated_state_counter,
            absent_block_producer_fees: proto.absent_block_producer_fees,
            claimed_fees: proto.claimed_fees,
            block_timestamp,
        }
    }
}

/// Paginated transaction signatures for an account.
#[derive(Debug, Clone)]
pub struct AccountTransactionsPage {
    pub signatures: Vec<Signature>,
    pub next_page_token: Option<String>,
}

/// Transaction event placeholder (events are not yet exposed via gRPC).
#[derive(Debug, Clone)]
pub struct Event {
    pub call_idx: u32,
    pub program_idx: u32,
    pub data: Vec<u8>,
    pub event_id: Option<String>,
    pub program: Option<Pubkey>,
}

impl Default for Event {
    fn default() -> Self {
        Self {
            call_idx: 0,
            program_idx: 0,
            data: Vec::new(),
            event_id: None,
            program: None,
        }
    }
}

/// Transaction details populated from gRPC responses.
#[derive(Debug, Clone)]
pub struct TransactionDetails {
    /* Execution result fields */
    pub compute_units_consumed: u64,
    pub memory_units_consumed: u32,
    pub state_units_consumed: u64,
    pub events_cnt: u32,
    pub events_sz: u32,
    pub execution_result: u64,
    pub pages_used: u32,
    pub user_error_code: u64,
    pub vm_error: i32,
    /// The nonce the runtime requires for the next transaction from this fee
    /// payer. `Some` only when `vm_error` is a nonce reject (NONCE_TOO_LOW /
    /// NONCE_TOO_HIGH); `None` otherwise. A nonce reject does not advance the
    /// nonce, so retrying with this value is correct. It is canonical at
    /// execution time, not necessarily on arrival -- treat it as a correction
    /// to retry against, not a reservation (UNTO-2619).
    pub fee_payer_expected_nonce: Option<u64>,
    pub rw_accounts: Vec<Pubkey>,
    pub ro_accounts: Vec<Pubkey>,
    pub events: Vec<Event>,

    /* Transaction header fields */
    pub fee_payer_signature: Signature,
    pub version: u32,
    pub flags: u32,
    pub readwrite_accounts_count: u32,
    pub readonly_accounts_count: u32,
    pub instruction_data_size: u32,
    pub requested_compute_units: u32,
    pub requested_state_units: u32,
    pub requested_memory_units: u32,
    pub expiry_after: u32,
    pub fee: u64,
    pub nonce: u64,
    pub start_slot: u64,
    pub fee_payer_pubkey: Pubkey,
    pub program_pubkey: Pubkey,

    /* Transaction metadata */
    pub signature: Signature,
    pub body: Option<Vec<u8>>,
    pub slot: u64,
    pub block_offset: Option<u32>,

    /* Legacy field */
    pub proof_slot: u64,
}

impl Default for TransactionDetails {
    fn default() -> Self {
        Self {
            compute_units_consumed: 0,
            memory_units_consumed: 0,
            state_units_consumed: 0,
            events_cnt: 0,
            events_sz: 0,
            execution_result: 0,
            pages_used: 0,
            user_error_code: 0,
            vm_error: 0,
            fee_payer_expected_nonce: None,
            rw_accounts: Vec::new(),
            ro_accounts: Vec::new(),
            events: Vec::new(),
            fee_payer_signature: Signature::from_bytes(&[0u8; 64]),
            version: 0,
            flags: 0,
            readwrite_accounts_count: 0,
            readonly_accounts_count: 0,
            instruction_data_size: 0,
            requested_compute_units: 0,
            requested_state_units: 0,
            requested_memory_units: 0,
            expiry_after: 0,
            fee: 0,
            nonce: 0,
            start_slot: 0,
            fee_payer_pubkey: Pubkey::from_bytes(&[0u8; 32]),
            program_pubkey: Pubkey::from_bytes(&[0u8; 32]),
            signature: Signature::from_bytes(&[0u8; 64]),
            body: None,
            slot: 0,
            block_offset: None,
            proof_slot: 0,
        }
    }
}

/// Response containing base64-encoded account data and state proof.
#[derive(Debug, Clone)]
pub struct PrepareAccountDecompressionResponse {
    pub account_data: String,
    pub state_proof: String,
}

impl Default for PrepareAccountDecompressionResponse {
    fn default() -> Self {
        Self {
            account_data: String::new(),
            state_proof: String::new(),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn signature() -> commonv1::Signature {
        commonv1::Signature {
            value: vec![7u8; 64],
        }
    }

    /// A transaction that is only block-included (consensus INCLUDED) arrives on
    /// the confirmation stream with a slot and signature but no execution result.
    /// It must NOT be reported as an executed confirmation — otherwise the absent
    /// result would be indistinguishable from a `(vm_error, execution_result) ==
    /// (0, 0)` success.
    #[test]
    fn confirmation_absent_execution_result_is_not_a_confirmation() {
        let tx = corev1::Transaction {
            signature: Some(signature()),
            slot: Some(42),
            execution_result: None,
            ..Default::default()
        };
        assert!(confirmation_from_transaction(&tx).is_none());
    }

    /// The executed copy (carrying an execution result) carries the real result and
    /// converts to a `Confirmation` reflecting that outcome.
    #[test]
    fn confirmation_present_execution_result_converts() {
        let tx = corev1::Transaction {
            signature: Some(signature()),
            slot: Some(42),
            execution_result: Some(corev1::TransactionExecutionResult {
                vm_error: 0,
                execution_result: 0,
                ..Default::default()
            }),
            ..Default::default()
        };
        let c = confirmation_from_transaction(&tx).expect("executed txn should convert");
        assert_eq!(c.slot, 42);
        assert_eq!(c.vm_error, 0);
        assert_eq!(c.execution_result, 0);
        assert_eq!(c.signature, [7u8; 64]);
    }

    /// A failed execution result is preserved (not masked as success).
    #[test]
    fn confirmation_preserves_failed_execution_result() {
        let tx = corev1::Transaction {
            signature: Some(signature()),
            slot: Some(42),
            execution_result: Some(corev1::TransactionExecutionResult {
                vm_error: 2,
                execution_result: 7,
                ..Default::default()
            }),
            ..Default::default()
        };
        let c = confirmation_from_transaction(&tx).expect("executed txn should convert");
        assert_eq!(c.vm_error, 2);
        assert_eq!(c.execution_result, 7);
    }

    fn response_with(
        root: Option<Vec<u8>>,
        hash: Option<Vec<u8>>,
    ) -> servicesv1::StreamSlotMetricsResponse {
        servicesv1::StreamSlotMetricsResponse {
            slot: 42,
            absent_block_producer_fees: 7,
            claimed_fees: 4,
            consumed_compute_units: 9,
            consumed_state_units: 3,
            compressed_state_root: root,
            active_state_hash: hash,
            ..Default::default()
        }
    }

    #[test]
    fn slot_metrics_surface_present_commitments() {
        let root = vec![0xA5u8; 32];
        let hash = vec![0x5Au8; 32];

        let m = slot_metrics_from_response(response_with(Some(root.clone()), Some(hash.clone())))
            .expect("well-formed commitments convert");

        assert_eq!(m.slot, 42);
        assert_eq!(m.compressed_state_root.expect("root present"), root[..]);
        assert_eq!(m.active_state_hash.expect("hash present"), hash[..]);
    }

    #[test]
    fn slot_metrics_absent_commitments_are_none() {
        let m =
            slot_metrics_from_response(response_with(None, None)).expect("absence is not an error");
        assert!(m.compressed_state_root.is_none());
        assert!(m.active_state_hash.is_none());
    }

    /* Zero is a legitimate root -- the compressed trie is empty until
    compression warms up -- so it must arrive as Some, not None. */
    #[test]
    fn slot_metrics_zero_root_is_some() {
        let m = slot_metrics_from_response(response_with(Some(vec![0u8; 32]), None))
            .expect("a zero root is a value");
        assert_eq!(m.compressed_state_root, Some([0u8; 32]));
    }

    /* A short or long commitment is a protocol violation. Padding or truncating
    it would hand the caller a hash the node never published. */
    #[test]
    fn slot_metrics_reject_wrong_length_commitment() {
        let err = slot_metrics_from_response(response_with(Some(vec![1u8; 31]), None))
            .expect_err("a 31-byte root must not convert");
        assert!(matches!(err, ClientError::Validation(_)), "got {err:?}");

        let err = slot_metrics_from_response(response_with(None, Some(vec![1u8; 33])))
            .expect_err("a 33-byte hash must not convert");
        assert!(matches!(err, ClientError::Validation(_)), "got {err:?}");
    }

    /* The flags are the whole opt-in contract: dropping one leaves the caller
    waiting for a commitment the server was never asked to send. */
    #[test]
    fn slot_metrics_request_forwards_each_flag_independently() {
        let neither = slot_metrics_request(false, false);
        assert!(!neither.include_compressed_state_root);
        assert!(!neither.include_active_state_hash);

        let root_only = slot_metrics_request(true, false);
        assert!(root_only.include_compressed_state_root);
        assert!(!root_only.include_active_state_hash);

        let hash_only = slot_metrics_request(false, true);
        assert!(!hash_only.include_compressed_state_root);
        assert!(hash_only.include_active_state_hash);

        let both = slot_metrics_request(true, true);
        assert!(both.include_compressed_state_root);
        assert!(both.include_active_state_hash);
    }

    /* The rest of the response must survive conversion too -- a "slot metrics"
    stream that quietly drops the counters is not one. */
    #[test]
    fn slot_metrics_carry_the_whole_response() {
        let resp = servicesv1::StreamSlotMetricsResponse {
            slot: 9,
            absent_block_producer_fees: 11,
            claimed_fees: 6,
            global_activated_state_counter: 22,
            global_deactivated_state_counter: 33,
            consumed_compute_units: 44,
            consumed_state_units: 55,
            ..Default::default()
        };
        let m = slot_metrics_from_response(resp).expect("converts");
        assert_eq!(m.absent_block_producer_fees, 11);
        assert_eq!(m.claimed_fees, 6);
        assert_eq!(m.global_activated_state_counter, 22);
        assert!(m.block_timestamp.is_none(), "an unset timestamp stays None");
        assert_eq!(m.global_deactivated_state_counter, 33);
        assert_eq!(m.consumed_compute_units, 44);
        assert_eq!(m.consumed_state_units, 55);
    }

    /* A valid timestamp must survive conversion: without this, an implementation
    that rejected every present timestamp would still pass the malformed-input
    test below. */
    #[test]
    fn slot_metrics_keep_a_valid_timestamp() {
        let resp = servicesv1::StreamSlotMetricsResponse {
            slot: 9,
            block_timestamp: Some(prost_types::Timestamp {
                seconds: 1_700_000_000,
                nanos: 500,
            }),
            ..Default::default()
        };
        let m = slot_metrics_from_response(resp).expect("a valid timestamp converts");
        assert!(
            m.block_timestamp.is_some(),
            "a valid timestamp must survive"
        );
    }

    /* A timestamp the server sent but that cannot be represented is bad data,
    not an absent field: folding it into None would report it as "the server
    said nothing". */
    #[test]
    fn slot_metrics_reject_unrepresentable_timestamp() {
        let resp = servicesv1::StreamSlotMetricsResponse {
            slot: 4,
            block_timestamp: Some(prost_types::Timestamp {
                seconds: i64::MIN,
                nanos: -1,
            }),
            ..Default::default()
        };
        match slot_metrics_from_response(resp) {
            Err(ClientError::Validation(msg)) => {
                assert!(msg.contains("timestamp"), "unhelpful message: {msg}");
            }
            other => panic!("expected a validation error, got {other:?}"),
        }
    }

    #[test]
    fn resource_exhausted_maps_to_stream_lagged() {
        let err = map_stream_status(tonic::Status::resource_exhausted(
            "streaming backpressure: subscriber too slow",
        ));
        match err {
            ClientError::StreamLagged(msg) => {
                assert!(msg.contains("subscriber too slow"), "message lost: {msg}");
            }
            other => panic!("expected StreamLagged, got {other:?}"),
        }
    }

    /* The edge's rate limit is not lag: the caller needs an API key or to slow
    down, not to drain the stream faster. */
    #[test]
    fn rate_limit_on_a_stream_is_not_stream_lagged() {
        let unkeyed = "rate limit for requests without an API key exceeded (10 weighted \
            requests/s per IP). Get a free key with higher limits at \
            https://dev.thru.org/keys?ref=edge-429 and send it as \"Authorization: Bearer \
            thru_...\". Docs: https://thru.org/docs/api-ref/rate-limits/";
        let err = map_stream_status(tonic::Status::resource_exhausted(unkeyed));
        match &err {
            ClientError::RateLimited {
                message, unkeyed, ..
            } => {
                assert!(message.starts_with("rate limit for requests"));
                assert!(*unkeyed);
            }
            other => panic!("expected RateLimited, got {other:?}"),
        }
        assert_eq!(
            err.get_key_url(),
            Some("https://dev.thru.org/keys?ref=edge-429")
        );

        match map_stream_status(tonic::Status::resource_exhausted("rate limit exceeded")) {
            ClientError::RateLimited { unkeyed, .. } => assert!(!unkeyed),
            other => panic!("expected RateLimited, got {other:?}"),
        }
    }

    /* Everything else stays a plain RPC error -- widening this would hide real
    failures behind a "you fell behind" message. */
    fn limited_with_retry_after(seconds: &str) -> tonic::Status {
        let mut status = tonic::Status::resource_exhausted("rate limit exceeded");
        status
            .metadata_mut()
            .insert("retry-after", seconds.parse().unwrap());
        status
    }

    #[test]
    fn rate_limit_wait_refuses_a_retry_after_past_the_cap() {
        let now = Instant::now();
        let day = now + Duration::from_secs(2 * 86_400);
        let status = limited_with_retry_after("86400");
        assert_eq!(
            rate_limit_wait(&status, RATE_LIMIT_INITIAL_BACKOFF, now, day),
            None
        );
    }

    #[test]
    fn rate_limit_wait_refuses_a_wait_past_the_deadline() {
        let now = Instant::now();
        let status = limited_with_retry_after("2");
        assert_eq!(
            rate_limit_wait(
                &status,
                RATE_LIMIT_INITIAL_BACKOFF,
                now,
                now + Duration::from_secs(1)
            ),
            None
        );
        let plain = tonic::Status::resource_exhausted("rate limit exceeded");
        assert_eq!(
            rate_limit_wait(
                &plain,
                Duration::from_secs(4),
                now,
                now + Duration::from_secs(3)
            ),
            None
        );
    }

    #[test]
    fn rate_limit_wait_takes_the_larger_of_backoff_and_retry_after() {
        let now = Instant::now();
        let later = now + Duration::from_secs(60);
        assert_eq!(
            rate_limit_wait(
                &limited_with_retry_after("1"),
                RATE_LIMIT_INITIAL_BACKOFF,
                now,
                later
            ),
            Some(Duration::from_secs(1))
        );
        assert_eq!(
            rate_limit_wait(
                &limited_with_retry_after("1"),
                Duration::from_secs(4),
                now,
                later
            ),
            Some(Duration::from_secs(4))
        );
    }

    #[test]
    fn retry_after_reads_the_edge_header_in_seconds() {
        let mut status = tonic::Status::resource_exhausted("rate limit exceeded");
        assert_eq!(retry_after(&status), Duration::ZERO);
        status
            .metadata_mut()
            .insert("retry-after", " 2 ".parse().unwrap());
        assert_eq!(retry_after(&status), Duration::from_secs(2));
        status.metadata_mut().insert(
            "retry-after",
            "Wed, 21 Oct 2026 07:28:00 GMT".parse().unwrap(),
        );
        assert_eq!(retry_after(&status), Duration::ZERO);
    }

    #[test]
    fn rate_limit_retries_are_off_by_default() {
        assert!(!ClientBuilder::new().retry_rate_limits);
        assert!(
            ClientBuilder::new()
                .retry_rate_limits(true)
                .retry_rate_limits
        );
    }

    #[test]
    fn polls_retry_a_rate_limit_only_when_opted_in() {
        let limited = tonic::Status::resource_exhausted("rate limit exceeded");
        assert!(!is_retryable_poll(&limited, false));
        assert!(is_retryable_poll(&limited, true));
        let missing = tonic::Status::not_found("transaction not found");
        assert!(is_retryable_poll(&missing, false));
        assert!(is_retryable_poll(&missing, true));
    }

    #[test]
    fn other_statuses_stay_rpc_errors() {
        for status in [
            tonic::Status::unavailable("server down"),
            tonic::Status::internal("boom"),
            tonic::Status::cancelled("client went away"),
        ] {
            let code = status.code();
            match map_stream_status(status) {
                ClientError::Rpc(_) => {}
                other => panic!("{code:?} must stay an Rpc error, got {other:?}"),
            }
        }
    }

    /* A bare seq is not a version key -- it restarts across account
    incarnations -- so the wire representation must always carry the
    slot alongside it. */
    #[test]
    fn slot_seq_version_context_variant_converts_to_proto() {
        let proto = VersionContext::SlotSeq { slot: 20, seq: 4 }.to_proto();
        assert_eq!(
            proto.version,
            Some(commonv1::version_context::Version::SlotSeq(
                commonv1::SlotSeq { slot: 20, seq: 4 }
            ))
        );
    }

    #[test]
    fn slot_seq_version_context_helper_matches_variant() {
        assert_eq!(
            slot_seq_version_context(20, 4),
            VersionContext::SlotSeq { slot: 20, seq: 4 }.to_proto()
        );
    }

    fn account_proto_with_version_context(
        version_context: Option<corev1::VersionContextMetadata>,
    ) -> corev1::Account {
        corev1::Account {
            address: Some(commonv1::Pubkey {
                value: vec![0u8; 32],
            }),
            meta: Some(corev1::AccountMeta {
                owner: Some(commonv1::Pubkey {
                    value: vec![0u8; 32],
                }),
                seq: 9,
                ..Default::default()
            }),
            data: None,
            version_context,
            consensus_status: None,
        }
    }

    /* The version context's seq/block_offset identify which resolved
    version was returned; they must survive conversion the same way
    slot/block_timestamp already do. */
    #[test]
    fn account_from_proto_surfaces_version_context_seq_and_block_offset() {
        let account = Account::from_proto(account_proto_with_version_context(Some(
            corev1::VersionContextMetadata {
                slot: Some(20),
                block_timestamp: None,
                seq: Some(4),
                block_offset: Some(2),
            },
        )))
        .expect("well-formed account converts");

        assert_eq!(account.slot, Some(20));
        assert_eq!(account.version_seq, Some(4));
        assert_eq!(account.block_offset, Some(2));
        assert_eq!(
            account.seq, 9,
            "meta.seq must stay independent of version_seq"
        );
    }

    /* Absent version context must not fabricate a resolved version. */
    #[test]
    fn account_from_proto_absent_version_context_is_none() {
        let account = Account::from_proto(account_proto_with_version_context(None))
            .expect("well-formed account converts");

        assert!(account.slot.is_none());
        assert!(account.version_seq.is_none());
        assert!(account.block_offset.is_none());
    }

    #[test]
    fn account_from_proto_preserves_every_capability_bit() {
        for bits in 0u8..=255 {
            let mut proto = account_proto_with_version_context(None);
            proto.meta.as_mut().unwrap().flags = Some(corev1::AccountFlags {
                is_program: bits & 1 != 0,
                is_privileged: bits & 2 != 0,
                is_uncompressable: bits & 4 != 0,
                is_ephemeral: bits & 8 != 0,
                is_deleted: bits & 16 != 0,
                is_new: bits & 32 != 0,
                is_compressed: bits & 64 != 0,
                is_native_receiver: bits & 128 != 0,
            });
            let account = Account::from_proto(proto).unwrap();
            assert_eq!(account.flags, bits);
            assert_eq!(account.is_uncompressable, bits & 4 != 0);
            assert_eq!(account.is_native_receiver, bits & 128 != 0);
        }
    }
}
