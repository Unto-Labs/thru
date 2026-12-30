//! Transaction signing and execution commands

use crate::cli::TxnCommands;
use crate::commands::abi::{
    AbiDecoder, AbiRoot, abi_account_header, abi_yaml_from_account_data, official_abi_accounts,
};
use crate::commands::debug::run_txn_debug;
use crate::commands::program_abi::fetch_account_at;
use crate::commands::state_proof::make_state_proof as make_state_proof_util;
use crate::config::Config;
use crate::error::CliError;
use crate::output;
use crate::utils::format_vm_error;
use base64::Engine;
use base64::engine::general_purpose;
use std::collections::HashMap;
use std::io::{self, Write};
use std::time::Duration;
use thru_base::rpc_types::ProofType;
use thru_base::tn_tools::Pubkey;
use thru_base::txn_lib::{TnPubkey, Transaction};
use thru_client::{Client, ClientBuilder, Event};

/// Handle transaction-related commands
pub async fn handle_txn_command(
    config: &Config,
    subcommand: TxnCommands,
    json_format: bool,
) -> Result<(), CliError> {
    match subcommand {
        TxnCommands::Sign {
            program,
            instruction_data,
            fee_payer,
            fee,
            compute_units,
            state_units,
            memory_units,
            expiry_after,
            readwrite_accounts,
            readonly_accounts,
        } => {
            sign_transaction(
                config,
                &program,
                &instruction_data,
                fee_payer.as_deref(),
                fee,
                compute_units,
                state_units,
                memory_units,
                expiry_after,
                &readwrite_accounts,
                &readonly_accounts,
                json_format,
            )
            .await
        }
        TxnCommands::Execute {
            program,
            instruction_data,
            fee_payer,
            fee,
            compute_units,
            state_units,
            memory_units,
            expiry_after,
            timeout,
            readwrite_accounts,
            readonly_accounts,
        } => {
            execute_transaction(
                config,
                &program,
                &instruction_data,
                fee_payer.as_deref(),
                fee,
                compute_units,
                state_units,
                memory_units,
                expiry_after,
                timeout,
                &readwrite_accounts,
                &readonly_accounts,
                json_format,
            )
            .await
        }
        TxnCommands::MakeStateProof {
            proof_type,
            account,
            slot,
        } => make_state_proof(config, &proof_type, &account, slot, json_format).await,
        TxnCommands::Get {
            signature,
            retry_count,
            raw,
        } => get_transaction(config, &signature, json_format, retry_count, raw).await,
        TxnCommands::Debug {
            signature,
            include_state_before,
            include_state_after,
            include_account_data,
            output_trace,
            inline_trace,
            include_memory_dump,
        } => {
            run_txn_debug(
                config,
                &signature,
                include_state_before,
                include_state_after,
                include_account_data,
                include_memory_dump,
                output_trace.as_deref(),
                inline_trace,
                json_format,
            )
            .await
        }
        TxnCommands::Sort { pubkeys } => sort_pubkeys(&pubkeys, json_format),
    }
}

/// Sign a transaction and output as base64 string
async fn sign_transaction(
    config: &Config,
    program: &str,
    instruction_data: &str,
    fee_payer: Option<&str>,
    fee: u64,
    compute_units: u32,
    state_units: u16,
    memory_units: u16,
    expiry_after: u32,
    readwrite_accounts: &[String],
    readonly_accounts: &[String],
    json_format: bool,
) -> Result<(), CliError> {
    // Parse instruction data from hex
    let instruction_bytes = hex::decode(instruction_data)
        .map_err(|e| CliError::Validation(format!("Invalid hex instruction data: {}", e)))?;

    // Build and sign transaction
    let (transaction_bytes, fee_payer_signer) = build_and_sign_transaction(
        config,
        program,
        &instruction_bytes,
        fee_payer,
        fee,
        compute_units,
        state_units,
        memory_units,
        expiry_after,
        readwrite_accounts,
        readonly_accounts,
    )
    .await?;

    // The exact signed bytes, encoded as base64
    let base64_transaction = general_purpose::STANDARD.encode(&transaction_bytes);

    if json_format {
        let response = serde_json::json!({
            "transaction_sign": {
                "status": "success",
                "base64_transaction": base64_transaction,
                "size_bytes": transaction_bytes.len()
            }
        });
        let response = fee_payer_signer.add_ledger_preview(response, "transaction_sign");
        let response = fee_payer_signer.add_trezor_preview(response, "transaction_sign");
        output::print_output(response, true);
    } else {
        println!("{}", base64_transaction);
    }

    Ok(())
}

fn write_nonce_retry_notice(
    output: &mut impl Write,
    signer: &crate::signing::ResolvedSigner,
    attempt: u32,
    max_attempts: u32,
) -> io::Result<()> {
    if signer.is_ledger() {
        writeln!(
            output,
            "Nonce too low; rebuilding the transaction. Review the new transaction hash and approve on your Ledger (attempt {attempt}/{max_attempts})."
        )?;
    }
    Ok(())
}

