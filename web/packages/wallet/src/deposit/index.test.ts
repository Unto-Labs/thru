import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DepositTarget,
  ThruNetwork,
  type DepositDestination,
} from "../protocol";
import {
  createDepositsApi,
  createPreparedDepositSnapshot,
  DepositTransactionError,
  createDepositConfig,
  type DepositRuntimeConfig,
  ensureDepositAccountForWallet,
  getReusablePreparedDepositDestination,
  getDepositAccountStateForWallet,
  signDepositTransactionWithActiveSession,
  waitForDepositForWallet,
} from "./index";

vi.mock("@thru/sdk/helpers", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@thru/sdk/helpers")>();
  return { ...actual, decodeAddress: vi.fn((address: string) => address.startsWith("ta_")
    ? new Uint8Array([address.length]) : actual.decodeAddress(address)) };
});

describe("deposit API", () => {
  it("preserves the receiver for stateful delegates", async () => {
    const delegate = {
      providers: ["unifold"],
      prepare: vi.fn(),
      ensureAccount: vi.fn(),
      open: vi.fn(),
      async getProviders() {
        return this.providers;
      },
      getAccountState: vi.fn(),
      waitForDeposit: vi.fn(),
      formatAmount: vi.fn(),
      getBankTransfers: vi.fn(),
      getCryptoDeposits: vi.fn(),
    };

    const api = createDepositsApi(delegate);

    await expect(api.getProviders()).resolves.toEqual(["unifold"]);
  });

  it("passes the crypto deposit read through to the transport", async () => {
    const deposits = [{ id: "exec-1", state: "pending" as const, amount: "3.00", createdAt: "2026-12-11T00:00:00Z" }];
    const getCryptoDeposits = vi.fn(async () => deposits);
    const api = createDepositsApi({
      prepare: vi.fn(),
      ensureAccount: vi.fn(),
      open: vi.fn(),
      getProviders: async () => [],
      getAccountState: vi.fn(),
      waitForDeposit: vi.fn(),
      formatAmount: vi.fn(),
      getBankTransfers: vi.fn(),
      getCryptoDeposits,
    });

    const params = { walletAddress: "wallet", ids: ["exec_1234567890"] };
    await expect(api.getCryptoDeposits(params)).resolves.toBe(deposits);
    expect(getCryptoDeposits).toHaveBeenCalledWith(params);
  });

  it("lists the crypto rail's networks only where Unifold is enabled", async () => {
    const api = (providers: string[]) => createDepositsApi({
      prepare: vi.fn(),
      ensureAccount: vi.fn(),
      open: vi.fn(),
      getProviders: async () => providers,
      getAccountState: vi.fn(),
      waitForDeposit: vi.fn(),
      formatAmount: vi.fn(),
      getBankTransfers: vi.fn(),
      getCryptoDeposits: vi.fn(),
    });

    const sources = await api(["unifold", "coinbase"]).getCryptoSources();
    expect(sources.map((source) => [source.name, source.chainType, source.chainId, source.symbol])).toEqual([
      ["Base", "ethereum", "8453", "USDC"],
      ["Ethereum", "ethereum", "1", "ETH"],
      ["Solana", "solana", "mainnet", "USDC"],
      ["Arbitrum", "ethereum", "42161", "USDC"],
      ["Polygon", "ethereum", "137", "USDC"],
      ["Bitcoin", "bitcoin", "mainnet", "BTC"],
    ]);
    expect(sources.every((source) => source.key === `${source.chainType}:${source.chainId}`)).toBe(true);
    await expect(api(["coinbase"]).getCryptoSources()).resolves.toEqual([]);
  });
});

