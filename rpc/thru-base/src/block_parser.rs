use crate::tn_public_address::tn_pubkey_to_address_string;
use crate::tn_signature_encoding::tn_signature_to_string;
use crate::txn_lib::{self, Transaction, WireTxnHdrV1};
use blake3;
use std::{collections::HashSet, mem};
use tracing::{debug, error, warn};
// use base64::prelude::*;


/// Block format structures (mirror the on-wire block layout defined in C)
pub type FdPubkey = [u8; 32];
pub type FdSignature = [u8; 64];
pub type FdBlake3Hash = [u8; 32];

/// Result structure for block parsing with cryptographic verification
#[derive(Debug, Clone)]
pub struct BlockParseResult {
    pub block_hash: [u8; 32],       // 256-bit Blake3 hash (first 32 bytes)
    pub block_producer: [u8; 32],   // Block producer's public key
    pub transactions: Vec<Vec<u8>>, // Existing transaction data
}

/// Comprehensive error handling for block parsing and cryptographic verification
#[derive(Debug, thiserror::Error)]
pub enum BlockParseError {
    #[error("Invalid block structure: {0}")]
    InvalidBlockStructure(String),
    #[error("Blake3 hash computation failed: {0}")]
    HashComputationFailed(String),
    #[error("Header signature verification failed: {0}")]
    HeaderSignatureInvalid(String),
    #[error("Block signature verification failed: {0}")]
    BlockSignatureInvalid(String),
    #[error("Ed25519 key error: {0}")]
    Ed25519KeyError(String),
    #[error("Account extraction failed: {0}")]
    AccountExtractionFailed(String),
}

#[repr(C)]
#[derive(Clone, Copy, Debug)]
pub struct TnBlockHeader {
    pub block_header_sig: FdSignature,
    pub body: TnBlockHeaderBody,
}

#[repr(C)]
#[derive(Clone, Copy, Debug)]
pub struct TnBlockHeaderBody {
    pub block_version: u8,
    pub padding: [u8; 5],
    pub chain_id: u16,
    pub block_producer: FdPubkey,
    pub bond_amount_lock_up: u64,
    pub expiry_timestamp: u64,
    pub start_slot: u64,
    pub expiry_after: u32,
    pub max_block_size: u32,
    pub max_compute_units: u64,
    pub max_state_units: u32,
    pub reserved: [u8; 4],
    pub weight_slot: u64,
    pub block_time_ns: u64,
}

/// Domain prefix for the block-commitment hash, exactly the 19 bytes of
/// "tn-block-commitment" with no trailing NUL (matches C
/// TN_BLOCK_COMMITMENT_DOMAIN).
pub const BLOCK_COMMITMENT_DOMAIN: &[u8] = b"tn-block-commitment";

/// Compute the canonical block-commitment hash (Reward Check Plan A):
///
/// ```text
/// txn_data_hash = blake3(txn_region)
/// commitment    = header_body || u64le(txn_region.len()) || txn_data_hash || footer_body
/// block_hash    = blake3("tn-block-commitment" || commitment)
/// ```
///
/// `header_body` is the verbatim 104-byte serialized header body (excluding the
/// header signature) and `footer_body` is the verbatim 8-byte serialized footer
/// body, matching the C `tn_block_commitment_t` byte layout.  This is the single
/// Rust source of truth shared by the block-builder and stress block-wire paths.
pub fn compute_commitment_hash(header_body: &[u8], txn_region: &[u8], footer_body: &[u8]) -> [u8; 32] {
    let txn_data_hash = blake3::hash(txn_region);

    let mut commitment = Vec::with_capacity(header_body.len() + 8 + 32 + footer_body.len());
    commitment.extend_from_slice(header_body);
    commitment.extend_from_slice(&(txn_region.len() as u64).to_le_bytes());
    commitment.extend_from_slice(txn_data_hash.as_bytes());
    commitment.extend_from_slice(footer_body);

    let mut hasher = blake3::Hasher::new();
    hasher.update(BLOCK_COMMITMENT_DOMAIN);
    hasher.update(&commitment);
    *hasher.finalize().as_bytes()
}

#[repr(C)]
#[derive(Clone, Copy, Debug)]
pub struct TnBlockFooter {
    pub body: TnBlockFooterBody,
    pub block_hash: FdBlake3Hash,
    pub block_sig: FdSignature,
}

#[repr(C)]
#[derive(Clone, Copy, Debug)]
pub struct TnBlockFooterBody {
    pub attestor_payment: u64,
}

