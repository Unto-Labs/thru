//! WTHRU program command implementation
//!
//! Deposits are accounted for as a balance delta: the program mints the vault's
//! current native balance minus the `last_balance` it recorded, to the
//! destination token account named by the instruction. The program cannot pull
//! the funds itself (the runtime only lets a program transfer from accounts it
//! owns), so the native transfer into the vault is the client's job and must be
//! in the same transaction as the deposit instruction. Funding the vault in a
//! separate transaction leaves the delta unattributed on-chain, creditable by
//! whichever caller runs `deposit` next.
//!
//! `deposit_wthru` below is atomic: it sends one Multicall transaction that
//! invokes the EOA program's `Transfer` into the vault and then the WTHRU
//! `Deposit`. Either both land or the whole transaction reverts. Only
//! `--skip-transfer` sends a deposit instruction on its own, to settle a delta
//! that is already pending in the vault.
use base64::{Engine, engine::general_purpose};
use serde_json::json;
use sha2::{Digest, Sha256};
use std::convert::TryInto;
use std::time::Duration;

use crate::cli::WthruCommands;
use crate::commands::state_proof::make_state_proof;
use crate::commands::token::check_transaction_result;
use crate::config::Config;
use crate::error::CliError;
use crate::keys::LoadedKey;
use crate::output;
use crate::utils::validate_address_or_hex;

use thru_base::rpc_types::ProofType;
use thru_base::tn_tools::Pubkey;
use thru_base::txn_lib::Transaction;
use thru_base::txn_tools::{EOA_PROGRAM, TransactionBuilder};
use thru_client::{Account as ChainAccount, Client, ClientBuilder, TransactionDetails};

const WTHRU_PROGRAM_FEE: u64 = 0;
const WTHRU_TRANSFER_FEE: u64 = 0;
const WTHRU_DECIMALS: u8 = 9;
const TX_TIMEOUT_SECS: u64 = 30;
/* tn_wthru_vault_metadata (tn_wthru_program.h): packed, account_type
(TN_WTHRU_ACCOUNT_TYPE_VAULT_V1) at byte 0, then the mint and last balance. */
const VAULT_METADATA_ACCOUNT_TYPE_OFFSET: usize = 0;
const VAULT_METADATA_MINT_OFFSET: usize = 1;
const VAULT_METADATA_LAST_BALANCE_OFFSET: usize = 33;
const VAULT_METADATA_SIZE: usize = 41;
/* TN_WTHRU_ACCOUNT_TYPE_VAULT_V1 */
const VAULT_ACCOUNT_TYPE_V1: u8 = 1;

/// Main WTHRU command router
pub async fn handle_wthru_command(
    config: &Config,
    subcommand: WthruCommands,
    json_format: bool,
) -> Result<(), CliError> {
    match subcommand {
        WthruCommands::Initialize {
            fee_payer,
            program,
            token_program,
        } => {
            initialize_wthru(
                config,
                fee_payer.as_deref(),
                program.as_deref(),
                token_program.as_deref(),
                json_format,
            )
            .await
        }
        WthruCommands::Deposit {
            dest_token_account,
            amount,
            fee_payer,
            program,
            token_program,
            skip_transfer,
        } => {
            deposit_wthru(
                config,
                &dest_token_account,
                amount,
                fee_payer.as_deref(),
                program.as_deref(),
                token_program.as_deref(),
                skip_transfer,
                json_format,
            )
            .await
        }
        WthruCommands::Withdraw {
            wthru_token_account,
            recipient,
            amount,
            fee_payer,
            program,
            token_program,
        } => {
            withdraw_wthru(
                config,
                &wthru_token_account,
                &recipient,
                amount,
                fee_payer.as_deref(),
                program.as_deref(),
                token_program.as_deref(),
                json_format,
            )
            .await
        }
    }
}

