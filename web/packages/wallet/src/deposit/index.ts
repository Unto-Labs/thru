/* DApps use the BrowserSDK/NativeSDK deposit methods; the `ForWallet` helpers
   serve the embedded wallet, where the selected account is already known. */

import { readWalletAccount, isAccountNotFound, type ArchivedAccountState } from '../internal/accounts';
import { decodeAddress } from "@thru/sdk/helpers";
import type { Thru } from "@thru/sdk/client";
import {
  buildWalletAccountContext,
  bytesToBase64,
} from "@thru/programs/wallet";
import {
  bytesToHex,
  createInitializeAccountInstruction,
  deriveTokenAccountAddress,
  formatRawAmount,
  parseTokenAccountData,
} from "@thru/programs/token";
import { BOOTSTRAP_PROGRAM_ADDRESSES } from "@thru/programs/bootstrap-addresses";
import { base64ToBytes } from "../encoding";
import { CRYPTO_DEPOSIT_SOURCES, type CryptoDepositSource } from "./sources";
import type { IThruChain, ThruTransactionReviewPayload } from "../interfaces";
import {
  DepositTarget,
  ThruNetwork,
  type BankTransfer,
  type CryptoDeposit,
  type DepositDestination,
  type DepositRequestPayload,
  type DepositResult,
  type PrepareDepositPayload,
} from "../protocol";

declare const process:
  | {
      env: {
        NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON?: string;
        NEXT_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK?: string;
        NEXT_PUBLIC_TOKEN_PROGRAM_ADDRESS?: string;
        EXPO_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON?: string;
        EXPO_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK?: string;
        EXPO_PUBLIC_TOKEN_PROGRAM_ADDRESS?: string;
      };
    }
  | undefined;

export * from "./sources";

export const DEFAULT_DEPOSIT_SYMBOL = "$";
/** The deposit token's former name, still present in older deployed config. */
export const LEGACY_DEPOSIT_SYMBOL = "CREDITS";
export const DEFAULT_DEPOSIT_DECIMALS = 6;
export const DEFAULT_DEPOSIT_TARGET = DepositTarget.UUSD;
export const UUSD_TICKER = DEFAULT_DEPOSIT_SYMBOL;
export const UUSD_DECIMALS = DEFAULT_DEPOSIT_DECIMALS;
/** @deprecated Use UUSD_TICKER. */
export const CREDITS_TICKER = UUSD_TICKER;
/** @deprecated Use UUSD_DECIMALS. */
export const CREDITS_DECIMALS = UUSD_DECIMALS;

/* Display-only name: the on-chain ticker and config target keep the legacy
   names, which deployed config may still carry. */
export function normalizeDepositSymbol(symbol: string | undefined): string {
  if (!symbol || /^(?:credits|uusd|thrusd|(?:thru|unto)\s*usd)$/i.test(symbol))
    return DEFAULT_DEPOSIT_SYMBOL;
  return symbol;
}

/** Format a display amount without changing its precision or digit grouping. */
export function formatTokenAmountLabel(amount: string, symbol: string): string {
  const displaySymbol = normalizeDepositSymbol(symbol);
  if (displaySymbol !== "$") return `${amount} ${displaySymbol}`;
  const sign = amount.match(/^(?:[<>]=?|[+-])/)?.[0] ?? "";
  return `${sign}$${amount.slice(sign.length)}`;
}

const DEFAULT_TOKEN_PROGRAM_ADDRESS = BOOTSTRAP_PROGRAM_ADDRESSES.token;
const TOKEN_ACCOUNT_DEFAULT_SEED = new Uint8Array(32);
const STATE_PROOF_TYPE_CREATING = 1;
const ACCOUNT_STATE_WAIT_TIMEOUT_MS = 90_000;
const ACCOUNT_STATE_POLL_MS = 1_000;

const TOKEN_PROGRAM_ERROR_LABELS: Record<number, string> = {
  1: "Invalid instruction data size",
  2: "Invalid instruction",
  4: "Insufficient funds",
  5: "Owner mismatch",
  6: "Authority mismatch",
  7: "Missing required signer",
  8: "Account frozen",
  9: "Account not owned by program",
  10: "Invalid mint",
  11: "Non-zero balance",
  12: "Invalid account data size",
  13: "Overflow",
  14: "Mint mismatch",
  15: "Incorrect program id",
  16: "Invalid transaction",
  17: "Invalid proof",
  18: "Invalid account",
  19: "Mint cannot freeze",
  20: "Syscall failed",
  21: "Decimals mismatch",
  22: "Ticker mismatch",
  23: "Invalid ticker",
};

const VM_ERROR_LABELS: Record<number, string> = {
  0: "Success",
  [-497]: "Fee payer activation requires a state unit",
  [-496]: "Block state budget exceeded",
  [-767]: "VM failed",
  [-766]: "Invalid program account",
  [-765]: "Program reverted",
  [-764]: "Compute units exhausted",
  [-763]: "State units exhausted",
};