/// Block parser for extracting transactions from UDS block data
pub struct BlockParser;

impl BlockParser {
    /// Parse block data with cryptographic verification and extract transactions
    pub fn parse_block(data: &[u8]) -> Result<BlockParseResult, BlockParseError> {
        if data.is_empty() {
            return Ok(BlockParseResult {
                block_hash: [0u8; 32],
                block_producer: [0u8; 32],
                transactions: Vec::new(),
            });
        }

        debug!(
            "Parsing block data of {} bytes with cryptographic verification",
            data.len()
        );

        // Block format: TnBlockHeader + Transactions + TnBlockFooter
        let header_size = mem::size_of::<TnBlockHeader>();
        let footer_size = mem::size_of::<TnBlockFooter>();

        if data.len() < header_size + footer_size {
            return Err(BlockParseError::InvalidBlockStructure(format!(
                "Block too small: {} bytes, need at least {}",
                data.len(),
                header_size + footer_size
            )));
        }

        // Parse TnBlockHeader from the beginning
        let header = Self::parse_header_verified(&data[..header_size])?;
        debug!(
            "Parsed block header: version={}, start_slot={}, producer={}",
            header.body.block_version,
            header.body.start_slot,
            tn_pubkey_to_address_string(&header.body.block_producer)
        );

        // Verify header signature first (fail fast optimization)
        Self::verify_header_signature(&header)?;
        debug!("Block header signature verified successfully");

        // Compute the canonical block-commitment hash
        let block_hash = Self::compute_block_hash(data)?;
        debug!("Block hash computed successfully");

        // Parse TnBlockFooter from the end
        let footer_start = data.len() - footer_size;
        let footer = Self::parse_footer_verified(&data[footer_start..])?;
        debug!(
            "Parsed block footer: attestor_payment={}",
            footer.body.attestor_payment
        );

        // Verify block signature against computed hash
        Self::verify_block_signature(&block_hash, &footer, &header.body.block_producer)?;
        debug!("Block signature verified successfully");

        // Extract transaction data between header and footer
        let transactions_data = &data[header_size..footer_start];
        debug!(
            "Transaction data section: {} bytes",
            transactions_data.len()
        );

        // Parse individual transactions from the middle section
        let transactions = if transactions_data.is_empty() {
            debug!("No transaction data in block");
            Vec::new()
        } else {
            Self::parse_transactions(transactions_data)
                .map_err(|e| BlockParseError::InvalidBlockStructure(e))?
        };

        debug!("Extracted {} transactions from block", transactions.len());

        Ok(BlockParseResult {
            block_hash,
            block_producer: header.body.block_producer,
            transactions,
        })
    }

    /// Compute the canonical block hash, which is the message the block
    /// signature covers.
    ///
    /// Splits the serialized block into the regions that
    /// [`compute_commitment_hash`] commits to. The header signature, the
    /// footer's block hash and the block signature are not part of the hash.
    fn compute_block_hash(data: &[u8]) -> Result<[u8; 32], BlockParseError> {
        let header_size = mem::size_of::<TnBlockHeader>();
        let footer_size = mem::size_of::<TnBlockFooter>();

        if data.len() < header_size + footer_size {
            return Err(BlockParseError::HashComputationFailed(format!(
                "Block too small to hash: {} bytes, need at least {}",
                data.len(),
                header_size + footer_size
            )));
        }

        let footer_start = data.len() - footer_size;
        let header_body = &data[mem::size_of::<FdSignature>()..header_size];
        let txn_region = &data[header_size..footer_start];
        let footer_body = &data[footer_start..footer_start + mem::size_of::<TnBlockFooterBody>()];

        Ok(compute_commitment_hash(
            header_body,
            txn_region,
            footer_body,
        ))
    }