async fn initialize_wthru(
    config: &Config,
    fee_payer_name: Option<&str>,
    program_override: Option<&str>,
    token_program_override: Option<&str>,
    json_format: bool,
) -> Result<(), CliError> {
    let fee_payer_keypair = config.keys.load_fee_payer(fee_payer_name)?;
    let (wthru_program_pubkey, wthru_program_bytes) =
        resolve_wthru_program_pubkey(config, program_override)?;
    let (token_program_pubkey, token_program_bytes) =
        resolve_token_program_pubkey(config, token_program_override)?;

    let mint_seed = wthru_mint_seed();
    let mint_account_bytes =
        derive_mint_account_bytes(&token_program_bytes, &wthru_program_bytes, &mint_seed);
    let vault_account_bytes = derive_vault_account_bytes(&wthru_program_bytes);

    let mint_account_pubkey = Pubkey::from_bytes(&mint_account_bytes);
    let vault_account_pubkey = Pubkey::from_bytes(&vault_account_bytes);

    let client = create_rpc_client(config)?;

    ensure_account_absent(&client, &mint_account_pubkey, "mint").await?;
    ensure_account_absent(&client, &vault_account_pubkey, "vault").await?;

    let (nonce, _balance) = fetch_nonce_and_balance(&client, &fee_payer_keypair).await?;
    let block_height = client.get_block_height().await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get block height: {}", e))
    })?;

    let chain_info = client.get_chain_info().await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get chain info: {}", e))
    })?;

    let mint_proof =
        make_state_proof(&client, &mint_account_pubkey, ProofType::Creating, None).await?;
    let vault_proof =
        make_state_proof(&client, &vault_account_pubkey, ProofType::Creating, None).await?;

    let transaction = TransactionBuilder::build_wthru_initialize_mint(
        fee_payer_keypair.public_key,
        wthru_program_bytes,
        token_program_bytes,
        mint_account_bytes,
        vault_account_bytes,
        WTHRU_DECIMALS,
        mint_seed,
        mint_proof,
        vault_proof,
        WTHRU_PROGRAM_FEE,
        nonce,
        block_height.locally_executed_height,
    )
    .map_err(|e| CliError::TransactionSubmission(format!("Failed to build transaction: {}", e)))?;

    let mut transaction = transaction.with_chain_id(chain_info.chain_id);
    crate::signing::sign_transaction(&mut transaction, &fee_payer_keypair).map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to sign transaction: {}", e))
    })?;

    let transaction_details = submit_transaction(&client, &transaction).await?;
    check_transaction_result(&transaction_details, json_format)?;

    let mint_addr = mint_account_pubkey.to_string();
    let vault_addr = vault_account_pubkey.to_string();
    let signature = transaction_details.signature.as_str().to_string();

    if json_format {
        let response = json!({
            "initialize": {
                "status": "success",
                "signature": signature,
                "mint": mint_addr,
                "vault": vault_addr,
                "decimals": WTHRU_DECIMALS,
                "token_program": token_program_pubkey.to_string(),
                "wthru_program": wthru_program_pubkey.to_string(),
            }
        });
        output::print_output(response, true);
    } else {
        println!(
            "Initialized WTHRU mint {} (vault {})",
            mint_addr, vault_addr
        );
        println!("Transaction signature: {}", signature);
    }

    Ok(())
}

