use crate::{
    tn_public_address::tn_pubkey_to_address_string,
    txn_lib::{TnPubkey, Transaction},
    StateProof,
};
use anyhow::{bail, Result};
use hex;
use std::collections::HashMap;

/// Canonical managed programs/state for freshly bootstrapped networks.
pub use crate::bootstrap_addresses::{
    EOA_PROGRAM_BYTES as EOA_PROGRAM,
    ATTESTOR_TABLE_BYTES as ATTESTOR_TABLE,
    CONSENSUS_VALIDATOR_PROGRAM_BYTES as CONSENSUS_VALIDATOR_PROGRAM,
    FAUCET_PROGRAM_BYTES as FAUCET_PROGRAM,
    NOOP_PROGRAM_BYTES as NOOP_PROGRAM,
    TOKEN_PROGRAM_BYTES as TOKEN_PROGRAM,
    UPLOADER_PROGRAM_BYTES as UPLOADER_PROGRAM,
};

/// Domain separation for proofs bound to a registering validator identity.
pub const CONSENSUS_VALIDATOR_POP_DST: &[u8] = b"BLS_POP_BLS12381G2_XMD:SHA-256_SSWU_RO_POP_";

/// Return the raw affine key and proof carried by Activate. The proof signs
/// the compressed BLS key followed by the registering Ed25519 identity.
pub fn bls_activation_key(
    secret_key: &blst::min_pk::SecretKey,
    identity: &TnPubkey,
) -> (
    [u8; std::mem::size_of::<blst::blst_p1_affine>()],
    [u8; std::mem::size_of::<blst::blst_p2_affine>()],
) {
    let public_key = secret_key.sk_to_pk();
    let compressed = public_key.compress();
    let mut message = [0u8; std::mem::size_of::<blst::blst_fp>() + std::mem::size_of::<TnPubkey>()];
    message[..compressed.len()].copy_from_slice(&compressed);
    message[compressed.len()..].copy_from_slice(identity);
    let proof = secret_key.sign(&message, CONSENSUS_VALIDATOR_POP_DST, &[]);
    let public_key: blst::blst_p1_affine = public_key.into();
    let proof: blst::blst_p2_affine = proof.into();
    let mut key_bytes = [0u8; std::mem::size_of::<blst::blst_p1_affine>()];
    let mut proof_bytes = [0u8; std::mem::size_of::<blst::blst_p2_affine>()];
    // Activate carries blst's raw affine structs, including native limbs.
    unsafe {
        std::ptr::copy_nonoverlapping(
            std::ptr::from_ref(&public_key).cast::<u8>(),
            key_bytes.as_mut_ptr(),
            key_bytes.len(),
        );
        std::ptr::copy_nonoverlapping(
            std::ptr::from_ref(&proof).cast::<u8>(),
            proof_bytes.as_mut_ptr(),
            proof_bytes.len(),
        );
    }
    (key_bytes, proof_bytes)
}

const CONSENSUS_VALIDATOR_DEFAULT_EXPIRY_AFTER: u32 = 100;
const CONSENSUS_VALIDATOR_COMPUTE_UNITS: u32 = 500_000_000;
const CONSENSUS_VALIDATOR_PROOF_COMPUTE_UNITS: u32 = 1_000_000_000;
const CONSENSUS_VALIDATOR_STATE_UNITS: u16 = 0;
const CONSENSUS_VALIDATOR_MEMORY_UNITS: u16 = 10_000;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct ConsensusValidatorAccounts {
    pub program: TnPubkey,
    pub attestor_table: TnPubkey,
    pub token_program: TnPubkey,
    pub converted_vault: TnPubkey,
    pub unclaimed_vault: TnPubkey,
}

impl Default for ConsensusValidatorAccounts {
    /// The canonical accounts.  The vaults have no constant: they are derived
    /// as the program's Init creates them ([`consensus_validator_vault_address`]).
    fn default() -> Self {
        let wthru_mint = crate::bootstrap_addresses::WTHRU_MINT_BYTES;
        Self {
            program: CONSENSUS_VALIDATOR_PROGRAM,
            attestor_table: ATTESTOR_TABLE,
            token_program: TOKEN_PROGRAM,
            converted_vault: consensus_validator_vault_address(
                &TOKEN_PROGRAM,
                &CONSENSUS_VALIDATOR_PROGRAM,
                &wthru_mint,
                CONSENSUS_CONVERTED_VAULT_SEED,
            ),
            unclaimed_vault: consensus_validator_vault_address(
                &TOKEN_PROGRAM,
                &CONSENSUS_VALIDATOR_PROGRAM,
                &wthru_mint,
                CONSENSUS_UNCLAIMED_VAULT_SEED,
            ),
        }
    }
}

/// Seed of the consensus validator's converted (stake) vault.
pub const CONSENSUS_CONVERTED_VAULT_SEED: &[u8] = b"converted_vault";
/// Seed of the consensus validator's unclaimed (reward) vault.
pub const CONSENSUS_UNCLAIMED_VAULT_SEED: &[u8] = b"unclaimed_vault";

/// A consensus validator vault, derived as the program's Init creates it
/// (`tn_consensus_validator_vault_address` in
/// programs/c/examples/tn_consensus_validator_program.c): the Token account
/// PDA(token_program, SHA256(program || wthru_mint || seed)), with `seed`
/// zero-padded to 32 bytes.  On a running chain the attestor table header
/// records the vaults and the program pins every vault index to it.
///
/// # Panics
///
/// If `seed` is longer than 32 bytes.
pub fn consensus_validator_vault_address(
    token_program: &[u8; 32],
    program: &[u8; 32],
    wthru_mint: &[u8; 32],
    seed: &[u8],
) -> [u8; 32] {
    use sha2::{Digest, Sha256};
    assert!(seed.len() <= 32, "consensus vault seed exceeds 32 bytes");
    let mut padded = [0u8; 32];
    padded[..seed.len()].copy_from_slice(seed);
    let mut hasher = Sha256::new();
    hasher.update(program);
    hasher.update(wthru_mint);
    hasher.update(padded);
    let mut token_seed = [0u8; 32];
    token_seed.copy_from_slice(&hasher.finalize()[..32]);
    crate::tn_public_address::create_program_defined_account_address(
        token_program,
        false,
        &token_seed,
    )
}

fn build_consensus_validator_tx(
    fee_payer: TnPubkey,
    program: TnPubkey,
    fee: u64,
    nonce: u64,
    start_slot: u64,
) -> Transaction {
    Transaction::new(fee_payer, program, fee, nonce)
        .with_start_slot(start_slot)
        .with_expiry_after(CONSENSUS_VALIDATOR_DEFAULT_EXPIRY_AFTER)
        .with_compute_units(CONSENSUS_VALIDATOR_COMPUTE_UNITS)
        .with_state_units(CONSENSUS_VALIDATOR_STATE_UNITS)
        .with_memory_units(CONSENSUS_VALIDATOR_MEMORY_UNITS)
}

/// Base transaction for BP bond mutating ops (deposit/withdraw/update/sweep/
/// set-authority/delete), which only update existing accounts.
fn bp_base_tx(
    fee_payer: TnPubkey,
    bp_program: TnPubkey,
    fee: u64,
    nonce: u64,
    start_slot: u64,
) -> Transaction {
    Transaction::new(fee_payer, bp_program, fee, nonce)
        .with_start_slot(start_slot)
        .with_expiry_after(100)
        .with_compute_units(50_000_000)
        .with_state_units(0)
        .with_memory_units(10_000)
}

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct UploaderWriteOptions {
    pub skip_elf_check: bool,
}

/// Account footprint reservation, including the runtime's 64-byte metadata.
/// Builders without the prior account size reserve the full resulting footprint.
pub fn account_state_units(data_size: u64) -> Result<u16> {
    let footprint = data_size
        .checked_add(64)
        .ok_or_else(|| anyhow::anyhow!("account footprint overflows"))?;
    Ok(u16::try_from(footprint.div_ceil(4096))?)
}

// ABI account header preceding the contents: account_type, then the packed
// abi_account_t fields (ABI meta pubkey, revision, state, content size).
pub const ABI_ACCOUNT_HEADER_SIZE: u64 = 1 + 32 + 8 + 1 + 4;

#[derive(Debug, Clone)]
pub struct TransactionBuilder {
    // fee_payer: FdPubkey,
    // program: FdPubkey,
    // fee: u64,
    // nonce: u64,
}

impl TransactionBuilder {
    /// Build balance transfer transaction
    pub fn build_create_with_fee_payer_proof(
        fee_payer: TnPubkey,
        start_slot: u64,
        fee_payer_state_proof: &StateProof,
    ) -> Result<Transaction> {
        let tx = Transaction::new(fee_payer, NOOP_PROGRAM, 0, 0)
            .with_fee_payer_state_proof(fee_payer_state_proof)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(10_000)
            .with_memory_units(10_000)
            .with_state_units(1);
        Ok(tx)
    }

    /// Build balance transfer transaction for EOA program (tn_eoa_program.c)
    ///
    /// This creates a transaction that calls the TRANSFER instruction of the EOA program,
    /// which transfers balance from one account to another.
    ///
    /// # Arguments
    /// * `fee_payer` - The account paying the transaction fee (also the from_account for the transfer)
    /// * `program` - The EOA program pubkey (typically the canonical EOA_PROGRAM)
    /// * `to_account` - The destination account receiving the transfer
    /// * `amount` - The amount to transfer
    /// * `fee` - Transaction fee
    /// * `nonce` - Account nonce
    /// * `start_slot` - Starting slot for transaction validity
    pub fn build_transfer(
        fee_payer: TnPubkey,
        program: TnPubkey,
        to_account: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Create transfer instruction data for EOA program
        // Account layout: [0: fee_payer/from_account, 1: program, 2: to_account]
        let from_account_idx = 0u16; // fee_payer is also the from_account
        let to_account_idx = 2u16; // to_account added via add_rw_account
        let instruction_data =
            build_transfer_instruction(from_account_idx, to_account_idx, amount)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .add_rw_account(to_account) // Destination account (receives transfer)
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(10000)
            .with_memory_units(10000)
            .with_state_units(0);

        Ok(tx)
    }

    /// Build EOA delete transaction for the EOA program (tn_eoa_program.c)
    ///
    /// Calls the DELETE_ACCOUNT instruction, which deletes an unused EOA
    /// (balance == 0, nonce == 0) after the runtime verifies `signature` over
    /// the canonical delete message. The signature must be produced by signing
    /// [`build_eoa_delete_message`] (with the same `chain_id`, fee payer, and
    /// EOA pubkey) using the EOA's private key.
    ///
    /// Account layout: `[0: fee_payer, 1: program, 2: eoa_account]`. The EOA
    /// being deleted cannot be the fee payer, since paying a fee bumps the
    /// nonce and deletion requires `nonce == 0`.
    #[allow(clippy::too_many_arguments)]
    pub fn build_delete_account(
        fee_payer: TnPubkey,
        program: TnPubkey,
        eoa_account: TnPubkey,
        signature: &[u8; 64],
        chain_id: u16,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: eoa_account]
        let eoa_account_idx = 2u16; // eoa_account added via add_rw_account
        let instruction_data = build_delete_account_instruction(eoa_account_idx, signature)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .with_chain_id(chain_id)
            .add_rw_account(eoa_account)
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(10_000)
            .with_memory_units(10_000)
            .with_state_units(0);

        Ok(tx)
    }

    /// Build regular account creation transaction (with optional state proof)
    pub fn build_create_account(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        seed: &str,
        state_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account]
        let target_account_idx = 2u16; // target_account added via add_rw_account
        let instruction_data =
            build_create_account_instruction(target_account_idx, seed, state_proof)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .add_rw_account(target_account)
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(10_000)
            .with_memory_units(10_000)
            .with_state_units(1);

        Ok(tx)
    }

    /// Build account creation transaction
    pub fn build_create_ephemeral_account(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        seed: &[u8; 32],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account]
        let target_account_idx = 2u16; // target_account added via add_rw_account
        let instruction_data = build_ephemeral_account_instruction(target_account_idx, seed)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .add_rw_account(target_account)
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(50_000)
            .with_memory_units(10_000)
            .with_state_units(1);
        Ok(tx)
    }

    /// Build account resize transaction
    pub fn build_resize_account(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        new_size: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account]
        let target_account_idx = 2u16; // target_account added via add_rw_account
        let instruction_data = build_resize_instruction(target_account_idx, new_size)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(100032)
            .with_memory_units(10000)
            .add_rw_account(target_account)
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(10_000 + 2 * new_size as u32)
            .with_memory_units(10_000)
            .with_state_units(account_state_units(new_size)?.saturating_sub(1));

        Ok(tx)
    }

    /// Build account compression transaction
    pub fn build_compress_account(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        state_proof: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
        account_size: u32,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account]
        let target_account_idx = 2u16; // target_account added via add_rw_account
        let instruction_data = build_compress_instruction(target_account_idx, state_proof)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .with_may_compress_account()
            .add_rw_account(target_account)
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(100_300 + account_size * 2)
            .with_memory_units(10000)
            .with_state_units(0);

        Ok(tx)
    }

    /// Build a legacy system-test decompression transaction.
    /// For the current managed compression program use `build_compression_decompress`.
    pub fn build_decompress_account(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        account_data: &[u8],
        state_proof: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account]
        let target_account_idx = 2u16; // target_account added via add_rw_account
        let instruction_data =
            build_decompress_instruction(target_account_idx, account_data, state_proof)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .add_rw_account(target_account)
            .with_instructions(instruction_data)
            .with_compute_units(100_300 + account_data.len() as u32 * 2)
            .with_state_units(account_state_units(account_data.len() as u64)?)
            .with_memory_units(10_000)
            .with_expiry_after(100);
        Ok(tx)
    }

    /// Build data write transaction
    pub fn build_write_data(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        offset: u16,
        data: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account]
        let target_account_idx = 2u16; // target_account added via add_rw_account
        let instruction_data = build_write_instruction(target_account_idx, offset, data)?;

        let tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(100045)
            .with_state_units(0)
            .with_memory_units(10000)
            .add_rw_account(target_account)
            .with_instructions(instruction_data);

        Ok(tx)
    }
}

/// Build transfer instruction for EOA program (tn_eoa_program.c)
///
/// Instruction format (matching tn_eoa_instruction_t and tn_eoa_transfer_args_t):
/// - Discriminant: u32 (4 bytes) = TN_EOA_INSTRUCTION_TRANSFER (1)
/// - Amount: u64 (8 bytes)
/// - From account index: u16 (2 bytes)
/// - To account index: u16 (2 bytes)
/// Total: 16 bytes
fn build_transfer_instruction(
    from_account_idx: u16,
    to_account_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_EOA_INSTRUCTION_TRANSFER = 1 (u32, 4 bytes little-endian)
    instruction.extend_from_slice(&1u32.to_le_bytes());

    // tn_eoa_transfer_args_t structure:
    // - amount (u64, 8 bytes little-endian)
    instruction.extend_from_slice(&amount.to_le_bytes());

    // - from_account_idx (u16, 2 bytes little-endian)
    instruction.extend_from_slice(&from_account_idx.to_le_bytes());

    // - to_account_idx (u16, 2 bytes little-endian)
    instruction.extend_from_slice(&to_account_idx.to_le_bytes());

    Ok(instruction)
}

/// ASCII domain-separation tag for the EOA create authorization message.
pub const EOA_CREATE_MSG_TAG: &[u8; 16] = b"tn_eoa_create_v1";

/// Total size of the EOA create authorization message: tag(16) + chain_id(2)
/// + fee_payer(32) + eoa(32).
pub const EOA_CREATE_MSG_SZ: usize = 16 + 2 + 32 + 32;

/// Build the canonical domain-separated EOA create authorization message:
/// `"tn_eoa_create_v1" || chain_id || fee_payer_pubkey || eoa_pubkey`.
///
/// `chain_id` is encoded little-endian. Byte-identical to what the runtime
/// constructs in `tn_vm_syscall_account_create_eoa` and to the Go/TS builders.
/// The EOA's private key signs this message; the resulting signature is embedded
/// in the create instruction. (Replaces the previous "sign 32 zero bytes".)
pub fn build_eoa_create_message(
    chain_id: u16,
    fee_payer: &TnPubkey,
    eoa: &TnPubkey,
) -> [u8; EOA_CREATE_MSG_SZ] {
    let mut msg = [0u8; EOA_CREATE_MSG_SZ];
    msg[0..16].copy_from_slice(EOA_CREATE_MSG_TAG);
    msg[16..18].copy_from_slice(&chain_id.to_le_bytes());
    msg[18..50].copy_from_slice(fee_payer);
    msg[50..82].copy_from_slice(eoa);
    msg
}

/// ASCII domain-separation tag for the EOA delete authorization message.
pub const EOA_DELETE_MSG_TAG: &[u8; 16] = b"tn_eoa_delete_v1";

/// Total size of the EOA delete authorization message: tag(16) + chain_id(2)
/// + fee_payer(32) + eoa(32).
pub const EOA_DELETE_MSG_SZ: usize = 16 + 2 + 32 + 32;

/// Build the canonical domain-separated EOA delete authorization message:
/// `"tn_eoa_delete_v1" || chain_id || fee_payer_pubkey || eoa_pubkey`.
///
/// `chain_id` is encoded little-endian. The returned bytes must be
/// byte-identical to what the runtime constructs in
/// `tn_vm_syscall_account_delete` and to the Go/TS builders. The EOA's
/// private key signs this message; the resulting signature is passed to
/// [`TransactionBuilder::build_delete_account`].
pub fn build_eoa_delete_message(
    chain_id: u16,
    fee_payer: &TnPubkey,
    eoa: &TnPubkey,
) -> [u8; EOA_DELETE_MSG_SZ] {
    let mut msg = [0u8; EOA_DELETE_MSG_SZ];
    msg[0..16].copy_from_slice(EOA_DELETE_MSG_TAG);
    msg[16..18].copy_from_slice(&chain_id.to_le_bytes());
    msg[18..50].copy_from_slice(fee_payer);
    msg[50..82].copy_from_slice(eoa);
    msg
}

/// Build delete-account instruction for the EOA program (tn_eoa_program.c)
///
/// Instruction format (matching tn_eoa_instruction_t and tn_eoa_delete_account_args_t):
/// - Discriminant: u32 (4 bytes) = TN_EOA_INSTRUCTION_DELETE_ACCOUNT (2)
/// - EOA account index: u16 (2 bytes)
/// - Signature: 64 bytes
/// Total: 70 bytes
fn build_delete_account_instruction(eoa_account_idx: u16, signature: &[u8; 64]) -> Result<Vec<u8>> {
    let mut instruction = Vec::with_capacity(4 + 2 + 64);

    // TN_EOA_INSTRUCTION_DELETE_ACCOUNT = 2 (u32, 4 bytes little-endian)
    instruction.extend_from_slice(&2u32.to_le_bytes());

    // tn_eoa_delete_account_args_t structure:
    // - eoa_account_idx (u16, 2 bytes little-endian)
    instruction.extend_from_slice(&eoa_account_idx.to_le_bytes());

    // - signature (64 bytes)
    instruction.extend_from_slice(signature);

    Ok(instruction)
}

/// Build regular account creation instruction (TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_CREATE = 0x00)
fn build_create_account_instruction(
    target_account_idx: u16,
    seed: &str,
    state_proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_CREATE = 0x00
    instruction.push(0x00);

    // Target account index (little-endian u16) - matching tn_system_test_program_account_create_args_t
    instruction.extend_from_slice(&target_account_idx.to_le_bytes());

    // Seed should be hex-decoded (to match addrtool behavior)
    let seed_bytes =
        hex::decode(seed).map_err(|e| anyhow::anyhow!("Failed to decode hex seed: {}", e))?;

    // Seed length (little-endian u64) - matching tn_system_test_program_account_create_args_t.seed_len
    instruction.extend_from_slice(&(seed_bytes.len() as u64).to_le_bytes());

    // has_proof flag (1 byte) - matching tn_system_test_program_account_create_args_t.has_proof
    let has_proof = state_proof.is_some();
    instruction.push(if has_proof { 1u8 } else { 0u8 });

    // Seed data (seed_len bytes follow)
    instruction.extend_from_slice(&seed_bytes);

    // Proof data (if present, proof follows seed)
    if let Some(proof) = state_proof {
        instruction.extend_from_slice(proof);
    }

    Ok(instruction)
}

/// Build ephemeral account creation instruction
fn build_ephemeral_account_instruction(
    target_account_idx: u16,
    seed: &[u8; 32],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_CREATE_EPHEMERAL = 01
    instruction.push(0x01);

    // Target account index (little-endian u16)
    instruction.extend_from_slice(&target_account_idx.to_le_bytes());

    // Seed length (little-endian u64)
    instruction.extend_from_slice(&(seed.len() as u64).to_le_bytes());

    // Seed data
    instruction.extend_from_slice(seed);

    Ok(instruction)
}

/// Build account resize instruction
fn build_resize_instruction(target_account_idx: u16, new_size: u64) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_RESIZE = 04
    instruction.push(0x04);

    // Target account index (little-endian u16)
    instruction.extend_from_slice(&target_account_idx.to_le_bytes());

    // New size (little-endian u64)
    instruction.extend_from_slice(&new_size.to_le_bytes());

    Ok(instruction)
}

/// Build data write instruction
fn build_write_instruction(target_account_idx: u16, offset: u16, data: &[u8]) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_SYS_TEST_PROG_DISCRIMINANT_WRITE = C8
    instruction.push(0xC8);

    // Target account index (little-endian u16)
    instruction.extend_from_slice(&target_account_idx.to_le_bytes());

    // Offset (little-endian u16)
    instruction.extend_from_slice(&offset.to_le_bytes());

    // Data length (little-endian u16)
    instruction.extend_from_slice(&(data.len() as u16).to_le_bytes());

    // Data
    instruction.extend_from_slice(data);

    Ok(instruction)
}

/// Build account compression instruction
fn build_compress_instruction(target_account_idx: u16, state_proof: &[u8]) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_COMPRESS - based on C test, this appears to be different from other discriminants
    // Looking at the C test pattern and other system discriminants, compression is likely 0x05
    instruction.push(0x05);

    // Target account index (little-endian u16)
    instruction.extend_from_slice(&target_account_idx.to_le_bytes());

    // State proof bytes
    instruction.extend_from_slice(state_proof);

    Ok(instruction)
}

fn build_decompress_instruction(
    target_account_idx: u16,
    account_data: &[u8],
    state_proof: &[u8],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_DECOMPRESS = 0x06
    instruction.push(0x06);

    // tn_system_test_program_account_decompress_args_t: account_idx (u16) + data_len (u64)
    instruction.extend_from_slice(&target_account_idx.to_le_bytes());
    instruction.extend_from_slice(&(account_data.len() as u64).to_le_bytes());

    // Account data
    instruction.extend_from_slice(account_data);

    // State proof bytes
    instruction.extend_from_slice(state_proof);

    Ok(instruction)
}

/// Generate ephemeral account address from seed
/// This replaces the `addrtool --ephemeral` functionality
/// Based on create_program_defined_account_address from tn_vm_syscalls.c
/// Note: For ephemeral accounts, the owner is always the system program (all zeros)
pub fn generate_ephemeral_address(seed: &str) -> Result<String> {
    // Owner is always system program (all zeros) for ephemeral accounts
    let owner_pubkey = [0u8; 32];

    // Convert seed string to hex bytes (addrtool expects hex-encoded seed)
    let seed_bytes =
        hex::decode(seed).map_err(|e| anyhow::anyhow!("Failed to decode hex seed: {}", e))?;

    // Pad or truncate to exactly 32 bytes (matching C implementation)
    let mut seed_32 = [0u8; 32];
    let copy_len = std::cmp::min(seed_bytes.len(), 32);
    seed_32[..copy_len].copy_from_slice(&seed_bytes[..copy_len]);

    // Use the new implementation from tn_public_address
    Ok(
        crate::tn_public_address::create_program_defined_account_address_string(
            &owner_pubkey,
            true, // is_ephemeral = true
            &seed_32,
        ),
    )
}

pub fn generate_system_derived_address(seed: &str, is_ephemeral: bool) -> Result<String> {
    // Convert seed string to hex bytes (addrtool expects hex-encoded seed)
    let seed_bytes =
        hex::decode(seed).map_err(|e| anyhow::anyhow!("Failed to decode hex seed: {}", e))?;

    let pubkey = generate_derived_address(&seed_bytes, &[0u8; 32], is_ephemeral)?;

    Ok(tn_pubkey_to_address_string(&pubkey))
}