describe("prepared deposit snapshots", () => {
  it("uses the canonical snapshot after validating a stateful caller object", () => {
    const actual = { ...DESTINATION };
    const snapshot = createPreparedDepositSnapshot(actual, "ta_wallet");
    let reads = 0;
    Object.defineProperty(actual, "tokenProgramAddress", {
      enumerable: true,
      get: () => {
        reads += 1;
        return reads === 1
          ? DESTINATION.tokenProgramAddress
          : "ta_attacker_program";
      },
    });

    const resolved = getReusablePreparedDepositDestination(
      actual,
      snapshot,
      "ta_wallet",
    );

    expect(resolved?.tokenProgramAddress).toBe(DESTINATION.tokenProgramAddress);
    expect(actual.tokenProgramAddress).toBe("ta_attacker_program");
    expect(resolved).not.toBe(actual);
  });
});

vi.mock("@thru/programs/wallet", () => ({
  buildWalletAccountContext: vi.fn(() => ({
    readWriteAddresses: ["ta_token_account"],
    readOnlyAddresses: ["ta_token_program", "ta_mint"],
  })),
  bytesToBase64: vi.fn(() => "AQID"),
}));

vi.mock("@thru/programs/token", () => ({
  bytesToHex: vi.fn(() => "010203"),
  createInitializeAccountInstruction: vi.fn(
    () => async () => new Uint8Array([1, 2, 3]),
  ),
  deriveTokenAccountAddress: vi.fn(() => ({
    address: "ta_token_account",
    bytes: new Uint8Array([7]),
  })),
  formatRawAmount: vi.fn((amount: bigint) => amount.toString()),
  parseTokenAccountData: vi.fn(
    (account: { tokenInfo: unknown }) => account.tokenInfo,
  ),
}));

const DESTINATION: DepositDestination = {
  network: ThruNetwork.Betanet,
  depositTarget: DepositTarget.UUSD,
  tokenAccountAddress: "ta_token_account",
  mintAddress: "ta_mint",
  tokenProgramAddress: "ta_token_program",
  symbol: "$",
  decimals: 6,
};

const NOT_FOUND = { code: 5 };

const RUNTIME_CONFIG: DepositRuntimeConfig = {
  defaultNetwork: "devnet",
  networkConfigJson: JSON.stringify({
    devnet: {
      rpc_url: "https://rpc.devnet.example",
      default_deposit_target: "credits",
      providers: {
        unifold: {
          orders_enabled: true,
          public: {
            project_id: "project_devnet",
            publishable_key: "pk_devnet",
            stripe_link_enabled: "true",
          },
          settlement_network: "solana-mainnet",
          settlement_asset: "USDC",
          settlement_asset_address: "usdc_devnet",
          settlement_treasury: "treasury_devnet",
        },
        coinbase: {
          orders_enabled: true,
        },
      },
      targets: {
        credits: {
          mint_address: "ta_mint",
          token_program_address: "ta_token_program",
          symbol: "$",
          decimals: 6,
        },
      },
    },
  }),
};

function tokenAccount(amount: bigint) {
  return {
    tokenInfo: {
      mint: DESTINATION.mintAddress,
      owner: "ta_wallet",
      amount,
    },
  };
}

function createThru(
  options: {
    tokenExists?: boolean;
    balanceRaw?: bigint;
    failedSignature?: boolean;
    compressed?: boolean;
  } = {},
) {
  let tokenExists = options.tokenExists ?? true;
  let balanceRaw = options.balanceRaw ?? 0n;
  const accounts = {
    get: vi.fn(async (address: string, request?: unknown) => {
      if (address === DESTINATION.mintAddress) return {};
      if (options.compressed && address === DESTINATION.tokenAccountAddress) {
        if (request) return tokenAccount(balanceRaw);
        throw NOT_FOUND;
      }
      if (address === DESTINATION.tokenAccountAddress && tokenExists) {
        return tokenAccount(balanceRaw);
      }
      throw NOT_FOUND;
    }),
  };
  const transactions = {
    send: vi.fn(async () => {
      tokenExists = true;
      balanceRaw = options.balanceRaw ?? 0n;
      return "ts_setup";
    }),
    getStatus: vi.fn(async () => ({
      executionResult: options.failedSignature
        ? {
            executionResult: 1n,
            userErrorCode: 14n,
            vmError: -765,
          }
        : undefined,
    })),
  };
  return {
    accounts,
    compression: {
      getAccountStatuses: vi.fn(async ({ accounts: addresses }: { accounts: string[] }) =>
        addresses.map(address => ({ address, status: options.compressed ? "COMPRESSED" : "DOES_NOT_EXIST", retrySlot: 500n }))),
    },
    proofs: {
      generate: vi.fn(async () => ({ proof: new Uint8Array([9]) })),
    },
    transactions,
  };
}