/// Wrap native THRU into WTHRU.
///
/// Without `skip_transfer` this sends ONE Multicall transaction: the EOA
/// program's `Transfer` of `amount` from the fee payer into the vault, then the
/// WTHRU `Deposit` crediting `dest_token_account`. Both callees revert the
/// whole transaction on failure, so the funds cannot sit unattributed in the
/// vault between the two steps; see the module comment.
///
/// With `skip_transfer` it sends only the deposit instruction, which settles
/// the delta already pending in the vault (whoever funded it) and mints it to
/// `dest_token_account`. `amount` must equal that delta.
async fn deposit_wthru(
    config: &Config,
    dest_token_account: &str,
    amount: u64,
    fee_payer_name: Option<&str>,
    program_override: Option<&str>,
    token_program_override: Option<&str>,
    skip_transfer: bool,
    json_format: bool,
) -> Result<(), CliError> {
    if amount == 0 {
        return Err(CliError::Validation(
            "Deposit amount must be greater than zero".to_string(),
        ));
    }

    let fee_payer_keypair = config.keys.load_fee_payer(fee_payer_name)?;
    let (_wthru_program_pubkey, wthru_program_bytes) =
        resolve_wthru_program_pubkey(config, program_override)?;
    let (_token_program_pubkey, token_program_bytes) =
        resolve_token_program_pubkey(config, token_program_override)?;

    let mint_seed = wthru_mint_seed();
    let mint_account_bytes =
        derive_mint_account_bytes(&token_program_bytes, &wthru_program_bytes, &mint_seed);
    let mint_account_pubkey = Pubkey::from_bytes(&mint_account_bytes);
    let vault_account_bytes = derive_vault_account_bytes(&wthru_program_bytes);
    let vault_account_pubkey = Pubkey::from_bytes(&vault_account_bytes);

    let dest_token_bytes = validate_address_or_hex(dest_token_account)?;
    let dest_token_pubkey = Pubkey::from_bytes(&dest_token_bytes);

    let client = create_rpc_client(config)?;

    let mint_info = fetch_account(&client, &mint_account_pubkey, "mint").await?;
    ensure_account_owner(&mint_info, &token_program_bytes, "mint")?;

    let (vault_meta, vault_balance) = fetch_vault_state(&client, &vault_account_pubkey).await?;
    if vault_meta.mint != mint_account_bytes {
        return Err(CliError::Validation(
            "Vault metadata mint does not match derived WTHRU mint".to_string(),
        ));
    }

    validate_token_account(
        &client,
        &dest_token_pubkey,
        &mint_account_bytes,
        &token_program_bytes,
        None,
    )
    .await?;

    let (nonce, balance) = fetch_nonce_and_balance(&client, &fee_payer_keypair).await?;

    // The deposit mints the vault's whole pending delta. Refuse to fold a
    // delta someone else left behind into this deposit; --skip-transfer is the
    // explicit way to settle it. This is best effort: a standalone transfer
    // that lands after this read but before our transaction executes is still
    // minted to our destination.
    if !skip_transfer && vault_balance != vault_meta.last_balance {
        return Err(CliError::Validation(
            "Vault has pending deposits; settle them (use --skip-transfer if needed)".to_string(),
        ));
    }

    let multicall_program_bytes = if skip_transfer {
        check_pending_matches_amount(vault_balance, vault_meta.last_balance, amount)?;
        None
    } else {
        let required = amount.checked_add(WTHRU_TRANSFER_FEE).ok_or_else(|| {
            CliError::Validation("Deposit amount plus fee overflows".to_string())
        })?;
        if balance < required {
            return Err(CliError::Validation(format!(
                "Insufficient balance. Required {} (deposit {} + fee {}), available {}",
                required, amount, WTHRU_TRANSFER_FEE, balance
            )));
        }

        let multicall_program_pubkey = config.get_multicall_program_pubkey()?;
        ensure_account_exists(&client, &multicall_program_pubkey, "multicall program").await?;
        let bytes = multicall_program_pubkey.to_bytes().map_err(|e| {
            CliError::Crypto(format!("Failed to decode multicall program pubkey: {}", e))
        })?;
        Some(bytes)
    };

    let block_height = client.get_block_height().await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get block height: {}", e))
    })?;

    let chain_info = client.get_chain_info().await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get chain info: {}", e))
    })?;

    let deposit_tx = match multicall_program_bytes {
        Some(multicall_program_bytes) => TransactionBuilder::build_wthru_deposit_with_transfer(
            fee_payer_keypair.public_key,
            multicall_program_bytes,
            EOA_PROGRAM,
            wthru_program_bytes,
            token_program_bytes,
            mint_account_bytes,
            vault_account_bytes,
            dest_token_bytes,
            amount,
            WTHRU_TRANSFER_FEE,
            nonce,
            block_height.locally_executed_height,
        ),
        None => TransactionBuilder::build_wthru_deposit(
            fee_payer_keypair.public_key,
            wthru_program_bytes,
            token_program_bytes,
            mint_account_bytes,
            vault_account_bytes,
            dest_token_bytes,
            WTHRU_PROGRAM_FEE,
            nonce,
            block_height.locally_executed_height,
        ),
    }
    .map_err(|e| CliError::TransactionSubmission(format!("Failed to build deposit: {}", e)))?;

    let mut deposit_tx = deposit_tx.with_chain_id(chain_info.chain_id);
    crate::signing::sign_transaction(&mut deposit_tx, &fee_payer_keypair).map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to sign deposit transaction: {}", e))
    })?;

    let deposit_details = submit_transaction(&client, &deposit_tx).await?;
    check_transaction_result(&deposit_details, json_format)?;

    let signature = deposit_details.signature.as_str().to_string();
    let transfer_included = !skip_transfer;
    if json_format {
        output::print_output(
            deposit_json(
                &signature,
                transfer_included,
                amount,
                &mint_account_pubkey,
                &vault_account_pubkey,
                &dest_token_pubkey,
            ),
            true,
        );
    } else {
        if transfer_included {
            println!(
                "Transferred {} native THRU into vault {} in the deposit transaction",
                amount, vault_account_pubkey
            );
        }
        println!(
            "Minted {} WTHRU into {} (deposit signature: {})",
            amount, dest_token_pubkey, signature
        );
    }

    Ok(())
}