export interface DepositTargetConfig {
  network: string;
  depositTarget: string;
  rpcUrl?: string;
  mintAddress: string;
  symbol: string;
  decimals: number;
  tokenProgramAddress: string;
}

export interface DepositUnifoldProjectConfig {
  projectId: string;
  publishableKey: string;
  treasuryAddress: string;
  destinationChainType: string;
  destinationChainId: string;
  destinationTokenAddress: string;
  destinationTokenSymbol: string;
}

export interface DepositProviderConfig {
  kind: string;
  enabled: boolean;
  public: Readonly<Record<string, string>>;
}

export interface DepositNetworkConfig {
  chainId?: number;
  network: string;
  /** Offer test funding without requiring developer mode on this network. */
  faucetOnly?: boolean;
  unifoldProject?: DepositUnifoldProjectConfig;
  defaultDepositTarget: string;
  depositTargets: Map<string, DepositTargetConfig>;
  providers: Map<string, DepositProviderConfig>;
}

export interface DepositAccountState {
  compression?: ArchivedAccountState;
  destination: DepositDestination;
  balanceRaw: bigint;
  balanceLabel: string;
  lastSetupSignature?: string;
}

export interface PreparedDepositSnapshot {
  walletAddress: string;
  destination: Readonly<DepositDestination>;
}

export function createPreparedDepositSnapshot(
  destination: DepositDestination,
  walletAddress: string,
): PreparedDepositSnapshot {
  return {
    walletAddress,
    destination: Object.freeze({ ...destination }),
  };
}

export function getReusablePreparedDepositDestination(
  actual: DepositDestination,
  snapshot: PreparedDepositSnapshot,
  walletAddress: string,
): DepositDestination | null {
  if (snapshot.walletAddress !== walletAddress) return null;

  return getValidatedDepositDestination(actual, snapshot.destination);
}

export function getValidatedDepositDestination(
  actual: DepositDestination,
  expected: Readonly<DepositDestination>,
): DepositDestination {
  /* Either side may come from an older wallet, so compare symbols canonically. */
  const canonical: DepositDestination = {
    ...expected,
    symbol: normalizeDepositSymbol(expected.symbol),
  };
  const supplied: DepositDestination = {
    ...actual,
    symbol: normalizeDepositSymbol(actual.symbol),
  };
  const mismatches = (
    Object.keys(canonical) as Array<keyof DepositDestination>
  ).filter((key) => supplied[key] !== canonical[key]);
  if (mismatches.length > 0) {
    throw new Error(
      `Prepared deposit destination no longer matches wallet config: ${mismatches.join(", ")}`,
    );
  }

  /* Never pass the caller-controlled object beyond validation. A property
     getter could otherwise return a different value when downstream code
     reads it after this check. */
  return canonical;
}

export type EnsureDepositAccountParams = {
  destination?: DepositDestination;
};

export type GetDepositAccountStateParams = {
  destination?: DepositDestination;
};

export type WaitForDepositParams = {
  destination: DepositDestination;
  minimumBalanceRaw: bigint;
  signature?: string;
};

export interface DepositsApi {
  prepare(
    targetOrPayload?: DepositTarget | PrepareDepositPayload,
  ): Promise<DepositDestination>;
  ensureAccount(
    params?: EnsureDepositAccountParams,
  ): Promise<DepositAccountState>;
  open(payload: DepositRequestPayload): Promise<DepositResult>;
  /** Return every deposit provider enabled by this SDK instance. */
  getProviders(): Promise<string[]>;
  /** The networks the wallet's crypto rail takes deposits from, in its
      order; empty where the active network offers no crypto rail. Pass one
      as `open({ providerId: "unifold", source })` to open the rail on it. */
  getCryptoSources(): Promise<readonly CryptoDepositSource[]>;
  getAccountState(
    params?: GetDepositAccountStateParams,
  ): Promise<DepositAccountState>;
  waitForDeposit(params: WaitForDepositParams): Promise<DepositAccountState>;
  formatAmount(amountRaw: bigint, destination: DepositDestination): string;
  /** The connected account's bank deposits and cash outs, in no order. Never
      prompts: null when the wallet could not read them without a passkey, or
      bank transfers are off, or `walletAddress` is no longer the connected account. An empty
      list once the user has signed out, so rows already shown can be dropped. */
  getBankTransfers(params: { walletAddress: string }): Promise<BankTransfer[] | null>;
  /** The connected account's crypto deposits among `ids` (Unifold execution ids, 1 to 10), newest
      first. Never prompts or signs. Null when the read fails, off the
      deposit network, or when `walletAddress` is no longer the connected account. */
  getCryptoDeposits(params: {
    walletAddress: string;
    ids: string[];
  }): Promise<CryptoDeposit[] | null>;
}

export interface DepositsApiDelegate {
  prepare: DepositsApi["prepare"];
  ensureAccount: DepositsApi["ensureAccount"];
  open: DepositsApi["open"];
  getProviders: DepositsApi["getProviders"];
  getAccountState: DepositsApi["getAccountState"];
  waitForDeposit: DepositsApi["waitForDeposit"];
  formatAmount: DepositsApi["formatAmount"];
  getBankTransfers: DepositsApi["getBankTransfers"];
  getCryptoDeposits: DepositsApi["getCryptoDeposits"];
}