/// Execute a transaction and print response
async fn execute_transaction(
    config: &Config,
    program: &str,
    instruction_data: &str,
    fee_payer: Option<&str>,
    fee: u64,
    compute_units: u32,
    state_units: u16,
    memory_units: u16,
    expiry_after: u32,
    timeout: u64,
    readwrite_accounts: &[String],
    readonly_accounts: &[String],
    json_format: bool,
) -> Result<(), CliError> {
    // Parse instruction data from hex
    let instruction_bytes = hex::decode(instruction_data)
        .map_err(|e| CliError::Validation(format!("Invalid hex instruction data: {}", e)))?;

    // Create RPC client
    let client = create_rpc_client(config)?;

    let timeout_duration = Duration::from_secs(timeout);
    /* TN_RUNTIME_TXN_ERR_NONCE_TOO_LOW = (int)(0x01 | 0xFFFFFE00) = -511 */
    const TN_ERR_NONCE_TOO_LOW: i32 = -511;
    const MAX_NONCE_RETRIES: u32 = 3;

    /* Retry loop: on nonce-too-low errors the RPC may return a stale nonce;
    rebuild and re-sign with a fresh nonce fetch on each attempt. */
    let mut transaction_details_opt = None;
    let mut last_signer = None;
    for attempt in 0..MAX_NONCE_RETRIES {
        if attempt > 0 {
            write_nonce_retry_notice(
                &mut io::stderr(),
                last_signer.as_ref().expect("previous attempt has a signer"),
                attempt + 1,
                MAX_NONCE_RETRIES,
            )
            .expect("failed to write Ledger retry notice");
            /* Close the previous attempt's Ledger connection before the next
            one opens: hidapi opens devices exclusively on macOS. */
            drop(last_signer.take());
            tokio::time::sleep(Duration::from_millis(500)).await;
        }

        /* Build and sign transaction (fetches fresh nonce each attempt) */
        let (transaction_bytes, fee_payer_signer) = build_and_sign_transaction(
            config,
            program,
            &instruction_bytes,
            fee_payer,
            fee,
            compute_units,
            state_units,
            memory_units,
            expiry_after,
            readwrite_accounts,
            readonly_accounts,
        )
        .await?;

        let details = client
            .execute_transaction(&transaction_bytes, timeout_duration)
            .await
            .map_err(|e| {
                CliError::TransactionSubmission(format!("Failed to execute transaction: {:?}", e))
            })?;

        let is_nonce_err = details.execution_result as i32 == TN_ERR_NONCE_TOO_LOW;
        transaction_details_opt = Some(details);
        last_signer = Some(fee_payer_signer);
        if !is_nonce_err {
            break;
        }
    }
    let transaction_details = transaction_details_opt.unwrap();

    let has_failure =
        transaction_details.execution_result != 0 || transaction_details.vm_error != 0;
    if has_failure {
        let vm_error_label = format_vm_error(transaction_details.vm_error);
        let vm_error_display = if transaction_details.vm_error != 0 {
            format!("{} ({})", transaction_details.vm_error, vm_error_label)
        } else {
            "0".to_string()
        };
        let user_error_label = if transaction_details.user_error_code != 0 {
            format!("0x{:X}", transaction_details.user_error_code)
        } else {
            "0x0".to_string()
        };
        let message = format!(
            "Transaction failed (execution_result={} (hex 0x{:X}), vm_error={}, user_error={})",
            transaction_details.execution_result,
            transaction_details.execution_result,
            vm_error_display,
            user_error_label
        );

        if !json_format {
            output::print_error(&message);
        }

        return Err(CliError::TransactionFailed {
            message,
            execution_result: transaction_details.execution_result,
            vm_error: transaction_details.vm_error,
            vm_error_label,
            user_error_code: transaction_details.user_error_code,
            user_error_label,
            signature: transaction_details.signature.as_str().to_string(),
        });
    }

    let events_json = events_to_json(config, &client, &transaction_details.events, None).await;

    // Format and display the result
    if json_format {
        let response = serde_json::json!({
            "transaction_execute": {
            "status": "success",
            "signature": transaction_details.signature.as_str(),
            "slot": transaction_details.slot,
            "compute_units_consumed": transaction_details.compute_units_consumed,
            "memory_units_consumed": transaction_details.memory_units_consumed,
            "state_units_consumed": transaction_details.state_units_consumed,
            "execution_result": transaction_details.execution_result,
            "vm_error": transaction_details.vm_error,
            "vm_error_name": format_vm_error(transaction_details.vm_error),
            "user_error_code": transaction_details.user_error_code,
            "events_count": transaction_details.events_cnt,
            "events_size": transaction_details.events_sz,
            "pages_used": transaction_details.pages_used,
            "readwrite_accounts": transaction_details.rw_accounts.iter().map(|pk| pk.as_str().to_string()).collect::<Vec<_>>(),
            "readonly_accounts": transaction_details.ro_accounts.iter().map(|pk| pk.as_str().to_string()).collect::<Vec<_>>(),
            "events": events_json
            }
        });
        let response = match &last_signer {
            Some(signer) => {
                let response = signer.add_ledger_preview(response, "transaction_execute");
                signer.add_trezor_preview(response, "transaction_execute")
            }
            None => response,
        };
        output::print_output(response, true);
    } else {
        output::print_success(&format!("Transaction executed successfully"));
        println!("Signature: {}", transaction_details.signature.as_str());
        println!("Slot: {}", transaction_details.slot);
        println!(
            "Compute Units Consumed: {}",
            transaction_details.compute_units_consumed
        );
        println!(
            "Memory Units Consumed: {}",
            transaction_details.memory_units_consumed
        );
        println!(
            "State Units Consumed: {}",
            transaction_details.state_units_consumed
        );
        println!("Execution Result: {}", transaction_details.execution_result);
        println!(
            "VM Error: {}",
            format_vm_error(transaction_details.vm_error)
        );
        println!("User Error Code: {}", transaction_details.user_error_code);
        println!("Events Count: {}", transaction_details.events_cnt);
        println!("Events Size: {}", transaction_details.events_sz);
        println!("Pages Used: {}", transaction_details.pages_used);

        if !transaction_details.rw_accounts.is_empty() {
            println!("\nRead-write Accounts:");
            for account in &transaction_details.rw_accounts {
                println!("  {}", account.as_str());
            }
        }

        if !transaction_details.ro_accounts.is_empty() {
            println!("\nRead-only Accounts:");
            for account in &transaction_details.ro_accounts {
                println!("  {}", account.as_str());
            }
        }

        // Display events if any are present
        if transaction_details.events_cnt > 0 {
            print!("{}", events_text(&events_json));
        }
    }

    Ok(())
}

/// Build and sign a transaction with the given parameters
pub(super) async fn build_and_sign_transaction(
    config: &Config,
    program: &str,
    instruction_data: &[u8],
    fee_payer: Option<&str>,
    fee: u64,
    compute_units: u32,
    state_units: u16,
    memory_units: u16,
    expiry_after: u32,
    readwrite_accounts: &[String],
    readonly_accounts: &[String],
) -> Result<(Vec<u8>, crate::signing::ResolvedSigner), CliError> {
    // Resolve fee payer account
    // A local key or a Ledger key (key name or `ledger://` URI).
    let fee_payer_key = fee_payer.unwrap_or("default");
    let fee_payer_signer = crate::signing::resolve_signer(config, fee_payer_key)?;

    // Resolve program public key
    let program_pubkey = resolve_program_public_key(config, program)?;

    // Create RPC client to get current nonce and slot
    let client = create_rpc_client(config)?;

    // Get current nonce from fee payer account
    let account_info = client
        .get_account_info(&fee_payer_signer.address, None, None)
        .await
        .map_err(|e| CliError::NonceManagement(format!("Failed to get account info: {}", e)))?;

    let nonce = if let Some(account) = account_info {
        account.nonce
    } else {
        return Err(CliError::AccountNotFound(format!(
            "Fee payer account {} not found",
            fee_payer_signer.address.as_str()
        )));
    };

    // Get current block height
    let block_height = client
        .get_block_height()
        .await
        .map_err(|e| CliError::NonceManagement(format!("Failed to get block height: {}", e)))?;

    // Get chain info so the transaction is bound to the network we are talking to
    let chain_info = client
        .get_chain_info()
        .await
        .map_err(|e| CliError::TransactionSubmission(format!("Failed to get chain info: {}", e)))?;

    // Parse account lists
    let rw_accounts: Result<Vec<TnPubkey>, CliError> = readwrite_accounts
        .iter()
        .map(|addr| crate::utils::validate_address_or_hex(addr))
        .collect();
    let rw_accounts = validate_and_process_accounts(rw_accounts?)?;

    let r_accounts: Result<Vec<TnPubkey>, CliError> = readonly_accounts
        .iter()
        .map(|addr| crate::utils::validate_address_or_hex(addr))
        .collect();
    let r_accounts = validate_and_process_accounts(r_accounts?)?;

    // Build transaction
    let mut transaction = Transaction::new(fee_payer_signer.public_key, program_pubkey, fee, nonce)
        .with_instructions(instruction_data.to_vec())
        .with_compute_units(compute_units)
        .with_state_units(state_units)
        .with_memory_units(memory_units)
        .with_expiry_after(expiry_after)
        .with_start_slot(block_height.locally_executed_height)
        .with_chain_id(chain_info.chain_id);

    // Add account lists if provided
    if !rw_accounts.is_empty() {
        transaction = transaction.with_rw_accounts(rw_accounts);
    }
    if !r_accounts.is_empty() {
        transaction = transaction.with_r_accounts(r_accounts);
    }

    // Sign the transaction; submit exactly the signed bytes.
    let wire = crate::signing::sign_transaction_for(&mut transaction, &fee_payer_signer, |e| {
        CliError::Crypto(format!("Failed to sign transaction: {e}"))
    })?;

    Ok((wire, fee_payer_signer))
}