/// With `--skip-transfer` the deposit settles the vault's pending delta, which
/// must be non-zero and equal to `amount`.
fn check_pending_matches_amount(
    vault_balance: u64,
    last_balance: u64,
    amount: u64,
) -> Result<(), CliError> {
    let pending_amount = vault_balance.checked_sub(last_balance).ok_or_else(|| {
        CliError::Validation("Vault balance dropped below recorded last balance".to_string())
    })?;

    if pending_amount == 0 {
        return Err(CliError::Validation(
            "No new native THRU detected in the vault; transfer funds first".to_string(),
        ));
    }

    if pending_amount != amount {
        return Err(CliError::Validation(format!(
            "Vault shows {} pending base units but --amount={}. Adjust the amount or settle outstanding deposits",
            pending_amount, amount
        )));
    }

    Ok(())
}

/// JSON result of `thru wthru deposit`.
///
/// The transfer and the deposit share one transaction, so `signature` is the
/// only signature. `deposit_signature` and `native_transfer_signature` are kept
/// for compatibility with the old two-transaction output and are deprecated:
/// both carry the same signature, and `native_transfer_signature` is `null`
/// when `--skip-transfer` sent no transfer.
fn deposit_json(
    signature: &str,
    transfer_included: bool,
    amount: u64,
    mint: &Pubkey,
    vault: &Pubkey,
    dest_token_account: &Pubkey,
) -> serde_json::Value {
    json!({
        "deposit": {
            "status": "success",
            "signature": signature,
            "native_transfer_included": transfer_included,
            "native_transfer_signature": transfer_included.then_some(signature),
            "deposit_signature": signature,
            "amount": amount,
            "mint": mint.to_string(),
            "vault": vault.to_string(),
            "dest_token_account": dest_token_account.to_string(),
        }
    })
}