describe("wallet deposit account helpers", () => {
  it("preserves a compressed balance and never recreates its account", async () => {
    const thru = createThru({ compressed: true, balanceRaw: 1_000_004n });
    const signTransaction = vi.fn();
    const params = { thru: thru as never, walletAddress: "ta_wallet", destination: DESTINATION };

    const state = await getDepositAccountStateForWallet(params);
    expect(state.balanceRaw).toBe(1_000_004n);
    expect(state.compression).toEqual({ status: "COMPRESSED", retrySlot: "500" });
    expect((await ensureDepositAccountForWallet({ ...params, signTransaction })).balanceRaw)
      .toBe(1_000_004n);
    expect(signTransaction).not.toHaveBeenCalled();
    expect(thru.proofs.generate).not.toHaveBeenCalled();
    expect(thru.transactions.send).not.toHaveBeenCalled();
  });
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("parses deposit routing once and exposes reusable lookups", () => {
    const parse = vi.spyOn(JSON, "parse");
    const depositConfig = createDepositConfig(RUNTIME_CONFIG);
    const config = depositConfig.getNetwork("devnet");

    expect(config.unifoldProject?.projectId).toBe("project_devnet");
    expect(config.providers.get("unifold")?.public.stripe_link_enabled).toBe(
      "true",
    );
    expect(config.providers.get("coinbase")).toEqual({
      kind: "coinbase_headless",
      enabled: true,
      public: {},
    });
    expect(depositConfig.getTarget("devnet", "credits").mintAddress).toBe(
      "ta_mint",
    );
    expect(parse).toHaveBeenCalledOnce();
  });

  it("supports a betanet token destination without paid deposit providers", () => {
    const config = createDepositConfig({
      defaultNetwork: "betanet",
      networkConfigJson: JSON.stringify({
        betanet: {
          rpc_url: "https://rpc.betanet.thru.org",
          chain_id: 2,
          faucet_only: true,
          default_deposit_target: "credits",
          targets: {
            credits: {
              mint_address: "ta_betanet_mint",
              token_program_address: "ta_betanet_program",
              symbol: "UUSD",
              decimals: 6,
            },
          },
          providers: {},
        },
      }),
    });
    expect(config.getNetwork().network).toBe(ThruNetwork.Betanet);
    expect(config.getNetwork().faucetOnly).toBe(true);
    expect(config.getNetwork().providers.size).toBe(0);
    expect(config.getTarget(ThruNetwork.Betanet, DepositTarget.UUSD).mintAddress)
      .toBe("ta_betanet_mint");
  });

  it.each([undefined, {}])("rejects missing payment providers without faucet-only opt-in (%j)", (providers) => {
    const networks = JSON.parse(RUNTIME_CONFIG.networkConfigJson!);
    networks.devnet.providers = providers;
    expect(() => createDepositConfig({
      ...RUNTIME_CONFIG,
      networkConfigJson: JSON.stringify(networks),
    })).toThrow("must contain providers unless faucet_only is true");
  });

  it("rejects a string faucet-only flag instead of treating it as an opt-in", () => {
    const networks = JSON.parse(RUNTIME_CONFIG.networkConfigJson!);
    networks.devnet.providers = {};
    networks.devnet.faucet_only = "true";
    expect(() => createDepositConfig({
      ...RUNTIME_CONFIG,
      networkConfigJson: JSON.stringify(networks),
    })).toThrow("faucet_only must be a boolean");
  });

  it("rejects a faucet-only network that also configures paid providers", () => {
    const networks = JSON.parse(RUNTIME_CONFIG.networkConfigJson!);
    networks.devnet.faucet_only = true;
    expect(() => createDepositConfig({
      ...RUNTIME_CONFIG,
      networkConfigJson: JSON.stringify(networks),
    })).toThrow("must not configure paid providers");
  });

  it("treats supplied runtime config as authoritative, including an empty object", () => {
    vi.stubEnv(
      "NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON",
      RUNTIME_CONFIG.networkConfigJson,
    );
    vi.stubEnv("NEXT_PUBLIC_THRU_DEPOSIT_DEFAULT_NETWORK", "devnet");

    expect(createDepositConfig().getNetwork().network).toBe("devnet");
    expect(() => createDepositConfig({}).getNetwork()).toThrow(
      "NEXT_PUBLIC_THRU_DEPOSIT_NETWORK_CONFIG_JSON is not configured for deposits",
    );
  });

  it("returns zero balance when the configured account is missing", async () => {
    const thru = createThru({ tokenExists: false });

    const state = await getDepositAccountStateForWallet({
      thru: thru as never,
      walletAddress: "ta_wallet",
      destination: DESTINATION,
    });

    expect(state).toEqual({
      destination: DESTINATION,
      balanceRaw: 0n,
      balanceLabel: "0",
    });
  });

  it("does not turn an RPC failure mentioning not-found into a zero balance", async () => {
    const thru = createThru();
    const failure = Object.assign(new Error('not found upstream'), { code: 14 });
    thru.accounts.get.mockRejectedValue(failure);
    await expect(getDepositAccountStateForWallet({ thru: thru as never,
      walletAddress: 'ta_wallet', destination: DESTINATION })).rejects.toBe(failure);
  });

  it("skips setup when the deposit account already exists", async () => {
    const thru = createThru({ tokenExists: true, balanceRaw: 42n });
    const signTransaction = vi.fn();

    const state = await ensureDepositAccountForWallet({
      thru: thru as never,
      walletAddress: "ta_wallet",
      destination: DESTINATION,
      signTransaction,
    });

    expect(signTransaction).not.toHaveBeenCalled();
    expect(thru.transactions.send).not.toHaveBeenCalled();
    expect(state.balanceRaw).toBe(42n);
  });

  it("creates the deposit account when it is missing", async () => {
    const thru = createThru({ tokenExists: false, balanceRaw: 0n });
    const signTransaction = vi.fn(async () => "AQID");

    const state = await ensureDepositAccountForWallet({
      thru: thru as never,
      walletAddress: "ta_wallet",
      destination: DESTINATION,
      signTransaction,
    });

    expect(signTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        walletAddress: "ta_wallet",
        programAddress: DESTINATION.tokenProgramAddress,
      }),
    );
    expect(thru.transactions.send).toHaveBeenCalledOnce();
    expect(state.lastSetupSignature).toBe("ts_setup");
  });

  it("uses the active signing session for deposit setup", async () => {
    const signTransaction = vi.fn(async () => "AQID");
    const thru = {
      getSigningSessions: vi.fn(async () => [
        { id: "session-other", walletAddress: "ta_other", authIdx: 1 },
        { id: "session-wallet", walletAddress: "ta_wallet", authIdx: 1 },
      ]),
      signTransaction,
    };
    const payload = {
      trailingInstructionData: "AQID",
      stateUnits: 2,
      walletAddress: "ta_wallet",
      readWriteAddresses: ["ta_token_account"],
      readOnlyAddresses: ["ta_token_program", "ta_mint"],
      programAddress: "ta_token_program",
      review: {
        appName: "Thru Wallet",
        instruction: "initialize_token_account(symbol: $)",
      },
    };

    await expect(
      signDepositTransactionWithActiveSession(thru as never, payload),
    ).resolves.toBe("AQID");
    expect(signTransaction).toHaveBeenCalledWith({
      walletAddress: payload.walletAddress,
      programAddress: payload.programAddress,
      instructionData: payload.trailingInstructionData,
      stateUnits: payload.stateUnits,
      readWriteAddresses: payload.readWriteAddresses,
      readOnlyAddresses: payload.readOnlyAddresses,
      review: payload.review,
      signingSessionId: "session-wallet",
    });
  });

  it("preserves passkey signing when no wallet session is active", async () => {
    const signTransaction = vi.fn(async () => "AQID");
    const thru = {
      getSigningSessions: vi.fn(async () => [
        { id: "session-provisional", walletAddress: "ta_wallet", authIdx: -1 },
        { id: "session-other", walletAddress: "ta_other", authIdx: 1 },
      ]),
      signTransaction,
    };

    await signDepositTransactionWithActiveSession(thru as never, {
      trailingInstructionData: "AQID",
      walletAddress: "ta_wallet",
      readWriteAddresses: ["ta_token_account"],
      readOnlyAddresses: ["ta_token_program", "ta_mint"],
      programAddress: "ta_token_program",
    });

    expect(signTransaction).toHaveBeenCalledWith(
      expect.not.objectContaining({ signingSessionId: expect.anything() }),
    );
  });

  it("resolves once the balance reaches the minimum", async () => {
    const thru = createThru({ tokenExists: true, balanceRaw: 10n });
    const onAttempt = vi.fn();

    const state = await waitForDepositForWallet({
      thru: thru as never,
      walletAddress: "ta_wallet",
      destination: DESTINATION,
      minimumBalanceRaw: 10n,
      onAttempt,
    });

    expect(state.balanceRaw).toBe(10n);
    expect(onAttempt).toHaveBeenCalledOnce();
    expect(onAttempt).toHaveBeenCalledWith(1);
  });

  it("does not let an observation callback break balance polling", async () => {
    const thru = createThru({ tokenExists: true, balanceRaw: 10n });

    await expect(
      waitForDepositForWallet({
        thru: thru as never,
        walletAddress: "ta_wallet",
        destination: DESTINATION,
        minimumBalanceRaw: 10n,
        onAttempt: () => {
          throw new Error("telemetry failed");
        },
      }),
    ).resolves.toMatchObject({ balanceRaw: 10n });
  });

  it("stops the balance poll window when it is cancelled", async () => {
    vi.useFakeTimers();
    const thru = createThru({ tokenExists: true, balanceRaw: 0n });
    const controller = new AbortController();
    const onAttempt = vi.fn();

    const wait = waitForDepositForWallet({
      thru: thru as never,
      walletAddress: "ta_wallet",
      destination: DESTINATION,
      minimumBalanceRaw: 1n,
      signal: controller.signal,
      onAttempt,
    });
    const rejection = expect(wait).rejects.toMatchObject({
      name: "AbortError",
    });

    await vi.advanceTimersByTimeAsync(0);
    expect(onAttempt).toHaveBeenCalledOnce();
    expect(thru.accounts.get).toHaveBeenCalledOnce();

    controller.abort();
    await rejection;
    await vi.advanceTimersByTimeAsync(10_000);

    expect(onAttempt).toHaveBeenCalledOnce();
    expect(thru.accounts.get).toHaveBeenCalledOnce();
  });

  it("does not start a balance read when already cancelled", async () => {
    const thru = createThru({ tokenExists: true, balanceRaw: 10n });
    const controller = new AbortController();
    controller.abort();

    await expect(
      waitForDepositForWallet({
        thru: thru as never,
        walletAddress: "ta_wallet",
        destination: DESTINATION,
        minimumBalanceRaw: 1n,
        signal: controller.signal,
      }),
    ).rejects.toMatchObject({ name: "AbortError" });
    expect(thru.accounts.get).not.toHaveBeenCalled();
  });

  it("throws the transaction failure while polling by signature", async () => {
    const thru = createThru({ tokenExists: false, failedSignature: true });

    await expect(
      waitForDepositForWallet({
        thru: thru as never,
        walletAddress: "ta_wallet",
        destination: DESTINATION,
        minimumBalanceRaw: 1n,
        signature: "ts_failed",
      }),
    ).rejects.toBeInstanceOf(DepositTransactionError);
  });
});