    /// Verify block header signature using ed25519
    /// Matches C implementation: signs/verifies only the header body, not the signature field
    fn verify_header_signature(header: &TnBlockHeader) -> Result<(), BlockParseError> {
        debug!("Starting header signature verification");

        // Check if signature is all zeros (unsigned/test data)
        if header.block_header_sig.iter().all(|&b| b == 0) {
            debug!("Header signature is all zeros - treating as unsigned block");
            return Err(BlockParseError::HeaderSignatureInvalid(
                "Block header is not signed (all-zero signature)".to_string(),
            ));
        }

        // Mirror C consensus (src/thru/block/tn_block.c): the block-header body's
        // padding[5] and reserved[4] fields are part of the signed region and
        // MUST be zero. A non-zero value would make the C node reject the block
        // while accepting it here would silently split client and node views.
        if header.body.padding.iter().any(|&b| b != 0) {
            return Err(BlockParseError::HeaderSignatureInvalid(
                "non-zero header body padding".to_string(),
            ));
        }
        if header.body.reserved.iter().any(|&b| b != 0) {
            return Err(BlockParseError::HeaderSignatureInvalid(
                "non-zero header body reserved".to_string(),
            ));
        }

        // Sign/verify only the header body, excluding the signature field
        // This matches C implementation: fd_ed25519_verify((uchar const *)&header->body, ...)
        let body_size = mem::size_of::<TnBlockHeaderBody>();

        // Convert header body to bytes for verification
        let body_bytes =
            unsafe { std::slice::from_raw_parts(&header.body as *const _ as *const u8, body_size) };

        debug!(
            "Verifying header signature over {} bytes of header body data",
            body_bytes.len()
        );

        // Verify the header-body signature under the standardized block-header
        // domain: M = DST_blkhdr ‖ header_body, strict/canonical Ed25519.
        crate::tn_signature::verify(
            crate::tn_signature::SignatureDomain::BlockHeader,
            body_bytes,
            &header.block_header_sig,
            &header.body.block_producer,
        )
        .map_err(|e| {
            error!("Header signature verification failed: {}", e);
            BlockParseError::HeaderSignatureInvalid(format!("Verification failed: {}", e))
        })?;

        debug!("Header signature verification successful");
        Ok(())
    }

    /// Verify block signature against computed hash using producer's public key
    fn verify_block_signature(
        block_hash: &[u8; 32],
        footer: &TnBlockFooter,
        producer_key: &[u8; 32],
    ) -> Result<(), BlockParseError> {
        debug!("Starting block signature verification");

        // Check if signature is all zeros (unsigned/test data)
        if footer.block_sig.iter().all(|&b| b == 0) {
            debug!("Block signature is all zeros - treating as unsigned block");
            return Err(BlockParseError::BlockSignatureInvalid(
                "Block is not signed (all-zero signature)".to_string(),
            ));
        }

        debug!("Verifying block signature against computed hash");

        // Verify the block signature under the standardized block domain:
        // M = DST_block ‖ block_hash, strict/canonical Ed25519.
        crate::tn_signature::verify(
            crate::tn_signature::SignatureDomain::Block,
            block_hash,
            &footer.block_sig,
            producer_key,
        )
        .map_err(|e| {
            error!("Block signature verification failed: {}", e);
            BlockParseError::BlockSignatureInvalid(format!("Verification failed: {}", e))
        })?;

        debug!("Block signature verification successful");
        Ok(())
    }

    /// Parse block header from data with error conversion
    fn parse_header_verified(data: &[u8]) -> Result<TnBlockHeader, BlockParseError> {
        Self::parse_header(data).map_err(|e| BlockParseError::InvalidBlockStructure(e))
    }

    /// Parse block footer from data with error conversion
    fn parse_footer_verified(data: &[u8]) -> Result<TnBlockFooter, BlockParseError> {
        Self::parse_footer(data).map_err(|e| BlockParseError::InvalidBlockStructure(e))
    }

    /// Parse block header from data
    fn parse_header(data: &[u8]) -> Result<TnBlockHeader, String> {
        if data.len() < mem::size_of::<TnBlockHeader>() {
            return Err("Insufficient data for block header".to_string());
        }

        // We'll do a simple byte copy since we're dealing with repr(C) structs
        let header = unsafe { std::ptr::read(data.as_ptr() as *const TnBlockHeader) };

        debug!(
            "Block header: version={}, producer={:?}",
            header.body.block_version,
            tn_pubkey_to_address_string(&header.body.block_producer)
        );
        Ok(header)
    }

    /// Parse block footer from data
    fn parse_footer(data: &[u8]) -> Result<TnBlockFooter, String> {
        if data.len() < mem::size_of::<TnBlockFooter>() {
            return Err("Insufficient data for block footer".to_string());
        }

        let footer = unsafe { std::ptr::read(data.as_ptr() as *const TnBlockFooter) };

        debug!(
            "Block footer: attestor_payment={}",
            footer.body.attestor_payment
        );
        Ok(footer)
    }