async fn withdraw_wthru(
    config: &Config,
    wthru_token_account: &str,
    recipient: &str,
    amount: u64,
    fee_payer_name: Option<&str>,
    program_override: Option<&str>,
    token_program_override: Option<&str>,
    json_format: bool,
) -> Result<(), CliError> {
    if amount == 0 {
        return Err(CliError::Validation(
            "Withdraw amount must be greater than zero".to_string(),
        ));
    }

    let fee_payer_keypair = config.keys.load_fee_payer(fee_payer_name)?;
    let (_wthru_program_pubkey, wthru_program_bytes) =
        resolve_wthru_program_pubkey(config, program_override)?;
    let (_token_program_pubkey, token_program_bytes) =
        resolve_token_program_pubkey(config, token_program_override)?;

    let mint_seed = wthru_mint_seed();
    let mint_account_bytes =
        derive_mint_account_bytes(&token_program_bytes, &wthru_program_bytes, &mint_seed);
    let mint_account_pubkey = Pubkey::from_bytes(&mint_account_bytes);
    let vault_account_bytes = derive_vault_account_bytes(&wthru_program_bytes);
    let vault_account_pubkey = Pubkey::from_bytes(&vault_account_bytes);

    let wthru_token_bytes = validate_address_or_hex(wthru_token_account)?;
    let wthru_token_pubkey = Pubkey::from_bytes(&wthru_token_bytes);
    let recipient_bytes = validate_address_or_hex(recipient)?;
    let recipient_pubkey = Pubkey::from_bytes(&recipient_bytes);

    let client = create_rpc_client(config)?;

    let mint_info = fetch_account(&client, &mint_account_pubkey, "mint").await?;
    ensure_account_owner(&mint_info, &token_program_bytes, "mint")?;

    let (vault_meta, vault_balance) = fetch_vault_state(&client, &vault_account_pubkey).await?;
    if vault_meta.mint != mint_account_bytes {
        return Err(CliError::Validation(
            "Vault metadata mint does not match derived WTHRU mint".to_string(),
        ));
    }

    if vault_meta.last_balance < amount {
        return Err(CliError::Validation(format!(
            "Vault only tracks {} base units but {} requested",
            vault_meta.last_balance, amount
        )));
    }

    if vault_balance < amount {
        return Err(CliError::Validation(
            "Vault balance is lower than requested withdrawal amount".to_string(),
        ));
    }

    let token_state = validate_token_account(
        &client,
        &wthru_token_pubkey,
        &mint_account_bytes,
        &token_program_bytes,
        Some(&fee_payer_keypair.public_key),
    )
    .await?;

    if token_state.amount < amount {
        return Err(CliError::Validation(format!(
            "Token account only holds {} WTHRU",
            token_state.amount
        )));
    }

    ensure_account_exists(&client, &recipient_pubkey, "recipient").await?;

    let (nonce, _balance) = fetch_nonce_and_balance(&client, &fee_payer_keypair).await?;
    let block_height = client.get_block_height().await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get block height: {}", e))
    })?;

    let chain_info = client.get_chain_info().await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get chain info: {}", e))
    })?;

    let withdraw_tx = TransactionBuilder::build_wthru_withdraw(
        fee_payer_keypair.public_key,
        wthru_program_bytes,
        token_program_bytes,
        mint_account_bytes,
        vault_account_bytes,
        wthru_token_bytes,
        recipient_bytes,
        amount,
        WTHRU_PROGRAM_FEE,
        nonce,
        block_height.locally_executed_height,
    )
    .map_err(|e| CliError::TransactionSubmission(format!("Failed to build withdraw: {}", e)))?;

    let mut withdraw_tx = withdraw_tx.with_chain_id(chain_info.chain_id);
    crate::signing::sign_transaction(&mut withdraw_tx, &fee_payer_keypair).map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to sign withdraw transaction: {}", e))
    })?;

    let withdraw_details = submit_transaction(&client, &withdraw_tx).await?;
    check_transaction_result(&withdraw_details, json_format)?;

    let signature = withdraw_details.signature.as_str().to_string();
    if json_format {
        let response = json!({
            "withdraw": {
                "status": "success",
                "signature": signature,
                "amount": amount,
                "mint": mint_account_pubkey.to_string(),
                "vault": vault_account_pubkey.to_string(),
                "token_account": wthru_token_pubkey.to_string(),
                "recipient": recipient_pubkey.to_string(),
            }
        });
        output::print_output(response, true);
    } else {
        println!(
            "Burned {} WTHRU from {} -> sent native THRU to {} (signature: {})",
            amount, wthru_token_pubkey, recipient_pubkey, signature
        );
    }

    Ok(())
}

fn resolve_wthru_program_pubkey(
    config: &Config,
    override_addr: Option<&str>,
) -> Result<(Pubkey, [u8; 32]), CliError> {
    if let Some(addr) = override_addr {
        let bytes = validate_address_or_hex(addr)?;
        return Ok((Pubkey::from_bytes(&bytes), bytes));
    }

    let pubkey = config.get_wthru_program_pubkey()?;
    let bytes = pubkey
        .to_bytes()
        .map_err(|e| CliError::Crypto(format!("Failed to decode WTHRU program pubkey: {}", e)))?;
    Ok((pubkey, bytes))
}

fn resolve_token_program_pubkey(
    config: &Config,
    override_addr: Option<&str>,
) -> Result<(Pubkey, [u8; 32]), CliError> {
    if let Some(addr) = override_addr {
        let bytes = validate_address_or_hex(addr)?;
        return Ok((Pubkey::from_bytes(&bytes), bytes));
    }

    let pubkey = config.get_token_program_pubkey()?;
    let bytes = pubkey
        .to_bytes()
        .map_err(|e| CliError::Crypto(format!("Failed to decode token program pubkey: {}", e)))?;
    Ok((pubkey, bytes))
}