/// Resolve program metadata, a public address, or an explicit key source.
fn resolve_program_public_key(config: &Config, program: &str) -> Result<TnPubkey, CliError> {
    config.keys.resolve_public_key(program)
}

/// A program's official on-chain ABI, as a revision and YAML.
type ProgramAbi = Option<(u64, String)>;

/// A program's official on-chain ABI as it stood at the end of `slot`, or
/// with no slot, as it stands now. `None` when the program had none; `Err`
/// when the lookup itself failed. The second is the ABI as it stands now
/// when the program had none at `slot`. A program created with
/// `--ephemeral` has its ABI at the ephemeral address, which is read only
/// when the permanent one holds nothing.
async fn fetch_program_abi(
    config: &Config,
    client: &Client,
    program: &Pubkey,
    slot: Option<u64>,
) -> Result<(ProgramAbi, ProgramAbi), CliError> {
    let abi_manager = config.get_abi_manager_pubkey()?;
    let program_bytes = program
        .to_bytes()
        .map_err(|e| CliError::Validation(e.to_string()))?;
    let abi_of = |(_, data): (u64, Vec<u8>)| {
        abi_account_header(&data)
            .map(|(revision, _, _)| revision)
            .zip(abi_yaml_from_account_data(&data))
    };
    let mut later = None;
    for ephemeral in [false, true] {
        let (_, abi_account) = official_abi_accounts(&program_bytes, &abi_manager, ephemeral)?;
        let (then, now) = fetch_account_at(client, &abi_account, slot).await?;
        if let Some(then) = then {
            return Ok((abi_of(then), None));
        }
        later = later.or(now.and_then(abi_of));
    }
    Ok((None, later))
}

/// What decodes a program's events: the revision of its official on-chain
/// ABI and the decoder made from it. `Ok(None)` when the program has no ABI
/// or its ABI declares no events type, which says nothing about events.
/// `Err` is why there should have been a decode and there is none.
type EventDecoder = Result<Option<(u64, AbiDecoder)>, String>;

/// The decoder for a program's events, made once from the lookup of its ABI.
fn event_decoder<E: std::fmt::Display>(abi: Result<Option<(u64, String)>, E>) -> EventDecoder {
    let Some((revision, yaml)) = abi.map_err(|e| format!("ABI lookup failed: {e}"))? else {
        return Ok(None);
    };
    let decoder = AbiDecoder::new(&yaml, AbiRoot::Event)
        .map_err(|reason| format!("the program's ABI (revision {revision}): {reason}"))?;
    Ok(decoder.map(|decoder| (revision, decoder)))
}

/// The decoder for a program's events from the lookup of its ABI at a slot
/// and, when it had none then, now. A program whose ABI, published only
/// after the slot, declares an events type gets a reason, whether or not
/// that ABI loads: without one its events would look like those of a
/// program with no ABI.
fn slot_event_decoder<E: std::fmt::Display>(
    abi: Result<(ProgramAbi, ProgramAbi), E>,
) -> EventDecoder {
    let (then, later) = abi.map_err(|e| format!("ABI lookup failed: {e}"))?;
    let later_revision = later.as_ref().map(|(revision, _)| *revision);
    if let (None, Some(revision)) = (&then, later_revision) {
        if !matches!(event_decoder::<E>(Ok(later)), Ok(None)) {
            return Err(format!(
                "the program had no ABI at this transaction's slot; its ABI (revision {revision}) was published later"
            ));
        }
    }
    event_decoder::<E>(Ok(then))
}

/// Decoded JSON, in bytes, that the events of one transaction may add up
/// to. Nothing caps how many events a transaction emits, so without a
/// budget a program could make one receipt cost unbounded time and memory.
const EVENT_DECODE_BUDGET: usize = 1 << 20;

/// What one decode takes from the budget at least, whatever it produced. It
/// caps the number of decodes at 256, and with it the time spent on events
/// that decode to little or do not decode.
const EVENT_DECODE_MIN_CHARGE: usize = 1 << 12;

/// Programs whose ABI is looked up for one transaction. A transaction names
/// up to 1024 accounts and each can be a program that emits, which costs up
/// to two account reads and a decoder kept until the receipt is printed.
const EVENT_ABI_LOOKUPS: usize = 8;

/// How long the ABI lookups of one transaction may take together.
const EVENT_ABI_LOOKUP_TIME: Duration = Duration::from_secs(10);

/// The decoder of each program that emitted one of `events`, as `lookup`
/// gives it. A program past the lookup limits gets the reason instead.
async fn event_decoders<'a, F: Future<Output = EventDecoder>>(
    events: &'a [Event],
    lookup: impl Fn(&'a Pubkey) -> F,
) -> HashMap<&'a str, EventDecoder> {
    let programs = || events.iter().filter_map(|event| event.program.as_ref());
    let mut decoders = HashMap::new();
    let lookups = async {
        for program in programs() {
            if decoders.len() == EVENT_ABI_LOOKUPS {
                break;
            }
            if !decoders.contains_key(program.as_str()) {
                decoders.insert(program.as_str(), lookup(program).await);
            }
        }
    };
    let _ = tokio::time::timeout(EVENT_ABI_LOOKUP_TIME, lookups).await;
    for program in programs() {
        decoders.entry(program.as_str()).or_insert_with(|| {
            Err(format!(
                "its ABI was not looked up: for one transaction the CLI looks up the ABIs of {EVENT_ABI_LOOKUPS} programs, for {} seconds",
                EVENT_ABI_LOOKUP_TIME.as_secs()
            ))
        });
    }
    decoders
}

/// Events as JSON, each with its fields as read with the official on-chain
/// ABI of the program that emitted it, and that ABI's revision. The ABI is
/// the one that stood at the end of `abi_slot`, the transaction's slot, so
/// a later revision does not change how a past event reads; with no slot it
/// is the latest. An event has no type the CLI can know without the ABI, so
/// a program without one, or with one that declares no events type, leaves
/// the hex only. When there should have been a decode and there is none,
/// `not_decoded` says why.
async fn events_to_json(
    config: &Config,
    client: &Client,
    events: &[Event],
    abi_slot: Option<u64>,
) -> Vec<serde_json::Value> {
    let lookup = |program| async move {
        slot_event_decoder(fetch_program_abi(config, client, program, abi_slot).await)
    };
    events_json(events, &event_decoders(events, lookup).await)
}