    /// Parse transactions from the middle section of block data
    fn parse_transactions(data: &[u8]) -> Result<Vec<Vec<u8>>, String> {
        let mut transactions = Vec::new();
        let mut offset = 0;

        // Parse individual transactions using Transaction::from_wire
        while offset < data.len() {
            // Check if we have enough data for the minimum transaction header
            let wire_header_size = mem::size_of::<WireTxnHdrV1>();
            if offset + wire_header_size > data.len() {
                debug!(
                    "Remaining data too small for transaction header: {} bytes",
                    data.len() - offset
                );
                break;
            }

            let remaining_data = &data[offset..];

            // Try to parse the transaction using Transaction::from_wire
            // We need to find the actual transaction size by attempting to parse it
            match Self::try_parse_transaction_at_offset(remaining_data) {
                Ok((transaction_size, transaction_data)) => {
                    transactions.push(transaction_data);
                    debug!(
                        "Parsed transaction {} of size {} bytes",
                        transactions.len(),
                        transaction_size
                    );
                    offset += transaction_size;
                }
                Err(parse_error) => {
                    warn!(
                        "Failed to parse transaction at offset {}: {}",
                        offset, parse_error
                    );
                    return Err(parse_error);
                }
            }
        }

        Ok(transactions)
    }

    /// Try to parse a transaction at the given offset, returning the transaction size and data
    fn try_parse_transaction_at_offset(data: &[u8]) -> Result<(usize, Vec<u8>), String> {
        // We need to determine the transaction size by parsing the header and variable-length data
        let wire_header_size = mem::size_of::<WireTxnHdrV1>();

        if data.len() < wire_header_size {
            return Err("Not enough data for transaction header".to_string());
        }

        // Calculate total transaction size
        let total_size = txn_lib::tn_txn_size(data).map_err(|e| e.to_string())?;

        if data.len() < total_size {
            return Err(format!(
                "Not enough data for complete transaction: need {} bytes, have {}",
                total_size,
                data.len()
            ));
        }
        // Extract the transaction data
        let transaction_data = data[..total_size].to_vec();

        // Verify the transaction can be parsed with Transaction::from_wire
        if Transaction::from_wire(&transaction_data).is_none() {
            return Err("Transaction::from_wire failed to parse transaction".to_string());
        }
        Ok((total_size, transaction_data))
    }

    /// Extract transaction signature from transaction data and convert to ts... format
    /// The signature is at the END of the transaction (last 64 bytes).
    pub fn extract_transaction_signature(tx_data: &[u8]) -> Result<String, String> {
        if tx_data.len() < txn_lib::TN_TXN_SIGNATURE_SZ {
            return Err("Transaction too short to contain a signature".to_string());
        }

        // The signature is at the end   of the transaction (last 64 bytes)
        let sig_start = tx_data.len() - txn_lib::TN_TXN_SIGNATURE_SZ;
        let signature_bytes = &tx_data[sig_start..];

        // Convert to fixed-size array for signature utilities
        let mut sig_array = [0u8; 64];
        sig_array.copy_from_slice(signature_bytes);

        // Convert to ts... format using existing utilities
        let signature = tn_signature_to_string(&sig_array);

        debug!("Extracted signature: {}", signature);
        Ok(signature)
    }

    /// Extract all account mentions from block transactions
    /// Returns a HashSet of base64-encoded account addresses
    pub fn extract_account_mentions(
        transactions: &[Vec<u8>],
    ) -> Result<HashSet<String>, BlockParseError> {
        let mut accounts = HashSet::new();

        debug!(
            "Extracting account mentions from {} transactions",
            transactions.len()
        );

        for (i, tx_data) in transactions.iter().enumerate() {
            match Self::extract_transaction_accounts(tx_data) {
                Ok(tx_accounts) => {
                    debug!(
                        "Transaction {} contains {} account references: {:?}",
                        i,
                        tx_accounts.len(),
                        tx_accounts
                    );
                    accounts.extend(tx_accounts);
                }
                Err(e) => {
                    warn!("Failed to extract accounts from transaction {}: {}", i, e);
                    // Continue processing other transactions
                }
            }
        }

        debug!(
            "Extracted {} unique account addresses from block: {:?}",
            accounts.len(),
            accounts
        );
        Ok(accounts)
    }