fn create_rpc_client(config: &Config) -> Result<Client, CliError> {
    let rpc_url = config.get_grpc_url()?;
    let timeout = Duration::from_secs(config.timeout_seconds);

    ClientBuilder::new()
        .insecure(config.insecure)
        .http_endpoint(rpc_url)
        .timeout(timeout)
        .auth_token(config.rpc_auth_token()?)
        .announce_pending_signature(config.announce_pending_signature)
        .build()
        .map_err(|e| CliError::TransactionSubmission(format!("Failed to create RPC client: {}", e)))
}

async fn submit_transaction(
    client: &Client,
    transaction: &Transaction,
) -> Result<TransactionDetails, CliError> {
    let transaction_bytes = transaction.to_wire();
    let timeout = Duration::from_secs(TX_TIMEOUT_SECS);
    client
        .execute_transaction(&transaction_bytes, timeout)
        .await
        .map_err(|e| {
            CliError::TransactionSubmission(format!("Failed to execute transaction: {}", e))
        })
}

fn wthru_mint_seed() -> [u8; 32] {
    let mut seed = [0u8; 32];
    seed[..5].copy_from_slice(b"wthru");
    seed
}

fn derive_mint_account_bytes(
    token_program: &[u8; 32],
    wthru_program: &[u8; 32],
    mint_seed: &[u8; 32],
) -> [u8; 32] {
    let mut hasher = Sha256::new();
    hasher.update(wthru_program);
    hasher.update(mint_seed);
    let hash = hasher.finalize();
    let mut derived_seed = [0u8; 32];
    derived_seed.copy_from_slice(&hash[..32]);

    create_program_defined_account_address(token_program, false, &derived_seed)
}

fn derive_vault_account_bytes(wthru_program: &[u8; 32]) -> [u8; 32] {
    let seed = pad_seed(b"vault");
    create_program_defined_account_address(wthru_program, false, &seed)
}

fn create_program_defined_account_address(
    owner: &[u8; 32],
    is_ephemeral: bool,
    seed: &[u8; 32],
) -> [u8; 32] {
    let mut hasher = Sha256::new();
    hasher.update(owner);
    hasher.update(&[if is_ephemeral { 1u8 } else { 0u8 }]);
    hasher.update(seed);
    let hash = hasher.finalize();
    let mut out = [0u8; 32];
    out.copy_from_slice(&hash[..32]);
    out
}

fn pad_seed(seed: &[u8]) -> [u8; 32] {
    let mut padded = [0u8; 32];
    let len = seed.len().min(32);
    padded[..len].copy_from_slice(&seed[..len]);
    padded
}

/// Reject creation when `account` already holds committed on-chain state.
///
/// `is_new` mirrors `TN_ACCOUNT_FLAG_NEW`, which the runtime sets on an
/// account's CREATION state proof (the address has no committed state yet) and
/// clears on the EXISTING proof (`tn_runtime.c`). So an account with real
/// committed data always reads back `is_new == false`:
///   - `None` / `Some(_)` + `is_new`  => empty slot, safe to create over;
///   - `Some(_)` + `!is_new`          => a real account, reject as "already exists".
///
/// This is a best-effort pre-flight check: an unfinalized creation racing in a
/// concurrent block isn't visible here, but the on-chain create then fails, so
/// the "already exists" invariant is still enforced authoritatively on-chain.
async fn ensure_account_absent(
    client: &Client,
    account: &Pubkey,
    label: &str,
) -> Result<(), CliError> {
    if let Some(existing) = client.get_account_info(account, None, None).await.map_err(|e| {
        CliError::TransactionSubmission(format!("Failed to get {} account info: {}", label, e))
    })? {
        if !existing.is_new {
            return Err(CliError::Validation(format!(
                "{} account {} already exists",
                label, account
            )));
        }
    }
    Ok(())
}

async fn ensure_account_exists(
    client: &Client,
    account: &Pubkey,
    label: &str,
) -> Result<(), CliError> {
    if client
        .get_account_info(account, None, None)
        .await
        .map_err(|e| {
            CliError::TransactionSubmission(format!("Failed to get {} account info: {}", label, e))
        })?
        .is_none()
    {
        return Err(CliError::Validation(format!(
            "{} account {} not found",
            label, account
        )));
    }
    Ok(())
}