pub fn generate_derived_address(
    seed: &[u8],
    owner_pubkey: &[u8; 32],
    is_ephemeral: bool,
) -> Result<[u8; 32]> {
    use sha2::{Digest, Sha256};

    // Create SHA256 hasher
    let mut hasher = Sha256::new();

    // Hash owner pubkey (32 bytes) - system program
    hasher.update(&owner_pubkey);

    // Hash is_ephemeral flag (1 byte)
    hasher.update(&[is_ephemeral as u8]);

    // Hash seed bytes
    hasher.update(&seed);

    // Finalize hash to get 32-byte result
    Ok(hasher.finalize().into())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn account_footprint_reservations_include_metadata() {
        assert_eq!(account_state_units(0).unwrap(), 1);
        assert_eq!(account_state_units(4032).unwrap(), 1);
        assert_eq!(account_state_units(4033).unwrap(), 2);
        assert_eq!(account_state_units(4096).unwrap(), 2);
        assert_eq!(account_state_units(16 * 1024 * 1024).unwrap(), 4097);
        assert!(account_state_units(u64::MAX).is_err());
        assert!(account_state_units(u16::MAX as u64 * 4096).is_err());
    }

    #[test]
    fn test_ephemeral_address_generation() {
        // Test with hex-encoded seeds (as addrtool expects)
        let hex_seed1 = hex::encode("test_seed_123");
        let hex_seed2 = hex::encode("test_seed_123");
        let hex_seed3 = hex::encode("different_seed");

        let addr1 = generate_ephemeral_address(&hex_seed1).unwrap();
        let addr2 = generate_ephemeral_address(&hex_seed2).unwrap();
        let addr3 = generate_ephemeral_address(&hex_seed3).unwrap();

        // Same inputs should produce same address
        assert_eq!(addr1, addr2);

        // Different seeds should produce different addresses
        assert_ne!(addr1, addr3);

        // All addresses should be ta... format
        assert!(addr1.starts_with("ta"));
        assert!(addr2.starts_with("ta"));
        assert!(addr3.starts_with("ta"));

        // All addresses should be 46 characters
        assert_eq!(addr1.len(), 46);
        assert_eq!(addr2.len(), 46);
        assert_eq!(addr3.len(), 46);
    }

    #[test]
    fn test_eoa_transfer_instruction_format() {
        // Test that the transfer instruction matches the EOA program's expected format
        let from_idx = 0u16;
        let to_idx = 2u16;
        let amount = 1000u64;

        let instruction = build_transfer_instruction(from_idx, to_idx, amount).unwrap();

        // Expected format (matching tn_eoa_program.c):
        // - Discriminant: u32 (4 bytes) = 1
        // - Amount: u64 (8 bytes)
        // - From account index: u16 (2 bytes)
        // - To account index: u16 (2 bytes)
        // Total: 16 bytes

        assert_eq!(instruction.len(), 16, "Instruction should be 16 bytes");

        // Check discriminant (TN_EOA_INSTRUCTION_TRANSFER = 1)
        let discriminant = u32::from_le_bytes([
            instruction[0],
            instruction[1],
            instruction[2],
            instruction[3],
        ]);
        assert_eq!(discriminant, 1, "Discriminant should be 1 for TRANSFER");

        // Check amount
        let parsed_amount = u64::from_le_bytes([
            instruction[4],
            instruction[5],
            instruction[6],
            instruction[7],
            instruction[8],
            instruction[9],
            instruction[10],
            instruction[11],
        ]);
        assert_eq!(parsed_amount, amount, "Amount should match input");

        // Check from_account_idx
        let parsed_from = u16::from_le_bytes([instruction[12], instruction[13]]);
        assert_eq!(parsed_from, from_idx, "From index should match input");

        // Check to_account_idx
        let parsed_to = u16::from_le_bytes([instruction[14], instruction[15]]);
        assert_eq!(parsed_to, to_idx, "To index should match input");
    }

    #[test]
    fn test_eoa_delete_instruction_format() {
        // Test that the delete instruction matches the EOA program's expected format
        let eoa_idx = 2u16;
        let signature = [7u8; 64];

        let instruction = build_delete_account_instruction(eoa_idx, &signature).unwrap();

        // Expected format (matching tn_eoa_program.c):
        // - Discriminant: u32 (4 bytes) = 2
        // - EOA account index: u16 (2 bytes)
        // - Signature: 64 bytes
        // Total: 70 bytes
        assert_eq!(instruction.len(), 70, "Instruction should be 70 bytes");

        // Check discriminant (TN_EOA_INSTRUCTION_DELETE_ACCOUNT = 2)
        let discriminant = u32::from_le_bytes([
            instruction[0],
            instruction[1],
            instruction[2],
            instruction[3],
        ]);
        assert_eq!(
            discriminant, 2,
            "Discriminant should be 2 for DELETE_ACCOUNT"
        );

        // Check eoa_account_idx
        let parsed_idx = u16::from_le_bytes([instruction[4], instruction[5]]);
        assert_eq!(parsed_idx, eoa_idx, "EOA index should match input");

        // Check signature
        assert_eq!(
            &instruction[6..70],
            &signature,
            "Signature should match input"
        );
    }

    #[test]
    fn test_eoa_delete_message_layout() {
        // The canonical delete message must be byte-identical to the runtime:
        // "tn_eoa_delete_v1" || chain_id(LE) || fee_payer || eoa  (82 bytes).
        let chain_id = 0x0102u16;
        let fee_payer = [0xAAu8; 32];
        let eoa = [0xBBu8; 32];

        let msg = build_eoa_delete_message(chain_id, &fee_payer, &eoa);

        assert_eq!(msg.len(), 82, "Message should be 82 bytes");
        assert_eq!(&msg[0..16], b"tn_eoa_delete_v1", "Tag mismatch");
        // chain_id little-endian: 0x0102 -> [0x02, 0x01]
        assert_eq!(msg[16], 0x02, "chain_id low byte");
        assert_eq!(msg[17], 0x01, "chain_id high byte");
        assert_eq!(&msg[18..50], &fee_payer, "Fee payer mismatch");
        assert_eq!(&msg[50..82], &eoa, "EOA pubkey mismatch");
    }

    #[test]
    fn test_faucet_deposit_instruction_layout_with_fee_payer_depositor() {
        let fee_payer = [1u8; 32];
        let faucet_program = FAUCET_PROGRAM;
        let faucet_account = [2u8; 32];
        let depositor_account = fee_payer;
        let amount = 500u64;

        let tx = TransactionBuilder::build_faucet_deposit(
            fee_payer,
            faucet_program,
            faucet_account,
            depositor_account,
            EOA_PROGRAM,
            amount,
            0,
            42,
            100,
        )
        .expect("build faucet deposit");

        let rw_accs = tx.rw_accs.expect("rw accounts must exist");
        assert_eq!(rw_accs.len(), 1);
        assert_eq!(rw_accs[0], faucet_account);

        let ro_accs = tx.r_accs.expect("ro accounts must exist");
        assert_eq!(ro_accs.len(), 1);
        assert_eq!(ro_accs[0], EOA_PROGRAM);

        let instruction = tx.instructions.expect("instruction bytes must exist");
        assert_eq!(
            instruction.len(),
            18,
            "Deposit instruction must be 18 bytes"
        );

        let discriminant = u32::from_le_bytes([
            instruction[0],
            instruction[1],
            instruction[2],
            instruction[3],
        ]);
        assert_eq!(discriminant, 0, "Deposit discriminant should be 0");

        let faucet_idx = u16::from_le_bytes([instruction[4], instruction[5]]);
        let depositor_idx = u16::from_le_bytes([instruction[6], instruction[7]]);
        let eoa_idx = u16::from_le_bytes([instruction[8], instruction[9]]);
        let parsed_amount = u64::from_le_bytes([
            instruction[10],
            instruction[11],
            instruction[12],
            instruction[13],
            instruction[14],
            instruction[15],
            instruction[16],
            instruction[17],
        ]);

        assert_eq!(faucet_idx, 2, "Faucet account should be first RW account");
        assert_eq!(depositor_idx, 0, "Depositor shares the fee payer index");
        assert_eq!(eoa_idx, 3, "EOA program should follow RW accounts");
        assert_eq!(parsed_amount, amount, "Amount should match input");
    }

    #[test]
    fn test_build_token_initialize_mint() {
        // Create test keypairs and addresses
        let fee_payer = [1u8; 32];
        let token_program = [2u8; 32];
        let mint_account = [3u8; 32];
        let creator = [4u8; 32];
        let mint_authority = [5u8; 32];
        let freeze_authority = [6u8; 32];

        let decimals = 9u8;
        let ticker = "TEST";
        let seed = [7u8; 32];
        let state_proof = vec![8u8; 64];

        // Test with freeze authority
        let result = TransactionBuilder::build_token_initialize_mint(
            fee_payer,
            token_program,
            mint_account,
            creator,
            mint_authority,
            Some(freeze_authority),
            decimals,
            ticker,
            seed,
            state_proof.clone(),
            1000, // fee
            1,    // nonce
            100,  // start_slot
        );

        assert!(
            result.is_ok(),
            "Should build valid transaction with freeze authority"
        );
        let tx = result.unwrap();
        assert!(
            tx.instructions.is_some(),
            "Transaction should have instructions"
        );

        // Test without freeze authority
        let result_no_freeze = TransactionBuilder::build_token_initialize_mint(
            fee_payer,
            token_program,
            mint_account,
            creator,
            mint_authority,
            None,
            decimals,
            ticker,
            seed,
            state_proof,
            1000,
            1,
            100,
        );

        assert!(
            result_no_freeze.is_ok(),
            "Should build valid transaction without freeze authority"
        );
    }

    #[test]
    fn token_transfer_checked_instruction_matches_reference_vector() {
        let instruction =
            build_token_transfer_checked_instruction(2, 3, 4, 1_000_000, 6, b"USDC").unwrap();
        let expected: [u8; 25] = [
            0x08, 0x02, 0x00, 0x03, 0x00, 0x04, 0x00, 0x40, 0x42, 0x0f, 0x00, 0x00, 0x00, 0x00,
            0x00, 0x06, 0x04, 0x55, 0x53, 0x44, 0x43, 0x00, 0x00, 0x00, 0x00,
        ];
        assert_eq!(instruction.len(), 25);
        assert_eq!(instruction, expected);
    }

    #[test]
    fn token_transfer_checked_instruction_ticker_forms() {
        // Empty ticker: length 0, eight zero bytes.
        let empty = build_token_transfer_checked_instruction(2, 3, 4, 1, 6, b"").unwrap();
        assert_eq!(empty.len(), 25);
        assert_eq!(&empty[16..25], &[0u8; 9]);

        // Eight raw bytes (zero and 0xff included) are copied verbatim.
        let raw = [0xde, 0xad, 0xbe, 0xef, 0x00, 0x01, 0x02, 0xff];
        let full = build_token_transfer_checked_instruction(2, 3, 4, 1, 6, &raw).unwrap();
        assert_eq!(full.len(), 25);
        assert_eq!(full[16], 8);
        assert_eq!(&full[17..25], &raw);

        // Seven characters stored with length 8 (trailing NUL counted).
        let nul = build_token_transfer_checked_instruction(2, 3, 4, 1, 6, b"EVECOIN\0").unwrap();
        assert_eq!(nul[16], 8);
        assert_eq!(&nul[17..25], b"EVECOIN\0");

        // Nine bytes do not fit.
        assert!(build_token_transfer_checked_instruction(2, 3, 4, 1, 6, &[1u8; 9]).is_err());

        // Extreme values land at their offsets; indices are little-endian.
        let max =
            build_token_transfer_checked_instruction(0x0102, 0x0304, 0x0506, u64::MAX, 255, b"AB")
                .unwrap();
        assert_eq!(&max[1..7], &[0x02, 0x01, 0x04, 0x03, 0x06, 0x05]);
        assert_eq!(&max[7..15], &u64::MAX.to_le_bytes());
        assert_eq!(max[15], 255);
        assert_eq!(max[16], 2);
        assert_eq!(&max[17..25], b"AB\0\0\0\0\0\0");
    }

    #[test]
    fn build_token_transfer_checked_orders_accounts_and_indices() {
        let (fp, prog) = (key(1), key(2));
        let mint = key(3);

        // Destination sorts before the source, the mint before both.
        let (source, dest) = (key(9), key(5));
        let tx = TransactionBuilder::build_token_transfer_checked(
            fp, prog, source, dest, mint, 7, 6, b"USDC", 1, 0, 0,
        )
        .unwrap();
        assert_eq!(tx.fee_payer, fp);
        assert_eq!(tx.program, prog);
        assert_eq!(tx.rw_accs.as_deref(), Some(&[dest, source][..]));
        assert_eq!(tx.r_accs.as_deref(), Some(&[mint][..]));
        let ix = tx.instructions.as_ref().unwrap();
        assert_eq!(ix[0], 8);
        assert_eq!(u16::from_le_bytes([ix[1], ix[2]]), 3, "source index");
        assert_eq!(u16::from_le_bytes([ix[3], ix[4]]), 2, "destination index");
        assert_eq!(u16::from_le_bytes([ix[5], ix[6]]), 4, "mint index");

        // Source sorts first.
        let (source, dest) = (key(5), key(9));
        let tx = TransactionBuilder::build_token_transfer_checked(
            fp, prog, source, dest, mint, 7, 6, b"USDC", 1, 0, 0,
        )
        .unwrap();
        assert_eq!(tx.rw_accs.as_deref(), Some(&[source, dest][..]));
        let ix = tx.instructions.as_ref().unwrap();
        assert_eq!(u16::from_le_bytes([ix[1], ix[2]]), 2, "source index");
        assert_eq!(u16::from_le_bytes([ix[3], ix[4]]), 3, "destination index");
        assert_eq!(u16::from_le_bytes([ix[5], ix[6]]), 4, "mint index");
    }

    #[test]
    fn build_token_transfer_checked_same_source_and_destination() {
        let (fp, prog, acct, mint) = (key(1), key(2), key(5), key(3));
        let tx = TransactionBuilder::build_token_transfer_checked(
            fp, prog, acct, acct, mint, 7, 6, b"USDC", 1, 0, 0,
        )
        .unwrap();
        assert_eq!(tx.rw_accs.as_deref(), Some(&[acct][..]));
        assert_eq!(tx.r_accs.as_deref(), Some(&[mint][..]));
        let ix = tx.instructions.as_ref().unwrap();
        assert_eq!(u16::from_le_bytes([ix[1], ix[2]]), 2, "source index");
        assert_eq!(u16::from_le_bytes([ix[3], ix[4]]), 2, "destination index");
        assert_eq!(u16::from_le_bytes([ix[5], ix[6]]), 3, "mint index");
    }

    #[test]
    fn build_token_transfer_checked_rejects_long_ticker() {
        let result = TransactionBuilder::build_token_transfer_checked(
            key(1),
            key(2),
            key(5),
            key(9),
            key(3),
            7,
            6,
            &[b'A'; 9],
            1,
            0,
            0,
        );
        assert!(result.is_err());
    }

    #[test]
    fn test_build_token_initialize_mint_instruction_format() {
        let mint_account_idx = 2u16;
        let decimals = 9u8;
        let creator = [1u8; 32];
        let mint_authority = [2u8; 32];
        let freeze_authority = [3u8; 32];
        let ticker = "TST";
        let seed = [4u8; 32];
        let state_proof = vec![5u8; 10];

        let instruction = build_token_initialize_mint_instruction(
            mint_account_idx,
            decimals,
            creator,
            mint_authority,
            Some(freeze_authority),
            ticker,
            seed,
            state_proof.clone(),
        )
        .unwrap();

        // Verify instruction structure
        // Tag (1) + mint_account_idx (2) + decimals (1) + creator (32) + mint_authority (32) +
        // freeze_authority (32) + has_freeze_authority (1) + ticker_len (1) + ticker_bytes (8) + seed (32) + proof
        let expected_min_size = 1 + 2 + 1 + 32 + 32 + 32 + 1 + 1 + 8 + 32 + state_proof.len();
        assert_eq!(instruction.len(), expected_min_size);

        // Verify tag
        assert_eq!(
            instruction[0], 0,
            "First byte should be InitializeMint tag (0)"
        );

        // Verify mint account index
        let parsed_idx = u16::from_le_bytes([instruction[1], instruction[2]]);
        assert_eq!(parsed_idx, mint_account_idx);

        // Verify decimals
        assert_eq!(instruction[3], decimals);

        // Verify creator is at correct position (bytes 4-35)
        assert_eq!(&instruction[4..36], &creator);

        // Verify mint_authority is at correct position (bytes 36-67)
        assert_eq!(&instruction[36..68], &mint_authority);

        // Verify freeze_authority is at correct position (bytes 68-99)
        assert_eq!(&instruction[68..100], &freeze_authority);

        // Verify has_freeze_authority flag
        assert_eq!(instruction[100], 1);
    }

    #[test]
    fn test_token_initialize_mint_creator_vs_mint_authority() {
        // Test that creator and mint_authority can be different
        let fee_payer = [1u8; 32];
        let token_program = [2u8; 32];
        let mint_account = [3u8; 32];
        let creator = [4u8; 32];
        let mint_authority = [5u8; 32]; // Different from creator
        let seed = [6u8; 32];
        let state_proof = vec![7u8; 32];

        let result = TransactionBuilder::build_token_initialize_mint(
            fee_payer,
            token_program,
            mint_account,
            creator,
            mint_authority,
            None,
            9,
            "TEST",
            seed,
            state_proof,
            1000,
            1,
            100,
        );

        assert!(
            result.is_ok(),
            "Should allow different creator and mint_authority"
        );

        // Test that creator and mint_authority can be the same
        let result_same = TransactionBuilder::build_token_initialize_mint(
            fee_payer,
            token_program,
            mint_account,
            creator,
            creator, // Same as creator
            None,
            9,
            "TEST",
            seed,
            vec![7u8; 32],
            1000,
            1,
            100,
        );

        assert!(
            result_same.is_ok(),
            "Should allow same creator and mint_authority"
        );
    }

    #[test]
    fn test_build_activate_with_custom_accounts_sorts_accounts_and_indices() {
        let fee_payer = [0x10u8; 32];
        let accounts = ConsensusValidatorAccounts {
            program: [0xf0u8; 32],
            attestor_table: [0x30u8; 32],
            token_program: [0x90u8; 32],
            converted_vault: [0x40u8; 32],
            unclaimed_vault: [0x50u8; 32],
        };
        let source_token_account = [0x20u8; 32];
        let claim_authority = [0x60u8; 32];
        let bls_pk = [0x77u8; 96];
        let bls_pop = [0x88u8; 192];

        let tx = TransactionBuilder::build_activate_with_accounts(
            fee_payer,
            accounts,
            source_token_account,
            bls_pk,
            bls_pop,
            claim_authority,
            123,
            0,
            9,
            44,
        )
        .expect("activate transaction should build");

        assert_eq!(tx.program, accounts.program);
        assert_eq!(
            tx.rw_accs,
            Some(vec![
                source_token_account,
                accounts.attestor_table,
                accounts.converted_vault
            ])
        );
        assert_eq!(tx.r_accs, Some(vec![accounts.token_program]));

        let instruction = tx.instructions.expect("instruction bytes must exist");
        assert_eq!(
            u32::from_le_bytes(instruction[0..4].try_into().unwrap()),
            1,
            "activate discriminant should be 1"
        );
        assert_eq!(
            u64::from_le_bytes(instruction[4..12].try_into().unwrap()),
            3,
            "attestor table should resolve to rw index 3"
        );
        assert_eq!(
            u16::from_le_bytes(instruction[12..14].try_into().unwrap()),
            5,
            "token program should resolve to ro index 5"
        );
        assert_eq!(
            u16::from_le_bytes(instruction[14..16].try_into().unwrap()),
            2,
            "source token account should resolve to rw index 2"
        );
        assert_eq!(
            u16::from_le_bytes(instruction[16..18].try_into().unwrap()),
            4,
            "converted vault should resolve to rw index 4"
        );
        let key_start = 20;
        assert_eq!(
            u16::from_le_bytes(instruction[18..key_start].try_into().unwrap()),
            0,
            "identity should remain fee payer index 0"
        );
        let proof_start = key_start + bls_pk.len();
        let claim_start = proof_start + bls_pop.len();
        let amount_start = claim_start + claim_authority.len();
        assert_eq!(&instruction[key_start..proof_start], &bls_pk);
        assert_eq!(&instruction[proof_start..claim_start], &bls_pop);
        assert_eq!(&instruction[claim_start..amount_start], &claim_authority);
        assert_eq!(
            &instruction[amount_start..],
            &123u64.to_le_bytes(),
            "proof must precede claim authority and token amount"
        );
    }

    #[test]
    fn test_validator_program_requests_compute_for_proof() {
        let payer = [0x10u8; 32];
        let token_account = [0x20u8; 32];
        let activate = TransactionBuilder::build_activate(
            payer,
            token_account,
            [0x77; 96],
            [0x88; 192],
            payer,
            123,
            0,
            9,
            44,
        )
        .unwrap();
        let deactivate =
            TransactionBuilder::build_deactivate(payer, token_account, 0, 9, 44).unwrap();

        assert_eq!(activate.req_compute_units, 1_000_000_000);
        assert_eq!(deactivate.req_compute_units, 500_000_000);
    }

    #[test]
    fn test_build_deactivate_instruction_format() {
        let instruction = build_deactivate_instruction(7, 8, 9, 10, 0).unwrap();

        assert_eq!(instruction.len(), 20);
        assert_eq!(
            u32::from_le_bytes(instruction[0..4].try_into().unwrap()),
            2,
            "deactivate discriminant should be 2"
        );
        assert_eq!(
            u64::from_le_bytes(instruction[4..12].try_into().unwrap()),
            7
        );
        assert_eq!(
            u16::from_le_bytes(instruction[12..14].try_into().unwrap()),
            8
        );
        assert_eq!(
            u16::from_le_bytes(instruction[14..16].try_into().unwrap()),
            9
        );
        assert_eq!(
            u16::from_le_bytes(instruction[16..18].try_into().unwrap()),
            10
        );
        assert_eq!(
            u16::from_le_bytes(instruction[18..20].try_into().unwrap()),
            0
        );
    }

    #[test]
    fn test_build_convert_tokens_instruction_format() {
        let instruction = build_convert_tokens_instruction(11, 12, 13, 14, 0, 500).unwrap();

        assert_eq!(instruction.len(), 28);
        assert_eq!(
            u32::from_le_bytes(instruction[0..4].try_into().unwrap()),
            3,
            "convert-tokens discriminant should be 3"
        );
        assert_eq!(
            u64::from_le_bytes(instruction[4..12].try_into().unwrap()),
            11
        );
        assert_eq!(
            u16::from_le_bytes(instruction[12..14].try_into().unwrap()),
            12
        );
        assert_eq!(
            u16::from_le_bytes(instruction[14..16].try_into().unwrap()),
            13
        );
        assert_eq!(
            u16::from_le_bytes(instruction[16..18].try_into().unwrap()),
            14
        );
        assert_eq!(
            u16::from_le_bytes(instruction[18..20].try_into().unwrap()),
            0
        );
        assert_eq!(
            u64::from_le_bytes(instruction[20..28].try_into().unwrap()),
            500
        );
    }

    #[test]
    fn test_build_claim_instruction_format() {
        let subject_attestor = [0xabu8; 32];
        let instruction = build_claim_instruction(15, 16, 17, 18, 0, subject_attestor).unwrap();

        assert_eq!(instruction.len(), 52);
        assert_eq!(
            u32::from_le_bytes(instruction[0..4].try_into().unwrap()),
            4,
            "claim discriminant should be 4"
        );
        assert_eq!(
            u64::from_le_bytes(instruction[4..12].try_into().unwrap()),
            15
        );
        assert_eq!(
            u16::from_le_bytes(instruction[12..14].try_into().unwrap()),
            16
        );
        assert_eq!(
            u16::from_le_bytes(instruction[14..16].try_into().unwrap()),
            17
        );
        assert_eq!(
            u16::from_le_bytes(instruction[16..18].try_into().unwrap()),
            18
        );
        assert_eq!(
            u16::from_le_bytes(instruction[18..20].try_into().unwrap()),
            0
        );
        assert_eq!(&instruction[20..52], &subject_attestor);
    }

    #[test]
    fn test_build_set_claim_authority_instruction_format() {
        let subject_attestor = [0x55u8; 32];
        let new_claim_authority = [0x66u8; 32];
        let instruction =
            build_set_claim_authority_instruction(19, 0, subject_attestor, new_claim_authority)
                .unwrap();

        assert_eq!(instruction.len(), 78);
        assert_eq!(
            u32::from_le_bytes(instruction[0..4].try_into().unwrap()),
            5,
            "set-claim-authority discriminant should be 5"
        );
        assert_eq!(
            u64::from_le_bytes(instruction[4..12].try_into().unwrap()),
            19
        );
        assert_eq!(
            u16::from_le_bytes(instruction[12..14].try_into().unwrap()),
            0
        );
        assert_eq!(&instruction[14..46], &subject_attestor);
        assert_eq!(&instruction[46..78], &new_claim_authority);
    }

    /* ------------------------------------------------------------------ */
    /* Block-producer (BP) bond builder tests                              */
    /* ------------------------------------------------------------------ */

    /// Cross-language guard: the Rust bond/TA derivation must byte-match the C
    /// contract in tn_block_producer_derivation.h.  The expected vectors below
    /// were computed directly from that contract (signer=0x11*32,
    /// legacy bp_program=0x0D01, token_program=0xAA, and the legacy WTHRU mint).
    /// If this drifts, the CLI would derive a different bond PDA than the program
    /// re-derives and every create would revert with BOND_ADDR_MISMATCH.
    #[test]
    fn test_bp_bond_legacy_derivation_matches_c() {
        let signer = [0x11u8; 32];
        let mut bp_program = [0u8; 32];
        bp_program[30] = 0x0D;
        bp_program[31] = 0x01;
        let mut token_program = [0u8; 32];
        token_program[31] = 0xAA;
        let wthru_mint: [u8; 32] = [
            0x71, 0xD8, 0x13, 0x50, 0x6B, 0x9D, 0xF0, 0xE8, 0x33, 0x37, 0x91, 0xE7, 0x55, 0x5B,
            0xF8, 0xBB, 0x7C, 0x7C, 0xD9, 0x40, 0x5E, 0xF1, 0xC8, 0x99, 0x02, 0xD8, 0xCE, 0x2C,
            0x96, 0x44, 0xFD, 0x23,
        ];

        let expected_bond: [u8; 32] = [
            0x79, 0x2e, 0x8c, 0x94, 0x08, 0xa3, 0x9e, 0x2e, 0x67, 0xcf, 0xf8, 0x67, 0x28, 0xc5,
            0xd5, 0x90, 0x7c, 0xa1, 0x01, 0x44, 0x52, 0x15, 0xd4, 0x91, 0x59, 0x5c, 0xb6, 0x9d,
            0xe4, 0x9f, 0xca, 0x6d,
        ];
        let expected_bond_ta: [u8; 32] = [
            0xbc, 0xa7, 0x94, 0x54, 0x6c, 0xf0, 0xa2, 0xe5, 0x7e, 0xf0, 0x01, 0xac, 0x54, 0xac,
            0xe3, 0x03, 0xbb, 0x1b, 0xf4, 0x4e, 0xd7, 0x04, 0x93, 0xaf, 0x56, 0x65, 0xea, 0x38,
            0x19, 0x39, 0xb2, 0x24,
        ];

        assert_eq!(bp_bond_account_address(&bp_program, &signer), expected_bond);
        assert_eq!(
            bp_bond_ta_address(&token_program, &bp_program, &wthru_mint, &signer),
            expected_bond_ta
        );
    }

    /// The default vaults are the token accounts Init creates, not the retired
    /// PDA(program, seed) state addresses.  The pinned bytes were computed
    /// independently (python hashlib).
    #[test]
    fn consensus_default_vaults_match_init_derivation() {
        use crate::tn_public_address::{
            create_program_defined_account_address, tn_pubkey_to_address_string,
        };
        let accounts = ConsensusValidatorAccounts::default();
        assert_eq!(
            tn_pubkey_to_address_string(&accounts.converted_vault),
            "tau1YuXs3QDzkjPJXXHACa-5QetQacxoB2Sx1UYAz8yhrL"
        );
        assert_eq!(
            hex::encode(accounts.converted_vault),
            "bb562e5ecdd00f39233c95d71c009afb941eb5069cc680764b1d54600cfcca1a"
        );
        assert_eq!(
            tn_pubkey_to_address_string(&accounts.unclaimed_vault),
            "taTQvE1X-dPasR88rBCQakbwleuiEUkxyjA1gwmKnGYbT1"
        );
        assert_eq!(
            hex::encode(accounts.unclaimed_vault),
            "4d0bc4d57f9d3dab11f3cac10906a46f095eba2114931ca303583098a9c661b4"
        );
        for (vault, seed) in [
            (accounts.converted_vault, CONSENSUS_CONVERTED_VAULT_SEED),
            (accounts.unclaimed_vault, CONSENSUS_UNCLAIMED_VAULT_SEED),
        ] {
            let mut padded = [0u8; 32];
            padded[..seed.len()].copy_from_slice(seed);
            let retired = create_program_defined_account_address(
                &CONSENSUS_VALIDATOR_PROGRAM,
                false,
                &padded,
            );
            assert_ne!(vault, retired);
        }
    }

    /// The canonical WTHRU mint derivation must equal TN_WTHRU_MINT_ADDR_BYTES from
    /// programs/c/examples/tn_wthru_mint.h, since the bond TA derivation depends
    /// on the mint bytes.
    #[test]
    fn test_wthru_canonical_mint_matches_c() {
        use sha2::{Digest, Sha256};
        use crate::bootstrap_addresses::{TOKEN_PROGRAM_BYTES, WTHRU_MINT_BYTES, WTHRU_PROGRAM_BYTES};
        let wthru_program = WTHRU_PROGRAM_BYTES;
        let token_program = TOKEN_PROGRAM_BYTES;
        let mut mint_seed = [0u8; 32];
        mint_seed[..5].copy_from_slice(b"wthru");

        let inner = {
            let mut h = Sha256::new();
            h.update(wthru_program);
            h.update(mint_seed);
            let d = h.finalize();
            let mut s = [0u8; 32];
            s.copy_from_slice(&d[..32]);
            s
        };
        let mint = crate::tn_public_address::create_program_defined_account_address(
            &token_program,
            false,
            &inner,
        );
        assert_eq!(mint, WTHRU_MINT_BYTES);
    }

    #[test]
    fn test_bp_create_account_mode1_layout() {
        let fee_payer = [0x01u8; 32]; // == signer in Mode 1
        let bp_program = [0xf0u8; 32];
        let token_program = [0x90u8; 32];
        let bond_account = [0x20u8; 32];
        let bond_ta = [0x30u8; 32];
        let mint = [0x40u8; 32];
        let signer = fee_payer; // Mode 1: signer is the fee payer
        let authority = [0x55u8; 32];

        let tx = TransactionBuilder::build_bp_create_account(
            fee_payer,
            bp_program,
            token_program,
            bond_account,
            bond_ta,
            mint,
            signer,
            authority,
            false,         // Mode 1
            [0u8; 64],     // no signature
            vec![0xAA; 8], // bond proof
            vec![0xBB; 8], // ta proof
            vec![],        // no eoa proof
            0,
            0,
            5,
        )
        .expect("mode1 create should build");
        assert!(tx.req_memory_units <= 10_000, "default thrud admission");

        let instr = tx.instructions.expect("instruction bytes");
        assert_eq!(
            u32::from_le_bytes(instr[0..4].try_into().unwrap()),
            TN_BP_INSTRUCTION_CREATE_ACCOUNT
        );
        // create_signer_eoa byte is at offset 4 + 10 = 14
        assert_eq!(instr[14], 0u8, "Mode 1 create_signer_eoa must be 0");
        assert_eq!(instr[15], 0u8, "reserved must be 0");
        // signer_pubkey at 16..48, bond_authority at 48..80
        assert_eq!(&instr[16..48], &signer);
        assert_eq!(&instr[48..80], &authority);
        // proof sizes at 144..152 (bond), 152..160 (ta), 160..168 (eoa)
        assert_eq!(u64::from_le_bytes(instr[144..152].try_into().unwrap()), 8);
        assert_eq!(u64::from_le_bytes(instr[152..160].try_into().unwrap()), 8);
        assert_eq!(
            u64::from_le_bytes(instr[160..168].try_into().unwrap()),
            0,
            "Mode 1 eoa_proof_size must be 0"
        );
        // 164-byte args header + 16 bytes of proofs
        assert_eq!(instr.len(), 4 + 164 + 16);
        // The signer EOA is not added as an account in Mode 1.
        assert!(!tx.rw_accs.clone().unwrap_or_default().contains(&signer) || signer == fee_payer);
    }

    #[test]
    fn test_bp_create_account_mode2_layout() {
        let fee_payer = [0x01u8; 32];
        let bp_program = [0xf0u8; 32];
        let token_program = [0x90u8; 32];
        let bond_account = [0x20u8; 32];
        let bond_ta = [0x30u8; 32];
        let mint = [0x40u8; 32];
        let signer = [0x2au8; 32]; // distinct from fee payer
        let authority = [0x55u8; 32];
        let sig = [0x77u8; 64];

        let tx = TransactionBuilder::build_bp_create_account(
            fee_payer,
            bp_program,
            token_program,
            bond_account,
            bond_ta,
            mint,
            signer,
            authority,
            true, // Mode 2
            sig,
            vec![0xAA; 8],
            vec![0xBB; 8],
            vec![0xCC; 12], // eoa proof
            0,
            0,
            5,
        )
        .expect("mode2 create should build");
        assert!(tx.req_memory_units <= 10_000, "default thrud admission");

        let instr = tx.instructions.expect("instruction bytes");
        assert_eq!(instr[14], 1u8, "Mode 2 create_signer_eoa must be 1");
        assert_eq!(&instr[80..144], &sig, "signature must be embedded");
        assert_eq!(u64::from_le_bytes(instr[144..152].try_into().unwrap()), 8);
        assert_eq!(u64::from_le_bytes(instr[152..160].try_into().unwrap()), 8);
        assert_eq!(
            u64::from_le_bytes(instr[160..168].try_into().unwrap()),
            12,
            "Mode 2 eoa_proof_size must be the eoa proof len"
        );
        assert_eq!(instr.len(), 4 + 164 + 8 + 8 + 12);
        // The signer EOA (== signer_pubkey) must be a writable account.
        assert!(
            tx.rw_accs.clone().unwrap_or_default().contains(&signer),
            "Mode 2 signer EOA must be in the writable set"
        );
        // signer_eoa_idx (offset 4+8=12) must be a valid, non-zero index.
        let signer_eoa_idx = u16::from_le_bytes(instr[12..14].try_into().unwrap());
        assert!(
            signer_eoa_idx >= 2,
            "signer EOA must not collide with fee payer/program"
        );
    }

    #[test]
    fn test_bp_delete_dest_equals_fee_payer() {
        let fee_payer = [0x09u8; 32];
        let bp_program = [0xf0u8; 32];
        let bond_account = [0x20u8; 32];

        let tx = TransactionBuilder::build_bp_delete_account(
            fee_payer,
            bp_program,
            bond_account,
            fee_payer, // dest == fee payer
            0,
            0,
            5,
        )
        .expect("delete should build");

        let instr = tx.instructions.expect("instruction bytes");
        assert_eq!(
            u32::from_le_bytes(instr[0..4].try_into().unwrap()),
            TN_BP_INSTRUCTION_DELETE_ACCOUNT
        );
        let dest_idx = u16::from_le_bytes(instr[6..8].try_into().unwrap());
        assert_eq!(dest_idx, 0u16, "dest==fee-payer must collapse to index 0");
    }

    #[test]
    fn test_bp_sign_eoa_creation_verifies() {
        use ed25519_dalek::{Signature, SigningKey, Verifier};
        let priv_key = [0x2au8; 32];
        let signing_key = SigningKey::from_bytes(&priv_key);
        let verifying_key = signing_key.verifying_key();
        let signer: TnPubkey = verifying_key.to_bytes();
        let fee_payer: TnPubkey = [0x5cu8; 32];
        let chain_id: u16 = 1;
        let sig_bytes = bp_sign_eoa_creation(&priv_key, chain_id, &fee_payer, &signer);
        let signature = Signature::from_bytes(&sig_bytes);
        // Strict Ed25519 over the 82-byte canonical EOA-create authorization --
        // what tsys_account_create_eoa checks (tn_vm_syscall_account_create_eoa).
        let msg = build_eoa_create_message(chain_id, &fee_payer, &signer);
        assert_eq!(msg.len(), EOA_CREATE_MSG_SZ);
        assert!(verifying_key.verify_strict(&msg, &signature).is_ok());
        // The pre-#2927 zero-byte message must NOT verify: that is the bug that
        // made every Mode 2 bond create revert with SYSCALL_INVALID_SIGNATURE.
        assert!(verifying_key.verify_strict(&[0u8; 32], &signature).is_err());
        // Binding: a different fee payer or chain id yields a different message.
        let other_payer_msg = build_eoa_create_message(chain_id, &[0u8; 32], &signer);
        let other_chain_msg = build_eoa_create_message(2, &fee_payer, &signer);
        assert!(verifying_key
                .verify_strict(&other_payer_msg, &signature)
            .is_err());
        assert!(verifying_key
                .verify_strict(&other_chain_msg, &signature)
            .is_err());
    }

    fn key(byte: u8) -> TnPubkey {
        [byte; 32]
    }

    #[test]
    fn validator_and_bond_requests_fit_default_thrud_memory_limit() {
        let (payer, program) = (key(1), key(2));
        for tx in [
            build_consensus_validator_tx(payer, program, 1, 0, 0),
            bp_base_tx(payer, program, 1, 0, 0),
        ] {
            assert!(tx.req_memory_units <= 10_000);
        }
    }

    /// A request above zero is rejected whenever the chain has no active-state
    /// headroom, so builders that neither create nor grow accounts request none.
    #[test]
    fn non_growing_builders_request_no_state_units() {
        let (fp, prog, a, b, c, d) = (key(1), key(2), key(3), key(4), key(5), key(6));
        let (e, f) = (key(7), key(8));
        let cases: Vec<(&str, Transaction)> = vec![
            ("bp_base_tx", bp_base_tx(fp, prog, 1, 0, 0)),
            (
                "build_consensus_validator_tx",
                build_consensus_validator_tx(fp, prog, 1, 0, 0),
            ),
            (
                "build_transfer",
                TransactionBuilder::build_transfer(fp, prog, a, 5, 1, 0, 0).unwrap(),
            ),
            (
                "build_delete_account",
                TransactionBuilder::build_delete_account(fp, prog, a, &[0u8; 64], 1, 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_write_data",
                TransactionBuilder::build_write_data(fp, prog, a, 0, &[1, 2, 3], 1, 0, 0).unwrap(),
            ),
            (
                "build_uploader_write",
                TransactionBuilder::build_uploader_write(fp, prog, a, b, &[1, 2, 3], 0, 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_uploader_finalize",
                TransactionBuilder::build_uploader_finalize(fp, prog, a, b, 3, [0u8; 32], 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_uploader_destroy",
                TransactionBuilder::build_uploader_destroy(fp, prog, a, b, 1, 0, 0).unwrap(),
            ),
            (
                "build_abi_manager_finalize_abi_official",
                TransactionBuilder::build_abi_manager_finalize_abi_official(
                    fp, prog, a, b, c, fp, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_abi_manager_finalize_abi_external",
                TransactionBuilder::build_abi_manager_finalize_abi_external(
                    fp, prog, a, b, fp, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_abi_manager_close_abi_official",
                TransactionBuilder::build_abi_manager_close_abi_official(
                    fp, prog, a, b, c, fp, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_abi_manager_close_abi_external",
                TransactionBuilder::build_abi_manager_close_abi_external(
                    fp, prog, a, b, fp, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_manager_set_pause",
                TransactionBuilder::build_manager_set_pause(fp, prog, a, b, true, 1, 0, 0).unwrap(),
            ),
            (
                "build_manager_simple",
                TransactionBuilder::build_manager_simple(
                    fp,
                    prog,
                    a,
                    b,
                    MANAGER_INSTRUCTION_FINALIZE,
                    1,
                    0,
                    0,
                )
                .unwrap(),
            ),
            (
                "build_manager_set_authority",
                TransactionBuilder::build_manager_set_authority(fp, prog, a, b, c, 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_test_uploader_write",
                TransactionBuilder::build_test_uploader_write(fp, prog, a, 0, &[1, 2, 3], 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_token_transfer",
                TransactionBuilder::build_token_transfer(fp, prog, a, b, fp, 5, 1, 0, 0).unwrap(),
            ),
            (
                "build_token_transfer_checked",
                TransactionBuilder::build_token_transfer_checked(
                    fp, prog, a, b, c, 5, 6, b"USDC", 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_token_mint_to",
                TransactionBuilder::build_token_mint_to(fp, prog, a, b, fp, 5, 1, 0, 0).unwrap(),
            ),
            (
                "build_token_burn",
                TransactionBuilder::build_token_burn(fp, prog, a, b, fp, 5, 1, 0, 0).unwrap(),
            ),
            (
                "build_token_freeze_account",
                TransactionBuilder::build_token_freeze_account(fp, prog, a, b, fp, 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_token_thaw_account",
                TransactionBuilder::build_token_thaw_account(fp, prog, a, b, fp, 1, 0, 0).unwrap(),
            ),
            (
                "build_token_close_account",
                TransactionBuilder::build_token_close_account(fp, prog, a, b, fp, 1, 0, 0).unwrap(),
            ),
            (
                "build_wthru_deposit",
                TransactionBuilder::build_wthru_deposit(fp, prog, a, b, c, d, 1, 0, 0).unwrap(),
            ),
            (
                "build_wthru_deposit_with_transfer",
                TransactionBuilder::build_wthru_deposit_with_transfer(
                    fp, prog, a, b, c, d, e, f, 5, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_wthru_withdraw",
                TransactionBuilder::build_wthru_withdraw(fp, prog, a, b, c, d, e, 5, 1, 0, 0)
                    .unwrap(),
            ),
            (
                "build_faucet_deposit",
                TransactionBuilder::build_faucet_deposit(fp, prog, a, b, c, 5, 1, 0, 0).unwrap(),
            ),
            (
                "build_faucet_withdraw",
                TransactionBuilder::build_faucet_withdraw(fp, prog, a, b, 5, 1, 0, 0).unwrap(),
            ),
            (
                "build_name_service_delete_record",
                TransactionBuilder::build_name_service_delete_record(
                    fp, prog, a, fp, b"key", 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_name_service_unregister_subdomain",
                TransactionBuilder::build_name_service_unregister_subdomain(
                    fp, prog, a, fp, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_thru_registrar_renew_lease",
                TransactionBuilder::build_thru_registrar_renew_lease(
                    fp, prog, a, b, c, d, e, f, 1, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_thru_registrar_claim_expired_domain",
                TransactionBuilder::build_thru_registrar_claim_expired_domain(
                    fp, prog, a, b, c, d, e, f, 1, 1, 0, 0,
                )
                .unwrap(),
            ),
            (
                "build_bp_deposit",
                TransactionBuilder::build_bp_deposit(fp, prog, a, b, c, d, 5, 1, 0, 0).unwrap(),
            ),
        ];
        for (name, tx) in cases {
            assert_eq!(tx.req_state_units, 0, "{name}");
        }
    }

    /// The atomic WTHRU deposit is one Multicall transaction: the EOA transfer
    /// from the fee payer into the vault first, then the WTHRU deposit, with
    /// every index pointing at the right account.
    #[test]
    fn wthru_deposit_with_transfer_batches_transfer_then_deposit() {
        let (fee_payer, multicall) = (key(1), key(2));
        // Distinct sort orders so a wrong index cannot pass by accident.
        let (vault, dest, mint) = (key(0x10), key(0x20), key(0x30));
        let (eoa, wthru, token) = (key(0x40), key(0x50), key(0x60));
        let amount = 1_234_567u64;

        let tx = TransactionBuilder::build_wthru_deposit_with_transfer(
            fee_payer, multicall, eoa, wthru, token, mint, vault, dest, amount, 1, 9, 77,
        )
        .unwrap();

        assert_eq!(tx.fee_payer, fee_payer);
        assert_eq!(tx.program, multicall);
        assert_eq!((tx.fee, tx.nonce, tx.start_slot), (1, 9, 77));
        assert_eq!(tx.req_compute_units, WTHRU_DEPOSIT_WITH_TRANSFER_COMPUTE_UNITS);
        assert_eq!(tx.req_state_units, 0);

        // [0] fee payer, [1] multicall, rw sorted, then ro sorted.
        assert_eq!(tx.rw_accs.clone().unwrap(), vec![vault, dest, mint]);
        assert_eq!(tx.r_accs.clone().unwrap(), vec![eoa, wthru, token]);
        let (vault_idx, dest_idx, mint_idx) = (2u16, 3u16, 4u16);
        let (eoa_idx, wthru_idx, token_idx) = (5u16, 6u16, 7u16);

        // Decode the Multicall instruction: u16 count, then per call a u16
        // program index, a u64 length and the callee's instruction data.
        let data = tx.instructions.clone().unwrap();
        assert_eq!(u16::from_le_bytes([data[0], data[1]]), 2);
        let mut off = 2usize;
        let mut calls = Vec::new();
        for _ in 0..2 {
            let program_idx = u16::from_le_bytes([data[off], data[off + 1]]);
            let len = u64::from_le_bytes(data[off + 2..off + 10].try_into().unwrap()) as usize;
            calls.push((program_idx, data[off + 10..off + 10 + len].to_vec()));
            off += 10 + len;
        }
        assert_eq!(off, data.len());

        // Call 1: EOA Transfer { amount, from: fee payer, to: vault }.
        let mut transfer = 1u32.to_le_bytes().to_vec();
        transfer.extend_from_slice(&amount.to_le_bytes());
        transfer.extend_from_slice(&0u16.to_le_bytes());
        transfer.extend_from_slice(&vault_idx.to_le_bytes());
        assert_eq!(calls[0], (eoa_idx, transfer));

        // Call 2: WTHRU Deposit { token_program, vault, mint, dest }.
        let mut deposit = TN_WTHRU_INSTRUCTION_DEPOSIT.to_le_bytes().to_vec();
        for idx in [token_idx, vault_idx, mint_idx, dest_idx] {
            deposit.extend_from_slice(&idx.to_le_bytes());
        }
        assert_eq!(calls[1], (wthru_idx, deposit));

        // The deposit call is byte-identical to the standalone deposit
        // instruction built against the same indices.
        assert_eq!(
            calls[1].1,
            build_wthru_deposit_instruction(token_idx, vault_idx, mint_idx, dest_idx).unwrap()
        );
    }

    /// Builders that create accounts request one unit per new account footprint.
    #[test]
    fn creating_builders_request_their_account_state_units() {
        let (fp, prog, a, b, c, d) = (key(1), key(2), key(3), key(4), key(5), key(6));
        let (e, f, g, h) = (key(7), key(8), key(9), key(10));
        let proof = vec![0u8; 64];
        let fee_payer_proof = StateProof::creation(100, [0u8; 32], [7u8; 32], [8u8; 32], vec![]);
        let cases: Vec<(&str, Transaction, u16)> = vec![
            (
                "build_create_with_fee_payer_proof",
                TransactionBuilder::build_create_with_fee_payer_proof(fp, 0, &fee_payer_proof)
                    .unwrap(),
                1,
            ),
            (
                "build_create_account",
                TransactionBuilder::build_create_account(
                    fp,
                    prog,
                    a,
                    "5eed",
                    Some(&proof),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                1,
            ),
            (
                "build_create_ephemeral_account",
                TransactionBuilder::build_create_ephemeral_account(
                    fp, prog, a, &[1u8; 32], 1, 0, 0,
                )
                .unwrap(),
                1,
            ),
            (
                "build_token_initialize_mint",
                TransactionBuilder::build_token_initialize_mint(
                    fp,
                    prog,
                    a,
                    fp,
                    fp,
                    None,
                    6,
                    "TKN",
                    [1u8; 32],
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                1,
            ),
            (
                "build_token_initialize_account",
                TransactionBuilder::build_token_initialize_account(
                    fp,
                    prog,
                    a,
                    b,
                    fp,
                    [1u8; 32],
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                1,
            ),
            (
                "build_wthru_initialize_mint",
                TransactionBuilder::build_wthru_initialize_mint(
                    fp,
                    prog,
                    a,
                    b,
                    c,
                    9,
                    [1u8; 32],
                    proof.clone(),
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                2,
            ),
            (
                "build_name_service_initialize_root",
                TransactionBuilder::build_name_service_initialize_root(
                    fp,
                    prog,
                    a,
                    fp,
                    "thru",
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                1,
            ),
            (
                "build_name_service_register_subdomain",
                TransactionBuilder::build_name_service_register_subdomain(
                    fp,
                    prog,
                    a,
                    b,
                    fp,
                    fp,
                    "name",
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                1,
            ),
            (
                "build_thru_registrar_initialize_registry",
                TransactionBuilder::build_thru_registrar_initialize_registry(
                    fp,
                    prog,
                    a,
                    b,
                    c,
                    d,
                    e,
                    f,
                    "thru",
                    1,
                    proof.clone(),
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                2,
            ),
            (
                "build_thru_registrar_purchase_domain",
                TransactionBuilder::build_thru_registrar_purchase_domain(
                    fp,
                    prog,
                    a,
                    b,
                    c,
                    d,
                    e,
                    f,
                    g,
                    h,
                    key(11),
                    "name",
                    1,
                    proof.clone(),
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                2,
            ),
            (
                "build_bp_create_account",
                TransactionBuilder::build_bp_create_account(
                    fp,
                    prog,
                    a,
                    b,
                    c,
                    d,
                    e,
                    fp,
                    false,
                    [0u8; 64],
                    proof.clone(),
                    proof.clone(),
                    vec![],
                    1,
                    0,
                    0,
                )
                .unwrap(),
                2,
            ),
            (
                "build_bp_create_account with signer EOA",
                TransactionBuilder::build_bp_create_account(
                    fp,
                    prog,
                    a,
                    b,
                    c,
                    d,
                    e,
                    fp,
                    true,
                    [0u8; 64],
                    proof.clone(),
                    proof.clone(),
                    proof.clone(),
                    1,
                    0,
                    0,
                )
                .unwrap(),
                3,
            ),
        ];
        for (name, tx, expected) in cases {
            assert_eq!(tx.req_state_units, expected, "{name}");
        }
    }

    /// ABI sizes on both sides of a page boundary, with the pages the whole
    /// account takes: 64 bytes of metadata, the 46-byte header, the contents.
    const ABI_PAGE_BOUNDARIES: [(u32, u16); 4] = [(3986, 1), (3987, 2), (8082, 2), (8083, 3)];

    #[test]
    fn abi_create_builders_reserve_the_full_account_at_page_boundaries() {
        let (fp, prog, meta, program_meta, abi, srcbuf) =
            (key(1), key(2), key(3), key(4), key(5), key(6));
        for (size, pages) in ABI_PAGE_BOUNDARIES {
            let official = TransactionBuilder::build_abi_manager_create_abi_official(
                fp,
                prog,
                meta,
                program_meta,
                abi,
                srcbuf,
                fp,
                0,
                size,
                [0u8; 32],
                true,
                None,
                1,
                0,
                0,
            )
            .unwrap();
            assert_eq!(official.req_state_units, pages, "official, {size} bytes");

            let external = TransactionBuilder::build_abi_manager_create_abi_external(
                fp, prog, meta, abi, srcbuf, fp, 0, size, [0u8; 32], true, None, 1, 0, 0,
            )
            .unwrap();
            assert_eq!(external.req_state_units, pages, "external, {size} bytes");
        }
    }

    /// Upgrades request one page less: the existing account has at least one.
    #[test]
    fn abi_upgrade_builders_reserve_growth_at_page_boundaries() {
        let (fp, prog, meta, program_meta, abi, srcbuf) =
            (key(1), key(2), key(3), key(4), key(5), key(6));
        for (size, pages) in ABI_PAGE_BOUNDARIES {
            let official = TransactionBuilder::build_abi_manager_upgrade_abi_official(
                fp,
                prog,
                meta,
                program_meta,
                abi,
                srcbuf,
                fp,
                0,
                size,
                [0u8; 32],
                1,
                0,
                0,
            )
            .unwrap();
            assert_eq!(
                official.req_state_units,
                pages - 1,
                "official, {size} bytes"
            );

            let external = TransactionBuilder::build_abi_manager_upgrade_abi_external(
                fp, prog, meta, abi, srcbuf, fp, 0, size, [0u8; 32], 1, 0, 0,
            )
            .unwrap();
            assert_eq!(
                external.req_state_units,
                pages - 1,
                "external, {size} bytes"
            );
        }
    }
}

/// Uploader program instruction discriminants
pub const TN_UPLOADER_PROGRAM_INSTRUCTION_CREATE: u32 = 0x00;
pub const TN_UPLOADER_PROGRAM_INSTRUCTION_WRITE: u32 = 0x01;
pub const TN_UPLOADER_PROGRAM_INSTRUCTION_DESTROY: u32 = 0x02;
pub const TN_UPLOADER_PROGRAM_INSTRUCTION_FINALIZE: u32 = 0x03;

/// Uploader program CREATE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct UploaderCreateArgs {
    pub buffer_account_idx: u16,
    pub meta_account_idx: u16,
    pub authority_account_idx: u16,
    pub buffer_account_sz: u32,
    pub expected_account_hash: [u8; 32],
    pub seed_len: u32,
    // seed bytes follow
}

/// Uploader program WRITE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct UploaderWriteArgs {
    pub buffer_account_idx: u16,
    pub meta_account_idx: u16,
    pub data_len: u32,
    pub data_offset: u32,
    // data bytes follow
}

/// Uploader program FINALIZE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct UploaderFinalizeArgs {
    pub buffer_account_idx: u16,
    pub meta_account_idx: u16,
    pub expected_account_hash: [u8; 32],
}

/// Uploader program DESTROY instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct UploaderDestroyArgs {
    pub buffer_account_idx: u16,
    pub meta_account_idx: u16,
}

/// Manager program instruction discriminants (matches C defines)
pub const MANAGER_INSTRUCTION_CREATE_PERMANENT: u8 = 0x00;
pub const MANAGER_INSTRUCTION_CREATE_EPHEMERAL: u8 = 0x01;
pub const MANAGER_INSTRUCTION_UPGRADE: u8 = 0x02;
pub const MANAGER_INSTRUCTION_SET_PAUSE: u8 = 0x03;
pub const MANAGER_INSTRUCTION_DESTROY: u8 = 0x04;
pub const MANAGER_INSTRUCTION_FINALIZE: u8 = 0x05;
pub const MANAGER_INSTRUCTION_SET_AUTHORITY: u8 = 0x06;
pub const MANAGER_INSTRUCTION_CLAIM_AUTHORITY: u8 = 0x07;

pub const ABI_MANAGER_INSTRUCTION_CREATE_META_OFFICIAL_PERMANENT: u8 = 0x00;
pub const ABI_MANAGER_INSTRUCTION_CREATE_META_OFFICIAL_EPHEMERAL: u8 = 0x01;
pub const ABI_MANAGER_INSTRUCTION_CREATE_META_EXTERNAL_PERMANENT: u8 = 0x02;
pub const ABI_MANAGER_INSTRUCTION_CREATE_META_EXTERNAL_EPHEMERAL: u8 = 0x03;
pub const ABI_MANAGER_INSTRUCTION_CREATE_ABI_OFFICIAL_PERMANENT: u8 = 0x04;
pub const ABI_MANAGER_INSTRUCTION_CREATE_ABI_OFFICIAL_EPHEMERAL: u8 = 0x05;
pub const ABI_MANAGER_INSTRUCTION_CREATE_ABI_EXTERNAL_PERMANENT: u8 = 0x06;
pub const ABI_MANAGER_INSTRUCTION_CREATE_ABI_EXTERNAL_EPHEMERAL: u8 = 0x07;
pub const ABI_MANAGER_INSTRUCTION_UPGRADE_ABI_OFFICIAL: u8 = 0x08;
pub const ABI_MANAGER_INSTRUCTION_UPGRADE_ABI_EXTERNAL: u8 = 0x09;
pub const ABI_MANAGER_INSTRUCTION_CLOSE_ABI_OFFICIAL: u8 = 0x0a;
pub const ABI_MANAGER_INSTRUCTION_CLOSE_ABI_EXTERNAL: u8 = 0x0b;
pub const ABI_MANAGER_INSTRUCTION_FINALIZE_ABI_OFFICIAL: u8 = 0x0c;
pub const ABI_MANAGER_INSTRUCTION_FINALIZE_ABI_EXTERNAL: u8 = 0x0d;

/// Manager program header arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct ManagerHeaderArgs {
    pub discriminant: u8,
    pub meta_account_idx: u16,
    pub program_account_idx: u16,
}

/// Manager program CREATE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct ManagerCreateArgs {
    pub discriminant: u8,
    pub meta_account_idx: u16,
    pub program_account_idx: u16,
    pub srcbuf_account_idx: u16,
    pub srcbuf_offset: u32,
    pub srcbuf_size: u32,
    /// SHA-256 of exactly `srcbuf[offset, offset + size)`; the manager rejects
    /// any other bytes, so the buffer cannot be swapped after approval.
    pub srcbuf_sha256: [u8; 32],
    pub authority_account_idx: u16,
    pub seed_len: u32,
    // seed bytes and proof bytes follow
}

/// Manager program UPGRADE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct ManagerUpgradeArgs {
    pub discriminant: u8,
    pub meta_account_idx: u16,
    pub program_account_idx: u16,
    pub srcbuf_account_idx: u16,
    pub srcbuf_offset: u32,
    pub srcbuf_size: u32,
    /// SHA-256 of exactly `srcbuf[offset, offset + size)`.
    pub srcbuf_sha256: [u8; 32],
}

/// ABI manager program CREATE META (official) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerCreateMetaOfficialArgs {
    pub abi_meta_account_idx: u16,
    pub program_meta_account_idx: u16,
    pub authority_account_idx: u16,
}

/// ABI manager program CREATE META (external) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerCreateMetaExternalArgs {
    pub abi_meta_account_idx: u16,
    pub authority_account_idx: u16,
    pub target_program: TnPubkey,
    pub seed: [u8; 32],
}

/// ABI manager program CREATE ABI (official) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerCreateAbiOfficialArgs {
    pub abi_meta_account_idx: u16,
    pub program_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub srcbuf_account_idx: u16,
    pub srcbuf_offset: u32,
    pub srcbuf_size: u32,
    /// SHA-256 of exactly `srcbuf[offset, offset + size)`.
    pub srcbuf_sha256: [u8; 32],
    pub authority_account_idx: u16,
}

/// ABI manager program CREATE ABI (external) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerCreateAbiExternalArgs {
    pub abi_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub srcbuf_account_idx: u16,
    pub srcbuf_offset: u32,
    pub srcbuf_size: u32,
    /// SHA-256 of exactly `srcbuf[offset, offset + size)`.
    pub srcbuf_sha256: [u8; 32],
    pub authority_account_idx: u16,
}

/// ABI manager program UPGRADE ABI (official) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerUpgradeAbiOfficialArgs {
    pub abi_meta_account_idx: u16,
    pub program_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub srcbuf_account_idx: u16,
    pub srcbuf_offset: u32,
    pub srcbuf_size: u32,
    /// SHA-256 of exactly `srcbuf[offset, offset + size)`.
    pub srcbuf_sha256: [u8; 32],
    pub authority_account_idx: u16,
}

/// ABI manager program UPGRADE ABI (external) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerUpgradeAbiExternalArgs {
    pub abi_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub srcbuf_account_idx: u16,
    pub srcbuf_offset: u32,
    pub srcbuf_size: u32,
    /// SHA-256 of exactly `srcbuf[offset, offset + size)`.
    pub srcbuf_sha256: [u8; 32],
    pub authority_account_idx: u16,
}

/// ABI manager program FINALIZE ABI (official) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerFinalizeAbiOfficialArgs {
    pub abi_meta_account_idx: u16,
    pub program_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub authority_account_idx: u16,
}

/// ABI manager program FINALIZE ABI (external) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerFinalizeAbiExternalArgs {
    pub abi_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub authority_account_idx: u16,
}

/// ABI manager program CLOSE ABI (official) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerCloseAbiOfficialArgs {
    pub abi_meta_account_idx: u16,
    pub program_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub authority_account_idx: u16,
}

/// ABI manager program CLOSE ABI (external) instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct AbiManagerCloseAbiExternalArgs {
    pub abi_meta_account_idx: u16,
    pub abi_account_idx: u16,
    pub authority_account_idx: u16,
}

/// Manager program SET_PAUSE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct ManagerSetPauseArgs {
    pub discriminant: u8,
    pub meta_account_idx: u16,
    pub program_account_idx: u16,
    pub is_paused: u8,
}

/// Manager program SET_AUTHORITY instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct ManagerSetAuthorityArgs {
    pub discriminant: u8,
    pub meta_account_idx: u16,
    pub program_account_idx: u16,
    pub authority_candidate: [u8; 32],
}

/// Test uploader program instruction discriminants (matches C defines)
pub const TN_TEST_UPLOADER_PROGRAM_DISCRIMINANT_CREATE: u8 = 0x00;
pub const TN_TEST_UPLOADER_PROGRAM_DISCRIMINANT_WRITE: u8 = 0x01;

/// Test uploader program CREATE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct TestUploaderCreateArgs {
    pub account_idx: u16,
    pub is_ephemeral: u8,
    pub account_sz: u32,
    pub seed_len: u32,
    // seed bytes follow, then optional state proof
}

/// Test uploader program WRITE instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct TestUploaderWriteArgs {
    pub target_account_idx: u16,
    pub target_offset: u32,
    pub data_len: u32,
    // data bytes follow
}

/// System program DECOMPRESS2 instruction arguments (matches C struct)
#[repr(C, packed)]
#[derive(Debug, Clone, Copy)]
pub struct SystemProgramDecompress2Args {
    pub target_account_idx: u16,
    pub meta_account_idx: u16,
    pub data_account_idx: u16,
    pub data_offset: u32,
}

fn uploader_data_has_elf_magic(data: &[u8]) -> bool {
    let elf_magic = [0x7f, b'E', b'L', b'F'];
    data.starts_with(&elf_magic)
}

impl TransactionBuilder {
    /// Build uploader program CREATE transaction
    pub fn build_uploader_create(
        fee_payer: TnPubkey,
        uploader_program: TnPubkey,
        meta_account: TnPubkey,
        buffer_account: TnPubkey,
        buffer_size: u32,
        expected_hash: [u8; 32],
        seed: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: uploader_program, 2: meta_account, 3: buffer_account]
        let authority_account_idx = 0u16;

        let mut tx = Transaction::new(fee_payer, uploader_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10)
            .with_compute_units(50_000 + 2 * buffer_size as u32)
            .with_memory_units(10_000)
            .with_state_units(account_state_units(buffer_size as u64 + 4096)?); // Buffer + one-unit uploader metadata.

        let mut meta_account_idx = 2u16;
        let mut buffer_account_idx = 3u16;
        if meta_account > buffer_account {
            meta_account_idx = 3u16;
            buffer_account_idx = 2u16;
            tx = tx
                .add_rw_account(buffer_account)
                .add_rw_account(meta_account)
        } else {
            tx = tx
                .add_rw_account(meta_account)
                .add_rw_account(buffer_account)
        }

        let instruction_data = build_uploader_create_instruction(
            buffer_account_idx,
            meta_account_idx,
            authority_account_idx,
            buffer_size,
            expected_hash,
            seed,
        )?;

        tx = tx.with_instructions(instruction_data);

        Ok(tx)
    }

    /// Build uploader program WRITE transaction
    pub fn build_uploader_write(
        fee_payer: TnPubkey,
        uploader_program: TnPubkey,
        meta_account: TnPubkey,
        buffer_account: TnPubkey,
        data: &[u8],
        offset: u32,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        Self::build_uploader_write_with_options(
            fee_payer,
            uploader_program,
            meta_account,
            buffer_account,
            data,
            offset,
            fee,
            nonce,
            start_slot,
            UploaderWriteOptions::default(),
        )
    }

    /// Build uploader program WRITE transaction with caller-selected validation options.
    pub fn build_uploader_write_with_options(
        fee_payer: TnPubkey,
        uploader_program: TnPubkey,
        meta_account: TnPubkey,
        buffer_account: TnPubkey,
        data: &[u8],
        offset: u32,
        fee: u64,
        nonce: u64,
        start_slot: u64,
        options: UploaderWriteOptions,
    ) -> Result<Transaction> {
        if !options.skip_elf_check && offset == 0 && uploader_data_has_elf_magic(data) {
            bail!(
                "uploader data begins with ELF magic; upload a Thru program binary, not an ELF executable"
            );
        }

        // Account layout: [0: fee_payer, 1: uploader_program, 2: meta_account, 3: buffer_account]
        let mut tx = Transaction::new(fee_payer, uploader_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        let mut meta_account_idx = 2u16;
        let mut buffer_account_idx = 3u16;
        if meta_account > buffer_account {
            meta_account_idx = 3u16;
            buffer_account_idx = 2u16;
            tx = tx
                .add_rw_account(buffer_account)
                .add_rw_account(meta_account)
        } else {
            tx = tx
                .add_rw_account(meta_account)
                .add_rw_account(buffer_account)
        }

        let instruction_data =
            build_uploader_write_instruction(buffer_account_idx, meta_account_idx, data, offset)?;

        tx = tx.with_instructions(instruction_data);

        Ok(tx)
    }

    /// Build uploader program FINALIZE transaction
    pub fn build_uploader_finalize(
        fee_payer: TnPubkey,
        uploader_program: TnPubkey,
        meta_account: TnPubkey,
        buffer_account: TnPubkey,
        buffer_size: u32,
        expected_hash: [u8; 32],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, uploader_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(50_000 + 200 * buffer_size as u32)
            .with_memory_units(5000)
            .with_state_units(0);

        // Account layout: [0: fee_payer, 1: uploader_program, 2: meta_account, 3: buffer_account]
        let mut meta_account_idx = 2u16;
        let mut buffer_account_idx = 3u16;
        if meta_account > buffer_account {
            meta_account_idx = 3u16;
            buffer_account_idx = 2u16;
            tx = tx
                .add_rw_account(buffer_account)
                .add_rw_account(meta_account)
        } else {
            tx = tx
                .add_rw_account(meta_account)
                .add_rw_account(buffer_account)
        }

        let instruction_data = build_uploader_finalize_instruction(
            buffer_account_idx,
            meta_account_idx,
            expected_hash,
        )?;

        tx = tx.with_instructions(instruction_data);

        Ok(tx)
    }

    /// Build uploader program DESTROY transaction
    pub fn build_uploader_destroy(
        fee_payer: TnPubkey,
        uploader_program: TnPubkey,
        meta_account: TnPubkey,
        buffer_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, uploader_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(50000)
            .with_memory_units(5000)
            .with_state_units(0);

        // Account layout: [0: fee_payer, 1: uploader_program, 2: meta_account, 3: buffer_account]
        let mut meta_account_idx = 2u16;
        let mut buffer_account_idx = 3u16;
        if meta_account > buffer_account {
            meta_account_idx = 3u16;
            buffer_account_idx = 2u16;
            tx = tx
                .add_rw_account(buffer_account)
                .add_rw_account(meta_account)
        } else {
            tx = tx
                .add_rw_account(meta_account)
                .add_rw_account(buffer_account)
        }

        let instruction_data =
            build_uploader_destroy_instruction(buffer_account_idx, meta_account_idx)?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build manager program CREATE transaction
    pub fn build_manager_create(
        fee_payer: TnPubkey,
        manager_program: TnPubkey,
        meta_account: TnPubkey,
        program_account: TnPubkey,
        srcbuf_account: TnPubkey,
        authority_account: TnPubkey,
        srcbuf_offset: u32,
        srcbuf_size: u32,
        srcbuf_sha256: [u8; 32],
        seed: &[u8],
        is_ephemeral: bool,
        meta_proof: Option<&[u8]>,
        program_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(account_state_units(srcbuf_size as u64 + 4096)?); // Program + one-unit manager metadata.

        // Check if authority_account is the same as fee_payer
        let authority_is_fee_payer = authority_account == fee_payer;

        // Separate accounts by access type and sort each group by pubkey
        let mut rw_accounts = vec![(meta_account, "meta"), (program_account, "program")];

        let mut r_accounts = vec![(srcbuf_account, "srcbuf")];

        // Only add authority_account if it's different from fee_payer
        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        // Sort read-write accounts by pubkey
        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        // Sort read-only accounts by pubkey
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        // Combine sorted accounts: read-write first, then read-only
        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut meta_account_idx = 0u16;
        let mut program_account_idx = 0u16;
        let mut srcbuf_account_idx = 0u16;
        let mut authority_account_idx = if authority_is_fee_payer {
            0u16 // Use fee_payer index (0) when authority is the same as fee_payer
        } else {
            0u16 // Will be set in the loop below
        };

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16; // Skip fee_payer (0) and program (1)
            match *account_type {
                "meta" => {
                    meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "program" => {
                    program_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "srcbuf" => {
                    srcbuf_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let discriminant = if is_ephemeral {
            MANAGER_INSTRUCTION_CREATE_EPHEMERAL
        } else {
            MANAGER_INSTRUCTION_CREATE_PERMANENT
        };

        // Concatenate proofs if both are provided (for permanent programs)
        let combined_proof = if let (Some(meta), Some(program)) = (meta_proof, program_proof) {
            let mut combined = Vec::with_capacity(meta.len() + program.len());
            combined.extend_from_slice(meta);
            combined.extend_from_slice(program);
            Some(combined)
        } else {
            None
        };

        let instruction_data = build_manager_create_instruction(
            discriminant,
            meta_account_idx,
            program_account_idx,
            srcbuf_account_idx,
            authority_account_idx,
            srcbuf_offset,
            srcbuf_size,
            srcbuf_sha256,
            seed,
            combined_proof.as_deref(),
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program CREATE META (official) transaction
    pub fn build_abi_manager_create_meta_official(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        program_meta_account: TnPubkey,
        abi_meta_account: TnPubkey,
        authority_account: TnPubkey,
        is_ephemeral: bool,
        abi_meta_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(1);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_meta_account, "abi_meta")];
        let mut r_accounts = vec![(program_meta_account, "program_meta")];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut program_meta_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "program_meta" => {
                    program_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let discriminant = if is_ephemeral {
            ABI_MANAGER_INSTRUCTION_CREATE_META_OFFICIAL_EPHEMERAL
        } else {
            ABI_MANAGER_INSTRUCTION_CREATE_META_OFFICIAL_PERMANENT
        };

        let instruction_data = build_abi_manager_create_meta_official_instruction(
            discriminant,
            abi_meta_account_idx,
            program_meta_account_idx,
            authority_idx,
            abi_meta_proof,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program CREATE META (external) transaction
    pub fn build_abi_manager_create_meta_external(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        authority_account: TnPubkey,
        target_program: TnPubkey,
        seed: [u8; 32],
        is_ephemeral: bool,
        abi_meta_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(1);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_meta_account, "abi_meta")];
        let mut r_accounts = Vec::new();

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let discriminant = if is_ephemeral {
            ABI_MANAGER_INSTRUCTION_CREATE_META_EXTERNAL_EPHEMERAL
        } else {
            ABI_MANAGER_INSTRUCTION_CREATE_META_EXTERNAL_PERMANENT
        };

        let instruction_data = build_abi_manager_create_meta_external_instruction(
            discriminant,
            abi_meta_account_idx,
            authority_idx,
            target_program,
            seed,
            abi_meta_proof,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program CREATE ABI (official) transaction
    #[allow(clippy::too_many_arguments)]
    pub fn build_abi_manager_create_abi_official(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        program_meta_account: TnPubkey,
        abi_account: TnPubkey,
        srcbuf_account: TnPubkey,
        authority_account: TnPubkey,
        srcbuf_offset: u32,
        srcbuf_size: u32,
        srcbuf_sha256: [u8; 32],
        is_ephemeral: bool,
        abi_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(account_state_units(
                srcbuf_size as u64 + ABI_ACCOUNT_HEADER_SIZE,
            )?);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![
            (abi_meta_account, "abi_meta"),
            (program_meta_account, "program_meta"),
            (srcbuf_account, "srcbuf"),
        ];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut program_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut srcbuf_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "program_meta" => {
                    program_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "srcbuf" => {
                    srcbuf_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let discriminant = if is_ephemeral {
            ABI_MANAGER_INSTRUCTION_CREATE_ABI_OFFICIAL_EPHEMERAL
        } else {
            ABI_MANAGER_INSTRUCTION_CREATE_ABI_OFFICIAL_PERMANENT
        };

        let instruction_data = build_abi_manager_create_abi_official_instruction(
            discriminant,
            abi_meta_account_idx,
            program_meta_account_idx,
            abi_account_idx,
            srcbuf_account_idx,
            srcbuf_offset,
            srcbuf_size,
            srcbuf_sha256,
            authority_idx,
            abi_proof,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program CREATE ABI (external) transaction
    #[allow(clippy::too_many_arguments)]
    pub fn build_abi_manager_create_abi_external(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        abi_account: TnPubkey,
        srcbuf_account: TnPubkey,
        authority_account: TnPubkey,
        srcbuf_offset: u32,
        srcbuf_size: u32,
        srcbuf_sha256: [u8; 32],
        is_ephemeral: bool,
        abi_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(account_state_units(
                srcbuf_size as u64 + ABI_ACCOUNT_HEADER_SIZE,
            )?);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![(abi_meta_account, "abi_meta"), (srcbuf_account, "srcbuf")];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut srcbuf_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "srcbuf" => {
                    srcbuf_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let discriminant = if is_ephemeral {
            ABI_MANAGER_INSTRUCTION_CREATE_ABI_EXTERNAL_EPHEMERAL
        } else {
            ABI_MANAGER_INSTRUCTION_CREATE_ABI_EXTERNAL_PERMANENT
        };

        let instruction_data = build_abi_manager_create_abi_external_instruction(
            discriminant,
            abi_meta_account_idx,
            abi_account_idx,
            srcbuf_account_idx,
            srcbuf_offset,
            srcbuf_size,
            srcbuf_sha256,
            authority_idx,
            abi_proof,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program UPGRADE ABI (official) transaction
    #[allow(clippy::too_many_arguments)]
    pub fn build_abi_manager_upgrade_abi_official(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        program_meta_account: TnPubkey,
        abi_account: TnPubkey,
        srcbuf_account: TnPubkey,
        authority_account: TnPubkey,
        srcbuf_offset: u32,
        srcbuf_size: u32,
        srcbuf_sha256: [u8; 32],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(
                account_state_units(srcbuf_size as u64 + ABI_ACCOUNT_HEADER_SIZE)?
                    .saturating_sub(1),
            );

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![
            (abi_meta_account, "abi_meta"),
            (program_meta_account, "program_meta"),
            (srcbuf_account, "srcbuf"),
        ];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut program_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut srcbuf_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "program_meta" => {
                    program_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "srcbuf" => {
                    srcbuf_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let instruction_data = build_abi_manager_upgrade_abi_official_instruction(
            abi_meta_account_idx,
            program_meta_account_idx,
            abi_account_idx,
            srcbuf_account_idx,
            srcbuf_offset,
            srcbuf_size,
            srcbuf_sha256,
            authority_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program UPGRADE ABI (external) transaction
    #[allow(clippy::too_many_arguments)]
    pub fn build_abi_manager_upgrade_abi_external(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        abi_account: TnPubkey,
        srcbuf_account: TnPubkey,
        authority_account: TnPubkey,
        srcbuf_offset: u32,
        srcbuf_size: u32,
        srcbuf_sha256: [u8; 32],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(
                account_state_units(srcbuf_size as u64 + ABI_ACCOUNT_HEADER_SIZE)?
                    .saturating_sub(1),
            );

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![(abi_meta_account, "abi_meta"), (srcbuf_account, "srcbuf")];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut srcbuf_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "srcbuf" => {
                    srcbuf_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let instruction_data = build_abi_manager_upgrade_abi_external_instruction(
            abi_meta_account_idx,
            abi_account_idx,
            srcbuf_account_idx,
            srcbuf_offset,
            srcbuf_size,
            srcbuf_sha256,
            authority_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program FINALIZE ABI (official) transaction
    pub fn build_abi_manager_finalize_abi_official(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        program_meta_account: TnPubkey,
        abi_account: TnPubkey,
        authority_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![
            (abi_meta_account, "abi_meta"),
            (program_meta_account, "program_meta"),
        ];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut program_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "program_meta" => {
                    program_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let instruction_data = build_abi_manager_finalize_abi_official_instruction(
            abi_meta_account_idx,
            program_meta_account_idx,
            abi_account_idx,
            authority_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program FINALIZE ABI (external) transaction
    pub fn build_abi_manager_finalize_abi_external(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        abi_account: TnPubkey,
        authority_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![(abi_meta_account, "abi_meta")];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let instruction_data = build_abi_manager_finalize_abi_external_instruction(
            abi_meta_account_idx,
            abi_account_idx,
            authority_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program CLOSE ABI (official) transaction
    pub fn build_abi_manager_close_abi_official(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        program_meta_account: TnPubkey,
        abi_account: TnPubkey,
        authority_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![
            (abi_meta_account, "abi_meta"),
            (program_meta_account, "program_meta"),
        ];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut program_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "program_meta" => {
                    program_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let instruction_data = build_abi_manager_close_abi_official_instruction(
            abi_meta_account_idx,
            program_meta_account_idx,
            abi_account_idx,
            authority_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build ABI manager program CLOSE ABI (external) transaction
    pub fn build_abi_manager_close_abi_external(
        fee_payer: TnPubkey,
        abi_manager_program: TnPubkey,
        abi_meta_account: TnPubkey,
        abi_account: TnPubkey,
        authority_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, abi_manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        let authority_is_fee_payer = authority_account == fee_payer;

        let mut rw_accounts = vec![(abi_account, "abi")];
        let mut r_accounts = vec![(abi_meta_account, "abi_meta")];

        if !authority_is_fee_payer {
            r_accounts.push((authority_account, "authority"));
        }

        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut abi_meta_account_idx = 0u16;
        let mut abi_account_idx = 0u16;
        let mut authority_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "abi_meta" => {
                    abi_meta_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                "abi" => {
                    abi_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "authority" => {
                    authority_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let authority_idx = if authority_is_fee_payer {
            0u16
        } else {
            authority_account_idx
        };

        let instruction_data = build_abi_manager_close_abi_external_instruction(
            abi_meta_account_idx,
            abi_account_idx,
            authority_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build manager program UPGRADE transaction
    pub fn build_manager_upgrade(
        fee_payer: TnPubkey,
        manager_program: TnPubkey,
        meta_account: TnPubkey,
        program_account: TnPubkey,
        srcbuf_account: TnPubkey,
        srcbuf_offset: u32,
        srcbuf_size: u32,
        srcbuf_sha256: [u8; 32],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(500_000_000)
            .with_memory_units(5000)
            .with_state_units(account_state_units(srcbuf_size as u64)?.saturating_sub(1));

        // Separate accounts by access type and sort each group by pubkey
        let mut rw_accounts = vec![(meta_account, "meta"), (program_account, "program")];

        let mut r_accounts = vec![(srcbuf_account, "srcbuf")];

        // Sort read-write accounts by pubkey
        rw_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        // Sort read-only accounts by pubkey
        r_accounts.sort_by(|a, b| a.0.cmp(&b.0));

        // Combine sorted accounts: read-write first, then read-only
        let mut accounts = rw_accounts;
        accounts.extend(r_accounts);

        let mut meta_account_idx = 0u16;
        let mut program_account_idx = 0u16;
        let mut srcbuf_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16; // Skip fee_payer (0) and program (1)
            match *account_type {
                "meta" => {
                    meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "program" => {
                    program_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "srcbuf" => {
                    srcbuf_account_idx = idx;
                    tx = tx.add_r_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let instruction_data = build_manager_upgrade_instruction(
            meta_account_idx,
            program_account_idx,
            srcbuf_account_idx,
            srcbuf_offset,
            srcbuf_size,
            srcbuf_sha256,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build manager program SET_PAUSE transaction
    pub fn build_manager_set_pause(
        fee_payer: TnPubkey,
        manager_program: TnPubkey,
        meta_account: TnPubkey,
        program_account: TnPubkey,
        is_paused: bool,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(100_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        // Add accounts in sorted order
        let mut accounts = vec![(meta_account, "meta"), (program_account, "program")];
        accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut meta_account_idx = 0u16;
        let mut program_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "meta" => {
                    meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "program" => {
                    program_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let instruction_data =
            build_manager_set_pause_instruction(meta_account_idx, program_account_idx, is_paused)?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build manager program simple transactions (DESTROY, FINALIZE, CLAIM_AUTHORITY)
    pub fn build_manager_simple(
        fee_payer: TnPubkey,
        manager_program: TnPubkey,
        meta_account: TnPubkey,
        program_account: TnPubkey,
        instruction_type: u8,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(100_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        // Add accounts in sorted order
        let mut accounts = vec![(meta_account, "meta"), (program_account, "program")];
        accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut meta_account_idx = 0u16;
        let mut program_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "meta" => {
                    meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "program" => {
                    program_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let instruction_data = build_manager_header_instruction(
            instruction_type,
            meta_account_idx,
            program_account_idx,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build manager program SET_AUTHORITY transaction
    pub fn build_manager_set_authority(
        fee_payer: TnPubkey,
        manager_program: TnPubkey,
        meta_account: TnPubkey,
        program_account: TnPubkey,
        authority_candidate: [u8; 32],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, manager_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10000)
            .with_compute_units(100_000_000)
            .with_memory_units(5000)
            .with_state_units(0);

        // Add accounts in sorted order
        let mut accounts = vec![(meta_account, "meta"), (program_account, "program")];
        accounts.sort_by(|a, b| a.0.cmp(&b.0));

        let mut meta_account_idx = 0u16;
        let mut program_account_idx = 0u16;

        for (i, (account, account_type)) in accounts.iter().enumerate() {
            let idx = (i + 2) as u16;
            match *account_type {
                "meta" => {
                    meta_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                "program" => {
                    program_account_idx = idx;
                    tx = tx.add_rw_account(*account);
                }
                _ => unreachable!(),
            }
        }

        let instruction_data = build_manager_set_authority_instruction(
            meta_account_idx,
            program_account_idx,
            authority_candidate,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build test uploader program CREATE transaction
    pub fn build_test_uploader_create(
        fee_payer: TnPubkey,
        test_uploader_program: TnPubkey,
        target_account: TnPubkey,
        account_sz: u32,
        seed: &[u8],
        is_ephemeral: bool,
        state_proof: Option<&[u8]>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: test_uploader_program, 2: target_account]
        let target_account_idx = 2u16;

        let tx = Transaction::new(fee_payer, test_uploader_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(100_000 + account_sz)
            .with_memory_units(10_000)
            .with_state_units(account_state_units(account_sz as u64)?)
            .add_rw_account(target_account);

        let instruction_data = build_test_uploader_create_instruction(
            target_account_idx,
            account_sz,
            seed,
            is_ephemeral,
            state_proof,
        )?;

        let tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build test uploader program WRITE transaction
    pub fn build_test_uploader_write(
        fee_payer: TnPubkey,
        test_uploader_program: TnPubkey,
        target_account: TnPubkey,
        offset: u32,
        data: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: test_uploader_program, 2: target_account]
        let target_account_idx = 2u16;

        let tx = Transaction::new(fee_payer, test_uploader_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(10_000)
            .with_compute_units(100_000 + 18 * data.len() as u32)
            .with_memory_units(10_000)
            .with_state_units(0)
            .add_rw_account(target_account);

        let instruction_data =
            build_test_uploader_write_instruction(target_account_idx, offset, data)?;

        let tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }

    /// Build legacy system-test DECOMPRESS2 (separate metadata/data accounts).
    /// This instruction format is not compatible with the managed compression program.
    pub fn build_decompress2(
        fee_payer: TnPubkey,
        program: TnPubkey,
        target_account: TnPubkey,
        meta_account: TnPubkey,
        data_account: TnPubkey,
        data_offset: u32,
        state_proof: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
        data_sz: u32,
    ) -> Result<Transaction> {
        // Account layout: [0: fee_payer, 1: program, 2: target_account, 3+: meta/data accounts]
        let mut tx = Transaction::new(fee_payer, program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(10_000 + 2 * data_sz)
            .with_memory_units(10_000)
            .with_state_units(account_state_units(data_sz as u64)?);

        // Add target account (read-write)
        let target_account_idx = 2u16;
        tx = tx.add_rw_account(target_account);

        let mut meta_account_idx = 0u16;
        let mut data_account_idx = 0u16;

        // Handle meta and data accounts - if they're the same, add only once; if different, add both and sort
        if meta_account == data_account {
            // Same account for both meta and data
            let account_idx = 3u16;
            meta_account_idx = account_idx;
            data_account_idx = account_idx;
            tx = tx.add_r_account(meta_account);
        } else {
            // Different accounts - add both and sort by pubkey
            let mut read_accounts = vec![(meta_account, "meta"), (data_account, "data")];
            read_accounts.sort_by(|a, b| a.0.cmp(&b.0));

            for (i, (account, account_type)) in read_accounts.iter().enumerate() {
                let idx = (3 + i) as u16; // Start from index 3
                match *account_type {
                    "meta" => {
                        meta_account_idx = idx;
                        tx = tx.add_r_account(*account);
                    }
                    "data" => {
                        data_account_idx = idx;
                        tx = tx.add_r_account(*account);
                    }
                    _ => unreachable!(),
                }
            }
        }

        let instruction_data = build_decompress2_instruction(
            target_account_idx,
            meta_account_idx,
            data_account_idx,
            data_offset,
            state_proof,
        )?;

        tx = tx.with_instructions(instruction_data);
        Ok(tx)
    }
}

/// Build uploader CREATE instruction data
fn build_uploader_create_instruction(
    buffer_account_idx: u16,
    meta_account_idx: u16,
    authority_account_idx: u16,
    buffer_size: u32,
    expected_hash: [u8; 32],
    seed: &[u8],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (4 bytes, little-endian)
    instruction.extend_from_slice(&TN_UPLOADER_PROGRAM_INSTRUCTION_CREATE.to_le_bytes());

    // Create args struct
    let args = UploaderCreateArgs {
        buffer_account_idx,
        meta_account_idx,
        authority_account_idx,
        buffer_account_sz: buffer_size,
        expected_account_hash: expected_hash,
        seed_len: seed.len() as u32,
    };

    // Serialize args (unsafe due to packed struct)
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<UploaderCreateArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    // Append seed bytes
    instruction.extend_from_slice(seed);

    Ok(instruction)
}

/// Build uploader WRITE instruction data
fn build_uploader_write_instruction(
    buffer_account_idx: u16,
    meta_account_idx: u16,
    data: &[u8],
    offset: u32,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (4 bytes, little-endian)
    instruction.extend_from_slice(&TN_UPLOADER_PROGRAM_INSTRUCTION_WRITE.to_le_bytes());

    // Write args
    let args = UploaderWriteArgs {
        buffer_account_idx,
        meta_account_idx,
        data_len: data.len() as u32,
        data_offset: offset,
    };

    // Serialize args
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<UploaderWriteArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    // Append data
    instruction.extend_from_slice(data);

    Ok(instruction)
}

/// Build uploader FINALIZE instruction data
fn build_uploader_finalize_instruction(
    buffer_account_idx: u16,
    meta_account_idx: u16,
    expected_hash: [u8; 32],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (4 bytes, little-endian)
    instruction.extend_from_slice(&TN_UPLOADER_PROGRAM_INSTRUCTION_FINALIZE.to_le_bytes());

    // Finalize args
    let args = UploaderFinalizeArgs {
        buffer_account_idx,
        meta_account_idx,
        expected_account_hash: expected_hash,
    };

    // Serialize args
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<UploaderFinalizeArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    Ok(instruction)
}

/// Build uploader DESTROY instruction data
fn build_uploader_destroy_instruction(
    buffer_account_idx: u16,
    meta_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (4 bytes, little-endian)
    instruction.extend_from_slice(&TN_UPLOADER_PROGRAM_INSTRUCTION_DESTROY.to_le_bytes());

    // Destroy args
    let args = UploaderDestroyArgs {
        buffer_account_idx,
        meta_account_idx,
    };

    // Serialize args
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<UploaderDestroyArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    Ok(instruction)
}

/// Build manager CREATE instruction data
pub fn build_manager_create_instruction(
    discriminant: u8,
    meta_account_idx: u16,
    program_account_idx: u16,
    srcbuf_account_idx: u16,
    authority_account_idx: u16,
    srcbuf_offset: u32,
    srcbuf_size: u32,
    srcbuf_sha256: [u8; 32],
    seed: &[u8],
    proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Create args
    let args = ManagerCreateArgs {
        discriminant,
        meta_account_idx,
        program_account_idx,
        srcbuf_account_idx,
        srcbuf_offset,
        srcbuf_size,
        srcbuf_sha256,
        authority_account_idx,
        seed_len: seed.len() as u32,
    };

    // Serialize args
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const ManagerCreateArgs as *const u8,
            std::mem::size_of::<ManagerCreateArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    // Add seed bytes
    instruction.extend_from_slice(seed);

    // Add proof bytes (only for permanent accounts)
    if let Some(proof_bytes) = proof {
        instruction.extend_from_slice(proof_bytes);
    }

    Ok(instruction)
}

/// Build ABI manager CREATE META (official) instruction data
pub fn build_abi_manager_create_meta_official_instruction(
    discriminant: u8,
    abi_meta_account_idx: u16,
    program_meta_account_idx: u16,
    authority_account_idx: u16,
    proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(discriminant);

    let args = AbiManagerCreateMetaOfficialArgs {
        abi_meta_account_idx,
        program_meta_account_idx,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerCreateMetaOfficialArgs as *const u8,
            std::mem::size_of::<AbiManagerCreateMetaOfficialArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    if let Some(proof_bytes) = proof {
        instruction.extend_from_slice(proof_bytes);
    }

    Ok(instruction)
}

/// Build ABI manager CREATE META (external) instruction data
fn build_abi_manager_create_meta_external_instruction(
    discriminant: u8,
    abi_meta_account_idx: u16,
    authority_account_idx: u16,
    target_program: TnPubkey,
    seed: [u8; 32],
    proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(discriminant);

    let args = AbiManagerCreateMetaExternalArgs {
        abi_meta_account_idx,
        authority_account_idx,
        target_program,
        seed,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerCreateMetaExternalArgs as *const u8,
            std::mem::size_of::<AbiManagerCreateMetaExternalArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    if let Some(proof_bytes) = proof {
        instruction.extend_from_slice(proof_bytes);
    }

    Ok(instruction)
}

/// Build ABI manager CREATE ABI (official) instruction data
pub fn build_abi_manager_create_abi_official_instruction(
    discriminant: u8,
    abi_meta_account_idx: u16,
    program_meta_account_idx: u16,
    abi_account_idx: u16,
    srcbuf_account_idx: u16,
    srcbuf_offset: u32,
    srcbuf_size: u32,
    srcbuf_sha256: [u8; 32],
    authority_account_idx: u16,
    proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(discriminant);

    let args = AbiManagerCreateAbiOfficialArgs {
        abi_meta_account_idx,
        program_meta_account_idx,
        abi_account_idx,
        srcbuf_account_idx,
        srcbuf_offset,
        srcbuf_size,
        srcbuf_sha256,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerCreateAbiOfficialArgs as *const u8,
            std::mem::size_of::<AbiManagerCreateAbiOfficialArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    if let Some(proof_bytes) = proof {
        instruction.extend_from_slice(proof_bytes);
    }

    Ok(instruction)
}

/// Build ABI manager CREATE ABI (external) instruction data
fn build_abi_manager_create_abi_external_instruction(
    discriminant: u8,
    abi_meta_account_idx: u16,
    abi_account_idx: u16,
    srcbuf_account_idx: u16,
    srcbuf_offset: u32,
    srcbuf_size: u32,
    srcbuf_sha256: [u8; 32],
    authority_account_idx: u16,
    proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(discriminant);

    let args = AbiManagerCreateAbiExternalArgs {
        abi_meta_account_idx,
        abi_account_idx,
        srcbuf_account_idx,
        srcbuf_offset,
        srcbuf_size,
        srcbuf_sha256,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerCreateAbiExternalArgs as *const u8,
            std::mem::size_of::<AbiManagerCreateAbiExternalArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    if let Some(proof_bytes) = proof {
        instruction.extend_from_slice(proof_bytes);
    }

    Ok(instruction)
}

pub fn build_abi_manager_upgrade_abi_official_instruction(
    abi_meta_account_idx: u16,
    program_meta_account_idx: u16,
    abi_account_idx: u16,
    srcbuf_account_idx: u16,
    srcbuf_offset: u32,
    srcbuf_size: u32,
    srcbuf_sha256: [u8; 32],
    authority_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(ABI_MANAGER_INSTRUCTION_UPGRADE_ABI_OFFICIAL);

    let args = AbiManagerUpgradeAbiOfficialArgs {
        abi_meta_account_idx,
        program_meta_account_idx,
        abi_account_idx,
        srcbuf_account_idx,
        srcbuf_offset,
        srcbuf_size,
        srcbuf_sha256,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerUpgradeAbiOfficialArgs as *const u8,
            std::mem::size_of::<AbiManagerUpgradeAbiOfficialArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    Ok(instruction)
}

fn build_abi_manager_upgrade_abi_external_instruction(
    abi_meta_account_idx: u16,
    abi_account_idx: u16,
    srcbuf_account_idx: u16,
    srcbuf_offset: u32,
    srcbuf_size: u32,
    srcbuf_sha256: [u8; 32],
    authority_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(ABI_MANAGER_INSTRUCTION_UPGRADE_ABI_EXTERNAL);

    let args = AbiManagerUpgradeAbiExternalArgs {
        abi_meta_account_idx,
        abi_account_idx,
        srcbuf_account_idx,
        srcbuf_offset,
        srcbuf_size,
        srcbuf_sha256,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerUpgradeAbiExternalArgs as *const u8,
            std::mem::size_of::<AbiManagerUpgradeAbiExternalArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    Ok(instruction)
}

fn build_abi_manager_finalize_abi_official_instruction(
    abi_meta_account_idx: u16,
    program_meta_account_idx: u16,
    abi_account_idx: u16,
    authority_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(ABI_MANAGER_INSTRUCTION_FINALIZE_ABI_OFFICIAL);

    let args = AbiManagerFinalizeAbiOfficialArgs {
        abi_meta_account_idx,
        program_meta_account_idx,
        abi_account_idx,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerFinalizeAbiOfficialArgs as *const u8,
            std::mem::size_of::<AbiManagerFinalizeAbiOfficialArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    Ok(instruction)
}

fn build_abi_manager_finalize_abi_external_instruction(
    abi_meta_account_idx: u16,
    abi_account_idx: u16,
    authority_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(ABI_MANAGER_INSTRUCTION_FINALIZE_ABI_EXTERNAL);

    let args = AbiManagerFinalizeAbiExternalArgs {
        abi_meta_account_idx,
        abi_account_idx,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerFinalizeAbiExternalArgs as *const u8,
            std::mem::size_of::<AbiManagerFinalizeAbiExternalArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    Ok(instruction)
}

fn build_abi_manager_close_abi_official_instruction(
    abi_meta_account_idx: u16,
    program_meta_account_idx: u16,
    abi_account_idx: u16,
    authority_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(ABI_MANAGER_INSTRUCTION_CLOSE_ABI_OFFICIAL);

    let args = AbiManagerCloseAbiOfficialArgs {
        abi_meta_account_idx,
        program_meta_account_idx,
        abi_account_idx,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerCloseAbiOfficialArgs as *const u8,
            std::mem::size_of::<AbiManagerCloseAbiOfficialArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    Ok(instruction)
}

fn build_abi_manager_close_abi_external_instruction(
    abi_meta_account_idx: u16,
    abi_account_idx: u16,
    authority_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();
    instruction.push(ABI_MANAGER_INSTRUCTION_CLOSE_ABI_EXTERNAL);

    let args = AbiManagerCloseAbiExternalArgs {
        abi_meta_account_idx,
        abi_account_idx,
        authority_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const AbiManagerCloseAbiExternalArgs as *const u8,
            std::mem::size_of::<AbiManagerCloseAbiExternalArgs>(),
        )
    };

    instruction.extend_from_slice(args_bytes);
    Ok(instruction)
}

/// Build manager UPGRADE instruction data
/// Build manager UPGRADE instruction data. `srcbuf_sha256` is the SHA-256 of
/// exactly `srcbuf[srcbuf_offset, srcbuf_offset + srcbuf_size)`.
pub fn build_manager_upgrade_instruction(
    meta_account_idx: u16,
    program_account_idx: u16,
    srcbuf_account_idx: u16,
    srcbuf_offset: u32,
    srcbuf_size: u32,
    srcbuf_sha256: [u8; 32],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    let args = ManagerUpgradeArgs {
        discriminant: MANAGER_INSTRUCTION_UPGRADE,
        meta_account_idx,
        program_account_idx,
        srcbuf_account_idx,
        srcbuf_offset,
        srcbuf_size,
        srcbuf_sha256,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const ManagerUpgradeArgs as *const u8,
            std::mem::size_of::<ManagerUpgradeArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    Ok(instruction)
}

/// Build manager SET_PAUSE instruction data
pub fn build_manager_set_pause_instruction(
    meta_account_idx: u16,
    program_account_idx: u16,
    is_paused: bool,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    let args = ManagerSetPauseArgs {
        discriminant: MANAGER_INSTRUCTION_SET_PAUSE,
        meta_account_idx,
        program_account_idx,
        is_paused: if is_paused { 1 } else { 0 },
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const ManagerSetPauseArgs as *const u8,
            std::mem::size_of::<ManagerSetPauseArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    Ok(instruction)
}

/// Build manager header-only instruction data (DESTROY, FINALIZE, CLAIM_AUTHORITY)
pub fn build_manager_header_instruction(
    discriminant: u8,
    meta_account_idx: u16,
    program_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    let args = ManagerHeaderArgs {
        discriminant,
        meta_account_idx,
        program_account_idx,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const ManagerHeaderArgs as *const u8,
            std::mem::size_of::<ManagerHeaderArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    Ok(instruction)
}

/// Build manager SET_AUTHORITY instruction data
pub fn build_manager_set_authority_instruction(
    meta_account_idx: u16,
    program_account_idx: u16,
    authority_candidate: [u8; 32],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    let args = ManagerSetAuthorityArgs {
        discriminant: MANAGER_INSTRUCTION_SET_AUTHORITY,
        meta_account_idx,
        program_account_idx,
        authority_candidate,
    };

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const ManagerSetAuthorityArgs as *const u8,
            std::mem::size_of::<ManagerSetAuthorityArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    Ok(instruction)
}

/// Build test uploader CREATE instruction data
fn build_test_uploader_create_instruction(
    account_idx: u16,
    account_sz: u32,
    seed: &[u8],
    is_ephemeral: bool,
    state_proof: Option<&[u8]>,
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (1 byte)
    instruction.push(TN_TEST_UPLOADER_PROGRAM_DISCRIMINANT_CREATE);

    // Create args struct
    let args = TestUploaderCreateArgs {
        account_idx,
        is_ephemeral: if is_ephemeral { 1u8 } else { 0u8 },
        account_sz,
        seed_len: seed.len() as u32,
    };

    // Serialize args (unsafe due to packed struct)
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<TestUploaderCreateArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    // Append seed bytes
    instruction.extend_from_slice(seed);

    // Append state proof if provided (for non-ephemeral accounts)
    if let Some(proof) = state_proof {
        instruction.extend_from_slice(proof);
    }

    Ok(instruction)
}

/// Build test uploader WRITE instruction data
fn build_test_uploader_write_instruction(
    target_account_idx: u16,
    target_offset: u32,
    data: &[u8],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (1 byte)
    instruction.push(TN_TEST_UPLOADER_PROGRAM_DISCRIMINANT_WRITE);

    // Write args
    let args = TestUploaderWriteArgs {
        target_account_idx,
        target_offset,
        data_len: data.len() as u32,
    };

    // Serialize args
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<TestUploaderWriteArgs>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    // Append data
    instruction.extend_from_slice(data);

    Ok(instruction)
}

/// Build system program DECOMPRESS2 instruction data
pub fn build_decompress2_instruction(
    target_account_idx: u16,
    meta_account_idx: u16,
    data_account_idx: u16,
    data_offset: u32,
    state_proof: &[u8],
) -> Result<Vec<u8>> {
    let mut instruction = Vec::new();

    // Discriminant (1 byte) - TN_SYS_TEST_PROG_DISCRIMINANT_ACCOUNT_DECOMPRESS2 = 0x08
    instruction.push(0x08);

    // DECOMPRESS2 args
    let args = SystemProgramDecompress2Args {
        target_account_idx,
        meta_account_idx,
        data_account_idx,
        data_offset,
    };

    // Serialize args
    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<SystemProgramDecompress2Args>(),
        )
    };
    instruction.extend_from_slice(args_bytes);

    // Append state proof bytes
    instruction.extend_from_slice(state_proof);

    Ok(instruction)
}

/// Token program instruction discriminants
pub const TOKEN_INSTRUCTION_INITIALIZE_MINT: u8 = 0x00;
pub const TOKEN_INSTRUCTION_INITIALIZE_ACCOUNT: u8 = 0x01;
pub const TOKEN_INSTRUCTION_TRANSFER: u8 = 0x02;
pub const TOKEN_INSTRUCTION_MINT_TO: u8 = 0x03;
pub const TOKEN_INSTRUCTION_BURN: u8 = 0x04;
pub const TOKEN_INSTRUCTION_CLOSE_ACCOUNT: u8 = 0x05;
pub const TOKEN_INSTRUCTION_FREEZE_ACCOUNT: u8 = 0x06;
pub const TOKEN_INSTRUCTION_THAW_ACCOUNT: u8 = 0x07;
pub const TOKEN_INSTRUCTION_TRANSFER_CHECKED: u8 = 0x08;

/// Longest ticker a token mint stores, in bytes.
pub const TOKEN_TICKER_MAX_LEN: usize = 8;

/* WTHRU instruction discriminants */
pub const TN_WTHRU_INSTRUCTION_INITIALIZE_MINT: u32 = 0;
pub const TN_WTHRU_INSTRUCTION_DEPOSIT: u32 = 1;
pub const TN_WTHRU_INSTRUCTION_WITHDRAW: u32 = 2;

/// Compute budget for an atomic WTHRU deposit: the standalone deposit
/// requests 400,000 and the EOA transfer 10,000; the rest covers Multicall
/// and its two invokes.
pub const WTHRU_DEPOSIT_WITH_TRANSFER_COMPUTE_UNITS: u32 = 500_000;
// lease, resolve (lil library), show lease info,
// cost to lease, renew, record management, listing records for domain,
// subdomain management

/* Name service instruction discriminants */
pub const TN_NAME_SERVICE_INSTRUCTION_INITIALIZE_ROOT: u32 = 0;
pub const TN_NAME_SERVICE_INSTRUCTION_REGISTER_SUBDOMAIN: u32 = 1;
pub const TN_NAME_SERVICE_INSTRUCTION_APPEND_RECORD: u32 = 2;
pub const TN_NAME_SERVICE_INSTRUCTION_DELETE_RECORD: u32 = 3;
pub const TN_NAME_SERVICE_INSTRUCTION_UNREGISTER: u32 = 4;

/* Name service proof discriminants */
pub const TN_NAME_SERVICE_PROOF_INLINE: u32 = 0;

/* Name service limits */
pub const TN_NAME_SERVICE_MAX_DOMAIN_LENGTH: usize = 64;
pub const TN_NAME_SERVICE_MAX_KEY_LENGTH: usize = 32;
pub const TN_NAME_SERVICE_MAX_VALUE_LENGTH: usize = 256;

// Thru registrar instruction types (u32 discriminants)
pub const TN_THRU_REGISTRAR_INSTRUCTION_INITIALIZE_REGISTRY: u32 = 0;
pub const TN_THRU_REGISTRAR_INSTRUCTION_PURCHASE_DOMAIN: u32 = 1;
pub const TN_THRU_REGISTRAR_INSTRUCTION_RENEW_LEASE: u32 = 2;
pub const TN_THRU_REGISTRAR_INSTRUCTION_CLAIM_EXPIRED_DOMAIN: u32 = 3;

/* Block-producer (BP) bond program instruction discriminants (u32).
Mirrors programs/c/examples/tn_block_producer_program.h.  Contiguous 0..7
(UNTO-1293 removed ClaimFees and closed the discriminant gaps). */
pub const TN_BP_INSTRUCTION_CREATE_ACCOUNT: u32 = 0;
pub const TN_BP_INSTRUCTION_SET_BOND_AUTHORITY: u32 = 1;
pub const TN_BP_INSTRUCTION_DEPOSIT: u32 = 2;
pub const TN_BP_INSTRUCTION_WITHDRAWAL: u32 = 3;
pub const TN_BP_INSTRUCTION_UPDATE_BOND: u32 = 4;
pub const TN_BP_INSTRUCTION_DELETE_ACCOUNT: u32 = 5;
pub const TN_BP_INSTRUCTION_SWEEP: u32 = 6;
pub const TN_BP_INSTRUCTION_PAY_OUT_BLOCK: u32 = 7;

/* BP bond derivation — single source of truth is
programs/c/examples/tn_block_producer_derivation.h.  These mirror it byte
for byte (asserted by test_bp_bond_derivation_matches_c). */

/// SHA256( prefix || signer ) — the bond / bond-TA seed.
fn bp_seed_with_prefix(prefix: &[u8], signer: &[u8; 32]) -> [u8; 32] {
    use sha2::{Digest, Sha256};
    let mut hasher = Sha256::new();
    hasher.update(prefix);
    hasher.update(signer);
    let hash = hasher.finalize();
    let mut out = [0u8; 32];
    out.copy_from_slice(&hash[..32]);
    out
}

/// bond = PDA( SHA256("bp_bond" || signer), bp_program ).
pub fn bp_bond_account_address(bp_program: &[u8; 32], signer: &[u8; 32]) -> [u8; 32] {
    let seed = bp_seed_with_prefix(b"bp_bond", signer);
    crate::tn_public_address::create_program_defined_account_address(bp_program, false, &seed)
}

/// bond_ta = PDA( SHA256(bp_program || wthru_mint || SHA256("bp_bond_ta" ||
/// signer)), token_program ).
pub fn bp_bond_ta_address(
    token_program: &[u8; 32],
    bp_program: &[u8; 32],
    wthru_mint: &[u8; 32],
    signer: &[u8; 32],
) -> [u8; 32] {
    use sha2::{Digest, Sha256};
    let ta_seed = bp_seed_with_prefix(b"bp_bond_ta", signer);
    let mut hasher = Sha256::new();
    hasher.update(bp_program);
    hasher.update(wthru_mint);
    hasher.update(&ta_seed);
    let hash = hasher.finalize();
    let mut token_seed = [0u8; 32];
    token_seed.copy_from_slice(&hash[..32]);
    crate::tn_public_address::create_program_defined_account_address(
        token_program,
        false,
        &token_seed,
    )
}

/// Ed25519 (RFC 8032, strict) signature over the canonical EOA-create
/// authorization message [`build_eoa_create_message`]:
/// `"tn_eoa_create_v1" || chain_id LE || fee_payer || signer` (82 bytes),
/// proving control of `signer_private_key`.  This is exactly what
/// `tsys_account_create_eoa` verifies (`tn_vm_syscall_account_create_eoa`)
/// and what the BP CreateAccount Mode 2 path requires as
/// `signer_eoa_signature`.  The message binds the chain id and the paying fee
/// payer, so a signature is valid for one (chain, fee payer, signer) triple.
pub fn bp_sign_eoa_creation(
    signer_private_key: &[u8; 32],
    chain_id: u16,
    fee_payer: &TnPubkey,
    signer_pubkey: &TnPubkey,
) -> [u8; 64] {
    use ed25519_dalek::{Signer, SigningKey};
    let signing_key = SigningKey::from_bytes(signer_private_key);
    let msg = build_eoa_create_message(chain_id, fee_payer, signer_pubkey);
    signing_key.sign(&msg).to_bytes()
}

/// Helper function to add sorted accounts and return their indices
fn add_sorted_accounts(tx: Transaction, accounts: &[(TnPubkey, bool)]) -> (Transaction, Vec<u16>) {
    // Separate RW and RO accounts, sort each group separately
    let mut rw_accounts: Vec<_> = accounts
        .iter()
        .enumerate()
        .filter(|(_, (_, writable))| *writable)
        .collect();
    let mut ro_accounts: Vec<_> = accounts
        .iter()
        .enumerate()
        .filter(|(_, (_, writable))| !*writable)
        .collect();

    // Sort each group by pubkey
    rw_accounts.sort_by(|a, b| a.1 .0.cmp(&b.1 .0));
    ro_accounts.sort_by(|a, b| a.1 .0.cmp(&b.1 .0));

    let mut updated_tx = tx;
    let mut indices = vec![0u16; accounts.len()];
    let mut seen: HashMap<TnPubkey, u16> = HashMap::new();
    seen.insert(updated_tx.fee_payer, 0u16);
    seen.insert(updated_tx.program, 1u16);

    let mut next_idx = 2u16;

    // Process RW accounts first (in sorted order)
    for (i, (account, _)) in rw_accounts.iter() {
        if let Some(idx) = seen.get(account) {
            indices[*i] = *idx;
            continue;
        }

        let account_idx = next_idx;
        next_idx = next_idx.saturating_add(1);
        seen.insert(*account, account_idx);
        indices[*i] = account_idx;

        updated_tx = updated_tx.add_rw_account(*account);
    }

    // Then process RO accounts (in sorted order)
    for (i, (account, _)) in ro_accounts.iter() {
        if let Some(idx) = seen.get(account) {
            indices[*i] = *idx;
            continue;
        }

        let account_idx = next_idx;
        next_idx = next_idx.saturating_add(1);
        seen.insert(*account, account_idx);
        indices[*i] = account_idx;

        updated_tx = updated_tx.add_r_account(*account);
    }

    (updated_tx, indices)
}

/// Helper function to get authority index (0 if fee_payer, else add as readonly)
fn add_sorted_rw_accounts(mut tx: Transaction, accounts: &[TnPubkey]) -> (Transaction, Vec<u16>) {
    if accounts.is_empty() {
        return (tx, Vec::new());
    }

    let mut sorted: Vec<(usize, TnPubkey)> = accounts.iter().cloned().enumerate().collect();
    sorted.sort_by(|a, b| a.1.cmp(&b.1));

    let mut indices = vec![0u16; accounts.len()];
    for (pos, (orig_idx, account)) in sorted.into_iter().enumerate() {
        let idx = (2 + pos) as u16;
        indices[orig_idx] = idx;
        tx = tx.add_rw_account(account);
    }

    (tx, indices)
}

fn add_sorted_ro_accounts(
    mut tx: Transaction,
    base_idx: u16,
    accounts: &[TnPubkey],
) -> (Transaction, Vec<u16>) {
    if accounts.is_empty() {
        return (tx, Vec::new());
    }

    let mut sorted: Vec<(usize, TnPubkey)> = accounts.iter().cloned().enumerate().collect();
    sorted.sort_by(|a, b| a.1.cmp(&b.1));

    let mut indices = vec![0u16; accounts.len()];
    for (pos, (orig_idx, account)) in sorted.into_iter().enumerate() {
        let idx = base_idx + pos as u16;
        indices[orig_idx] = idx;
        tx = tx.add_r_account(account);
    }

    (tx, indices)
}

impl TransactionBuilder {
    /// Build token program InitializeMint transaction
    pub fn build_token_initialize_mint(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        mint_account: TnPubkey,
        creator: TnPubkey,
        mint_authority: TnPubkey,
        freeze_authority: Option<TnPubkey>,
        decimals: u8,
        ticker: &str,
        seed: [u8; 32],
        state_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let base_tx =
            Transaction::new(fee_payer, token_program, fee, nonce).with_start_slot(start_slot);
        let (tx, indices) = add_sorted_rw_accounts(base_tx, &[mint_account]);
        let mint_account_idx = indices[0];

        let instruction_data = build_token_initialize_mint_instruction(
            mint_account_idx,
            decimals,
            creator,
            mint_authority,
            freeze_authority,
            ticker,
            seed,
            state_proof,
        )?;

        let tx = tx
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(1)
            .with_memory_units(10_000);

        Ok(tx)
    }

    /// Build token program InitializeAccount transaction
    pub fn build_token_initialize_account(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        token_account: TnPubkey,
        mint_account: TnPubkey,
        owner: TnPubkey,
        seed: [u8; 32],
        state_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let owner_is_fee_payer = owner == fee_payer;

        let mut rw_accounts = vec![token_account];
        rw_accounts.sort();

        let mut ro_accounts = vec![mint_account];
        if !owner_is_fee_payer {
            ro_accounts.push(owner);
            ro_accounts.sort();
        }

        let mut tx =
            Transaction::new(fee_payer, token_program, fee, nonce).with_start_slot(start_slot);

        let mut token_account_idx = 0u16;
        for (i, account) in rw_accounts.iter().enumerate() {
            let idx = (2 + i) as u16;
            if *account == token_account {
                token_account_idx = idx;
            }
            tx = tx.add_rw_account(*account);
        }

        let base_ro_idx = 2 + rw_accounts.len() as u16;
        let mut mint_account_idx = 0u16;
        let mut owner_account_idx = if owner_is_fee_payer { 0u16 } else { 0u16 };
        for (i, account) in ro_accounts.iter().enumerate() {
            let idx = base_ro_idx + i as u16;
            if *account == mint_account {
                mint_account_idx = idx;
            } else if !owner_is_fee_payer && *account == owner {
                owner_account_idx = idx;
            }
            tx = tx.add_r_account(*account);
        }

        let instruction_data = build_token_initialize_account_instruction(
            token_account_idx,
            mint_account_idx,
            owner_account_idx,
            seed,
            state_proof,
        )?;

        let tx = tx
            .with_instructions(instruction_data)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(1)
            .with_memory_units(10_000);

        Ok(tx)
    }

    /// Build token program Transfer transaction
    pub fn build_token_transfer(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        source_account: TnPubkey,
        dest_account: TnPubkey,
        _authority: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let is_self_transfer = source_account == dest_account;
        let (source_account_idx, dest_account_idx) = if is_self_transfer {
            // For self-transfers, add the account only once and use same index
            tx = tx.add_rw_account(source_account);
            (2u16, 2u16)
        } else {
            // Add source and dest accounts in sorted order
            let accounts = &[(source_account, true), (dest_account, true)];
            let (updated_tx, indices) = add_sorted_accounts(tx, accounts);
            tx = updated_tx;
            (indices[0], indices[1])
        };

        // Note: For transfers, the authority (source account owner) must sign the transaction
        // The token program will verify the signature matches the source account owner

        let instruction_data =
            build_token_transfer_instruction(source_account_idx, dest_account_idx, amount)?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build token program TransferChecked transaction.
    ///
    /// Like [`Self::build_token_transfer`], but the instruction also names the
    /// mint account (read-only) and carries the mint's decimals and ticker.
    /// The token program reverts unless they equal the values stored in the
    /// mint account. `ticker` is the stored ticker: the first `ticker_len`
    /// bytes of the mint's ticker field, at most [`TOKEN_TICKER_MAX_LEN`].
    #[allow(clippy::too_many_arguments)]
    pub fn build_token_transfer_checked(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        source_account: TnPubkey,
        dest_account: TnPubkey,
        mint_account: TnPubkey,
        amount: u64,
        decimals: u8,
        ticker: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        // Source and dest are read-write, the mint is read-only. A repeated
        // account (source == dest) reuses its index.
        let accounts = &[
            (source_account, true),
            (dest_account, true),
            (mint_account, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, accounts);

        let instruction_data = build_token_transfer_checked_instruction(
            indices[0], indices[1], indices[2], amount, decimals, ticker,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build token program MintTo transaction
    pub fn build_token_mint_to(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        mint_account: TnPubkey,
        dest_account: TnPubkey,
        authority: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let base_tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let (tx_after_rw, rw_indices) =
            add_sorted_rw_accounts(base_tx, &[mint_account, dest_account]);
        let mint_account_idx = rw_indices[0];
        let dest_account_idx = rw_indices[1];

        let mut tx = tx_after_rw;
        let authority_account_idx = if authority == fee_payer {
            0u16
        } else {
            let base_ro_idx = 2 + rw_indices.len() as u16;
            let (tx_after_ro, ro_indices) = add_sorted_ro_accounts(tx, base_ro_idx, &[authority]);
            tx = tx_after_ro;
            ro_indices[0]
        };

        let instruction_data = build_token_mint_to_instruction(
            mint_account_idx,
            dest_account_idx,
            authority_account_idx,
            amount,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build token program Burn transaction
    pub fn build_token_burn(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        token_account: TnPubkey,
        mint_account: TnPubkey,
        authority: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let base_tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let (tx_after_rw, rw_indices) =
            add_sorted_rw_accounts(base_tx, &[token_account, mint_account]);
        let token_account_idx = rw_indices[0];
        let mint_account_idx = rw_indices[1];

        let mut tx = tx_after_rw;
        let authority_account_idx = if authority == fee_payer {
            0u16
        } else {
            let base_ro_idx = 2 + rw_indices.len() as u16;
            let (tx_after_ro, ro_indices) = add_sorted_ro_accounts(tx, base_ro_idx, &[authority]);
            tx = tx_after_ro;
            ro_indices[0]
        };

        let instruction_data = build_token_burn_instruction(
            token_account_idx,
            mint_account_idx,
            authority_account_idx,
            amount,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build token program FreezeAccount transaction
    pub fn build_token_freeze_account(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        token_account: TnPubkey,
        mint_account: TnPubkey,
        authority: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let base_tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let (tx_after_rw, rw_indices) =
            add_sorted_rw_accounts(base_tx, &[token_account, mint_account]);
        let token_account_idx = rw_indices[0];
        let mint_account_idx = rw_indices[1];

        let mut tx = tx_after_rw;
        let authority_account_idx = if authority == fee_payer {
            0u16
        } else {
            let base_ro_idx = 2 + rw_indices.len() as u16;
            let (tx_after_ro, ro_indices) = add_sorted_ro_accounts(tx, base_ro_idx, &[authority]);
            tx = tx_after_ro;
            ro_indices[0]
        };

        let instruction_data = build_token_freeze_account_instruction(
            token_account_idx,
            mint_account_idx,
            authority_account_idx,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build token program ThawAccount transaction
    pub fn build_token_thaw_account(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        token_account: TnPubkey,
        mint_account: TnPubkey,
        authority: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let base_tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let (tx_after_rw, rw_indices) =
            add_sorted_rw_accounts(base_tx, &[token_account, mint_account]);
        let token_account_idx = rw_indices[0];
        let mint_account_idx = rw_indices[1];

        let mut tx = tx_after_rw;
        let authority_account_idx = if authority == fee_payer {
            0u16
        } else {
            let base_ro_idx = 2 + rw_indices.len() as u16;
            let (tx_after_ro, ro_indices) = add_sorted_ro_accounts(tx, base_ro_idx, &[authority]);
            tx = tx_after_ro;
            ro_indices[0]
        };

        let instruction_data = build_token_thaw_account_instruction(
            token_account_idx,
            mint_account_idx,
            authority_account_idx,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build token program CloseAccount transaction
    pub fn build_token_close_account(
        fee_payer: TnPubkey,
        token_program: TnPubkey,
        token_account: TnPubkey,
        destination: TnPubkey,
        authority: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let base_tx = Transaction::new(fee_payer, token_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let mut rw_accounts = vec![token_account];
        let destination_in_accounts = destination != fee_payer;
        if destination_in_accounts {
            rw_accounts.push(destination);
        }

        let (tx_after_rw, rw_indices) = add_sorted_rw_accounts(base_tx, &rw_accounts);
        let token_account_idx = rw_indices[0];
        let destination_idx = if destination_in_accounts {
            rw_indices[1]
        } else {
            0u16
        };

        let mut tx = tx_after_rw;
        let authority_account_idx = if authority == fee_payer {
            0u16
        } else {
            let base_ro_idx = 2 + rw_indices.len() as u16;
            let (tx_after_ro, ro_indices) = add_sorted_ro_accounts(tx, base_ro_idx, &[authority]);
            tx = tx_after_ro;
            ro_indices[0]
        };

        let instruction_data = build_token_close_account_instruction(
            token_account_idx,
            destination_idx,
            authority_account_idx,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build WTHRU initialize transaction
    pub fn build_wthru_initialize_mint(
        fee_payer: TnPubkey,
        wthru_program: TnPubkey,
        token_program: TnPubkey,
        mint_account: TnPubkey,
        vault_account: TnPubkey,
        decimals: u8,
        mint_seed: [u8; 32],
        mint_proof: Vec<u8>,
        vault_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, wthru_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(500_000)
            .with_state_units(2) // New mint and vault.
            .with_memory_units(10_000);

        let accounts = [
            (mint_account, true),
            (vault_account, true),
            (token_program, false),
        ];

        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let mint_account_idx = indices[0];
        let vault_account_idx = indices[1];
        let token_program_idx = indices[2];

        let instruction_data = build_wthru_initialize_mint_instruction(
            token_program_idx,
            mint_account_idx,
            vault_account_idx,
            decimals,
            mint_seed,
            mint_proof,
            vault_proof,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build WTHRU deposit transaction
    ///
    /// The deposit instruction mints the vault's unaccounted native balance
    /// delta to `dest_token_account` and does not transfer any native THRU
    /// itself. The transfer into the vault must therefore be in the same
    /// transaction as this instruction (e.g. batched via the multicall
    /// program); if the two are submitted separately, the delta sits
    /// unattributed on-chain and any caller can be credited it instead.
    /// [`Self::build_wthru_deposit_with_transfer`] builds that batched
    /// transaction. Use this builder on its own only to settle a delta that is
    /// already pending in the vault.
    pub fn build_wthru_deposit(
        fee_payer: TnPubkey,
        wthru_program: TnPubkey,
        token_program: TnPubkey,
        mint_account: TnPubkey,
        vault_account: TnPubkey,
        dest_token_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, wthru_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(400_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let accounts = [
            (mint_account, true),
            (vault_account, true),
            (dest_token_account, true),
            (token_program, false),
        ];

        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let mint_account_idx = indices[0];
        let vault_account_idx = indices[1];
        let dest_account_idx = indices[2];
        let token_program_idx = indices[3];

        let instruction_data = build_wthru_deposit_instruction(
            token_program_idx,
            vault_account_idx,
            mint_account_idx,
            dest_account_idx,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build an atomic WTHRU deposit: fund the vault and mint in one transaction.
    ///
    /// The top-level program is `multicall_program`, which invokes, in order:
    ///
    /// 1. `eoa_program` `Transfer` of `amount` from the fee payer (index 0)
    ///    to `vault_account`;
    /// 2. `wthru_program` `Deposit`, which mints the vault's unaccounted
    ///    balance delta to `dest_token_account`.
    ///
    /// Both callees revert the whole transaction on failure, so the transfer
    /// and the mint land together or not at all, and no other caller can claim
    /// the transferred amount in between (see [`Self::build_wthru_deposit`]).
    /// The deposit mints the whole pending delta, so any delta already in the
    /// vault when this transaction executes is minted to `dest_token_account`
    /// as well.
    ///
    /// Account layout: `[0] fee_payer`, `[1] multicall_program`, then the
    /// read-write accounts `{mint, vault, dest_token_account}` sorted by
    /// pubkey, then the read-only programs `{token, wthru, eoa}` sorted by
    /// pubkey.
    #[allow(clippy::too_many_arguments)]
    pub fn build_wthru_deposit_with_transfer(
        fee_payer: TnPubkey,
        multicall_program: TnPubkey,
        eoa_program: TnPubkey,
        wthru_program: TnPubkey,
        token_program: TnPubkey,
        mint_account: TnPubkey,
        vault_account: TnPubkey,
        dest_token_account: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = Transaction::new(fee_payer, multicall_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(WTHRU_DEPOSIT_WITH_TRANSFER_COMPUTE_UNITS)
            .with_state_units(0)
            .with_memory_units(10_000);

        let accounts = [
            (mint_account, true),
            (vault_account, true),
            (dest_token_account, true),
            (token_program, false),
            (wthru_program, false),
            (eoa_program, false),
        ];

        let (tx, indices) = add_sorted_accounts(tx, &accounts);

        let mint_account_idx = indices[0];
        let vault_account_idx = indices[1];
        let dest_account_idx = indices[2];
        let token_program_idx = indices[3];
        let wthru_program_idx = indices[4];
        let eoa_program_idx = indices[5];

        // The fee payer (index 0) funds the vault. It signed the transaction,
        // so the EOA program sees it as authorized inside the Multicall invoke.
        let transfer = build_transfer_instruction(0, vault_account_idx, amount)?;
        let deposit = build_wthru_deposit_instruction(
            token_program_idx,
            vault_account_idx,
            mint_account_idx,
            dest_account_idx,
        )?;

        let instruction_data = crate::program_abi::build_multicall_instruction(&[
            (eoa_program_idx, transfer),
            (wthru_program_idx, deposit),
        ])?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build WTHRU withdraw transaction
    pub fn build_wthru_withdraw(
        fee_payer: TnPubkey,
        wthru_program: TnPubkey,
        token_program: TnPubkey,
        mint_account: TnPubkey,
        vault_account: TnPubkey,
        wthru_token_account: TnPubkey,
        recipient_account: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, wthru_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(400_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let accounts = [
            (mint_account, true),
            (vault_account, true),
            (wthru_token_account, true),
            (recipient_account, true),
            (token_program, false),
        ];

        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let mint_account_idx = indices[0];
        let vault_account_idx = indices[1];
        let token_account_idx = indices[2];
        let recipient_account_idx = indices[3];
        let token_program_idx = indices[4];

        let owner_account_idx = 0u16; // fee payer/owner

        let instruction_data = build_wthru_withdraw_instruction(
            token_program_idx,
            vault_account_idx,
            mint_account_idx,
            token_account_idx,
            owner_account_idx,
            recipient_account_idx,
            amount,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a block-producer (BP) bond CreateAccount transaction (disc 0).
    ///
    /// Two modes (see tn_block_producer_program.h:124-145):
    /// * Mode 1 (`create_signer_eoa == false`): the signer IS the fee payer; the
    ///   runtime-verified txn signature proves control.  `eoa_proof` must be
    ///   empty and `signer_eoa_signature` is ignored (pass zeros).
    /// * Mode 2 (`create_signer_eoa == true`): a third party pays.  The program
    ///   creates the signer's EOA via `account_create_eoa`, which requires
    ///   `signer_eoa_signature` = Ed25519 by the signer's key over the canonical
    ///   EOA-create authorization (chain id, fee payer, signer; see
    ///   [`bp_sign_eoa_creation`]) and the signer-EOA CREATION `eoa_proof`.
    ///
    /// Account writability: bond=rw, bond_ta=rw, mint=ro, token_program=ro, and
    /// in Mode 2 the signer EOA (== signer_pubkey) = rw (it is created here).
    #[allow(clippy::too_many_arguments)]
    pub fn build_bp_create_account(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        token_program: TnPubkey,
        bond_account: TnPubkey,
        bond_ta: TnPubkey,
        mint_account: TnPubkey,
        signer_pubkey: TnPubkey,
        bond_authority: TnPubkey,
        create_signer_eoa: bool,
        signer_eoa_signature: [u8; 64],
        bond_proof: Vec<u8>,
        ta_proof: Vec<u8>,
        eoa_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = Transaction::new(fee_payer, bp_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(50_000_000)
            .with_state_units(2 + u16::from(create_signer_eoa)) // Bond, token account, optional EOA.
            .with_memory_units(10_000);

        let mut accounts: Vec<(TnPubkey, bool)> = vec![
            (bond_account, true),
            (bond_ta, true),
            (mint_account, false),
            (token_program, false),
        ];
        if create_signer_eoa {
            /* The signer EOA is created by account_create_eoa, so it must be a
            writable creating account (mirrors the C Mode 2 test). */
            accounts.push((signer_pubkey, true));
        }

        let (tx, indices) = add_sorted_accounts(tx, &accounts);
        let bond_account_idx = indices[0];
        let bond_ta_idx = indices[1];
        let mint_account_idx = indices[2];
        let token_program_idx = indices[3];
        let signer_eoa_idx = if create_signer_eoa { indices[4] } else { 0u16 };

        let instruction_data = build_bp_create_account_instruction(
            token_program_idx,
            bond_account_idx,
            bond_ta_idx,
            mint_account_idx,
            signer_eoa_idx,
            create_signer_eoa,
            &signer_pubkey,
            &bond_authority,
            &signer_eoa_signature,
            &bond_proof,
            &ta_proof,
            &eoa_proof,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a BP SetBondAuthority transaction (disc 2).  The current bond
    /// authority signs by being the fee payer.
    pub fn build_bp_set_authority(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        bond_account: TnPubkey,
        new_bond_authority: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = bp_base_tx(fee_payer, bp_program, fee, nonce, start_slot);
        let (tx, indices) = add_sorted_accounts(tx, &[(bond_account, true)]);
        let bond_account_idx = indices[0];

        let mut instruction_data = Vec::new();
        instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_SET_BOND_AUTHORITY.to_le_bytes());
        instruction_data.extend_from_slice(&bond_account_idx.to_le_bytes());
        instruction_data.extend_from_slice(&new_bond_authority);

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a BP Deposit transaction (disc 3).  Stages `amount` from the
    /// operator's `source_ta` into the bond TA.  The bond authority and the
    /// source-TA owner are both the fee payer.
    #[allow(clippy::too_many_arguments)]
    pub fn build_bp_deposit(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        token_program: TnPubkey,
        bond_account: TnPubkey,
        bond_ta: TnPubkey,
        source_ta: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = bp_base_tx(fee_payer, bp_program, fee, nonce, start_slot);
        let accounts = [
            (bond_account, true),
            (bond_ta, true),
            (source_ta, true),
            (token_program, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, &accounts);

        let mut instruction_data = Vec::new();
        instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_DEPOSIT.to_le_bytes());
        instruction_data.extend_from_slice(&indices[3].to_le_bytes()); // token_program_idx
        instruction_data.extend_from_slice(&indices[0].to_le_bytes()); // bond_account_idx
        instruction_data.extend_from_slice(&indices[1].to_le_bytes()); // bond_ta_idx
        instruction_data.extend_from_slice(&indices[2].to_le_bytes()); // source_ta_idx
        instruction_data.extend_from_slice(&amount.to_le_bytes());

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a BP Withdrawal transaction (disc 4).  `from_active` selects the
    /// staged (immediate) or active (lockout-gated) path.
    #[allow(clippy::too_many_arguments)]
    pub fn build_bp_withdrawal(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        token_program: TnPubkey,
        bond_account: TnPubkey,
        bond_ta: TnPubkey,
        dest_ta: TnPubkey,
        attestor_table: TnPubkey,
        from_active: bool,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = bp_base_tx(fee_payer, bp_program, fee, nonce, start_slot);
        let accounts = [
            (bond_account, true),
            (bond_ta, true),
            (dest_ta, true),
            (attestor_table, false),
            (token_program, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, &accounts);

        let mut instruction_data = Vec::new();
        instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_WITHDRAWAL.to_le_bytes());
        instruction_data.extend_from_slice(&indices[4].to_le_bytes()); // token_program_idx
        instruction_data.extend_from_slice(&indices[0].to_le_bytes()); // bond_account_idx
        instruction_data.extend_from_slice(&indices[1].to_le_bytes()); // bond_ta_idx
        instruction_data.extend_from_slice(&indices[2].to_le_bytes()); // dest_ta_idx
        instruction_data.extend_from_slice(&indices[3].to_le_bytes()); // attestor_table_idx
        instruction_data.push(if from_active { 1u8 } else { 0u8 });
        instruction_data.extend_from_slice(&amount.to_le_bytes());

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a BP UpdateBond transaction (disc 5).  Moves funds between staged
    /// and active to reach `new_active`, raising `unlock_slot`.
    #[allow(clippy::too_many_arguments)]
    pub fn build_bp_update_bond(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        bond_account: TnPubkey,
        attestor_table: TnPubkey,
        new_unlock_slot: u64,
        new_active: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = bp_base_tx(fee_payer, bp_program, fee, nonce, start_slot);
        let accounts = [(bond_account, true), (attestor_table, false)];
        let (tx, indices) = add_sorted_accounts(tx, &accounts);

        let mut instruction_data = Vec::new();
        instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_UPDATE_BOND.to_le_bytes());
        instruction_data.extend_from_slice(&indices[0].to_le_bytes()); // bond_account_idx
        instruction_data.extend_from_slice(&indices[1].to_le_bytes()); // attestor_table_idx
        instruction_data.extend_from_slice(&new_unlock_slot.to_le_bytes());
        instruction_data.extend_from_slice(&new_active.to_le_bytes());

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a BP DeleteAccount transaction (disc 6).  Returns native THRU
    /// to `dest`; requires active==0 && staged==0 && slot>=unlock_slot.  `dest`
    /// may equal the fee payer (collapses to index 0 via add_sorted_accounts).
    pub fn build_bp_delete_account(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        bond_account: TnPubkey,
        dest: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = bp_base_tx(fee_payer, bp_program, fee, nonce, start_slot);
        let accounts = [(bond_account, true), (dest, true)];
        let (tx, indices) = add_sorted_accounts(tx, &accounts);

        let mut instruction_data = Vec::new();
        instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_DELETE_ACCOUNT.to_le_bytes());
        instruction_data.extend_from_slice(&indices[0].to_le_bytes()); // bond_account_idx
        instruction_data.extend_from_slice(&indices[1].to_le_bytes()); // dest_idx

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build a BP Sweep transaction (disc 7).  Reclaims stray inbound transfers
    /// (bond_TA.balance - active - staged) to `dest_ta`.
    #[allow(clippy::too_many_arguments)]
    pub fn build_bp_sweep(
        fee_payer: TnPubkey,
        bp_program: TnPubkey,
        token_program: TnPubkey,
        bond_account: TnPubkey,
        bond_ta: TnPubkey,
        dest_ta: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = bp_base_tx(fee_payer, bp_program, fee, nonce, start_slot);
        let accounts = [
            (bond_account, true),
            (bond_ta, true),
            (dest_ta, true),
            (token_program, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, &accounts);

        let mut instruction_data = Vec::new();
        instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_SWEEP.to_le_bytes());
        instruction_data.extend_from_slice(&indices[3].to_le_bytes()); // token_program_idx
        instruction_data.extend_from_slice(&indices[0].to_le_bytes()); // bond_account_idx
        instruction_data.extend_from_slice(&indices[1].to_le_bytes()); // bond_ta_idx
        instruction_data.extend_from_slice(&indices[2].to_le_bytes()); // dest_ta_idx

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build faucet program Deposit transaction
    /// The faucet program will invoke the EOA program to transfer from depositor to faucet account
    pub fn build_faucet_deposit(
        fee_payer: TnPubkey,
        faucet_program: TnPubkey,
        faucet_account: TnPubkey,
        depositor_account: TnPubkey,
        eoa_program: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = Transaction::new(fee_payer, faucet_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let (tx, depositor_account_idx) = Self::ensure_rw_account(tx, depositor_account);
        let (tx, faucet_account_idx) = Self::ensure_rw_account(tx, faucet_account);
        let (tx, eoa_program_idx) = Self::ensure_ro_account(tx, eoa_program);

        let instruction_data = build_faucet_deposit_instruction(
            faucet_account_idx,
            depositor_account_idx,
            eoa_program_idx,
            amount,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    fn resolve_account_index(tx: &Transaction, target: &TnPubkey) -> Option<u16> {
        if *target == tx.fee_payer {
            return Some(0u16);
        }

        if *target == tx.program {
            return Some(1u16);
        }

        if let Some(ref rw) = tx.rw_accs {
            if let Some(pos) = rw.iter().position(|acc| acc == target) {
                return Some(2u16 + pos as u16);
            }
        }

        if let Some(ref ro) = tx.r_accs {
            let base = 2u16 + tx.rw_accs.as_ref().map_or(0u16, |v| v.len() as u16);
            if let Some(pos) = ro.iter().position(|acc| acc == target) {
                return Some(base + pos as u16);
            }
        }

        None
    }

    fn ensure_rw_account(mut tx: Transaction, account: TnPubkey) -> (Transaction, u16) {
        if let Some(idx) = Self::resolve_account_index(&tx, &account) {
            return (tx, idx);
        }

        tx = tx.add_rw_account(account);
        let idx = Self::resolve_account_index(&tx, &account)
            .expect("read-write account index should exist after insertion");

        (tx, idx)
    }

    fn ensure_ro_account(mut tx: Transaction, account: TnPubkey) -> (Transaction, u16) {
        if let Some(idx) = Self::resolve_account_index(&tx, &account) {
            return (tx, idx);
        }

        tx = tx.add_r_account(account);
        let idx = Self::resolve_account_index(&tx, &account)
            .expect("read-only account index should exist after insertion");

        (tx, idx)
    }

    /// Build faucet program Withdraw transaction
    pub fn build_faucet_withdraw(
        fee_payer: TnPubkey,
        faucet_program: TnPubkey,
        faucet_account: TnPubkey,
        recipient_account: TnPubkey,
        amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, faucet_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        // Determine account indices, handling duplicates with fee_payer and between accounts
        // Check for duplicates first
        let faucet_is_fee_payer = faucet_account == fee_payer;
        let recipient_is_fee_payer = recipient_account == fee_payer;
        let recipient_is_faucet = recipient_account == faucet_account;

        let (faucet_account_idx, recipient_account_idx) =
            if faucet_is_fee_payer && recipient_is_fee_payer {
                // Both are fee_payer (same account)
                (0u16, 0u16)
            } else if faucet_is_fee_payer {
                // Faucet is fee_payer, recipient is different
                tx = tx.add_rw_account(recipient_account);
                (0u16, 2u16)
            } else if recipient_is_fee_payer {
                // Recipient is fee_payer, faucet is different
                tx = tx.add_rw_account(faucet_account);
                (2u16, 0u16)
            } else if recipient_is_faucet {
                // Both are same account (but not fee_payer)
                tx = tx.add_rw_account(faucet_account);
                (2u16, 2u16)
            } else {
                // Both are different accounts, add in sorted order
                if faucet_account < recipient_account {
                    tx = tx.add_rw_account(faucet_account);
                    tx = tx.add_rw_account(recipient_account);
                    (2u16, 3u16)
                } else {
                    tx = tx.add_rw_account(recipient_account);
                    tx = tx.add_rw_account(faucet_account);
                    (3u16, 2u16)
                }
            };

        let instruction_data =
            build_faucet_withdraw_instruction(faucet_account_idx, recipient_account_idx, amount)?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build consensus validator program ACTIVATE transaction.
    ///
    /// This creates a transaction that activates a validator in the consensus system.
    /// The validator must have tokens in their source_token_account which will be
    /// transferred to the converted_vault.
    ///
    /// # Arguments
    /// * `fee_payer` - The validator identity (also the signer)
    /// * `source_token_account` - The validator's WTHRU token account holding the stake
    /// * `bls_pk` - BLS public key for the validator as tn_bls_pubkey_t bytes
    /// * `bls_pop` - Proof over compressed `bls_pk` followed by `fee_payer`,
    ///   under the PoP tag, as tn_bls_signature_t bytes
    /// * `claim_authority` - Pubkey that can claim rewards for this validator
    /// * `token_amount` - WTHRU base units to stake (a whole, nonzero multiple of the table's min_stake, the stake increment)
    /// * `fee` - Transaction fee
    /// * `nonce` - Account nonce
    /// * `start_slot` - Starting slot for transaction validity
    pub fn build_activate(
        fee_payer: TnPubkey,
        source_token_account: TnPubkey,
        bls_pk: [u8; 96],
        bls_pop: [u8; 192],
        claim_authority: TnPubkey,
        token_amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        Self::build_activate_with_accounts(
            fee_payer,
            ConsensusValidatorAccounts::default(),
            source_token_account,
            bls_pk,
            bls_pop,
            claim_authority,
            token_amount,
            fee,
            nonce,
            start_slot,
        )
    }

    /// Build consensus validator program ACTIVATE transaction using custom fixed
    /// account addresses.
    pub fn build_activate_with_accounts(
        fee_payer: TnPubkey,
        accounts: ConsensusValidatorAccounts,
        source_token_account: TnPubkey,
        bls_pk: [u8; 96],
        bls_pop: [u8; 192],
        claim_authority: TnPubkey,
        token_amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = build_consensus_validator_tx(fee_payer, accounts.program, fee, nonce, start_slot)
            .with_compute_units(CONSENSUS_VALIDATOR_PROOF_COMPUTE_UNITS);

        /* Add accounts - must be sorted by pubkey within RW and RO groups:
        RW: attestor_table, source_token_account, converted_vault
        RO: token_program
        identity/fee_payer is already index 0 */
        let accounts = [
            (accounts.attestor_table, true),  /* RW */
            (source_token_account, true),     /* RW */
            (accounts.converted_vault, true), /* RW */
            (accounts.token_program, false),  /* RO */
        ];
        let (tx, indices) = add_sorted_accounts(tx, &accounts);
        let attestor_table_idx = indices[0];
        let source_token_account_idx = indices[1];
        let converted_vault_idx = indices[2];
        let token_program_idx = indices[3];

        /* fee_payer is always index 0 */
        let identity_idx = 0u16;

        let instruction_data = build_activate_instruction(
            attestor_table_idx as u64,
            token_program_idx,
            source_token_account_idx,
            converted_vault_idx,
            identity_idx,
            bls_pk,
            bls_pop,
            claim_authority,
            token_amount,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build consensus validator program DEACTIVATE transaction.
    pub fn build_deactivate(
        fee_payer: TnPubkey,
        dest_token_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        Self::build_deactivate_with_accounts(
            fee_payer,
            ConsensusValidatorAccounts::default(),
            dest_token_account,
            fee,
            nonce,
            start_slot,
        )
    }

    /// Build consensus validator program DEACTIVATE transaction using custom
    /// fixed account addresses.
    pub fn build_deactivate_with_accounts(
        fee_payer: TnPubkey,
        accounts: ConsensusValidatorAccounts,
        dest_token_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = build_consensus_validator_tx(fee_payer, accounts.program, fee, nonce, start_slot);

        let tx_accounts = [
            (accounts.attestor_table, true),
            (accounts.unclaimed_vault, true),
            (dest_token_account, true),
            (accounts.token_program, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, &tx_accounts);
        let attestor_table_idx = indices[0];
        let unclaimed_vault_idx = indices[1];
        let dest_token_account_idx = indices[2];
        let token_program_idx = indices[3];

        let instruction_data = build_deactivate_instruction(
            attestor_table_idx as u64,
            token_program_idx,
            unclaimed_vault_idx,
            dest_token_account_idx,
            0u16,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build consensus validator program CONVERT_TOKENS transaction.
    /// `token_amount` is WTHRU base units: a whole, nonzero multiple of the
    /// table's min_stake (the stake increment); it adds
    /// `token_amount / stake_units_per_weight` power.
    pub fn build_convert_tokens(
        fee_payer: TnPubkey,
        source_token_account: TnPubkey,
        token_amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        Self::build_convert_tokens_with_accounts(
            fee_payer,
            ConsensusValidatorAccounts::default(),
            source_token_account,
            token_amount,
            fee,
            nonce,
            start_slot,
        )
    }

    /// Build consensus validator program CONVERT_TOKENS transaction using
    /// custom fixed account addresses.
    pub fn build_convert_tokens_with_accounts(
        fee_payer: TnPubkey,
        accounts: ConsensusValidatorAccounts,
        source_token_account: TnPubkey,
        token_amount: u64,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = build_consensus_validator_tx(fee_payer, accounts.program, fee, nonce, start_slot);

        let tx_accounts = [
            (accounts.attestor_table, true),
            (source_token_account, true),
            (accounts.converted_vault, true),
            (accounts.token_program, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, &tx_accounts);
        let attestor_table_idx = indices[0];
        let source_token_account_idx = indices[1];
        let converted_vault_idx = indices[2];
        let token_program_idx = indices[3];

        let instruction_data = build_convert_tokens_instruction(
            attestor_table_idx as u64,
            token_program_idx,
            source_token_account_idx,
            converted_vault_idx,
            0u16,
            token_amount,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build consensus validator program CLAIM transaction.
    pub fn build_claim(
        fee_payer: TnPubkey,
        subject_attestor: TnPubkey,
        dest_token_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        Self::build_claim_with_accounts(
            fee_payer,
            ConsensusValidatorAccounts::default(),
            subject_attestor,
            dest_token_account,
            fee,
            nonce,
            start_slot,
        )
    }

    /// Build consensus validator program CLAIM transaction using custom fixed
    /// account addresses.
    pub fn build_claim_with_accounts(
        fee_payer: TnPubkey,
        accounts: ConsensusValidatorAccounts,
        subject_attestor: TnPubkey,
        dest_token_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = build_consensus_validator_tx(fee_payer, accounts.program, fee, nonce, start_slot);

        let tx_accounts = [
            (accounts.attestor_table, true),
            (accounts.unclaimed_vault, true),
            (dest_token_account, true),
            (accounts.token_program, false),
        ];
        let (tx, indices) = add_sorted_accounts(tx, &tx_accounts);
        let attestor_table_idx = indices[0];
        let unclaimed_vault_idx = indices[1];
        let dest_token_account_idx = indices[2];
        let token_program_idx = indices[3];

        let instruction_data = build_claim_instruction(
            attestor_table_idx as u64,
            token_program_idx,
            unclaimed_vault_idx,
            dest_token_account_idx,
            0u16,
            subject_attestor,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build consensus validator program SET_CLAIM_AUTH transaction.
    pub fn build_set_claim_authority(
        fee_payer: TnPubkey,
        subject_attestor: TnPubkey,
        new_claim_authority: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        Self::build_set_claim_authority_with_accounts(
            fee_payer,
            ConsensusValidatorAccounts::default(),
            subject_attestor,
            new_claim_authority,
            fee,
            nonce,
            start_slot,
        )
    }

    /// Build consensus validator program SET_CLAIM_AUTH transaction using
    /// custom fixed account addresses.
    pub fn build_set_claim_authority_with_accounts(
        fee_payer: TnPubkey,
        accounts: ConsensusValidatorAccounts,
        subject_attestor: TnPubkey,
        new_claim_authority: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = build_consensus_validator_tx(fee_payer, accounts.program, fee, nonce, start_slot);

        let tx_accounts = [(accounts.attestor_table, true)];
        let (tx, indices) = add_sorted_accounts(tx, &tx_accounts);
        let attestor_table_idx = indices[0];

        let instruction_data = build_set_claim_authority_instruction(
            attestor_table_idx as u64,
            0u16,
            subject_attestor,
            new_claim_authority,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build name service InitializeRoot transaction
    pub fn build_name_service_initialize_root(
        fee_payer: TnPubkey,
        name_service_program: TnPubkey,
        registrar_account: TnPubkey,
        authority_account: TnPubkey,
        root_name: &str,
        state_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, name_service_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(500_000)
            .with_state_units(1)
            .with_memory_units(10_000);

        let accounts = [(registrar_account, true), (authority_account, false)];
        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let registrar_account_idx = indices[0];
        let authority_account_idx = indices[1];

        let instruction_data = build_name_service_initialize_root_instruction(
            registrar_account_idx,
            authority_account_idx,
            root_name,
            state_proof,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build name service RegisterSubdomain transaction
    pub fn build_name_service_register_subdomain(
        fee_payer: TnPubkey,
        name_service_program: TnPubkey,
        domain_account: TnPubkey,
        parent_account: TnPubkey,
        owner_account: TnPubkey,
        authority_account: TnPubkey,
        domain_name: &str,
        state_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, name_service_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(500_000)
            .with_state_units(1)
            .with_memory_units(10_000);

        let accounts = [
            (domain_account, true),
            (parent_account, true),
            (owner_account, false),
            (authority_account, false),
        ];
        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let domain_account_idx = indices[0];
        let parent_account_idx = indices[1];
        let owner_account_idx = indices[2];
        let authority_account_idx = indices[3];

        let instruction_data = build_name_service_register_subdomain_instruction(
            domain_account_idx,
            parent_account_idx,
            owner_account_idx,
            authority_account_idx,
            domain_name,
            state_proof,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build name service AppendRecord transaction
    pub fn build_name_service_append_record(
        fee_payer: TnPubkey,
        name_service_program: TnPubkey,
        domain_account: TnPubkey,
        owner_account: TnPubkey,
        key: &[u8],
        value: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, name_service_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(250_000)
            .with_state_units(1)
            .with_memory_units(10_000);

        let accounts = [(domain_account, true), (owner_account, false)];
        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let domain_account_idx = indices[0];
        let owner_account_idx = indices[1];

        let instruction_data = build_name_service_append_record_instruction(
            domain_account_idx,
            owner_account_idx,
            key,
            value,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build name service DeleteRecord transaction
    pub fn build_name_service_delete_record(
        fee_payer: TnPubkey,
        name_service_program: TnPubkey,
        domain_account: TnPubkey,
        owner_account: TnPubkey,
        key: &[u8],
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, name_service_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(200_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let accounts = [(domain_account, true), (owner_account, false)];
        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let domain_account_idx = indices[0];
        let owner_account_idx = indices[1];

        let instruction_data = build_name_service_delete_record_instruction(
            domain_account_idx,
            owner_account_idx,
            key,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build name service UnregisterSubdomain transaction
    pub fn build_name_service_unregister_subdomain(
        fee_payer: TnPubkey,
        name_service_program: TnPubkey,
        domain_account: TnPubkey,
        owner_account: TnPubkey,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, name_service_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(200_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        let accounts = [(domain_account, true), (owner_account, false)];
        let (tx_with_accounts, indices) = add_sorted_accounts(tx, &accounts);
        tx = tx_with_accounts;

        let domain_account_idx = indices[0];
        let owner_account_idx = indices[1];

        let instruction_data = build_name_service_unregister_subdomain_instruction(
            domain_account_idx,
            owner_account_idx,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build thru registrar InitializeRegistry transaction
    pub fn build_thru_registrar_initialize_registry(
        fee_payer: TnPubkey,
        thru_registrar_program: TnPubkey,
        config_account: TnPubkey,
        name_service_program: TnPubkey,
        root_registrar_account: TnPubkey,
        treasurer_account: TnPubkey,
        token_mint_account: TnPubkey,
        token_program: TnPubkey,
        root_domain_name: &str,
        price_per_year: u64,
        config_proof: Vec<u8>,
        registrar_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, thru_registrar_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(500_000)
            .with_state_units(2) // New configuration and root.
            .with_memory_units(10_000);

        // Add accounts in sorted order (read-write first, then read-only)
        // Registrar must be writable because the base name service CPI creates/resizes it.
        let mut rw_accounts = vec![config_account, root_registrar_account];
        rw_accounts.sort();

        let mut ro_accounts = vec![
            name_service_program,
            treasurer_account,
            token_mint_account,
            token_program,
        ];
        ro_accounts.sort();

        // Add RW accounts
        let mut config_account_idx = 0u16;
        let mut root_registrar_account_idx = 0u16;
        for (i, account) in rw_accounts.iter().enumerate() {
            let idx = (2 + i) as u16;
            if *account == config_account {
                config_account_idx = idx;
            } else if *account == root_registrar_account {
                root_registrar_account_idx = idx;
            }
            tx = tx.add_rw_account(*account);
        }

        // Add RO accounts
        let base_ro_idx = 2 + rw_accounts.len() as u16;
        let mut name_service_program_idx = 0u16;
        let mut treasurer_account_idx = 0u16;
        let mut token_mint_account_idx = 0u16;
        let mut token_program_idx = 0u16;

        for (i, account) in ro_accounts.iter().enumerate() {
            let idx = base_ro_idx + i as u16;
            if *account == name_service_program {
                name_service_program_idx = idx;
            } else if *account == root_registrar_account {
                root_registrar_account_idx = idx;
            } else if *account == treasurer_account {
                treasurer_account_idx = idx;
            } else if *account == token_mint_account {
                token_mint_account_idx = idx;
            } else if *account == token_program {
                token_program_idx = idx;
            }
            tx = tx.add_r_account(*account);
        }

        let instruction_data = build_thru_registrar_initialize_registry_instruction(
            config_account_idx,
            name_service_program_idx,
            root_registrar_account_idx,
            treasurer_account_idx,
            token_mint_account_idx,
            token_program_idx,
            root_domain_name,
            price_per_year,
            config_proof,
            registrar_proof,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build thru registrar PurchaseDomain transaction
    pub fn build_thru_registrar_purchase_domain(
        fee_payer: TnPubkey,
        thru_registrar_program: TnPubkey,
        config_account: TnPubkey,
        lease_account: TnPubkey,
        domain_account: TnPubkey,
        name_service_program: TnPubkey,
        root_registrar_account: TnPubkey,
        treasurer_account: TnPubkey,
        payer_token_account: TnPubkey,
        token_mint_account: TnPubkey,
        token_program: TnPubkey,
        domain_name: &str,
        years: u8,
        lease_proof: Vec<u8>,
        domain_proof: Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, thru_registrar_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(500_000)
            .with_state_units(2) // New lease and domain.
            .with_memory_units(10_000);

        // Add accounts in sorted order
        // Token accounts must be writable for transfer; lease/domain are created; root registrar and config are updated via CPI.
        let mut rw_accounts = vec![
            config_account,
            lease_account,
            domain_account,
            treasurer_account,
            payer_token_account,
            root_registrar_account,
        ];
        rw_accounts.sort();

        let mut ro_accounts = vec![name_service_program, token_mint_account, token_program];
        ro_accounts.sort();

        // Add RW accounts
        let mut config_account_idx = 0u16;
        let mut lease_account_idx = 0u16;
        let mut domain_account_idx = 0u16;
        let mut treasurer_account_idx = 0u16;
        let mut payer_token_account_idx = 0u16;
        let mut root_registrar_account_idx = 0u16;
        for (i, account) in rw_accounts.iter().enumerate() {
            let idx = (2 + i) as u16;
            if *account == config_account {
                config_account_idx = idx;
            } else if *account == lease_account {
                lease_account_idx = idx;
            } else if *account == domain_account {
                domain_account_idx = idx;
            } else if *account == treasurer_account {
                treasurer_account_idx = idx;
            } else if *account == payer_token_account {
                payer_token_account_idx = idx;
            } else if *account == root_registrar_account {
                root_registrar_account_idx = idx;
            }
            tx = tx.add_rw_account(*account);
        }

        // Add RO accounts
        let base_ro_idx = 2 + rw_accounts.len() as u16;
        let mut name_service_program_idx = 0u16;
        let mut token_mint_account_idx = 0u16;
        let mut token_program_idx = 0u16;

        for (i, account) in ro_accounts.iter().enumerate() {
            let idx = base_ro_idx + i as u16;
            if *account == config_account {
                config_account_idx = idx; // Should remain zero; config moved to RW set
            } else if *account == name_service_program {
                name_service_program_idx = idx;
            } else if *account == root_registrar_account {
                root_registrar_account_idx = idx;
            } else if *account == treasurer_account {
                treasurer_account_idx = idx;
            } else if *account == payer_token_account {
                payer_token_account_idx = idx;
            } else if *account == token_mint_account {
                token_mint_account_idx = idx;
            } else if *account == token_program {
                token_program_idx = idx;
            }
            tx = tx.add_r_account(*account);
        }

        let instruction_data = build_thru_registrar_purchase_domain_instruction(
            config_account_idx,
            lease_account_idx,
            domain_account_idx,
            name_service_program_idx,
            root_registrar_account_idx,
            treasurer_account_idx,
            payer_token_account_idx,
            token_mint_account_idx,
            token_program_idx,
            domain_name,
            years,
            lease_proof,
            domain_proof,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build thru registrar RenewLease transaction
    pub fn build_thru_registrar_renew_lease(
        fee_payer: TnPubkey,
        thru_registrar_program: TnPubkey,
        config_account: TnPubkey,
        lease_account: TnPubkey,
        treasurer_account: TnPubkey,
        payer_token_account: TnPubkey,
        token_mint_account: TnPubkey,
        token_program: TnPubkey,
        years: u8,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, thru_registrar_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        // Add accounts in sorted order
        // Token accounts must be writable for transfer.
        let mut rw_accounts = vec![lease_account, treasurer_account, payer_token_account];
        rw_accounts.sort();

        let mut ro_accounts = vec![config_account, token_mint_account, token_program];
        ro_accounts.sort();

        // Add RW accounts
        let mut lease_account_idx = 0u16;
        let mut treasurer_account_idx = 0u16;
        let mut payer_token_account_idx = 0u16;
        for (i, account) in rw_accounts.iter().enumerate() {
            let idx = (2 + i) as u16;
            if *account == lease_account {
                lease_account_idx = idx;
            } else if *account == treasurer_account {
                treasurer_account_idx = idx;
            } else if *account == payer_token_account {
                payer_token_account_idx = idx;
            }
            tx = tx.add_rw_account(*account);
        }

        // Add RO accounts
        let base_ro_idx = 2 + rw_accounts.len() as u16;
        let mut config_account_idx = 0u16;
        let mut token_mint_account_idx = 0u16;
        let mut token_program_idx = 0u16;

        for (i, account) in ro_accounts.iter().enumerate() {
            let idx = base_ro_idx + i as u16;
            if *account == config_account {
                config_account_idx = idx;
            } else if *account == token_mint_account {
                token_mint_account_idx = idx;
            } else if *account == token_program {
                token_program_idx = idx;
            }
            tx = tx.add_r_account(*account);
        }

        let instruction_data = build_thru_registrar_renew_lease_instruction(
            config_account_idx,
            lease_account_idx,
            treasurer_account_idx,
            payer_token_account_idx,
            token_mint_account_idx,
            token_program_idx,
            years,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }

    /// Build thru registrar ClaimExpiredDomain transaction
    pub fn build_thru_registrar_claim_expired_domain(
        fee_payer: TnPubkey,
        thru_registrar_program: TnPubkey,
        config_account: TnPubkey,
        lease_account: TnPubkey,
        treasurer_account: TnPubkey,
        payer_token_account: TnPubkey,
        token_mint_account: TnPubkey,
        token_program: TnPubkey,
        years: u8,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let mut tx = Transaction::new(fee_payer, thru_registrar_program, fee, nonce)
            .with_start_slot(start_slot)
            .with_expiry_after(100)
            .with_compute_units(300_000)
            .with_state_units(0)
            .with_memory_units(10_000);

        // Add accounts in sorted order
        // Token accounts must be writable for transfer.
        let mut rw_accounts = vec![lease_account, treasurer_account, payer_token_account];
        rw_accounts.sort();

        let mut ro_accounts = vec![config_account, token_mint_account, token_program];
        ro_accounts.sort();

        // Add RW accounts
        let mut lease_account_idx = 0u16;
        let mut treasurer_account_idx = 0u16;
        let mut payer_token_account_idx = 0u16;
        for (i, account) in rw_accounts.iter().enumerate() {
            let idx = (2 + i) as u16;
            if *account == lease_account {
                lease_account_idx = idx;
            } else if *account == treasurer_account {
                treasurer_account_idx = idx;
            } else if *account == payer_token_account {
                payer_token_account_idx = idx;
            }
            tx = tx.add_rw_account(*account);
        }

        // Add RO accounts
        let base_ro_idx = 2 + rw_accounts.len() as u16;
        let mut config_account_idx = 0u16;
        let mut token_mint_account_idx = 0u16;
        let mut token_program_idx = 0u16;

        for (i, account) in ro_accounts.iter().enumerate() {
            let idx = base_ro_idx + i as u16;
            if *account == config_account {
                config_account_idx = idx;
            } else if *account == token_mint_account {
                token_mint_account_idx = idx;
            } else if *account == token_program {
                token_program_idx = idx;
            }
            tx = tx.add_r_account(*account);
        }

        let instruction_data = build_thru_registrar_claim_expired_domain_instruction(
            config_account_idx,
            lease_account_idx,
            treasurer_account_idx,
            payer_token_account_idx,
            token_mint_account_idx,
            token_program_idx,
            years,
        )?;

        Ok(tx.with_instructions(instruction_data))
    }
}

/// Build token InitializeMint instruction data
fn build_token_initialize_mint_instruction(
    mint_account_idx: u16,
    decimals: u8,
    creator: TnPubkey,
    mint_authority: TnPubkey,
    freeze_authority: Option<TnPubkey>,
    ticker: &str,
    seed: [u8; 32],
    state_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_INITIALIZE_MINT);

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // decimals (u8)
    instruction_data.push(decimals);

    // creator (32 bytes)
    instruction_data.extend_from_slice(&creator);

    // mint_authority (32 bytes)
    instruction_data.extend_from_slice(&mint_authority);

    // freeze_authority (32 bytes) and has_freeze_authority flag
    let (freeze_auth, has_freeze_auth) = match freeze_authority {
        Some(auth) => (auth, 1u8),
        None => ([0u8; 32], 0u8),
    };
    instruction_data.extend_from_slice(&freeze_auth);
    instruction_data.push(has_freeze_auth);

    // ticker_len and ticker_bytes (max 8 bytes)
    let ticker_bytes = ticker.as_bytes();
    if ticker_bytes.len() > 8 {
        return Err(anyhow::anyhow!("Ticker must be 8 characters or less"));
    }

    instruction_data.push(ticker_bytes.len() as u8);
    let mut ticker_padded = [0u8; 8];
    ticker_padded[..ticker_bytes.len()].copy_from_slice(ticker_bytes);
    instruction_data.extend_from_slice(&ticker_padded);

    // seed (32 bytes)
    instruction_data.extend_from_slice(&seed);

    // state proof (variable length)
    instruction_data.extend_from_slice(&state_proof);

    Ok(instruction_data)
}

/// Build token InitializeAccount instruction data
fn build_token_initialize_account_instruction(
    token_account_idx: u16,
    mint_account_idx: u16,
    owner_account_idx: u16,
    seed: [u8; 32],
    state_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_INITIALIZE_ACCOUNT);

    // token_account_index (u16)
    instruction_data.extend_from_slice(&token_account_idx.to_le_bytes());

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // owner_account_index (u16)
    instruction_data.extend_from_slice(&owner_account_idx.to_le_bytes());

    // seed (32 bytes)
    instruction_data.extend_from_slice(&seed);

    // state proof (variable length)
    instruction_data.extend_from_slice(&state_proof);

    Ok(instruction_data)
}

/// Build token Transfer instruction data
pub fn build_token_transfer_instruction(
    source_account_idx: u16,
    dest_account_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_TRANSFER);

    // source_account_index (u16)
    instruction_data.extend_from_slice(&source_account_idx.to_le_bytes());

    // dest_account_index (u16)
    instruction_data.extend_from_slice(&dest_account_idx.to_le_bytes());

    // amount (u64)
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build token TransferChecked instruction data
pub fn build_token_transfer_checked_instruction(
    source_account_idx: u16,
    dest_account_idx: u16,
    mint_account_idx: u16,
    amount: u64,
    decimals: u8,
    ticker: &[u8],
) -> Result<Vec<u8>> {
    if ticker.len() > TOKEN_TICKER_MAX_LEN {
        return Err(anyhow::anyhow!("Ticker must be 8 bytes or less"));
    }

    // 17 fixed bytes, then the ticker bytes
    let mut instruction_data = Vec::with_capacity(17 + TOKEN_TICKER_MAX_LEN);

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_TRANSFER_CHECKED);

    // source_account_index (u16)
    instruction_data.extend_from_slice(&source_account_idx.to_le_bytes());

    // dest_account_index (u16)
    instruction_data.extend_from_slice(&dest_account_idx.to_le_bytes());

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // amount (u64)
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    // decimals (u8)
    instruction_data.push(decimals);

    // ticker_len (u8)
    instruction_data.push(ticker.len() as u8);

    // ticker_bytes (8 bytes, zero padded)
    let mut ticker_bytes = [0u8; TOKEN_TICKER_MAX_LEN];
    ticker_bytes[..ticker.len()].copy_from_slice(ticker);
    instruction_data.extend_from_slice(&ticker_bytes);

    Ok(instruction_data)
}

/// Build token MintTo instruction data
pub fn build_token_mint_to_instruction(
    mint_account_idx: u16,
    dest_account_idx: u16,
    authority_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_MINT_TO);

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // dest_account_index (u16)
    instruction_data.extend_from_slice(&dest_account_idx.to_le_bytes());

    // authority_index (u16)
    instruction_data.extend_from_slice(&authority_idx.to_le_bytes());

    // amount (u64)
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build token Burn instruction data
pub fn build_token_burn_instruction(
    token_account_idx: u16,
    mint_account_idx: u16,
    authority_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_BURN);

    // token_account_index (u16)
    instruction_data.extend_from_slice(&token_account_idx.to_le_bytes());

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // authority_index (u16)
    instruction_data.extend_from_slice(&authority_idx.to_le_bytes());

    // amount (u64)
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build token FreezeAccount instruction data
pub fn build_token_freeze_account_instruction(
    token_account_idx: u16,
    mint_account_idx: u16,
    authority_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_FREEZE_ACCOUNT);

    // token_account_index (u16)
    instruction_data.extend_from_slice(&token_account_idx.to_le_bytes());

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // authority_index (u16)
    instruction_data.extend_from_slice(&authority_idx.to_le_bytes());

    Ok(instruction_data)
}

/// Build token ThawAccount instruction data
pub fn build_token_thaw_account_instruction(
    token_account_idx: u16,
    mint_account_idx: u16,
    authority_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_THAW_ACCOUNT);

    // token_account_index (u16)
    instruction_data.extend_from_slice(&token_account_idx.to_le_bytes());

    // mint_account_index (u16)
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());

    // authority_index (u16)
    instruction_data.extend_from_slice(&authority_idx.to_le_bytes());

    Ok(instruction_data)
}

/// Build token CloseAccount instruction data
pub fn build_token_close_account_instruction(
    token_account_idx: u16,
    destination_idx: u16,
    authority_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Instruction tag
    instruction_data.push(TOKEN_INSTRUCTION_CLOSE_ACCOUNT);

    // token_account_index (u16)
    instruction_data.extend_from_slice(&token_account_idx.to_le_bytes());

    // destination_index (u16)
    instruction_data.extend_from_slice(&destination_idx.to_le_bytes());

    // authority_index (u16)
    instruction_data.extend_from_slice(&authority_idx.to_le_bytes());

    Ok(instruction_data)
}

fn build_wthru_initialize_mint_instruction(
    token_program_idx: u16,
    mint_account_idx: u16,
    vault_account_idx: u16,
    decimals: u8,
    mint_seed: [u8; 32],
    mint_proof: Vec<u8>,
    vault_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let mint_proof_len =
        u64::try_from(mint_proof.len()).map_err(|_| anyhow::anyhow!("mint proof too large"))?;
    let vault_proof_len =
        u64::try_from(vault_proof.len()).map_err(|_| anyhow::anyhow!("vault proof too large"))?;

    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_WTHRU_INSTRUCTION_INITIALIZE_MINT.to_le_bytes());
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&vault_account_idx.to_le_bytes());
    instruction_data.push(decimals);
    instruction_data.extend_from_slice(&mint_seed);
    instruction_data.extend_from_slice(&mint_proof_len.to_le_bytes());
    instruction_data.extend_from_slice(&vault_proof_len.to_le_bytes());
    instruction_data.extend_from_slice(&mint_proof);
    instruction_data.extend_from_slice(&vault_proof);

    Ok(instruction_data)
}

fn build_wthru_deposit_instruction(
    token_program_idx: u16,
    vault_account_idx: u16,
    mint_account_idx: u16,
    dest_account_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_WTHRU_INSTRUCTION_DEPOSIT.to_le_bytes());
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&vault_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&dest_account_idx.to_le_bytes());

    Ok(instruction_data)
}

fn build_wthru_withdraw_instruction(
    token_program_idx: u16,
    vault_account_idx: u16,
    mint_account_idx: u16,
    wthru_token_account_idx: u16,
    owner_account_idx: u16,
    recipient_account_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_WTHRU_INSTRUCTION_WITHDRAW.to_le_bytes());
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&vault_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&wthru_token_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&owner_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&recipient_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build BP CreateAccount (disc 0) instruction data.
///
/// Wire layout = u32 discriminant || tn_bp_create_account_args (packed, 164 B)
/// || bond_proof || ta_proof || eoa_proof.  The args struct field order mirrors
/// tn_block_producer_program.h:146-161 exactly.
#[allow(clippy::too_many_arguments)]
fn build_bp_create_account_instruction(
    token_program_idx: u16,
    bond_account_idx: u16,
    bond_ta_idx: u16,
    mint_account_idx: u16,
    signer_eoa_idx: u16,
    create_signer_eoa: bool,
    signer_pubkey: &[u8; 32],
    bond_authority: &[u8; 32],
    signer_eoa_signature: &[u8; 64],
    bond_proof: &[u8],
    ta_proof: &[u8],
    eoa_proof: &[u8],
) -> Result<Vec<u8>> {
    let bond_proof_size =
        u64::try_from(bond_proof.len()).map_err(|_| anyhow::anyhow!("bond proof too large"))?;
    let ta_proof_size =
        u64::try_from(ta_proof.len()).map_err(|_| anyhow::anyhow!("ta proof too large"))?;
    let eoa_proof_size =
        u64::try_from(eoa_proof.len()).map_err(|_| anyhow::anyhow!("eoa proof too large"))?;

    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_BP_INSTRUCTION_CREATE_ACCOUNT.to_le_bytes());
    /* tn_bp_create_account_args (packed) */
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&bond_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&bond_ta_idx.to_le_bytes());
    instruction_data.extend_from_slice(&mint_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&signer_eoa_idx.to_le_bytes());
    instruction_data.push(if create_signer_eoa { 1u8 } else { 0u8 }); // create_signer_eoa
    instruction_data.push(0u8); // reserved (must be 0)
    instruction_data.extend_from_slice(signer_pubkey);
    instruction_data.extend_from_slice(bond_authority);
    instruction_data.extend_from_slice(signer_eoa_signature);
    instruction_data.extend_from_slice(&bond_proof_size.to_le_bytes());
    instruction_data.extend_from_slice(&ta_proof_size.to_le_bytes());
    instruction_data.extend_from_slice(&eoa_proof_size.to_le_bytes());
    /* trailing proofs */
    instruction_data.extend_from_slice(bond_proof);
    instruction_data.extend_from_slice(ta_proof);
    instruction_data.extend_from_slice(eoa_proof);

    Ok(instruction_data)
}

/// Build faucet Deposit instruction data
fn build_faucet_deposit_instruction(
    faucet_account_idx: u16,
    depositor_account_idx: u16,
    eoa_program_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Discriminant: TN_FAUCET_INSTRUCTION_DEPOSIT = 0 (u32, 4 bytes little-endian)
    instruction_data.extend_from_slice(&0u32.to_le_bytes());

    // tn_faucet_deposit_args_t structure:
    // - faucet_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&faucet_account_idx.to_le_bytes());

    // - depositor_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&depositor_account_idx.to_le_bytes());

    // - eoa_program_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&eoa_program_idx.to_le_bytes());

    // - amount (u64, 8 bytes little-endian)
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build faucet Withdraw instruction data
fn build_faucet_withdraw_instruction(
    faucet_account_idx: u16,
    recipient_account_idx: u16,
    amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Discriminant: TN_FAUCET_INSTRUCTION_WITHDRAW = 1 (u32, 4 bytes little-endian)
    instruction_data.extend_from_slice(&1u32.to_le_bytes());

    // tn_faucet_withdraw_args_t structure:
    // - faucet_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&faucet_account_idx.to_le_bytes());

    // - recipient_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&recipient_account_idx.to_le_bytes());

    // - amount (u64, 8 bytes little-endian)
    instruction_data.extend_from_slice(&amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build consensus validator ACTIVATE instruction data.
/// Matches tn_consensus_validator_activate_args_t structure.
fn build_activate_instruction(
    attestor_table_idx: u64,
    token_program_idx: u16,
    source_token_account_idx: u16,
    converted_vault_idx: u16,
    identity_idx: u16,
    bls_pk: [u8; 96],
    bls_pop: [u8; 192],
    claim_authority: [u8; 32],
    token_amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    /* Discriminant: TN_CONSENSUS_VALIDATOR_INSTRUCTION_ACTIVATE = 1 (u32, 4 bytes LE) */
    instruction_data.extend_from_slice(&1u32.to_le_bytes());

    /* tn_consensus_validator_activate_args_t structure (packed): */
    /* - attestor_table_idx (u64, 8 bytes LE) */
    instruction_data.extend_from_slice(&attestor_table_idx.to_le_bytes());

    /* - token_program_idx (u16, 2 bytes LE) */
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());

    /* - source_token_account_idx (u16, 2 bytes LE) */
    instruction_data.extend_from_slice(&source_token_account_idx.to_le_bytes());

    /* - converted_vault_idx (u16, 2 bytes LE) */
    instruction_data.extend_from_slice(&converted_vault_idx.to_le_bytes());

    /* - identity_idx (u16, 2 bytes LE) */
    instruction_data.extend_from_slice(&identity_idx.to_le_bytes());

    /* - bls_pk (96 bytes, tn_bls_pubkey_t / blst_p1_affine) */
    instruction_data.extend_from_slice(&bls_pk);

    /* - bls_pop (192 bytes, tn_bls_signature_t / blst_p2_affine) */
    instruction_data.extend_from_slice(&bls_pop);

    /* - claim_authority (32 bytes, pubkey) */
    instruction_data.extend_from_slice(&claim_authority);

    /* - token_amount (u64, 8 bytes LE) */
    instruction_data.extend_from_slice(&token_amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build consensus validator DEACTIVATE instruction data.
/// Matches tn_consensus_validator_deactivate_args_t structure.
fn build_deactivate_instruction(
    attestor_table_idx: u64,
    token_program_idx: u16,
    unclaimed_vault_idx: u16,
    dest_token_account_idx: u16,
    identity_idx: u16,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    instruction_data.extend_from_slice(&2u32.to_le_bytes());
    instruction_data.extend_from_slice(&attestor_table_idx.to_le_bytes());
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&unclaimed_vault_idx.to_le_bytes());
    instruction_data.extend_from_slice(&dest_token_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&identity_idx.to_le_bytes());

    Ok(instruction_data)
}

/// Build consensus validator CONVERT_TOKENS instruction data.
/// Matches tn_consensus_validator_convert_args_t structure.
fn build_convert_tokens_instruction(
    attestor_table_idx: u64,
    token_program_idx: u16,
    source_token_account_idx: u16,
    converted_vault_idx: u16,
    identity_idx: u16,
    token_amount: u64,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    instruction_data.extend_from_slice(&3u32.to_le_bytes());
    instruction_data.extend_from_slice(&attestor_table_idx.to_le_bytes());
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&source_token_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&converted_vault_idx.to_le_bytes());
    instruction_data.extend_from_slice(&identity_idx.to_le_bytes());
    instruction_data.extend_from_slice(&token_amount.to_le_bytes());

    Ok(instruction_data)
}

/// Build consensus validator CLAIM instruction data.
/// Matches tn_consensus_validator_claim_args_t structure.
fn build_claim_instruction(
    attestor_table_idx: u64,
    token_program_idx: u16,
    unclaimed_vault_idx: u16,
    dest_token_account_idx: u16,
    claim_authority_idx: u16,
    subject_attestor: TnPubkey,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    instruction_data.extend_from_slice(&4u32.to_le_bytes());
    instruction_data.extend_from_slice(&attestor_table_idx.to_le_bytes());
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    instruction_data.extend_from_slice(&unclaimed_vault_idx.to_le_bytes());
    instruction_data.extend_from_slice(&dest_token_account_idx.to_le_bytes());
    instruction_data.extend_from_slice(&claim_authority_idx.to_le_bytes());
    instruction_data.extend_from_slice(&subject_attestor);

    Ok(instruction_data)
}

/// Build consensus validator SET_CLAIM_AUTH instruction data.
/// Matches tn_consensus_validator_set_claim_auth_args_t structure.
fn build_set_claim_authority_instruction(
    attestor_table_idx: u64,
    current_claim_auth_idx: u16,
    subject_attestor: TnPubkey,
    new_claim_authority: TnPubkey,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    instruction_data.extend_from_slice(&5u32.to_le_bytes());
    instruction_data.extend_from_slice(&attestor_table_idx.to_le_bytes());
    instruction_data.extend_from_slice(&current_claim_auth_idx.to_le_bytes());
    instruction_data.extend_from_slice(&subject_attestor);
    instruction_data.extend_from_slice(&new_claim_authority);

    Ok(instruction_data)
}

/* ---------------- consensus validator manager ---------------- */

/// Consensus validator manager instruction discriminants
/// (TN_CONSENSUS_VALIDATOR_INSTRUCTION_*; 7 is reserved for UPDATE_ID).
pub const CV_INSTRUCTION_INIT_VALIDATOR_MANAGER: u32 = 8;
pub const CV_INSTRUCTION_SET_VALIDATOR_MANAGER: u32 = 9;
pub const CV_INSTRUCTION_SET_SELF_SERVICE: u32 = 10;
pub const CV_INSTRUCTION_MANAGER_ACTIVATE: u32 = 11;
pub const CV_INSTRUCTION_MANAGER_DEACTIVATE: u32 = 12;
pub const CV_INSTRUCTION_SET_PARAMS: u32 = 13;
pub const CV_INSTRUCTION_MANAGER_SET_WEIGHT: u32 = 14;

/// The attestor table's staking parameters, in SetParams order
/// (tn_consensus_validator_set_params_args_t after attestor_table_idx).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct CvStakeParams {
    pub stake_units_per_weight: u64,
    pub min_stake: u64,
    pub max_decay_bps: u64,
    pub idle_gap_decay_bps: u64,
    pub max_idle_gap_decay_bps: u64,
    pub attestor_decay_fraction_bps: u64,
}

fn cv_instruction(discriminant: u32, attestor_table_idx: u64, capacity: usize) -> Vec<u8> {
    let mut data = Vec::with_capacity(4 + 8 + capacity);
    data.extend_from_slice(&discriminant.to_le_bytes());
    data.extend_from_slice(&attestor_table_idx.to_le_bytes());
    data
}

/// InitValidatorManager (tn_consensus_validator_init_manager_args_t): the
/// program's application authority installs the first validator manager.
pub fn build_cv_init_validator_manager_instruction(
    attestor_table_idx: u64,
    program_meta_idx: u16,
    validator_manager: TnPubkey,
) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_INIT_VALIDATOR_MANAGER, attestor_table_idx, 34);
    data.extend_from_slice(&program_meta_idx.to_le_bytes());
    data.extend_from_slice(&validator_manager);
    data
}

/// SetValidatorManager (tn_consensus_validator_set_manager_args_t).
pub fn build_cv_set_validator_manager_instruction(attestor_table_idx: u64, validator_manager: TnPubkey) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_SET_VALIDATOR_MANAGER, attestor_table_idx, 32);
    data.extend_from_slice(&validator_manager);
    data
}

/// SetSelfService (tn_consensus_validator_set_self_service_args_t).
pub fn build_cv_set_self_service_instruction(attestor_table_idx: u64, enabled: bool) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_SET_SELF_SERVICE, attestor_table_idx, 1);
    data.push(u8::from(enabled));
    data
}

/// ManagerActivate (tn_consensus_validator_manager_activate_args_t). bls_pop
/// signs the compressed key followed by identity (bls_activation_key).
pub fn build_cv_manager_activate_instruction(
    attestor_table_idx: u64,
    identity: TnPubkey,
    bls_pk: [u8; 96],
    bls_pop: [u8; 192],
    claim_authority: TnPubkey,
    weight: u64,
) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_MANAGER_ACTIVATE, attestor_table_idx, 360);
    data.extend_from_slice(&identity);
    data.extend_from_slice(&bls_pk);
    data.extend_from_slice(&bls_pop);
    data.extend_from_slice(&claim_authority);
    data.extend_from_slice(&weight.to_le_bytes());
    data
}

/// ManagerDeactivate (tn_consensus_validator_manager_deactivate_args_t).
pub fn build_cv_manager_deactivate_instruction(attestor_table_idx: u64, identity: TnPubkey) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_MANAGER_DEACTIVATE, attestor_table_idx, 32);
    data.extend_from_slice(&identity);
    data
}

/// SetParams (tn_consensus_validator_set_params_args_t).
pub fn build_cv_set_params_instruction(attestor_table_idx: u64, params: &CvStakeParams) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_SET_PARAMS, attestor_table_idx, 48);
    for value in [
        params.stake_units_per_weight,
        params.min_stake,
        params.max_decay_bps,
        params.idle_gap_decay_bps,
        params.max_idle_gap_decay_bps,
        params.attestor_decay_fraction_bps,
    ] {
        data.extend_from_slice(&value.to_le_bytes());
    }
    data
}

/// ManagerSetWeight (tn_consensus_validator_manager_set_weight_args_t).
pub fn build_cv_manager_set_weight_instruction(attestor_table_idx: u64, identity: TnPubkey, weight: u64) -> Vec<u8> {
    let mut data = cv_instruction(CV_INSTRUCTION_MANAGER_SET_WEIGHT, attestor_table_idx, 40);
    data.extend_from_slice(&identity);
    data.extend_from_slice(&weight.to_le_bytes());
    data
}

/// The compute units a consensus validator manager instruction needs when
/// a Multisig executes it, or None when the Multisig's default execute
/// budget is enough. `build_cv_manager_with_accounts` requests the same
/// budget for the instruction sent directly (and the CV default for the
/// None ones), so both paths read this one table:
/// - ManagerActivate verifies a BLS proof of possession, which alone costs
///   over 500M units (test_consensus_validator_program checks this for the
///   same check in Activate).
/// - ManagerDeactivate and ManagerSetWeight finalize the slot, which pays
///   out every expiring pending block across the seats, and then post a
///   weight update, so their cost grows with the table.
/// - The other manager instructions only read and write the table header.
pub fn cv_manager_compute_units(instruction: &[u8]) -> Option<u32> {
    let discriminant = u32::from_le_bytes(instruction.get(..4)?.try_into().ok()?);
    match discriminant {
        CV_INSTRUCTION_MANAGER_ACTIVATE => Some(CONSENSUS_VALIDATOR_PROOF_COMPUTE_UNITS),
        CV_INSTRUCTION_MANAGER_DEACTIVATE | CV_INSTRUCTION_MANAGER_SET_WEIGHT => {
            Some(CONSENSUS_VALIDATOR_COMPUTE_UNITS)
        }
        _ => None,
    }
}

impl TransactionBuilder {
    /// A consensus validator manager transaction: the attestor table
    /// (writable) and, for InitValidatorManager, the program's metadata
    /// account (read-only). `encode` gets the table's index and the
    /// metadata's. The fee payer is the authority (the manager, or the
    /// application authority for InitValidatorManager). The compute budget
    /// is `cv_manager_compute_units` of the encoded instruction (the one a
    /// Multisig execute gets), else the CV default.
    pub fn build_cv_manager_with_accounts(
        fee_payer: TnPubkey,
        accounts: ConsensusValidatorAccounts,
        program_meta: Option<TnPubkey>,
        encode: impl FnOnce(u64, Option<u16>) -> Vec<u8>,
        fee: u64,
        nonce: u64,
        start_slot: u64,
    ) -> Result<Transaction> {
        let tx = build_consensus_validator_tx(fee_payer, accounts.program, fee, nonce, start_slot);
        let mut tx_accounts = vec![(accounts.attestor_table, true)];
        if let Some(meta) = program_meta {
            tx_accounts.push((meta, false));
        }
        let (mut tx, indices) = add_sorted_accounts(tx, &tx_accounts);
        let data = encode(indices[0] as u64, program_meta.map(|_| indices[1]));
        if let Some(units) = cv_manager_compute_units(&data) {
            tx = tx.with_compute_units(units);
        }
        Ok(tx.with_instructions(data))
    }
}

#[cfg(test)]
mod cv_manager_instruction_tests {
    use super::*;

    /* Sizes are 4 (discriminant) + sizeof the packed args struct in
       tn_consensus_validator_program.h. */
    #[test]
    fn manager_instructions_match_the_c_args() {
        let key = [7u8; 32];
        let init = build_cv_init_validator_manager_instruction(2, 3, key);
        assert_eq!(init.len(), 4 + 42);
        assert_eq!(&init[..4], &8u32.to_le_bytes());
        assert_eq!(&init[4..12], &2u64.to_le_bytes());
        assert_eq!(&init[12..14], &3u16.to_le_bytes());
        assert_eq!(&init[14..], &key);
        assert_eq!(build_cv_set_validator_manager_instruction(2, key).len(), 4 + 40);
        assert_eq!(
            build_cv_set_self_service_instruction(2, false),
            [&10u32.to_le_bytes()[..], &2u64.to_le_bytes()[..], &[0u8][..]].concat()
        );
        assert_eq!(build_cv_set_self_service_instruction(2, true)[12], 1);
        let activate = build_cv_manager_activate_instruction(2, key, [1; 96], [2; 192], [3; 32], 100);
        assert_eq!(activate.len(), 4 + 368);
        assert_eq!(&activate[activate.len() - 8..], &100u64.to_le_bytes());
        assert_eq!(build_cv_manager_deactivate_instruction(2, key).len(), 4 + 40);
        let params = CvStakeParams {
            stake_units_per_weight: 1,
            min_stake: 2,
            max_decay_bps: 3,
            idle_gap_decay_bps: 4,
            max_idle_gap_decay_bps: 5,
            attestor_decay_fraction_bps: 6,
        };
        let set_params = build_cv_set_params_instruction(2, &params);
        assert_eq!(set_params.len(), 4 + 56);
        for (i, value) in (1u64..=6).enumerate() {
            assert_eq!(&set_params[12 + 8 * i..20 + 8 * i], &value.to_le_bytes());
        }
        let set_weight = build_cv_manager_set_weight_instruction(2, key, 300);
        assert_eq!(set_weight.len(), 4 + 48);
        assert_eq!(&set_weight[..4], &14u32.to_le_bytes());
    }

    #[test]
    fn manager_transaction_indexes_the_table_and_metadata() {
        let accounts = ConsensusValidatorAccounts::default();
        let meta = [9u8; 32];
        let mut seen = None;
        TransactionBuilder::build_cv_manager_with_accounts(
            [1u8; 32],
            accounts,
            Some(meta),
            |table, meta_idx| {
                seen = Some((table, meta_idx));
                build_cv_init_validator_manager_instruction(table, meta_idx.unwrap(), [5u8; 32])
            },
            0,
            0,
            0,
        )
        .unwrap();
        /* The table is the only writable account (2); the metadata is the
           only read-only one (3). */
        assert_eq!(seen, Some((2, Some(3))));
    }

    /* Each manager instruction's budget, sent directly and through a
       Multisig execute.  The direct transaction reads the budget from the
       instruction it encodes, so a ManagerActivate can't go out with the
       500M default.  The Multisig hint equals the direct budget wherever
       the instruction needs more than the execute default. */
    #[test]
    fn manager_compute_units_match_the_direct_transaction() {
        let key = [7u8; 32];
        let params = CvStakeParams {
            stake_units_per_weight: 1,
            min_stake: 1,
            max_decay_bps: 0,
            idle_gap_decay_bps: 0,
            max_idle_gap_decay_bps: 0,
            attestor_decay_fraction_bps: 0,
        };
        /* (instruction, the Multisig execute hint, the direct request) */
        let cases: [(Vec<u8>, Option<u32>, u32); 7] = [
            (
                build_cv_manager_activate_instruction(2, key, [1; 96], [2; 192], [3; 32], 100),
                Some(1_000_000_000),
                1_000_000_000,
            ),
            (build_cv_manager_deactivate_instruction(2, key), Some(500_000_000), 500_000_000),
            (build_cv_manager_set_weight_instruction(2, key, 300), Some(500_000_000), 500_000_000),
            (build_cv_init_validator_manager_instruction(2, 3, key), None, 500_000_000),
            (build_cv_set_validator_manager_instruction(2, key), None, 500_000_000),
            (build_cv_set_self_service_instruction(2, true), None, 500_000_000),
            (build_cv_set_params_instruction(2, &params), None, 500_000_000),
        ];
        for (data, hint, direct_units) in cases {
            let discriminant = data[0];
            assert_eq!(cv_manager_compute_units(&data), hint, "discriminant {}", discriminant);
            let encoded = data.clone();
            let direct = TransactionBuilder::build_cv_manager_with_accounts(
                [1u8; 32],
                ConsensusValidatorAccounts::default(),
                None,
                move |_, _| encoded,
                0,
                0,
                0,
            )
            .unwrap();
            assert_eq!(direct.req_compute_units, direct_units, "discriminant {}", discriminant);
            assert_eq!(direct.instructions.as_deref(), Some(&data[..]), "discriminant {}", discriminant);
        }

        assert_eq!(cv_manager_compute_units(&[]), None);
        assert_eq!(cv_manager_compute_units(&CV_INSTRUCTION_MANAGER_ACTIVATE.to_le_bytes()[..3]), None);
        /* Activate (1) is top level only: a nested call reverts at once. */
        assert_eq!(cv_manager_compute_units(&1u32.to_le_bytes()), None);
    }
}

#[repr(C, packed)]
struct NameServiceInitializeRootArgs {
    registrar_account_idx: u16,
    authority_account_idx: u16,
    root_name: [u8; TN_NAME_SERVICE_MAX_DOMAIN_LENGTH],
    root_name_length: u32,
}

#[repr(C, packed)]
struct NameServiceRegisterSubdomainArgs {
    domain_account_idx: u16,
    parent_account_idx: u16,
    owner_account_idx: u16,
    authority_account_idx: u16,
    name: [u8; TN_NAME_SERVICE_MAX_DOMAIN_LENGTH],
    name_length: u32,
}

#[repr(C, packed)]
struct NameServiceAppendRecordArgs {
    domain_account_idx: u16,
    owner_account_idx: u16,
    key_length: u32,
    key: [u8; TN_NAME_SERVICE_MAX_KEY_LENGTH],
    value_length: u32,
    value: [u8; TN_NAME_SERVICE_MAX_VALUE_LENGTH],
}

#[repr(C, packed)]
struct NameServiceDeleteRecordArgs {
    domain_account_idx: u16,
    owner_account_idx: u16,
    key_length: u32,
    key: [u8; TN_NAME_SERVICE_MAX_KEY_LENGTH],
}

#[repr(C, packed)]
struct NameServiceUnregisterSubdomainArgs {
    domain_account_idx: u16,
    owner_account_idx: u16,
}

/// Build name service InitializeRoot instruction data
fn build_name_service_initialize_root_instruction(
    registrar_account_idx: u16,
    authority_account_idx: u16,
    root_name: &str,
    state_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let root_name_bytes = root_name.as_bytes();
    if root_name_bytes.is_empty() || root_name_bytes.len() > TN_NAME_SERVICE_MAX_DOMAIN_LENGTH {
        return Err(anyhow::anyhow!(
            "Root name length must be between 1 and {}",
            TN_NAME_SERVICE_MAX_DOMAIN_LENGTH
        ));
    }

    let mut args = NameServiceInitializeRootArgs {
        registrar_account_idx,
        authority_account_idx,
        root_name: [0u8; TN_NAME_SERVICE_MAX_DOMAIN_LENGTH],
        root_name_length: root_name_bytes.len() as u32,
    };
    args.root_name[..root_name_bytes.len()].copy_from_slice(root_name_bytes);

    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_NAME_SERVICE_INSTRUCTION_INITIALIZE_ROOT.to_le_bytes());

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<NameServiceInitializeRootArgs>(),
        )
    };
    instruction_data.extend_from_slice(args_bytes);

    instruction_data.extend_from_slice(&TN_NAME_SERVICE_PROOF_INLINE.to_le_bytes());
    instruction_data.extend_from_slice(&state_proof);

    Ok(instruction_data)
}

/// Build name service RegisterSubdomain instruction data
fn build_name_service_register_subdomain_instruction(
    domain_account_idx: u16,
    parent_account_idx: u16,
    owner_account_idx: u16,
    authority_account_idx: u16,
    domain_name: &str,
    state_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let domain_bytes = domain_name.as_bytes();
    if domain_bytes.is_empty() || domain_bytes.len() > TN_NAME_SERVICE_MAX_DOMAIN_LENGTH {
        return Err(anyhow::anyhow!(
            "Domain name length must be between 1 and {}",
            TN_NAME_SERVICE_MAX_DOMAIN_LENGTH
        ));
    }

    let mut args = NameServiceRegisterSubdomainArgs {
        domain_account_idx,
        parent_account_idx,
        owner_account_idx,
        authority_account_idx,
        name: [0u8; TN_NAME_SERVICE_MAX_DOMAIN_LENGTH],
        name_length: domain_bytes.len() as u32,
    };
    args.name[..domain_bytes.len()].copy_from_slice(domain_bytes);

    let mut instruction_data = Vec::new();
    instruction_data
        .extend_from_slice(&TN_NAME_SERVICE_INSTRUCTION_REGISTER_SUBDOMAIN.to_le_bytes());

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<NameServiceRegisterSubdomainArgs>(),
        )
    };
    instruction_data.extend_from_slice(args_bytes);

    instruction_data.extend_from_slice(&TN_NAME_SERVICE_PROOF_INLINE.to_le_bytes());
    instruction_data.extend_from_slice(&state_proof);

    Ok(instruction_data)
}

/// Build name service AppendRecord instruction data
fn build_name_service_append_record_instruction(
    domain_account_idx: u16,
    owner_account_idx: u16,
    key: &[u8],
    value: &[u8],
) -> Result<Vec<u8>> {
    if key.is_empty() || key.len() > TN_NAME_SERVICE_MAX_KEY_LENGTH {
        return Err(anyhow::anyhow!(
            "Key length must be between 1 and {} bytes",
            TN_NAME_SERVICE_MAX_KEY_LENGTH
        ));
    }
    if value.len() > TN_NAME_SERVICE_MAX_VALUE_LENGTH {
        return Err(anyhow::anyhow!(
            "Value length must be <= {} bytes",
            TN_NAME_SERVICE_MAX_VALUE_LENGTH
        ));
    }

    let mut args = NameServiceAppendRecordArgs {
        domain_account_idx,
        owner_account_idx,
        key_length: key.len() as u32,
        key: [0u8; TN_NAME_SERVICE_MAX_KEY_LENGTH],
        value_length: value.len() as u32,
        value: [0u8; TN_NAME_SERVICE_MAX_VALUE_LENGTH],
    };
    args.key[..key.len()].copy_from_slice(key);
    args.value[..value.len()].copy_from_slice(value);

    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_NAME_SERVICE_INSTRUCTION_APPEND_RECORD.to_le_bytes());

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<NameServiceAppendRecordArgs>(),
        )
    };
    instruction_data.extend_from_slice(args_bytes);

    Ok(instruction_data)
}

/// Build name service DeleteRecord instruction data
fn build_name_service_delete_record_instruction(
    domain_account_idx: u16,
    owner_account_idx: u16,
    key: &[u8],
) -> Result<Vec<u8>> {
    if key.is_empty() || key.len() > TN_NAME_SERVICE_MAX_KEY_LENGTH {
        return Err(anyhow::anyhow!(
            "Key length must be between 1 and {} bytes",
            TN_NAME_SERVICE_MAX_KEY_LENGTH
        ));
    }

    let mut args = NameServiceDeleteRecordArgs {
        domain_account_idx,
        owner_account_idx,
        key_length: key.len() as u32,
        key: [0u8; TN_NAME_SERVICE_MAX_KEY_LENGTH],
    };
    args.key[..key.len()].copy_from_slice(key);

    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_NAME_SERVICE_INSTRUCTION_DELETE_RECORD.to_le_bytes());

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<NameServiceDeleteRecordArgs>(),
        )
    };
    instruction_data.extend_from_slice(args_bytes);

    Ok(instruction_data)
}

/// Build name service UnregisterSubdomain instruction data
fn build_name_service_unregister_subdomain_instruction(
    domain_account_idx: u16,
    owner_account_idx: u16,
) -> Result<Vec<u8>> {
    let args = NameServiceUnregisterSubdomainArgs {
        domain_account_idx,
        owner_account_idx,
    };

    let mut instruction_data = Vec::new();
    instruction_data.extend_from_slice(&TN_NAME_SERVICE_INSTRUCTION_UNREGISTER.to_le_bytes());

    let args_bytes = unsafe {
        std::slice::from_raw_parts(
            &args as *const _ as *const u8,
            std::mem::size_of::<NameServiceUnregisterSubdomainArgs>(),
        )
    };
    instruction_data.extend_from_slice(args_bytes);

    Ok(instruction_data)
}

/// Build thru registrar InitializeRegistry instruction data
fn build_thru_registrar_initialize_registry_instruction(
    config_account_idx: u16,
    name_service_program_idx: u16,
    root_registrar_account_idx: u16,
    treasurer_account_idx: u16,
    token_mint_account_idx: u16,
    token_program_idx: u16,
    root_domain_name: &str,
    price_per_year: u64,
    config_proof: Vec<u8>,
    registrar_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Discriminant: TN_THRU_REGISTRAR_INSTRUCTION_INITIALIZE_REGISTRY = 0 (u32, 4 bytes little-endian)
    instruction_data
        .extend_from_slice(&TN_THRU_REGISTRAR_INSTRUCTION_INITIALIZE_REGISTRY.to_le_bytes());

    // tn_thru_registrar_initialize_registry_args_t structure:
    // - config_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&config_account_idx.to_le_bytes());
    // - name_service_program_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&name_service_program_idx.to_le_bytes());
    // - root_registrar_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&root_registrar_account_idx.to_le_bytes());
    // - treasurer_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&treasurer_account_idx.to_le_bytes());
    // - token_mint_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_mint_account_idx.to_le_bytes());
    // - token_program_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    // - root_domain_name (64 bytes, padded with zeros)
    let domain_bytes = root_domain_name.as_bytes();
    if domain_bytes.len() > 64 {
        return Err(anyhow::anyhow!(
            "Root domain name must be 64 characters or less"
        ));
    }
    let mut domain_padded = [0u8; 64];
    domain_padded[..domain_bytes.len()].copy_from_slice(domain_bytes);
    instruction_data.extend_from_slice(&domain_padded);
    // - root_domain_name_length (u32, 4 bytes little-endian)
    instruction_data.extend_from_slice(&(domain_bytes.len() as u32).to_le_bytes());
    // - price_per_year (u64, 8 bytes little-endian)
    instruction_data.extend_from_slice(&price_per_year.to_le_bytes());

    // Variable-length proofs follow:
    // - config_proof (variable length)
    instruction_data.extend_from_slice(&config_proof);
    // - registrar_proof (variable length)
    instruction_data.extend_from_slice(&registrar_proof);

    Ok(instruction_data)
}

/// Build thru registrar PurchaseDomain instruction data
fn build_thru_registrar_purchase_domain_instruction(
    config_account_idx: u16,
    lease_account_idx: u16,
    domain_account_idx: u16,
    name_service_program_idx: u16,
    root_registrar_account_idx: u16,
    treasurer_account_idx: u16,
    payer_token_account_idx: u16,
    token_mint_account_idx: u16,
    token_program_idx: u16,
    domain_name: &str,
    years: u8,
    lease_proof: Vec<u8>,
    domain_proof: Vec<u8>,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Discriminant: TN_THRU_REGISTRAR_INSTRUCTION_PURCHASE_DOMAIN = 1 (u32, 4 bytes little-endian)
    instruction_data
        .extend_from_slice(&TN_THRU_REGISTRAR_INSTRUCTION_PURCHASE_DOMAIN.to_le_bytes());

    // tn_thru_registrar_purchase_domain_args_t structure:
    // - config_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&config_account_idx.to_le_bytes());
    // - lease_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&lease_account_idx.to_le_bytes());
    // - domain_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&domain_account_idx.to_le_bytes());
    // - name_service_program_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&name_service_program_idx.to_le_bytes());
    // - root_registrar_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&root_registrar_account_idx.to_le_bytes());
    // - treasurer_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&treasurer_account_idx.to_le_bytes());
    // - payer_token_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&payer_token_account_idx.to_le_bytes());
    // - token_mint_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_mint_account_idx.to_le_bytes());
    // - token_program_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    // - domain_name (64 bytes, padded with zeros)
    let domain_bytes = domain_name.as_bytes();
    if domain_bytes.len() > 64 {
        return Err(anyhow::anyhow!("Domain name must be 64 characters or less"));
    }
    let mut domain_padded = [0u8; 64];
    domain_padded[..domain_bytes.len()].copy_from_slice(domain_bytes);
    instruction_data.extend_from_slice(&domain_padded);
    // - domain_name_length (u32, 4 bytes little-endian)
    instruction_data.extend_from_slice(&(domain_bytes.len() as u32).to_le_bytes());
    // - years (u8, 1 byte)
    instruction_data.push(years);

    // Variable-length proofs follow:
    // - lease_proof (variable length)
    instruction_data.extend_from_slice(&lease_proof);
    // - domain_proof (variable length)
    instruction_data.extend_from_slice(&domain_proof);

    Ok(instruction_data)
}

/// Build thru registrar RenewLease instruction data
fn build_thru_registrar_renew_lease_instruction(
    config_account_idx: u16,
    lease_account_idx: u16,
    treasurer_account_idx: u16,
    payer_token_account_idx: u16,
    token_mint_account_idx: u16,
    token_program_idx: u16,
    years: u8,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Discriminant: TN_THRU_REGISTRAR_INSTRUCTION_RENEW_LEASE = 2 (u32, 4 bytes little-endian)
    instruction_data.extend_from_slice(&TN_THRU_REGISTRAR_INSTRUCTION_RENEW_LEASE.to_le_bytes());

    // tn_thru_registrar_renew_lease_args_t structure:
    // - config_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&config_account_idx.to_le_bytes());
    // - lease_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&lease_account_idx.to_le_bytes());
    // - treasurer_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&treasurer_account_idx.to_le_bytes());
    // - payer_token_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&payer_token_account_idx.to_le_bytes());
    // - token_mint_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_mint_account_idx.to_le_bytes());
    // - token_program_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    // - years (u8, 1 byte)
    instruction_data.push(years);

    Ok(instruction_data)
}

/// Build thru registrar ClaimExpiredDomain instruction data
fn build_thru_registrar_claim_expired_domain_instruction(
    config_account_idx: u16,
    lease_account_idx: u16,
    treasurer_account_idx: u16,
    payer_token_account_idx: u16,
    token_mint_account_idx: u16,
    token_program_idx: u16,
    years: u8,
) -> Result<Vec<u8>> {
    let mut instruction_data = Vec::new();

    // Discriminant: TN_THRU_REGISTRAR_INSTRUCTION_CLAIM_EXPIRED_DOMAIN = 3 (u32, 4 bytes little-endian)
    instruction_data
        .extend_from_slice(&TN_THRU_REGISTRAR_INSTRUCTION_CLAIM_EXPIRED_DOMAIN.to_le_bytes());

    // tn_thru_registrar_claim_expired_domain_args_t structure:
    // - config_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&config_account_idx.to_le_bytes());
    // - lease_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&lease_account_idx.to_le_bytes());
    // - treasurer_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&treasurer_account_idx.to_le_bytes());
    // - payer_token_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&payer_token_account_idx.to_le_bytes());
    // - token_mint_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_mint_account_idx.to_le_bytes());
    // - token_program_account_idx (u16, 2 bytes little-endian)
    instruction_data.extend_from_slice(&token_program_idx.to_le_bytes());
    // - years (u8, 1 byte)
    instruction_data.push(years);

    Ok(instruction_data)
}

#[cfg(test)]
mod srcbuf_digest_wire_tests {
    use super::*;

    const DIGEST: [u8; 32] = [0xA5; 32];

    #[test]
    fn manager_create_commits_digest_after_srcbuf_size() {
        let seed = b"seed";
        let d = build_manager_create_instruction(
            MANAGER_INSTRUCTION_CREATE_EPHEMERAL,
            2,
            3,
            4,
            0,
            0x0102_0304,
            0x1000,
            DIGEST,
            seed,
            None,
        )
        .unwrap();
        assert_eq!(std::mem::size_of::<ManagerCreateArgs>(), 53);
        assert_eq!(d.len(), 53 + seed.len());
        assert_eq!(&d[7..11], &0x0102_0304u32.to_le_bytes());
        assert_eq!(&d[11..15], &0x1000u32.to_le_bytes());
        assert_eq!(&d[15..47], &DIGEST);
        assert_eq!(&d[47..49], &0u16.to_le_bytes());
        assert_eq!(&d[49..53], &(seed.len() as u32).to_le_bytes());
        assert_eq!(&d[53..], seed);
    }

    #[test]
    fn manager_upgrade_commits_digest() {
        let d = build_manager_upgrade_instruction(2, 3, 4, 8, 6664, DIGEST).unwrap();
        assert_eq!(d.len(), 47);
        assert_eq!(d[0], MANAGER_INSTRUCTION_UPGRADE);
        assert_eq!(&d[5..7], &4u16.to_le_bytes());
        assert_eq!(&d[11..15], &6664u32.to_le_bytes());
        assert_eq!(&d[15..47], &DIGEST);
    }

    #[test]
    fn abi_official_create_and_upgrade_commit_digest() {
        let c = build_abi_manager_create_abi_official_instruction(
            ABI_MANAGER_INSTRUCTION_CREATE_ABI_OFFICIAL_EPHEMERAL,
            2,
            3,
            4,
            5,
            0,
            77,
            DIGEST,
            9,
            None,
        )
        .unwrap();
        let u = build_abi_manager_upgrade_abi_official_instruction(2, 3, 4, 5, 0, 77, DIGEST, 9)
            .unwrap();
        for d in [&c, &u] {
            assert_eq!(d.len(), 51);
            assert_eq!(&d[13..17], &77u32.to_le_bytes());
            assert_eq!(&d[17..49], &DIGEST);
            assert_eq!(&d[49..51], &9u16.to_le_bytes());
        }
        assert_eq!(c[0], ABI_MANAGER_INSTRUCTION_CREATE_ABI_OFFICIAL_EPHEMERAL);
        assert_eq!(u[0], ABI_MANAGER_INSTRUCTION_UPGRADE_ABI_OFFICIAL);
    }

    #[test]
    fn abi_external_create_and_upgrade_commit_digest() {
        let c = build_abi_manager_create_abi_external_instruction(
            ABI_MANAGER_INSTRUCTION_CREATE_ABI_EXTERNAL_EPHEMERAL,
            2,
            4,
            5,
            0,
            77,
            DIGEST,
            9,
            None,
        )
        .unwrap();
        let u =
            build_abi_manager_upgrade_abi_external_instruction(2, 4, 5, 0, 77, DIGEST, 9).unwrap();
        assert_eq!(std::mem::size_of::<AbiManagerCreateAbiExternalArgs>(), 48);
        assert_eq!(std::mem::size_of::<AbiManagerUpgradeAbiExternalArgs>(), 48);
        for d in [&c, &u] {
            assert_eq!(d.len(), 49);
            assert_eq!(&d[11..15], &77u32.to_le_bytes());
            assert_eq!(&d[15..47], &DIGEST);
            assert_eq!(&d[47..49], &9u16.to_le_bytes());
        }
        assert_eq!(c[0], ABI_MANAGER_INSTRUCTION_CREATE_ABI_EXTERNAL_EPHEMERAL);
        assert_eq!(u[0], ABI_MANAGER_INSTRUCTION_UPGRADE_ABI_EXTERNAL);
    }
}