/** Construct the canonical deposit surface shared by every SDK transport. */
export function createDepositsApi(delegate: DepositsApiDelegate): DepositsApi {
  return {
    prepare: delegate.prepare.bind(delegate),
    ensureAccount: delegate.ensureAccount.bind(delegate),
    open: delegate.open.bind(delegate),
    getProviders: delegate.getProviders.bind(delegate),
    getCryptoSources: async () =>
      (await delegate.getProviders()).includes("unifold") ? CRYPTO_DEPOSIT_SOURCES : [],
    getAccountState: delegate.getAccountState.bind(delegate),
    waitForDeposit: delegate.waitForDeposit.bind(delegate),
    formatAmount: delegate.formatAmount.bind(delegate),
    getBankTransfers: delegate.getBankTransfers.bind(delegate),
    getCryptoDeposits: delegate.getCryptoDeposits.bind(delegate),
  };
}

export type SignDepositTransactionPayload = {
  trailingInstructionData: string;
  stateUnits?: number;
  walletAddress: string;
  readWriteAddresses: string[];
  readOnlyAddresses: string[];
  programAddress: string;
  authIdx?: number;
  review?: ThruTransactionReviewPayload;
};

export type SignDepositTransaction = (
  payload: SignDepositTransactionPayload,
) => Promise<string>;

/* signDepositTransactionWithActiveSession keeps deposit setup on the wallet's
   existing signing-session path. getSigningSessions already returns only
   active sessions for this app scope, and the session store replaces older
   sessions for the same wallet. */
export async function signDepositTransactionWithActiveSession(
  thru: IThruChain,
  payload: SignDepositTransactionPayload,
): Promise<string> {
  const session = (await thru.getSigningSessions()).find(
    (candidate) =>
      candidate.walletAddress === payload.walletAddress &&
      Number.isInteger(candidate.authIdx) &&
      candidate.authIdx >= 0 &&
      candidate.authIdx <= 255,
  );
  return thru.signTransaction({
    walletAddress: payload.walletAddress,
    programAddress: payload.programAddress,
    instructionData: payload.trailingInstructionData,
    stateUnits: payload.stateUnits,
    readWriteAddresses: payload.readWriteAddresses,
    readOnlyAddresses: payload.readOnlyAddresses,
    review: payload.review,
    ...(session ? { signingSessionId: session.id } : {}),
  });
}

export class DepositTransactionError extends Error {
  signature: string;

  constructor(message: string, signature: string) {
    super(message);
    this.name = "DepositTransactionError";
    this.signature = signature;
    Object.setPrototypeOf(this, DepositTransactionError.prototype);
  }
}

type RawDepositTargetConfig = {
  rpc_url?: string;
  mint_address?: string;
  symbol?: string;
  decimals?: number;
  token_program_address?: string;
};

type RawNetworkConfig = Record<
  string,
  {
    chain_id?: number;
    rpc_url?: string;
    default_deposit_target?: string;
    faucet_only?: boolean;
    targets?: Record<string, RawDepositTargetConfig>;
    providers?: Record<
      string,
      {
        orders_enabled?: boolean;
        public?: Record<string, unknown>;
        settlement_network?: string;
        settlement_asset?: string;
        settlement_asset_address?: string;
        settlement_treasury?: string;
      }
    >;
  }
>;

interface DepositAccounts {
  walletAddress: string;
  mintAddress: string;
  mintAccountBytes: Uint8Array;
  tokenAccountAddress: string;
  tokenAccountBytes: Uint8Array;
  walletBytes: Uint8Array;
  destination: DepositDestination;
}

type PublicDepositEnvName =
  | "NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON"
  | "NEXT_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK"
  | "NEXT_PUBLIC_TOKEN_PROGRAM_ADDRESS"
  | "EXPO_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON"
  | "EXPO_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK"
  | "EXPO_PUBLIC_TOKEN_PROGRAM_ADDRESS";

export interface DepositRuntimeConfig {
  networkConfigJson?: string;
  defaultNetwork?: string;
}

export interface DepositConfig {
  getNetwork(network?: string): DepositNetworkConfig;
  getTarget(network?: string, depositTarget?: string): DepositTargetConfig;
}

function readPublicEnv(name: PublicDepositEnvName): string | undefined {
  if (typeof process === "undefined") return undefined;
  /* Next only inlines NEXT_PUBLIC_* values when the property access is
     statically visible to its client compiler. Keep this switch explicit: the
     wallet's embedded browser bundle must receive the same config as Node. */
  const value =
    name === "NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON"
      ? process.env.NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON
      : name === "NEXT_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK"
        ? process.env.NEXT_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK
        : name === "NEXT_PUBLIC_TOKEN_PROGRAM_ADDRESS"
          ? process.env.NEXT_PUBLIC_TOKEN_PROGRAM_ADDRESS
          : name === "EXPO_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON"
            ? process.env.EXPO_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON
            : name === "EXPO_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK"
              ? process.env.EXPO_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK
              : process.env.EXPO_PUBLIC_TOKEN_PROGRAM_ADDRESS;
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : undefined;
}