async fn fetch_nonce_and_balance(
    client: &Client,
    fee_payer: &LoadedKey,
) -> Result<(u64, u64), CliError> {
    let account_info = client
        .get_account_info(&fee_payer.address_string, None, None)
        .await
        .map_err(|e| {
            CliError::TransactionSubmission(format!("Failed to get account info: {}", e))
        })?;

    if let Some(account) = account_info {
        Ok((account.nonce, account.balance))
    } else {
        Err(CliError::AccountNotFound(format!(
            "Fee payer account {} not found",
            fee_payer.address_string
        )))
    }
}

async fn fetch_account(
    client: &Client,
    pubkey: &Pubkey,
    label: &str,
) -> Result<ChainAccount, CliError> {
    client
        .get_account_info(pubkey, None, None)
        .await
        .map_err(|e| {
            CliError::TransactionSubmission(format!("Failed to get {} account info: {}", label, e))
        })?
        .ok_or_else(|| CliError::Validation(format!("{} account {} not found", label, pubkey)))
}

fn ensure_account_owner(
    account: &ChainAccount,
    expected_owner: &[u8; 32],
    label: &str,
) -> Result<(), CliError> {
    let owner_bytes = account
        .owner
        .to_bytes()
        .map_err(|e| CliError::Crypto(format!("Failed to decode {} owner: {}", label, e)))?;
    if owner_bytes != *expected_owner {
        return Err(CliError::Validation(format!(
            "{} account owner does not match expected program",
            label
        )));
    }
    Ok(())
}

async fn fetch_vault_state(
    client: &Client,
    vault_pubkey: &Pubkey,
) -> Result<(VaultMetadata, u64), CliError> {
    let account = fetch_account(client, vault_pubkey, "vault").await?;
    let data = decode_account_data(&account, "vault")?;
    let meta = parse_vault_metadata(&data)?;
    Ok((meta, account.balance))
}

fn decode_account_data(account: &ChainAccount, label: &str) -> Result<Vec<u8>, CliError> {
    let encoded = account
        .data
        .as_ref()
        .ok_or_else(|| CliError::Validation(format!("{} account data is not available", label)))?;
    general_purpose::STANDARD.decode(encoded).map_err(|e| {
        CliError::Validation(format!("Failed to decode {} account data: {}", label, e))
    })
}

fn parse_vault_metadata(data: &[u8]) -> Result<VaultMetadata, CliError> {
    if data.len() != VAULT_METADATA_SIZE {
        return Err(CliError::Validation(format!(
            "Vault metadata is {} bytes (expected {})",
            data.len(),
            VAULT_METADATA_SIZE
        )));
    }
    let account_type = data[VAULT_METADATA_ACCOUNT_TYPE_OFFSET];
    if account_type != VAULT_ACCOUNT_TYPE_V1 {
        return Err(CliError::Validation(format!(
            "Vault account type {} is not a WTHRU vault (expected {})",
            account_type, VAULT_ACCOUNT_TYPE_V1
        )));
    }
    let mut mint = [0u8; 32];
    mint.copy_from_slice(&data[VAULT_METADATA_MINT_OFFSET..VAULT_METADATA_MINT_OFFSET + 32]);
    let last_balance_bytes: [u8; 8] = data
        [VAULT_METADATA_LAST_BALANCE_OFFSET..VAULT_METADATA_LAST_BALANCE_OFFSET + 8]
        .try_into()
        .map_err(|_| CliError::Validation("Failed to parse vault last balance".to_string()))?;
    Ok(VaultMetadata {
        mint,
        last_balance: u64::from_le_bytes(last_balance_bytes),
    })
}

async fn validate_token_account(
    client: &Client,
    account_pubkey: &Pubkey,
    expected_mint: &[u8; 32],
    expected_token_program: &[u8; 32],
    expected_owner: Option<&[u8; 32]>,
) -> Result<TokenAccountData, CliError> {
    let account = fetch_account(client, account_pubkey, "token").await?;
    ensure_account_owner(&account, expected_token_program, "token")?;
    let data = decode_account_data(&account, "token")?;
    let parsed = parse_token_account(&data)?;
    if parsed.mint != *expected_mint {
        return Err(CliError::Validation(
            "Token account mint does not match WTHRU mint".to_string(),
        ));
    }
    if parsed.is_frozen {
        return Err(CliError::Validation("Token account is frozen".to_string()));
    }
    if let Some(owner) = expected_owner {
        if parsed.owner != *owner {
            return Err(CliError::Validation(
                "Token account owner must match the fee payer".to_string(),
            ));
        }
    }
    Ok(parsed)
}