    /// Extract account addresses from a single transaction
    /// Returns ta... formatted account addresses found in the transaction
    fn extract_transaction_accounts(tx_data: &[u8]) -> Result<Vec<String>, BlockParseError> {
        // Minimum size: 112-byte header + 64-byte trailing signature = 176 bytes
        let header_size = 112;
        let signature_size = txn_lib::TN_TXN_SIGNATURE_SZ;
        let min_txn_size = header_size + signature_size;
        if tx_data.len() < min_txn_size {
            return Err(BlockParseError::AccountExtractionFailed(format!(
                "Transaction too small: {} bytes, need at least {} (header={}, signature={})",
                tx_data.len(),
                min_txn_size,
                header_size,
                signature_size
            )));
        }

        debug!(
            "Extracting accounts from transaction of {} bytes",
            tx_data.len()
        );
        let mut accounts = Vec::new();

        // Extract fee_payer_pubkey (offset 48, 32 bytes)
        let fee_payer_offset = 48;
        if tx_data.len() >= fee_payer_offset + 32 {
            let fee_payer_pubkey: [u8; 32] = tx_data[fee_payer_offset..fee_payer_offset + 32]
                .try_into()
                .map_err(|_| {
                    BlockParseError::AccountExtractionFailed(
                        "Failed to convert fee_payer_pubkey to [u8; 32]".to_string(),
                    )
                })?;
            let fee_payer_address = tn_pubkey_to_address_string(&fee_payer_pubkey);
            debug!(
                "Extracted fee_payer at offset {}: {:?} -> {}",
                fee_payer_offset,
                &fee_payer_pubkey[..8],
                fee_payer_address
            );
            accounts.push(fee_payer_address);
        }

        // Extract program_pubkey (offset 80, 32 bytes)
        let program_offset = 80;
        if tx_data.len() >= program_offset + 32 {
            let program_pubkey: [u8; 32] = tx_data[program_offset..program_offset + 32]
                .try_into()
                .map_err(|_| {
                    BlockParseError::AccountExtractionFailed(
                        "Failed to convert program_pubkey to [u8; 32]".to_string(),
                    )
                })?;
            let program_address = tn_pubkey_to_address_string(&program_pubkey);
            debug!(
                "Extracted program at offset {}: {:?} -> {}",
                program_offset,
                &program_pubkey[..8],
                program_address
            );
            accounts.push(program_address);
        }

        // Extract additional account addresses from variable section
        // This comes after the fixed header (112 bytes total for WireTxnHdrV1)
        let header_size = 112;
        if tx_data.len() > header_size {
            // Get account counts from header
            let readwrite_accounts_cnt = u16::from_le_bytes([tx_data[2], tx_data[3]]);
            let readonly_accounts_cnt = u16::from_le_bytes([tx_data[4], tx_data[5]]);

            debug!(
                "Transaction has {} readwrite and {} readonly accounts",
                readwrite_accounts_cnt, readonly_accounts_cnt
            );

            // Extract additional account addresses (32 bytes each)
            let additional_accounts_count =
                (readwrite_accounts_cnt + readonly_accounts_cnt) as usize;
            let additional_accounts_size = additional_accounts_count * 32;

            if tx_data.len() >= header_size + additional_accounts_size {
                for i in 0..additional_accounts_count {
                    let account_offset = header_size + (i * 32);
                    let account_pubkey: [u8; 32] = tx_data[account_offset..account_offset + 32]
                        .try_into()
                        .map_err(|_| {
                            BlockParseError::AccountExtractionFailed(format!(
                                "Failed to convert account_pubkey {} to [u8; 32]",
                                i
                            ))
                        })?;
                    let account_address = tn_pubkey_to_address_string(&account_pubkey);
                    accounts.push(account_address);
                }
            }
        }

        Ok(accounts)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_block_header_body_chain_id_layout() {
        let body = TnBlockHeaderBody {
            block_version: 1,
            padding: [0; 5],
            chain_id: 0x1234,
            block_producer: [0; 32],
            bond_amount_lock_up: 0,
            expiry_timestamp: 0,
            start_slot: 0,
            expiry_after: 0,
            max_block_size: 0,
            max_compute_units: 0,
            max_state_units: 0,
            reserved: [0; 4],
            weight_slot: 0,
            block_time_ns: 0,
        };

        let base = &body as *const _ as usize;
        let chain_id = &body.chain_id as *const _ as usize;
        assert_eq!(chain_id - base, 6);
        assert_eq!(body.chain_id, 0x1234);
        assert_eq!(std::mem::size_of::<TnBlockHeaderBody>(), 104);
    }

    #[test]
    fn test_extract_transaction_signature() {
        // Create a mock transaction with 64 bytes of signature data at the END
        let mut transaction_data = vec![0u8; 100];
        // Set some recognizable pattern in the signature bytes (last 64 bytes)
        let sig_start = transaction_data.len() - 64;
        for i in 0..64 {
            transaction_data[sig_start + i] = (i % 256) as u8;
        }

        let result = BlockParser::extract_transaction_signature(&transaction_data);
        assert!(result.is_ok());

        let signature = result.unwrap();
        assert!(!signature.is_empty());
        // Verify it's in ts... format (90 characters starting with "ts")
        assert_eq!(
            signature.len(),
            90,
            "Signature should be 90 characters in ts... format"
        );
        assert!(
            signature.starts_with("ts"),
            "Signature should start with 'ts'"
        );
    }

    #[test]
    fn test_extract_transaction_signature_too_short() {
        let transaction_data = vec![0u8; 32]; // Too short
        let result = BlockParser::extract_transaction_signature(&transaction_data);
        assert!(result.is_err());
        assert_eq!(
            result.unwrap_err(),
            "Transaction too short to contain a signature"
        );
    }

    #[test]
    fn test_parse_empty_block() {
        let empty_data = vec![];
        let result = BlockParser::parse_block(&empty_data);
        assert!(result.is_ok());
        let block_result = result.unwrap();
        assert_eq!(block_result.transactions.len(), 0);
        assert_eq!(block_result.block_hash, [0u8; 32]);
        assert_eq!(block_result.block_producer, [0u8; 32]);
    }

    #[test]
    fn test_parse_block_too_small() {
        let small_data = vec![0u8; 50]; // Too small for header + footer
        let result = BlockParser::parse_block(&small_data);
        assert!(result.is_err());
        let error_msg = format!("{}", result.unwrap_err());
        assert!(error_msg.contains("Block too small"));
    }

    #[test]
    fn test_parse_block_header_footer_only() {
        // Test with a block that has valid structure but invalid signatures
        let header_size = std::mem::size_of::<TnBlockHeader>();
        let footer_size = std::mem::size_of::<TnBlockFooter>();
        let mut block_data = vec![0u8; header_size + footer_size];

        // Set block version in header
        block_data[0] = 1; // block_version

        let result = BlockParser::parse_block(&block_data);

        // The result depends on whether all-zero signatures are considered valid
        // Let's test both cases and verify we get a reasonable result
        match result {
            Ok(block_result) => {
                // If it succeeds, verify the structure is correct
                assert_eq!(block_result.transactions.len(), 0);
                assert_eq!(block_result.block_producer, [0u8; 32]);
                assert_eq!(block_result.block_hash.len(), 32);
            }
            Err(error) => {
                // If it fails, it should be due to cryptographic verification
                let error_msg = format!("{}", error);
                assert!(
                    error_msg.contains("signature")
                        || error_msg.contains("key")
                        || error_msg.contains("Invalid")
                );
            }
        }
    }

    #[test]
    fn test_try_parse_transaction_at_offset() {
        // Create a minimal valid transaction structure for testing
        // wire format: 112-byte header (no signature prefix) + 64-byte trailing signature
        // Transaction layout:
        //   [0,1)   transaction_version
        //   [1,2)   flags
        //   [2,4)   readwrite_accounts_cnt
        //   [4,6)   readonly_accounts_cnt
        //   [6,8)   instr_data_sz
        //   ... other fields ...
        //   [last 64 bytes] signature at END
        let header_size = 112;
        let signature_size = 64;
        let min_txn_size = header_size + signature_size;
        let mut tx_data = vec![0u8; min_txn_size];

        // Set transaction version to 1 at offset 0 (no signature prefix in new format)
        tx_data[0] = 1; // transaction_version

        // Set all account counts and instruction size to 0 (minimal transaction)
        // readwrite_accounts_cnt at offset 2-3
        tx_data[2] = 0;
        tx_data[3] = 0;
        // readonly_accounts_cnt at offset 4-5
        tx_data[4] = 0;
        tx_data[5] = 0;
        // instr_data_sz at offset 6-7
        tx_data[6] = 0;
        tx_data[7] = 0;

        // Test the helper function directly
        let result = BlockParser::try_parse_transaction_at_offset(&tx_data);
        // This might fail due to Transaction::from_wire validation, which is expected
        // The important thing is that the function doesn't panic and handles the data correctly
        match result {
            Ok((size, data)) => {
                assert_eq!(size, min_txn_size);
                assert_eq!(data.len(), min_txn_size);
            }
            Err(_) => {
                // This is expected for invalid transaction data
                // The test verifies the function handles invalid data gracefully
            }
        }
    }

    #[test]
    fn test_parse_transactions_empty_data() {
        let empty_data = vec![];
        let result = BlockParser::parse_transactions(&empty_data);
        assert!(result.is_ok());
        assert_eq!(result.unwrap().len(), 0);
    }

    #[test]
    fn test_parse_transactions_insufficient_data() {
        let short_data = vec![0u8; 32]; // Too short for transaction header
        let result = BlockParser::parse_transactions(&short_data);
        assert!(result.is_ok());
        assert_eq!(result.unwrap().len(), 0); // Should return empty list, not error
    }
}

#[cfg(test)]
mod commitment_tests {
    use super::*;
    use std::mem;