/// The longest `not_decoded` reason, in characters. A reason quotes names
/// from the ABI, whose publisher chooses their length, and every event of
/// the program repeats it.
const NOT_DECODED_MAX_CHARS: usize = 512;

/// Why an event is not decoded, cut to the longest reason.
fn not_decoded(reason: &str) -> serde_json::Value {
    match reason.char_indices().nth(NOT_DECODED_MAX_CHARS) {
        Some((cut, _)) => format!("{}...", &reason[..cut]).into(),
        None => reason.into(),
    }
}

/// The events as JSON: each one's position, program and every byte as hex,
/// and its decode with its program's entry in `decoders`, if it has one,
/// while the transaction's decode budget lasts.
fn events_json(events: &[Event], decoders: &HashMap<&str, EventDecoder>) -> Vec<serde_json::Value> {
    let none = Ok(None);
    let mut budget = EVENT_DECODE_BUDGET;
    let decoder_of = |event: &Event| {
        let program = event.program.as_ref()?;
        decoders.get(program.as_str())
    };
    events
        .iter()
        .map(|event| event_json(event, decoder_of(event).unwrap_or(&none), &mut budget))
        .collect()
}

/// One event as JSON, decoded with `decoder` when it has one and `budget`,
/// which the decode is taken from, is not used up.
fn event_json(event: &Event, decoder: &EventDecoder, budget: &mut usize) -> serde_json::Value {
    let mut json = serde_json::json!({
        "call_idx": event.call_idx,
        "program_idx": event.program_idx,
        "data_hex": hex::encode(&event.data),
    });
    if let Some(event_id) = &event.event_id {
        json["event_id"] = event_id.as_str().into();
    }
    if let Some(program) = &event.program {
        json["program"] = program.as_str().into();
    }
    match decoder {
        Ok(None) => {}
        Ok(Some(_)) if *budget == 0 => {
            json["not_decoded"] = format!(
                "the events before this one reached what the CLI decodes for one transaction, {} events or {EVENT_DECODE_BUDGET} bytes of decoded fields",
                EVENT_DECODE_BUDGET / EVENT_DECODE_MIN_CHARGE
            )
            .into()
        }
        Ok(Some((revision, decoder))) => {
            let decoded = decoder.decode(&event.data);
            let size = decoded.as_ref().map_or(0, |decoded| decoded.to_string().len());
            match decoded {
                Ok(decoded) if size <= *budget => {
                    json["abi_revision"] = (*revision).into();
                    json["decoded"] = decoded;
                }
                Ok(_) => {
                    json["not_decoded"] = format!(
                        "its decode is {size} bytes, more than the {budget} left of the {EVENT_DECODE_BUDGET} bytes of decoded fields the CLI prints for one transaction"
                    )
                    .into()
                }
                Err(reason) => {
                    json["not_decoded"] =
                        not_decoded(&format!("the program's ABI (revision {revision}): {reason}"))
                }
            }
            *budget = budget.saturating_sub(size.max(EVENT_DECODE_MIN_CHARGE));
        }
        Err(reason) => json["not_decoded"] = not_decoded(reason),
    }
    json
}

/// Text that came out of an ABI, which any program can publish. Control
/// characters could redraw the terminal and the bidirectional controls
/// (Unicode `Bidi_Control`) could reorder how a line reads, so both are
/// dropped.
fn printable(text: &str) -> String {
    let bidi_control = |c: char| {
        matches!(
            c,
            '\u{061C}' | '\u{200E}' | '\u{200F}' | '\u{202A}'..='\u{202E}' | '\u{2066}'..='\u{2069}'
        )
    };
    text.chars()
        .filter(|&c| !c.is_control() && !bidi_control(c))
        .collect()
}

/// The events of `events_to_json` as the indented text block of the
/// human-readable output.
fn events_text(events: &[serde_json::Value]) -> String {
    let mut text = String::from("\nEvents:\n");
    for (i, event) in events.iter().enumerate() {
        text += &format!(
            "  Event {}: call_idx={}, program_idx={}\n",
            i + 1,
            event["call_idx"],
            event["program_idx"]
        );
        if let Some(event_id) = event["event_id"].as_str() {
            text += &format!("    Event ID: {}\n", event_id);
        }
        if let Some(program) = event["program"].as_str() {
            text += &format!("    Program: {}\n", program);
        }
        match event["data_hex"].as_str() {
            Some(hex) if !hex.is_empty() => text += &format!("    Data (hex): {}\n", hex),
            _ => text += "    Data: (empty)\n",
        }
        if let Some(decoded) = event.get("decoded") {
            text += &format!(
                "    Decoded ({}, ABI revision {}):\n",
                printable(decoded["typeName"].as_str().unwrap_or("event")),
                event["abi_revision"]
            );
            let value = serde_json::to_string_pretty(&decoded["value"]).unwrap_or_default();
            for line in value.lines() {
                text += &format!("      {}\n", printable(line));
            }
        }
        if let Some(reason) = event["not_decoded"].as_str() {
            text += &format!("    Not decoded: {}\n", printable(reason));
        }
    }
    text
}

/// Create a cryptographic state proof for a given account
async fn make_state_proof(
    config: &Config,
    proof_type: &str,
    account: &str,
    slot: Option<u64>,
    json_format: bool,
) -> Result<(), CliError> {
    // Parse proof type
    let parsed_proof_type = match proof_type.to_lowercase().as_str() {
        "creating" => ProofType::Creating,
        "updating" => ProofType::Updating,
        "existing" => ProofType::Existing,
        _ => {
            return Err(CliError::Validation(format!(
                "Invalid proof type: {}. Must be one of: creating, updating, existing",
                proof_type
            )));
        }
    };

    let account_pubkey = Pubkey::from_bytes(&config.keys.resolve_public_key(account)?);

    // Create RPC client
    let client = create_rpc_client(config)?;

    // Call makeStateProof using the common utility
    let proof_data =
        make_state_proof_util(&client, &account_pubkey, parsed_proof_type, slot).await?;

    // Encode proof as base64
    let base64_proof = general_purpose::STANDARD.encode(&proof_data);
    let hex_proof = hex::encode(&proof_data);

    if json_format {
        let response = serde_json::json!({
            "makeStateProof": {
                "status": "success",
                "account": account_pubkey.to_string(),
                "proof_type": proof_type,
                "slot": slot,
                "proof_data": base64_proof,
                "proof_data_hex": hex_proof,
                "proof_size_bytes": proof_data.len()
            }
        });
        output::print_output(response, true);
    } else {
        output::print_success("State proof created successfully");
        println!("Account: {}", account_pubkey.to_string());
        println!("Proof Type: {}", proof_type);
        if let Some(slot_num) = slot {
            println!("Slot: {}", slot_num);
        }
        println!("Proof Size: {} bytes", proof_data.len());
        println!("Proof Data (base64): {}", base64_proof);
        println!("Proof Data (hex): {}", hex_proof);
    }

    Ok(())
}