/// Decode a token account through the token ABI's account root (byte 0 is
/// the token account discriminator).
fn parse_token_account(data: &[u8]) -> Result<TokenAccountData, CliError> {
    let decoded = crate::commands::token::decode_token_account_blob(data)
        .map_err(|e| CliError::Validation(format!("Invalid token account: {}", e)))?;
    if decoded.is_closed {
        return Err(CliError::Validation("Token account is closed".to_string()));
    }
    Ok(TokenAccountData {
        mint: decoded.mint,
        owner: decoded.owner,
        amount: decoded.amount,
        is_frozen: decoded.is_frozen,
    })
}

struct VaultMetadata {
    mint: [u8; 32],
    last_balance: u64,
}

struct TokenAccountData {
    mint: [u8; 32],
    owner: [u8; 32],
    amount: u64,
    is_frozen: bool,
}

#[cfg(test)]
mod tests {
    use super::*;

    fn vault_fixture() -> Vec<u8> {
        let mut data = vec![0u8; VAULT_METADATA_SIZE];
        data[0] = VAULT_ACCOUNT_TYPE_V1;
        data[1..33].fill(0x5a);
        data[33..41].copy_from_slice(&1_234u64.to_le_bytes());
        data
    }

    #[test]
    fn vault_metadata_decodes_after_the_account_type() {
        let meta = parse_vault_metadata(&vault_fixture()).unwrap();
        assert_eq!(meta.mint, [0x5a; 32]);
        assert_eq!(meta.last_balance, 1_234);
    }

    #[test]
    fn vault_metadata_rejects_wrong_type_or_size() {
        let mut data = vault_fixture();
        data[0] = 0;
        assert!(parse_vault_metadata(&data).is_err());
        assert!(parse_vault_metadata(&vault_fixture()[..40]).is_err());
        let mut long = vault_fixture();
        long.push(0);
        assert!(parse_vault_metadata(&long).is_err());
    }

    #[test]
    fn token_account_decodes_through_the_token_abi() {
        let mut data = vec![2u8];
        data.extend_from_slice(&[0x11; 32]);
        data.extend_from_slice(&[0x22; 32]);
        data.extend_from_slice(&77u64.to_le_bytes());
        data.push(1);
        let parsed = parse_token_account(&data).unwrap();
        assert_eq!(parsed.mint, [0x11; 32]);
        assert_eq!(parsed.owner, [0x22; 32]);
        assert_eq!(parsed.amount, 77);
        assert!(parsed.is_frozen);
        assert!(parse_token_account(&[0u8; 74]).is_err());
    }

    #[test]
    fn skip_transfer_requires_a_pending_delta_equal_to_amount() {
        assert!(check_pending_matches_amount(1_500, 1_000, 500).is_ok());
        // Nothing pending.
        assert!(check_pending_matches_amount(1_000, 1_000, 500).is_err());
        // Pending delta differs from --amount.
        assert!(check_pending_matches_amount(1_400, 1_000, 500).is_err());
        // Vault below its recorded balance.
        assert!(check_pending_matches_amount(900, 1_000, 500).is_err());
    }

    #[test]
    fn deposit_json_reports_one_signature_for_the_atomic_transaction() {
        let (mint, vault, dest) = (
            Pubkey::from_bytes(&[1u8; 32]),
            Pubkey::from_bytes(&[2u8; 32]),
            Pubkey::from_bytes(&[3u8; 32]),
        );

        let atomic = deposit_json("sig", true, 42, &mint, &vault, &dest);
        let d = &atomic["deposit"];
        assert_eq!(d["signature"], "sig");
        assert_eq!(d["deposit_signature"], "sig");
        assert_eq!(d["native_transfer_signature"], "sig");
        assert_eq!(d["native_transfer_included"], true);
        assert_eq!(d["amount"], 42);
        assert_eq!(d["vault"], vault.to_string());
        assert_eq!(d["dest_token_account"], dest.to_string());

        let settle_only = deposit_json("sig", false, 42, &mint, &vault, &dest);
        let d = &settle_only["deposit"];
        assert_eq!(d["deposit_signature"], "sig");
        assert!(d["native_transfer_signature"].is_null());
        assert_eq!(d["native_transfer_included"], false);
    }
}