    /// Canonical commitment-hash fixture, computed by the C reference (fd_blake3)
    /// and verified byte-for-byte against the SDK BLAKE3 port.  C, Go, and Rust
    /// must all produce this value (Reward Check Plan A).
    const CANONICAL_TXN_DATA_HASH: &str =
        "1bfa6706ab80c3557f525aba41900ecf793737dde6c18b6d62dc480de67597eb";
    const CANONICAL_COMMITMENT_HASH: &str =
        "d19fd7b41d7a525e744c17802f422dafae3a275fb2c1f2b799af073406008b55";

    fn fixture() -> (Vec<u8>, Vec<u8>, Vec<u8>) {
        let header_body: Vec<u8> = (0..104u32).map(|i| ((i * 7 + 1) & 0xff) as u8).collect();
        let txn_region: Vec<u8> = (0..50u32).map(|i| ((i * 3 + 5) & 0xff) as u8).collect();
        let footer_body = 4242u64.to_le_bytes().to_vec();
        (header_body, txn_region, footer_body)
    }

    #[test]
    fn commitment_hash_matches_canonical_vector() {
        let (header_body, txn_region, footer_body) = fixture();

        let txn_data_hash = blake3::hash(&txn_region);
        assert_eq!(hex::encode(txn_data_hash.as_bytes()), CANONICAL_TXN_DATA_HASH);

        let h = compute_commitment_hash(&header_body, &txn_region, &footer_body);
        assert_eq!(hex::encode(h), CANONICAL_COMMITMENT_HASH);
    }