/// Create RPC client from config
pub(super) fn create_rpc_client(config: &Config) -> Result<Client, CliError> {
    let rpc_url = config.get_grpc_url()?;

    ClientBuilder::new()
        .insecure(config.insecure)
        .http_endpoint(rpc_url)
        .timeout(Duration::from_secs(config.timeout_seconds))
        .auth_token(config.rpc_auth_token()?)
        .announce_pending_signature(config.announce_pending_signature)
        .build()
        .map_err(|e| e.into())
}

/// Check account list size, deduplicate, and return sorted
fn validate_and_process_accounts(mut accounts: Vec<TnPubkey>) -> Result<Vec<TnPubkey>, CliError> {
    // Check maximum account limit (1024 as defined in docs)
    if accounts.len() > 1024 {
        return Err(CliError::Validation(format!(
            "Too many accounts: {} (maximum 1024 allowed)",
            accounts.len(),
        )));
    }

    accounts.sort();
    accounts.dedup();

    Ok(accounts)
}

/// Get transaction details by signature
async fn get_transaction(
    config: &Config,
    signature_str: &str,
    json_format: bool,
    retry_count: u32,
    raw: bool,
) -> Result<(), CliError> {
    // Parse signature - try ts... format first, then hex
    let signature = if signature_str.starts_with("ts") && signature_str.len() == 90 {
        thru_base::tn_tools::Signature::new(signature_str.to_string())
            .map_err(|e| CliError::Validation(format!("Invalid signature: {}", e)))?
    } else if signature_str.len() == 128 {
        // Try as hex signature (64 bytes = 128 hex characters)
        let sig_bytes = hex::decode(signature_str)
            .map_err(|e| CliError::Validation(format!("Invalid hex signature: {}", e)))?;
        if sig_bytes.len() != 64 {
            return Err(CliError::Validation(format!(
                "Hex signature must be exactly 64 bytes (128 hex characters), got {} bytes",
                sig_bytes.len()
            )));
        }
        let mut sig_array = [0u8; 64];
        sig_array.copy_from_slice(&sig_bytes);
        thru_base::tn_tools::Signature::from_bytes(&sig_array)
    } else {
        return Err(CliError::Validation(format!(
            "Invalid signature: {}. Must be a ts... signature (90 characters) or 128-character hex string",
            signature_str
        )));
    };

    let timeout_duration = Duration::from_secs(config.timeout_seconds);

    // Create RPC client
    let client = create_rpc_client(config)?;

    // Get transaction
    let transaction_details = client
        .get_transaction(&signature, timeout_duration, retry_count)
        .await
        .map_err(|e| {
            CliError::rate_limited_or(e, |e| {
                CliError::TransactionSubmission(format!("Failed to get transaction: {:?}", e))
            })
        })?;

    match transaction_details {
        None => {
            if json_format {
                let response = serde_json::json!({
                    "transaction_get": {
                        "status": "not_found",
                        "signature": signature.as_str()
                    }
                });
                output::print_output(response, true);
            } else {
                output::print_error(&format!("Transaction not found: {}", signature.as_str()));
            }
            Err(CliError::TransactionSubmission(format!(
                "Transaction not found: {}",
                signature.as_str()
            )))
        }
        Some(details) => {
            let has_failure = details.execution_result != 0 || details.vm_error != 0;

            let events_json = if raw {
                events_json(&details.events, &HashMap::new())
            } else {
                events_to_json(config, &client, &details.events, Some(details.slot)).await
            };

            if json_format {
                // Extract instruction data from body if available
                let instruction_data_hex = if let Some(body) = &details.body {
                    Transaction::from_wire(body)
                        .and_then(|transaction| transaction.instructions)
                        .map(hex::encode)
                } else {
                    None
                };

                let response = serde_json::json!({
                    "transaction_get": {
                        "status": if has_failure { "failed" } else { "success" },
                        /* Transaction metadata */
                        "signature": details.signature.as_str(),
                        "slot": details.slot,
                        "block_offset": details.block_offset,
                        "body": details.body.as_ref().map(|b| hex::encode(b)),
                        "instruction_data": instruction_data_hex,
                        /* Transaction header */
                        "fee_payer_signature": details.fee_payer_signature.as_str(),
                        "version": details.version,
                        "flags": details.flags,
                        "readwrite_accounts_count": details.readwrite_accounts_count,
                        "readonly_accounts_count": details.readonly_accounts_count,
                        "instruction_data_size": details.instruction_data_size,
                        "requested_compute_units": details.requested_compute_units,
                        "requested_state_units": details.requested_state_units,
                        "requested_memory_units": details.requested_memory_units,
                        "expiry_after": details.expiry_after,
                        "fee": details.fee,
                        "nonce": details.nonce,
                        "start_slot": details.start_slot,
                        "fee_payer_pubkey": details.fee_payer_pubkey.as_str(),
                        "program_pubkey": details.program_pubkey.as_str(),
                        /* Execution result */
                        "compute_units_consumed": details.compute_units_consumed,
                        "memory_units_consumed": details.memory_units_consumed,
                        "state_units_consumed": details.state_units_consumed,
                        "execution_result": details.execution_result,
                        "vm_error": details.vm_error,
                        "vm_error_name": format_vm_error(details.vm_error),
                        "user_error_code": details.user_error_code,
                        "events_count": details.events_cnt,
                        "events_size": details.events_sz,
                        "pages_used": details.pages_used,
                        "readwrite_accounts": details.rw_accounts.iter().map(|pk| pk.as_str().to_string()).collect::<Vec<_>>(),
                        "readonly_accounts": details.ro_accounts.iter().map(|pk| pk.as_str().to_string()).collect::<Vec<_>>(),
                        "events": events_json
                    }
                });
                output::print_output(response, true);
            } else {
                if has_failure {
                    output::print_error("Transaction failed");
                } else {
                    output::print_success("Transaction found");
                }

                /* Transaction metadata */
                println!("\n=== Transaction Metadata ===");
                println!("Signature: {}", details.signature.as_str());
                println!("Slot: {}", details.slot);
                if let Some(block_offset) = details.block_offset {
                    println!("Block Offset: {}", block_offset);
                }

                /* Parse and display instruction data from body */
                if let Some(body) = &details.body {
                    println!("\n=== Transaction Body ===");
                    println!("Total Body Size: {} bytes", body.len());
                    println!("Full Body (hex): {}", hex::encode(body));

                    // The body contains the serialized transaction data
                    // We can display the instruction data portion separately
                    if let Some(instruction_data) = Transaction::from_wire(body)
                        .and_then(|transaction| transaction.instructions)
                    {
                        println!("\nInstruction Data Size: {} bytes", instruction_data.len());
                        println!("Instruction Data (hex): {}", hex::encode(&instruction_data));

                        // Try to display as ASCII if printable
                        if let Some(ascii_str) = printable_ascii(&instruction_data) {
                            println!("Instruction Data (ASCII): {}", ascii_str);
                        }
                    }
                }

                /* Transaction header */
                println!("\n=== Transaction Header ===");
                println!(
                    "Fee Payer Signature: {}",
                    details.fee_payer_signature.as_str()
                );
                println!("Version: {}", details.version);
                println!("Flags: {}", details.flags);
                println!(
                    "Read-write Accounts Count: {}",
                    details.readwrite_accounts_count
                );
                println!(
                    "Read-only Accounts Count: {}",
                    details.readonly_accounts_count
                );
                println!("Instruction Data Size: {}", details.instruction_data_size);
                println!(
                    "Requested Compute Units: {}",
                    details.requested_compute_units
                );
                println!("Requested State Units: {}", details.requested_state_units);
                println!("Requested Memory Units: {}", details.requested_memory_units);
                println!("Expiry After: {}", details.expiry_after);
                println!("Fee: {}", details.fee);
                println!("Nonce: {}", details.nonce);
                println!("Start Slot: {}", details.start_slot);
                println!("Fee Payer Pubkey: {}", details.fee_payer_pubkey.as_str());
                println!("Program Pubkey: {}", details.program_pubkey.as_str());

                /* Accounts */
                if !details.rw_accounts.is_empty() {
                    println!("\n=== Read-write Accounts ===");
                    for account in &details.rw_accounts {
                        println!("  {}", account.as_str());
                    }
                }

                if !details.ro_accounts.is_empty() {
                    println!("\n=== Read-only Accounts ===");
                    for account in &details.ro_accounts {
                        println!("  {}", account.as_str());
                    }
                }

                /* Execution result */
                println!("\n=== Execution Result ===");
                println!("Compute Units Consumed: {}", details.compute_units_consumed);
                println!("Memory Units Consumed: {}", details.memory_units_consumed);
                println!("State Units Consumed: {}", details.state_units_consumed);
                println!("Execution Result: {}", details.execution_result);
                println!("VM Error: {}", format_vm_error(details.vm_error));
                println!("User Error Code: {}", details.user_error_code);
                println!("Events Count: {}", details.events_cnt);
                println!("Events Size: {}", details.events_sz);
                println!("Pages Used: {}", details.pages_used);

                // Display events if any are present
                if details.events_cnt > 0 {
                    print!("{}", events_text(&events_json));
                }
            }

            Ok(())
        }
    }
}