function resolveDepositConfigSource(
  runtimeConfig?: DepositRuntimeConfig,
): DepositRuntimeConfig {
  if (runtimeConfig !== undefined) return runtimeConfig;
  return {
    networkConfigJson:
      readPublicEnv("NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON") ??
      readPublicEnv("EXPO_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON"),
    defaultNetwork:
      readPublicEnv("NEXT_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK") ??
      readPublicEnv("EXPO_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK"),
  };
}

export const DEPOSIT_TOKEN_PROGRAM_ADDRESS =
  readPublicEnv("NEXT_PUBLIC_TOKEN_PROGRAM_ADDRESS") ??
  readPublicEnv("EXPO_PUBLIC_TOKEN_PROGRAM_ADDRESS") ??
  DEFAULT_TOKEN_PROGRAM_ADDRESS;
/** @deprecated Use DEPOSIT_TOKEN_PROGRAM_ADDRESS. */
export const CREDITS_TOKEN_PROGRAM_ADDRESS = DEPOSIT_TOKEN_PROGRAM_ADDRESS;

function parseDepositNetworkConfigs(
  json?: string,
): Map<string, DepositNetworkConfig> {
  const normalizedJson = json?.trim();
  if (!normalizedJson) return new Map();

  let parsed: RawNetworkConfig;
  try {
    const raw: unknown = JSON.parse(normalizedJson);
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      throw new Error("Deposit network config must be a JSON object");
    }
    parsed = raw as RawNetworkConfig;
  } catch (err) {
    if (
      err instanceof Error &&
      err.message === "Deposit network config must be a JSON object"
    ) {
      throw err;
    }
    throw new Error("Deposit network config must be valid JSON");
  }
  return new Map(
    Object.entries(parsed).map(([network, value]) => {
      if (!value.rpc_url) {
        throw new Error(
          `Deposit config for network ${network} is missing rpc_url`,
        );
      }

      const rawTargets = value.targets ?? {};
      const targetEntries = Object.entries(rawTargets);
      if (targetEntries.length === 0) {
        throw new Error(
          `Deposit config for network ${network} must contain targets`,
        );
      }

      const defaultDepositTarget =
        value.default_deposit_target || DEFAULT_DEPOSIT_TARGET;
      const depositTargets = new Map(
        targetEntries.map(([depositTarget, target]) => {
          if (!target.mint_address) {
            throw new Error(
              `Deposit config for network ${network} target ${depositTarget} is missing mint_address`,
            );
          }
          return [
            depositTarget,
            {
              network,
              depositTarget,
              rpcUrl: value.rpc_url,
              mintAddress: target.mint_address,
              symbol: normalizeDepositSymbol(target.symbol),
              decimals:
                target.decimals === undefined
                  ? DEFAULT_DEPOSIT_DECIMALS
                  : Number(target.decimals),
              tokenProgramAddress:
                target.token_program_address || DEPOSIT_TOKEN_PROGRAM_ADDRESS,
            },
          ] as const;
        }),
      );
      if (!depositTargets.has(defaultDepositTarget)) {
        throw new Error(
          `Deposit config for network ${network} default_deposit_target ${defaultDepositTarget} is missing`,
        );
      }

      const providers = new Map<string, DepositProviderConfig>();
      for (const [providerName, provider] of Object.entries(
        value.providers ?? {},
      )) {
        const publicConfig: Record<string, string> = {};
        for (const [key, publicValue] of Object.entries(
          provider.public ?? {},
        )) {
          if (typeof publicValue !== "string") {
            throw new Error(
              `Deposit config for network ${network} provider ${providerName} public.${key} must be a string`,
            );
          }
          publicConfig[key] = publicValue;
        }
        providers.set(providerName, {
          kind:
            providerName === "coinbase" ? "coinbase_headless" : providerName,
          enabled: provider.orders_enabled === true,
          public: Object.freeze(publicConfig),
        });
      }
      /* Omitting payment settings is valid only when explicitly intentional. */
      if (value.faucet_only !== undefined && typeof value.faucet_only !== "boolean") {
        throw new Error(`Deposit config for network ${network} faucet_only must be a boolean`);
      }
      if (providers.size === 0 && value.faucet_only !== true) {
        throw new Error(
          `Deposit config for network ${network} must contain providers unless faucet_only is true`,
        );
      }
      if (value.faucet_only === true && providers.size > 0) {
        throw new Error(`Faucet-only network ${network} must not configure paid providers`);
      }

      const rawUnifold = value.providers?.unifold;
      let unifoldProject: DepositUnifoldProjectConfig | undefined;
      if (rawUnifold) {
        const projectId = rawUnifold.public?.project_id;
        const publishableKey = rawUnifold.public?.publishable_key;
        const settlementNetwork = rawUnifold.settlement_network;
        if (
          typeof projectId !== "string" ||
          typeof publishableKey !== "string" ||
          !rawUnifold.settlement_treasury ||
          !settlementNetwork ||
          !rawUnifold.settlement_asset_address
        ) {
          throw new Error(
            `Deposit config for network ${network} has an invalid Unifold provider`,
          );
        }
        const separator = settlementNetwork.indexOf("-");
        unifoldProject = {
          projectId,
          publishableKey,
          treasuryAddress: rawUnifold.settlement_treasury,
          destinationChainType:
            separator > 0
              ? settlementNetwork.slice(0, separator)
              : settlementNetwork,
          destinationChainId:
            separator > 0 ? settlementNetwork.slice(separator + 1) : "mainnet",
          destinationTokenAddress: rawUnifold.settlement_asset_address,
          destinationTokenSymbol: rawUnifold.settlement_asset || "USDC",
        };
      }
      return [
        network,
        {
          network,
          faucetOnly: value.faucet_only === true,
          chainId:
            value.chain_id === undefined ? undefined : Number(value.chain_id),
          ...(unifoldProject ? { unifoldProject } : {}),
          defaultDepositTarget,
          depositTargets,
          providers,
        },
      ] as const;
    }),
  );
}

