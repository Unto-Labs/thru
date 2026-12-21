import type {
  ThruSigningContext,
  ThruSigningSession,
  ThruSigningSessionCreateOptions,
  ThruSigningSessionRenewOptions,
  ThruTransactionIntent,
} from "./types";

export interface IThruChain {
  /** Indicates whether the wallet has approved a Thru connection. */
  readonly connected: boolean;

  /**
   * Initiate a Thru connection flow. Resolves with the connected address once
   * the user has approved the request.
   */
  connect(): Promise<{ publicKey: string }>;

  disconnect(): Promise<void>;

  /**
   * Return the current embedded signing contract for Thru transactions.
   *
   * The selected account is the managed wallet account shown to the user.
   * The fee payer / signer can differ when the wallet routes transactions
   * through a wallet-local fee payer.
   */
  getSigningContext(): Promise<ThruSigningContext>;

  /**
   * Sign a wallet-managed transaction intent and return canonical raw
   * transaction bytes encoded as base64. The wallet owns fee payer choice,
   * account ordering, headers, nonces, and final wire layout.
   *
   * Aborting `options.signal` withdraws the request: the wallet closes its
   * sheet and the promise rejects with USER_REJECTED, as when the user closes
   * it. An already aborted signal rejects without asking the wallet. A wallet
   * that predates `wallet:cancel-request` ignores a later abort and keeps its
   * sheet up, so an app that must stop waiting at once races the signal.
   */
  signTransaction(
    transaction: ThruTransactionIntent,
    options?: { signal?: AbortSignal },
  ): Promise<string>;

  /**
   * Create a temporary wallet-owned signing session. The SDK stores the
   * returned descriptor in app-local storage; the wallet stores the private key.
   */
  createSigningSession(
    options: ThruSigningSessionCreateOptions,
  ): Promise<ThruSigningSession>;

  /**
   * Renew a signing session non-interactively, including its on-chain update.
   * The current session authorizes the replacement, so the wallet caps the
   * renewed session at the current session's expiry and the on-chain 24-hour
   * renewal limit; read `expiresAt` from the result. A longer session needs
   * `createSigningSession`.
   */
  renewSession(
    options: ThruSigningSessionRenewOptions,
  ): Promise<ThruSigningSession>;

  /** Return a locally known signing session by id. */
  getSigningSession(id: string): Promise<ThruSigningSession | null>;

  /** Return locally known signing sessions for this SDK app scope only. */
  getSigningSessions(): Promise<ThruSigningSession[]>;

  /** Return the longest-lived active session for a wallet account. */
  getActiveSigningSession(walletAddress?: string): Promise<ThruSigningSession | null>;

  /** Delete a locally known session and ask the wallet to delete its key. */
  revokeSigningSession(id: string): Promise<void>;
}
