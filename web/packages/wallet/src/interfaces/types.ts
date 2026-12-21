import type { ThruTransactionIntent, ThruTransactionReviewPayload } from "@thru/sdk";
export type { ThruTransactionIntent, ThruTransactionReviewSimulation, ThruTransactionReviewAbiReflection, ThruTransactionReviewPayload } from "@thru/sdk";
import type { ResolvedWalletNetwork } from "../networks";
export const AddressType = {
  THRU: "thru",
} as const;

export type AddressType = (typeof AddressType)[keyof typeof AddressType];

export interface WalletAccount {
  accountType: AddressType;
  address: string;
  label: string;
}

export interface AppMetadata {
  appId: string;
  appName: string;
  /** Wallet-derived request origin. Never accepted as connection input. */
  appUrl: string;
  imageUrl?: string;
}

export interface ConnectResult {
  network?: ResolvedWalletNetwork;
  walletId?: string;
  accounts: WalletAccount[];
  selectedAccount?: WalletAccount | null;
  status?: "pending" | "completed";
  metadata?: AppMetadata;
}

export const ThruTransactionEncoding = {
  SIGNING_PAYLOAD_BASE64: "signing_payload_base64",
  RAW_TRANSACTION_BASE64: "raw_transaction_base64",
} as const;

export type ThruTransactionEncoding =
  (typeof ThruTransactionEncoding)[keyof typeof ThruTransactionEncoding];

/**
 * How the wallet signs:
 * - `managed_fee_payer`: the wallet's own fee-payer key pays, and the user's
 *   passkey (or a signing session) authorizes the wallet account.
 * - `ledger`: the user chose a Ledger hardware wallet; the Ledger key is the
 *   fee payer and signs every transaction on the device.
 *
 * Intents are the same in both modes. Treat unknown future values like
 * `managed_fee_payer`: read `feePayerPublicKey` instead of assuming it.
 */
export type ThruSigningMode = "managed_fee_payer" | "ledger";

export interface ThruSigningContext {
  network?: ResolvedWalletNetwork;
  mode: ThruSigningMode;
  selectedAccountPublicKey: string | null;
  feePayerPublicKey: string;
  signerPublicKey: string;
  acceptedInputEncodings: ThruTransactionEncoding[];
  outputEncoding: typeof ThruTransactionEncoding.RAW_TRANSACTION_BASE64;
}

export type ThruSigningSessionTimestamp = Date | number | bigint | string;

export interface ThruSigningSessionCreateOptions {
  /** Must be the connected account, which is the default. It does not select
   *  an account: the wallet refuses another one, so switch accounts first. */
  walletAddress?: string;
  durationSeconds?: number;
  expiresAt?: ThruSigningSessionTimestamp;
  review?: ThruTransactionReviewPayload;
}

export interface ThruSigningSessionRenewOptions extends Omit<
  ThruSigningSessionCreateOptions,
  "walletAddress" | "review"
> {
  walletAddress: string;
}

export interface ThruSigningSessionDescriptor {
  id: string;
  walletAddress: string;
  publicKey: string;
  authIdx: number;
  expiresAt: number;
  createdAt: number;
}

export interface ThruSigningSession extends ThruSigningSessionDescriptor {
  signTransaction(
    transaction: ThruTransactionIntent,
    options?: { signal?: AbortSignal },
  ): Promise<string>;
  revoke(): Promise<void>;
  toJSON(): ThruSigningSessionDescriptor;
}

export interface ConnectedApp {
  accountId: number;
  appId: string;
  origin: string;
  metadata: AppMetadata;
  connectedAt: number;
  updatedAt: number;
}

export interface SignMessageParams {
  message: string | Uint8Array;
  networkId: string;
}

export interface SignMessageResult {
  signature: Uint8Array;
  publicKey: string;
}