/** @deprecated Create one `DepositConfig` and reuse its lookup methods. */
export function readDepositNetworkConfigs(
  runtimeConfig?: DepositRuntimeConfig,
): Map<string, DepositNetworkConfig> {
  const source = resolveDepositConfigSource(runtimeConfig);
  return parseDepositNetworkConfigs(source.networkConfigJson);
}

/** Parse and validate deposit configuration once, then reuse its lookup API.
 *
 * Omit `runtimeConfig` to read public build-time environment variables. Passing
 * any runtime object, including `{}`, suppresses that fallback intentionally.
 */
export function createDepositConfig(
  runtimeConfig?: DepositRuntimeConfig,
): DepositConfig {
  const source = resolveDepositConfigSource(runtimeConfig);
  const configs = parseDepositNetworkConfigs(source.networkConfigJson);
  const defaultNetwork = source.defaultNetwork?.trim() || null;

  const getNetwork = (network?: string): DepositNetworkConfig => {
    const selected = network ?? defaultNetwork ?? configs.keys().next().value;
    const config = selected ? configs.get(selected) : undefined;
    if (!config) {
      throw new Error(
        "NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON is not configured for deposits",
      );
    }
    return config;
  };

  return Object.freeze({
    getNetwork,
    getTarget(network?: string, depositTarget?: string): DepositTargetConfig {
      const networkConfig = getNetwork(network);
      const selectedTarget =
        depositTarget ?? networkConfig.defaultDepositTarget;
      const config = networkConfig.depositTargets.get(selectedTarget);
      if (!config) {
        throw new Error(
          `NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON is missing target ${selectedTarget} for ${networkConfig.network}`,
        );
      }
      return config;
    },
  });
}

export function getDefaultDepositNetwork(
  runtimeConfig?: DepositRuntimeConfig,
): string | null {
  return (
    resolveDepositConfigSource(runtimeConfig).defaultNetwork?.trim() || null
  );
}

/** @deprecated Create one `DepositConfig` and call `getNetwork`. */
export function getDepositNetworkConfig(
  network?: string,
  runtimeConfig?: DepositRuntimeConfig,
): DepositNetworkConfig {
  return createDepositConfig(runtimeConfig).getNetwork(network);
}

/** @deprecated Create one `DepositConfig` and call `getTarget`. */
export function getDepositTargetConfig(
  network?: string,
  depositTarget?: string,
  runtimeConfig?: DepositRuntimeConfig,
): DepositTargetConfig {
  return createDepositConfig(runtimeConfig).getTarget(network, depositTarget);
}

export function getDepositMintAddress(): string {
  return getDepositTargetConfig().mintAddress;
}

/** @deprecated Use getDepositMintAddress. */
export function getCreditsMintAddress(): string {
  return getDepositMintAddress();
}

export function parseDepositAmount(
  input: string,
  decimals: number,
): bigint | null {
  const value = input.trim().replace(/,/g, "");
  const pattern = new RegExp(`^\\d+(?:\\.\\d{0,${decimals}})?$`);
  if (!pattern.test(value)) return null;

  const [whole = "0", fraction = ""] = value.split(".");
  const raw =
    BigInt(whole) * 10n ** BigInt(decimals) +
    BigInt(fraction.padEnd(decimals, "0"));

  return raw > 0n ? raw : null;
}

/** @deprecated Use parseDepositAmount(input, UUSD_DECIMALS). */
export function parseCreditsAmount(input: string): bigint | null {
  return parseDepositAmount(input, UUSD_DECIMALS);
}