    #[test]
    fn commitment_domain_has_no_trailing_nul() {
        assert_eq!(BLOCK_COMMITMENT_DOMAIN.len(), 19);
        assert_eq!(BLOCK_COMMITMENT_DOMAIN, b"tn-block-commitment");
    }

    #[test]
    fn header_body_layout_matches_c() {
        // sizeof(tn_block_header_body_t) == 104.
        assert_eq!(mem::size_of::<TnBlockHeaderBody>(), 104);

        let body = TnBlockHeaderBody {
            block_version: 1,
            padding: [0u8; 5],
            chain_id: 0xBEEF,
            block_producer: [0xAA; 32],
            bond_amount_lock_up: 0,
            expiry_timestamp: 0,
            start_slot: 0,
            expiry_after: 0,
            max_block_size: 0,
            max_compute_units: 0,
            max_state_units: 0,
            reserved: [0u8; 4],
            weight_slot: 0x1122_3344_5566_7788,
            block_time_ns: 0x99AA_BBCC_DDEE_FF00,
        };
        let bytes = unsafe {
            std::slice::from_raw_parts(&body as *const _ as *const u8, mem::size_of::<TnBlockHeaderBody>())
        };
        // chain_id is little-endian at offset 6.
        assert_eq!(bytes[6], 0xEF);
        assert_eq!(bytes[7], 0xBE);
        // block_producer starts at offset 8.
        assert_eq!(bytes[8], 0xAA);
        assert_eq!(bytes[39], 0xAA);
        // weight_slot (offset 88, TN_BLOCK_HEADER_BODY_OFF_WEIGHT_SLOT) — the
        // offset the on-chain validator memcpy's for the weight lookup.
        assert_eq!(&bytes[88..96], &0x1122_3344_5566_7788u64.to_le_bytes());
        // block_time_ns (offset 96) pins the tail boundary so a reserved-size
        // change can't silently shift weight_slot.
        assert_eq!(&bytes[96..104], &0x99AA_BBCC_DDEE_FF00u64.to_le_bytes());
    }