/// Instruction data as text when every character is printable ASCII or a space. A newline or
/// carriage return from the sender would otherwise let it forge lines of this output.
fn printable_ascii(data: &[u8]) -> Option<&str> {
    std::str::from_utf8(data)
        .ok()
        .filter(|text| text.chars().all(|c| c.is_ascii_graphic() || c == ' '))
}

/// Sort public keys for transaction inclusion and output with indices
fn sort_pubkeys(pubkeys: &[String], json_format: bool) -> Result<(), CliError> {
    // Parse all pubkeys and validate them
    let mut parsed_pubkeys: Vec<([u8; 32], String)> = Vec::with_capacity(pubkeys.len());

    for pubkey_str in pubkeys {
        let bytes = crate::utils::validate_address_or_hex(pubkey_str)?;
        // Convert to thrufmt for output
        let thrufmt = Pubkey::from_bytes(&bytes).to_string();
        parsed_pubkeys.push((bytes, thrufmt));
    }

    // Sort by bytes
    parsed_pubkeys.sort_by(|a, b| a.0.cmp(&b.0));

    if json_format {
        let mut result_map = serde_json::Map::new();
        for (index, (_, thrufmt)) in parsed_pubkeys.iter().enumerate() {
            result_map.insert(thrufmt.clone(), serde_json::json!(index));
        }
        output::print_output(serde_json::Value::Object(result_map), true);
    } else {
        for (index, (_, thrufmt)) in parsed_pubkeys.iter().enumerate() {
            println!("{}: {}", thrufmt, index);
        }
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::keys::KeyManager;

    fn create_test_config() -> (tempfile::TempDir, Config) {
        let (guard, keys) = KeyManager::test_fixture(&[("default", [1; 32]), ("test", [2; 32])]);
        let mut config = Config::default();
        config.rpc_base_url = "http://localhost:8080".to_string();
        config.keys = keys;
        (guard, config)
    }

    /* A 1-byte event tag, then a struct picked by it: the layout that read
    as a made-up number when the first 8 bytes were taken as the type. */
    const POLL_ABI: &str = r#"
abi:
  package: test.poll
  abi-version: 1
  package-version: "1.0.0"
  description: "Poll events"
  imports: []
  options:
    program-metadata:
      root-types:
        events: PollEvent
types:
  - name: Pubkey
    kind:
      struct:
        packed: true
        fields:
          - name: bytes
            field-type:
              array:
                size:
                  literal:
                    u64: 32
                element-type:
                  primitive: u8
  - name: PollCreated
    kind:
      struct:
        packed: true
        fields:
          - name: poll
            field-type:
              type-ref:
                name: Pubkey
          - name: creator
            field-type:
              type-ref:
                name: Pubkey
          - name: option_count
            field-type:
              primitive: u8
  - name: PollEvent
    kind:
      struct:
        packed: true
        fields:
          - name: event_type
            field-type:
              primitive: u8
          - name: payload
            field-type:
              enum:
                packed: true
                tag-ref:
                  field-ref:
                    path:
                      - event_type
                variants:
                  - name: poll_created
                    tag-value: 1
                    variant-type:
                      type-ref:
                        name: PollCreated
"#;

    /* The poll_created event of betanet transaction tsFn04b7...Dx1m: tag 1,
    poll, creator, option_count 3. */
    const POLL_EVENT_HEX: &str = "01b1b161738d8c10df2dc0d035465f17bb67df7d19b59da4ab5952a07e3622ed462144aa9d480575821bf20b0faa921ab40d6c432f6f3f7dbb99c412903c7022b703";

    fn poll_event() -> Event {
        Event {
            data: hex::decode(POLL_EVENT_HEX).unwrap(),
            ..Event::default()
        }
    }

    /* One event as JSON, for a program whose ABI lookup gave `abi`: a
    revision and the YAML, nothing, or a failure. */
    fn json_of(event: &Event, abi: Result<Option<(u64, &str)>, &str>) -> serde_json::Value {
        let abi = abi.map(|found| found.map(|(revision, yaml)| (revision, yaml.to_string())));
        event_json(event, &event_decoder(abi), &mut { EVENT_DECODE_BUDGET })
    }

    #[test]
    fn event_is_decoded_with_the_program_abi() {
        let json = json_of(&poll_event(), Ok(Some((4, POLL_ABI))));
        assert_eq!(json["data_hex"], POLL_EVENT_HEX);
        assert_eq!(json["abi_revision"], 4);
        assert_eq!(json["decoded"]["typeName"], "PollEvent");

        let text = events_text(&[json]);
        assert!(text.contains("poll_created"), "{text}");
        assert!(text.contains("option_count"), "{text}");
        assert!(text.contains(POLL_EVENT_HEX), "{text}");
        assert!(text.contains("ABI revision 4"), "{text}");
    }

    #[test]
    fn event_without_an_abi_keeps_every_byte_and_no_type() {
        let json = json_of(&poll_event(), Ok(None));
        assert_eq!(json["data_hex"], POLL_EVENT_HEX);
        assert!(json.get("event_type").is_none());
        assert!(json.get("decoded").is_none());
        assert!(json.get("not_decoded").is_none());

        let text = events_text(&[json]);
        assert!(
            text.contains(&format!("Data (hex): {POLL_EVENT_HEX}")),
            "{text}"
        );
        assert!(!text.contains("Event type"), "{text}");
        /* What the first 8 bytes read as a little-endian u64. */
        assert!(!text.contains("1192483528046129409"), "{text}");
    }

    #[test]
    fn event_the_abi_does_not_fit_keeps_its_bytes() {
        /* Tag 9 names no variant; the buffer is also too short for one. */
        let event = Event {
            data: vec![9, 0, 0],
            ..Event::default()
        };
        let json = json_of(&event, Ok(Some((4, POLL_ABI))));
        assert_eq!(json["data_hex"], "090000");
        assert!(json.get("decoded").is_none());
        let reason = json["not_decoded"].as_str().unwrap();
        assert!(reason.contains("revision 4"), "{reason}");
        assert!(events_text(&[json]).contains("Not decoded: the program's ABI"));
    }

    #[test]
    fn event_of_an_abi_with_no_events_type_keeps_the_hex_only() {
        /* The counter quickstart: an ABI with other root types and no events
        type, and an event that is the count as 8 bytes. */
        let abi = POLL_ABI.replace("events: PollEvent", "instruction-root: PollEvent");
        assert!(!abi.contains("events:"));
        let event = Event {
            data: 1u64.to_le_bytes().to_vec(),
            ..Event::default()
        };
        let json = json_of(&event, Ok(Some((1, &abi))));
        assert_eq!(json["data_hex"], "0100000000000000");
        assert!(json.get("decoded").is_none());
        assert!(json.get("not_decoded").is_none());

        let text = events_text(&[json]);
        assert!(text.contains("Data (hex): 0100000000000000"), "{text}");
        assert!(!text.contains("Not decoded"), "{text}");
    }

    #[test]
    fn abi_text_keeps_control_characters_off_the_terminal() {
        /* In YAML "\e" is the escape character and "\u202E" the
        right-to-left override, so a type name can carry both. */
        let abi = POLL_ABI.replace("PollEvent", "\"Poll\\e[2K\\u202EEvent\"");
        let short = Event {
            data: vec![1, 2, 3],
            ..Event::default()
        };
        let decoded = json_of(&poll_event(), Ok(Some((1, &abi))));
        let misfit = json_of(&short, Ok(Some((1, &abi))));
        assert!(decoded.get("decoded").is_some(), "{decoded}");
        assert!(misfit.get("not_decoded").is_some(), "{misfit}");

        let text = events_text(&[decoded, misfit]);
        assert!(text.contains("Decoded (Poll[2KEvent"), "{text:?}");
        assert!(text.contains("Not decoded:"), "{text:?}");
        let unwanted = |c: char| (c.is_control() && c != '\n') || c == '\u{202E}';
        assert!(!text.chars().any(unwanted), "{text:?}");
    }

    #[test]
    fn failed_abi_lookup_keeps_the_bytes_and_says_why() {
        let json = json_of(&poll_event(), Err("rate limit exceeded"));
        assert_eq!(json["data_hex"], POLL_EVENT_HEX);
        assert!(json.get("decoded").is_none());

        let text = events_text(&[json]);
        assert!(
            text.contains("Not decoded: ABI lookup failed: rate limit exceeded"),
            "{text}"
        );
    }

    #[test]
    fn decoding_stops_at_the_transaction_budget() {
        let program =
            Pubkey::new("taq6urq6urq6urq6urq6urq6urq6urq6urq6urq6urq6tg".to_string()).unwrap();
        let abi = Ok::<_, &str>(Some((4, POLL_ABI.to_string())));
        let decoders = HashMap::from([(program.as_str(), event_decoder(abi))]);
        /* A decode takes at least the minimum charge, so this many fit. */
        let covered = EVENT_DECODE_BUDGET / EVENT_DECODE_MIN_CHARGE;
        let over_budget = |json: &serde_json::Value| {
            let why = json["not_decoded"].as_str();
            why.is_some_and(|why| why.contains("256 events or 1048576 bytes"))
        };
        /* An event that decodes, then one the ABI does not fit. */
        for data in [hex::decode(POLL_EVENT_HEX).unwrap(), vec![9, 0, 0]] {
            let event = Event {
                data,
                program: Some(program.clone()),
                ..Event::default()
            };
            let jsons = events_json(&vec![event.clone(); covered + 1], &decoders);
            assert!(!jsons[..covered].iter().any(over_budget));
            assert!(over_budget(&jsons[covered]), "{}", jsons[covered]);
            assert_eq!(jsons[covered]["data_hex"], hex::encode(&event.data));
        }
    }

    #[test]
    fn a_decode_larger_than_the_budget_left_is_not_printed() {
        let abi = Ok::<_, &str>(Some((4, POLL_ABI.to_string())));
        let mut budget = 16;
        let json = event_json(&poll_event(), &event_decoder(abi), &mut budget);
        assert!(json.get("decoded").is_none(), "{json}");
        let why = json["not_decoded"].as_str().unwrap();
        assert!(why.contains("more than the 16 left"), "{why}");
        assert_eq!(json["data_hex"], POLL_EVENT_HEX);
        assert_eq!(budget, 0);
    }

    /* Events from `count` different programs, one each. */
    fn events_of_programs(count: u8) -> Vec<Event> {
        let event = |seed| Event {
            data: vec![1],
            program: Some(Pubkey::from_bytes(&[seed; 32])),
            ..Event::default()
        };
        (0..count).map(event).collect()
    }

    /* The decoder from an ABI lookup that gave `then` at the slot and,
    when that was nothing, `later` now. */
    fn decoder_of(then: Option<(u64, &str)>, later: Option<(u64, &str)>) -> EventDecoder {
        let own =
            |abi: Option<(u64, &str)>| abi.map(|(revision, yaml)| (revision, yaml.to_string()));
        slot_event_decoder(Ok::<_, String>((own(then), own(later))))
    }

    #[test]
    fn abi_published_after_the_transaction_is_named() {
        let later = decoder_of(None, Some((2, POLL_ABI)));
        let json = event_json(&poll_event(), &later, &mut { EVENT_DECODE_BUDGET });
        let why = json["not_decoded"].as_str().unwrap();
        assert!(
            why.contains("ABI (revision 2) was published later"),
            "{why}"
        );
        assert!(json.get("decoded").is_none());
        assert_eq!(json["data_hex"], POLL_EVENT_HEX);

        /* An ABI that stood at the slot decodes, and no ABI then or now, or
        one now with no events type, leaves the hex only. */
        assert_eq!(decoder_of(Some((1, POLL_ABI)), None).unwrap().unwrap().0, 1);
        assert!(decoder_of(None, None).unwrap().is_none());
        let no_events = POLL_ABI.replace("events: PollEvent", "instruction-root: PollEvent");
        assert!(decoder_of(None, Some((2, &no_events))).unwrap().is_none());

        /* A later ABI that does not load still gets the reason. */
        let broken = POLL_ABI.replacen(
            "name: Pubkey\n          - name: creator",
            "name: Missing\n          - name: creator",
            1,
        );
        assert_ne!(broken, POLL_ABI);
        let why = decoder_of(None, Some((3, &broken))).err().unwrap();
        assert!(
            why.contains("ABI (revision 3) was published later"),
            "{why}"
        );
    }

    #[tokio::test]
    async fn abi_lookups_stop_at_the_program_limit() {
        let events = events_of_programs(EVENT_ABI_LOOKUPS as u8 + 1);
        let looked_up = std::cell::Cell::new(0);
        let decoders = event_decoders(&events, |_| {
            looked_up.set(looked_up.get() + 1);
            async { Ok(None) }
        })
        .await;
        assert_eq!(looked_up.get(), EVENT_ABI_LOOKUPS);

        let jsons = events_json(&events, &decoders);
        let (last, looked_up) = jsons.split_last().unwrap();
        assert!(
            looked_up
                .iter()
                .all(|json| json.get("not_decoded").is_none())
        );
        let why = last["not_decoded"].as_str().unwrap();
        assert!(
            why.contains("the ABIs of 8 programs, for 10 seconds"),
            "{why}"
        );
        assert_eq!(last["data_hex"], "01");
    }

    #[tokio::test(start_paused = true)]
    async fn abi_lookups_stop_at_the_time_limit() {
        let events = events_of_programs(2);
        let decoders = event_decoders(&events, |_| std::future::pending()).await;
        for json in events_json(&events, &decoders) {
            let why = json["not_decoded"].as_str().unwrap();
            assert!(why.contains("its ABI was not looked up"), "{why}");
        }
    }

    #[test]
    fn not_decoded_reason_has_a_longest_length() {
        /* The ABI names a type it does not define, and the reason quotes the name. */
        let missing = "T".repeat(1 << 16);
        let abi = POLL_ABI.replacen(
            "name: Pubkey\n          - name: creator",
            &format!("name: {missing}\n          - name: creator"),
            1,
        );
        assert_ne!(abi, POLL_ABI);
        let why = json_of(&poll_event(), Ok(Some((4, &abi))))["not_decoded"].clone();
        let why = why.as_str().unwrap();
        assert!(why.starts_with("the program's ABI (revision 4): "), "{why}");
        assert_eq!(why.chars().count(), NOT_DECODED_MAX_CHARS + "...".len());
    }

    #[test]
    fn abi_aliases_cannot_repeat_more_than_the_document_holds() {
        /* Two fields share one type through an alias, as a YAML writer emits it. */
        let shared = POLL_ABI
            .replacen("            field-type:\n              type-ref:\n                name: Pubkey\n", "            field-type: &key\n              type-ref:\n                name: Pubkey\n", 1)
            .replacen("            field-type:\n              type-ref:\n                name: Pubkey\n", "            field-type: *key\n", 1);
        assert!(shared.contains("*key"));
        assert_eq!(
            json_of(&poll_event(), Ok(Some((4, &shared))))["decoded"]["typeName"],
            "PollEvent"
        );

        /* One 64 KiB scalar, named by 64 fields: 4 MiB once deserialized. */
        let field =
            "          - name: *big\n            field-type:\n              primitive: u8\n";
        let inflated = POLL_ABI
            .replacen(
                "\"Poll events\"",
                &format!("&big \"{}\"", "a".repeat(1 << 16)),
                1,
            )
            .replacen(
                "          - name: poll\n",
                &format!("{}          - name: poll\n", field.repeat(64)),
                1,
            );
        let why = json_of(&poll_event(), Ok(Some((4, &inflated))))["not_decoded"].clone();
        assert!(
            why.as_str().unwrap().contains("aliases repeat too much"),
            "{why}"
        );
    }

    #[test]
    fn long_abi_names_are_not_copied_into_every_value() {
        /* A 4 KiB event read as 4096 one-byte structs: every struct copies its
        type's description, and with it the 4 KiB field name. */
        let bytes = format!(
            "  - name: Byte\n    kind:\n      struct:\n        packed: true\n        fields:\n          - name: {}\n            field-type:\n              primitive: u8\n  - name: Bytes\n    kind:\n      array:\n        size:\n          literal:\n            u64: 4096\n        element-type:\n          type-ref:\n            name: Byte\n",
            "n".repeat(1 << 12)
        );
        let abi = POLL_ABI.replacen("events: PollEvent", "events: Bytes", 1) + &bytes;
        let event = Event {
            data: vec![0; 4096],
            ..Event::default()
        };
        let json = json_of(&event, Ok(Some((4, &abi))));
        assert_eq!(json["data_hex"], "00".repeat(4096));
        assert!(json.get("decoded").is_none());
        let why = json["not_decoded"].as_str().unwrap();
        assert!(why.contains("bytes of type descriptions"), "{why}");
    }

    #[test]
    fn oversized_abi_is_not_prepared() {
        let padded = format!("{POLL_ABI}#{}\n", "x".repeat(1 << 20));
        let why = json_of(&poll_event(), Ok(Some((4, &padded))))["not_decoded"].clone();
        assert!(
            why.as_str().unwrap().contains("an ABI of at most 1048576"),
            "{why}"
        );
    }

    #[test]
    fn nonce_retry_notice_is_shown_only_for_ledger_signers() {
        let (_guard, config) = create_test_config();
        let local = crate::signing::resolve_signer(&config, "default").unwrap();
        let path = thru_ledger::DerivationPath::new(0).unwrap();
        let device = std::sync::Arc::new(thru_ledger::mock::SoftDevice::abandon());
        let ledger = crate::signing::connect_ledger_with(device, path, None).unwrap();
        let ledger = crate::signing::ResolvedSigner::from_ledger("ledger", path, ledger);

        let mut output = Vec::new();
        write_nonce_retry_notice(&mut output, &local, 2, 3).unwrap();
        assert!(output.is_empty());

        for attempt in 2..=3 {
            output.clear();
            write_nonce_retry_notice(&mut output, &ledger, attempt, 3).unwrap();
            let notice = std::str::from_utf8(&output).unwrap();
            assert!(notice.contains("Nonce too low"));
            assert!(notice.contains("Review the new transaction hash"));
            assert!(notice.contains(&format!("attempt {attempt}/3")));
        }
    }

    #[test]
    fn test_resolve_program_public_key_hex() {
        let (_guard, config) = create_test_config();
        let hex_key = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
        let result = resolve_program_public_key(&config, hex_key);
        assert!(result.is_ok());
    }

    #[test]
    fn test_resolve_program_public_key_key_name() {
        let (_guard, config) = create_test_config();
        let result = resolve_program_public_key(&config, "test");
        assert!(result.is_ok());
    }

    #[test]
    fn test_resolve_program_public_key_invalid() {
        let (_guard, config) = create_test_config();
        let result = resolve_program_public_key(&config, "invalid");
        assert!(result.is_err());
    }

    #[test]
    fn instruction_data_text_has_no_control_characters() {
        assert_eq!(printable_ascii(b"increment 5"), Some("increment 5"));
        assert_eq!(printable_ascii(b"memo\nExecution Result: Success"), None);
        assert_eq!(printable_ascii(b"memo\rExecution Result: Success"), None);
        assert_eq!(printable_ascii(b"memo\tnote"), None);
    }
}