export function formatDepositAmount(
  amountRaw: bigint,
  decimalsOrDestination: number | DepositDestination = DEFAULT_DEPOSIT_DECIMALS,
): string {
  const decimals =
    typeof decimalsOrDestination === "number"
      ? decimalsOrDestination
      : decimalsOrDestination.decimals;
  const formatted = formatRawAmount(amountRaw, decimals);
  const [whole, fraction] = formatted.split(".");
  const wholeLabel = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${wholeLabel}.${fraction}` : wholeLabel;
}

/** @deprecated Use formatDepositAmount(amountRaw, UUSD_DECIMALS). */
export function formatCreditsAmount(amountRaw: bigint): string {
  return formatDepositAmount(amountRaw, UUSD_DECIMALS);
}

export function buildDepositDestination(params: {
  thru: Thru;
  walletAddress: string;
  network?: string;
  depositTarget?: string;
  depositConfig?: DepositConfig;
  runtimeConfig?: DepositRuntimeConfig;
}): DepositDestination {
  const depositConfig =
    params.depositConfig ?? createDepositConfig(params.runtimeConfig);
  const config = depositConfig.getTarget(params.network, params.depositTarget);
  const tokenAccount = deriveDepositAccount(params.thru, params.walletAddress, {
    mintAddress: config.mintAddress,
    tokenProgramAddress: config.tokenProgramAddress,
  });
  return {
    network: normalizeNetwork(config.network),
    depositTarget: normalizeDepositTarget(config.depositTarget),
    tokenAccountAddress: tokenAccount.address,
    mintAddress: config.mintAddress,
    tokenProgramAddress: config.tokenProgramAddress,
    symbol: config.symbol,
    decimals: config.decimals,
  };
}

export function deriveDepositAccount(
  thru: Thru,
  walletAddress: string,
  destination: Pick<DepositDestination, "mintAddress" | "tokenProgramAddress">,
): { address: string; bytes: Uint8Array } {
  const { address, bytes } = deriveTokenAccountAddress(
    thru,
    walletAddress,
    destination.mintAddress,
    destination.tokenProgramAddress,
    TOKEN_ACCOUNT_DEFAULT_SEED,
  );
  return { address, bytes };
}

export async function ensureDepositAccountForWallet(params: {
  thru: Thru;
  walletAddress: string;
  signTransaction: SignDepositTransaction;
  destination: DepositDestination;
}): Promise<DepositAccountState> {
  const accounts = deriveDepositAccounts(
    params.thru,
    params.walletAddress,
    params.destination,
  );

  const [mintExists, tokenAccountExists] = await Promise.all([
    accountExists(params.thru, accounts.mintAddress),
    accountExists(params.thru, accounts.tokenAccountAddress),
  ]);

  if (!mintExists) {
    throw new Error(
      `${params.destination.symbol} mint ${accounts.mintAddress} does not exist on-chain`,
    );
  }

  let lastSetupSignature: string | undefined;
  if (!tokenAccountExists) {
    lastSetupSignature = await initializeDepositAccount(
      params.thru,
      params.signTransaction,
      accounts,
    );
  }

  const state = await waitForDepositAccountState(
    params.thru,
    params.walletAddress,
    params.destination,
  );
  return { ...state, lastSetupSignature };
}

export async function getDepositAccountStateForWallet(params: {
  thru: Thru;
  walletAddress: string;
  destination: DepositDestination;
}): Promise<DepositAccountState> {
  const accounts = deriveDepositAccounts(
    params.thru,
    params.walletAddress,
    params.destination,
  );

  try {
    return await readExistingDepositAccountState(params.thru, accounts);
  } catch (err) {
    if (isNotFoundError(err)) {
      return {
        destination: params.destination,
        balanceRaw: 0n,
        balanceLabel: formatDepositAmount(0n, params.destination),
      };
    }
    throw err;
  }
}

export async function validateDepositAccountState(params: {
  thru: Thru;
  walletAddress: string;
  destination: DepositDestination;
}): Promise<DepositAccountState> {
  const accounts = deriveDepositAccounts(
    params.thru,
    params.walletAddress,
    params.destination,
  );
  if (accounts.tokenAccountAddress !== params.destination.tokenAccountAddress) {
    throw new Error(
      `${params.destination.symbol} account does not match the selected wallet and mint`,
    );
  }
  return readExistingDepositAccountState(params.thru, accounts);
}

export async function waitForDepositAccountState(
  thru: Thru,
  walletAddress: string,
  destination: DepositDestination,
): Promise<DepositAccountState> {
  const accounts = deriveDepositAccounts(thru, walletAddress, destination);
  const startedAt = Date.now();
  let lastError: unknown = null;

  while (Date.now() - startedAt < ACCOUNT_STATE_WAIT_TIMEOUT_MS) {
    try {
      return await readExistingDepositAccountState(thru, accounts);
    } catch (err) {
      lastError = err;
      if (!isNotFoundError(err)) throw err;
    }

    await sleep(ACCOUNT_STATE_POLL_MS);
  }

  const message = lastError instanceof Error ? `: ${lastError.message}` : "";
  throw new Error(
    `${destination.symbol} account was not found after setup${message}`,
  );
}

export async function waitForDepositForWallet(params: {
  thru: Thru;
  walletAddress: string;
  destination: DepositDestination;
  minimumBalanceRaw: bigint;
  signature?: string;
  /** Stops this polling window. An in-flight account read is allowed to
      settle, but no result or later poll is accepted after cancellation. */
  signal?: AbortSignal;
  /** Best-effort observer invoked once before each balance read. */
  onAttempt?: (attemptCount: number) => void;
}): Promise<DepositAccountState> {
  throwIfAborted(params.signal);
  const accounts = deriveDepositAccounts(
    params.thru,
    params.walletAddress,
    params.destination,
  );
  const startedAt = Date.now();
  let latestState: DepositAccountState | null = null;
  let attemptCount = 0;

  while (Date.now() - startedAt < ACCOUNT_STATE_WAIT_TIMEOUT_MS) {
    throwIfAborted(params.signal);
    attemptCount += 1;
    try {
      params.onAttempt?.(attemptCount);
    } catch {
      /* Observability callbacks must never affect deposit polling. */
    }
    throwIfAborted(params.signal);
    try {
      latestState = await readExistingDepositAccountState(
        params.thru,
        accounts,
      );
      throwIfAborted(params.signal);
      if (!latestState.compression && latestState.balanceRaw >= params.minimumBalanceRaw) {
        return latestState;
      }
    } catch (err) {
      throwIfAborted(params.signal);
      if (!isNotFoundError(err)) throw err;
    }

    if (params.signature) {
      await throwIfTransactionFailed(params.thru, params.signature, "MintTo");
      throwIfAborted(params.signal);
    }

    await sleep(ACCOUNT_STATE_POLL_MS, params.signal);
  }

  throwIfAborted(params.signal);
  const latestBalance = latestState
    ? formatTokenAmountLabel(
        latestState.balanceLabel,
        params.destination.symbol,
      )
    : "unknown";
  const message =
    `Deposit confirmed off-chain, but the ${params.destination.symbol} balance did not update after ` +
    `${ACCOUNT_STATE_WAIT_TIMEOUT_MS / 1000}s. Latest balance: ${latestBalance}`;
  if (params.signature) {
    throw new DepositTransactionError(message, params.signature);
  }
  throw new Error(message);
}

function deriveDepositAccounts(
  thru: Thru,
  walletAddress: string,
  destination: DepositDestination,
): DepositAccounts {
  const walletBytes = decodeAddress(walletAddress);
  const mintAccountBytes = decodeAddress(destination.mintAddress);
  const { address: tokenAccountAddress, bytes: tokenAccountBytes } =
    deriveTokenAccountAddress(
      thru,
      walletAddress,
      destination.mintAddress,
      destination.tokenProgramAddress,
      TOKEN_ACCOUNT_DEFAULT_SEED,
    );

  return {
    walletAddress,
    mintAddress: destination.mintAddress,
    mintAccountBytes,
    tokenAccountAddress,
    tokenAccountBytes,
    walletBytes,
    destination,
  };
}

async function initializeDepositAccount(
  thru: Thru,
  signTransaction: SignDepositTransaction,
  accounts: DepositAccounts,
): Promise<string> {
  const stateProof = await getStateProof(thru, accounts.tokenAccountAddress);
  const instructionData = createInitializeAccountInstruction({
    tokenAccountBytes: accounts.tokenAccountBytes,
    mintAccountBytes: accounts.mintAccountBytes,
    ownerAccountBytes: accounts.walletBytes,
    seedBytes: TOKEN_ACCOUNT_DEFAULT_SEED,
    stateProof,
  });

  const tokenProgramBytes = decodeAddress(
    accounts.destination.tokenProgramAddress,
  );
  const context = buildWalletAccountContext({
    walletAddress: accounts.walletAddress,
    readWriteAccounts: [accounts.tokenAccountBytes],
    readOnlyAccounts: [tokenProgramBytes, accounts.mintAccountBytes],
  });
  const tokenInstruction = await instructionData(context);
  const rawHex = bytesToHex(tokenInstruction);

  const signedBase64 = await signTransaction({
    trailingInstructionData: bytesToBase64(tokenInstruction),
    /* Creates one token account. */
    stateUnits: 1,
    walletAddress: accounts.walletAddress,
    readWriteAddresses: context.readWriteAddresses,
    readOnlyAddresses: context.readOnlyAddresses,
    programAddress: accounts.destination.tokenProgramAddress,
    review: {
      appName: "Thru Wallet",
      programAddress: accounts.destination.tokenProgramAddress,
      abiName: "token_program.InitializeAccount",
      instruction: `initialize_token_account(symbol: ${accounts.destination.symbol})`,
      abiReflection: {
        label: `Set up ${accounts.destination.symbol} account`,
        kind: "instruction",
        typeName: "token_program.InitializeAccount",
        rawHex,
        source: "wallet-deposit",
      },
    },
  });

  const signature = await thru.transactions.send(base64ToBytes(signedBase64));
  await waitForAccount(
    thru,
    accounts.tokenAccountAddress,
    "InitializeAccount",
    signature,
  );
  return signature;
}

async function getStateProof(thru: Thru, address: string): Promise<Uint8Array> {
  const proof = await thru.proofs.generate({
    address,
    proofType: STATE_PROOF_TYPE_CREATING,
  });

  if (!proof.proof || proof.proof.length === 0) {
    throw new Error("State proof is required to create token account state");
  }

  return proof.proof;
}

async function accountExists(thru: Thru, address: string): Promise<boolean> {
  try {
    await readWalletAccount(thru, address);
    return true;
  } catch (err) {
    if (isNotFoundError(err)) return false;
    throw err;
  }
}

async function waitForAccount(
  thru: Thru,
  address: string,
  label: string,
  signature: string,
): Promise<void> {
  const startedAt = Date.now();

  while (Date.now() - startedAt < ACCOUNT_STATE_WAIT_TIMEOUT_MS) {
    try {
      await thru.accounts.get(address);
      return;
    } catch (err) {
      if (!isNotFoundError(err)) throw err;
    }

    await throwIfTransactionFailed(thru, signature, label);
    await sleep(ACCOUNT_STATE_POLL_MS);
  }

  throw new DepositTransactionError(
    `${label} transaction posted, but account state did not appear after ${
      ACCOUNT_STATE_WAIT_TIMEOUT_MS / 1000
    }s`,
    signature,
  );
}

async function readExistingDepositAccountState(
  thru: Thru,
  accounts: DepositAccounts,
): Promise<DepositAccountState> {
  const { account, compression } = await readWalletAccount(thru, accounts.tokenAccountAddress);
  const tokenInfo = parseTokenAccountData(account);
  if (tokenInfo.mint !== accounts.mintAddress) {
    throw new Error(
      `${accounts.destination.symbol} account mint does not match`,
    );
  }
  if (tokenInfo.owner !== accounts.walletAddress) {
    throw new Error(
      `${accounts.destination.symbol} account owner does not match`,
    );
  }

  return {
    destination: accounts.destination,
    ...(compression ? { compression } : {}),
    balanceRaw: tokenInfo.amount,
    balanceLabel: formatDepositAmount(
      tokenInfo.amount,
      accounts.destination.decimals,
    ),
  };
}

async function throwIfTransactionFailed(
  thru: Thru,
  signature: string,
  label: string,
): Promise<void> {
  try {
    const status = await thru.transactions.getStatus(signature);
    const execution = status.executionResult;
    if (!execution) return;
    if (
      execution.executionResult !== 0n ||
      execution.userErrorCode !== 0n ||
      execution.vmError !== 0
    ) {
      throw new DepositTransactionError(
        `${label} failed: ${formatExecutionError(
          execution.executionResult,
          execution.vmError,
          execution.userErrorCode,
        )}`,
        signature,
      );
    }
  } catch (err) {
    if (err instanceof DepositTransactionError) throw err;
  }
}

function formatExecutionError(
  executionResult: bigint,
  vmError: number,
  userErrorCode: bigint,
): string {
  const vmLabel = VM_ERROR_LABELS[vmError] ?? `VM error ${vmError}`;
  const userCode = Number(userErrorCode);
  const tokenLabel =
    userErrorCode !== 0n
      ? (TOKEN_PROGRAM_ERROR_LABELS[userCode] ??
        `Token program error ${userCode}`)
      : "None";

  return [
    `${vmLabel} (vm=${vmError})`,
    `execution=${executionResult.toString()}`,
    `user=${userErrorCode.toString()} (${tokenLabel})`,
  ].join(", ");
}

function isNotFoundError(err: unknown): boolean {
  return isAccountNotFound(err);
}

function normalizeNetwork(network: string): ThruNetwork {
  if ((Object.values(ThruNetwork) as string[]).includes(network)) {
    return network as ThruNetwork;
  }
  throw new Error(`Unsupported deposit network ${network}`);
}

function normalizeDepositTarget(depositTarget: string): DepositTarget {
  if ((Object.values(DepositTarget) as string[]).includes(depositTarget)) {
    return depositTarget as DepositTarget;
  }
  throw new Error(`Unsupported deposit target ${depositTarget}`);
}

function throwIfAborted(signal: AbortSignal | undefined): void {
  if (!signal?.aborted) return;
  throw depositBalanceWaitAbortReason(signal);
}

function depositBalanceWaitAbortReason(signal: AbortSignal): Error {
  if (signal.reason instanceof Error) return signal.reason;
  const error = new Error("Deposit balance wait was aborted");
  error.name = "AbortError";
  return error;
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (!signal) return new Promise((resolve) => setTimeout(resolve, ms));
  throwIfAborted(signal);

  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout>;
    const cleanup = () => {
      signal.removeEventListener("abort", onAbort);
    };
    const finish = () => {
      cleanup();
      resolve();
    };
    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(depositBalanceWaitAbortReason(signal));
    };
    timer = setTimeout(finish, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}