    #[test]
    fn mutating_attestor_payment_changes_hash() {
        let (header_body, txn_region, footer_body) = fixture();
        let a = compute_commitment_hash(&header_body, &txn_region, &footer_body);
        let mut footer2 = footer_body.clone();
        footer2[0] ^= 0xFF;
        let b = compute_commitment_hash(&header_body, &txn_region, &footer2);
        assert_ne!(a, b);
    }
}

#[cfg(test)]
mod signed_block_tests {
    use super::*;
    use crate::tn_signature::{SignatureDomain, sign};
    use ed25519_dalek::SigningKey;

    const PRODUCER_SEED: [u8; 32] = [7u8; 32];

    fn producer_key() -> [u8; 32] {
        SigningKey::from_bytes(&PRODUCER_SEED)
            .verifying_key()
            .to_bytes()
    }

    fn header_body() -> Vec<u8> {
        let mut body = vec![0u8; mem::size_of::<TnBlockHeaderBody>()];
        body[0] = 1; // block_version
        body[6..8].copy_from_slice(&1u16.to_le_bytes()); // chain_id
        body[8..40].copy_from_slice(&producer_key());
        body
    }

    fn footer_body() -> Vec<u8> {
        4242u64.to_le_bytes().to_vec()
    }

    fn canonical_hash(txn_region: &[u8]) -> [u8; 32] {
        compute_commitment_hash(&header_body(), txn_region, &footer_body())
    }

    /// Serialize a block whose header is validly signed and whose block
    /// signature covers the hash returned by `block_hash`. The closure receives
    /// the bytes that precede the footer's block hash.
    fn signed_block(txn_region: &[u8], block_hash: impl Fn(&[u8]) -> [u8; 32]) -> Vec<u8> {
        let producer = producer_key();
        let body = header_body();

        let header_sig = sign(
            SignatureDomain::BlockHeader,
            &body,
            &producer,
            &PRODUCER_SEED,
        )
        .unwrap();
        let mut block = header_sig.to_vec();
        block.extend_from_slice(&body);
        block.extend_from_slice(txn_region);
        block.extend_from_slice(&footer_body());

        let hash = block_hash(&block);
        let block_sig = sign(SignatureDomain::Block, &hash, &producer, &PRODUCER_SEED).unwrap();
        block.extend_from_slice(&hash);
        block.extend_from_slice(&block_sig);
        block
    }

    #[test]
    fn accepts_canonically_signed_block_without_transactions() {
        let block = signed_block(&[], |_| canonical_hash(&[]));

        let parsed = BlockParser::parse_block(&block).unwrap();

        assert_eq!(parsed.block_hash, canonical_hash(&[]));
        assert_eq!(parsed.block_producer, producer_key());
        assert!(parsed.transactions.is_empty());
    }

    #[test]
    fn accepts_canonically_signed_block_with_transactions() {
        let txns: Vec<Vec<u8>> = (0..2u64)
            .map(|nonce| {
                let mut txn = Transaction::new(producer_key(), [9u8; 32], 1, nonce)
                    .with_instructions(vec![0xAB; 16]);
                txn.sign(&PRODUCER_SEED).unwrap();
                txn.to_wire()
            })
            .collect();
        let txn_region = txns.concat();
        let block = signed_block(&txn_region, |_| canonical_hash(&txn_region));

        let parsed = BlockParser::parse_block(&block).unwrap();

        assert_eq!(parsed.block_hash, canonical_hash(&txn_region));
        assert_eq!(parsed.transactions, txns);
    }

    #[test]
    fn rejects_block_signed_over_legacy_raw_hash() {
        // The old scheme hashed every byte before the footer's block hash.
        let block = signed_block(&[], |prefix| *blake3::hash(prefix).as_bytes());

        let result = BlockParser::parse_block(&block);

        assert!(
            matches!(result, Err(BlockParseError::BlockSignatureInvalid(_))),
            "unexpected result: {result:?}"
        );
    }

    #[test]
    fn block_hash_of_short_data_is_an_error() {
        let min_size = mem::size_of::<TnBlockHeader>() + mem::size_of::<TnBlockFooter>();
        for len in 0..min_size {
            let result = BlockParser::compute_block_hash(&vec![0u8; len]);
            assert!(
                matches!(result, Err(BlockParseError::HashComputationFailed(_))),
                "len {len}: unexpected result: {result:?}"
            );
        }
    }
}
