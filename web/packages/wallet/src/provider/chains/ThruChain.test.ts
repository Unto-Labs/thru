import { afterEach, describe, expect, it, vi } from "vitest";
import { POST_MESSAGE_REQUEST_TYPES } from "../../protocol";
import { SigningSessionDescriptorStore } from "../../signing-sessions";
import { encodeAddress } from "@thru/sdk/helpers";
import { EmbeddedThruChain } from "./ThruChain";

class MemoryStorage {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe("EmbeddedThruChain signing-session refresh", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("does not expose raw passkey challenge signing", () => {
    const chain = new EmbeddedThruChain({} as never, {} as never);
    expect(chain).not.toHaveProperty("signPasskeyChallenge");
  });

  it("shows the wallet when a retained signing session has expired locally", async () => {
    vi.stubGlobal("window", {
      location: { origin: "https://app.example" },
    });
    const nowSeconds = 1_900_000_000;
    const nowSpy = vi.spyOn(Date, "now").mockReturnValue(nowSeconds * 1_000);
    const signingSessions = new SigningSessionDescriptorStore(
      new MemoryStorage(),
      "sessions",
    );
    await signingSessions.save({
      id: "session_expiring",
      walletAddress: "thru_test_address",
      publicKey: "thru_session_address",
      authIdx: 2,
      expiresAt: nowSeconds + 60,
      createdAt: nowSeconds,
    });
    const show = vi.fn();
    const hide = vi.fn();
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "passkey_signed_transaction" },
    }));
    const chain = new EmbeddedThruChain(
      { sendMessage, show, hide, getNetworkGeneration: () => 0 } as never,
      { isConnected: () => false } as never,
      signingSessions,
    );
    const retainedSession = await chain.getSigningSession("session_expiring");
    expect(retainedSession).not.toBeNull();

    nowSpy.mockReturnValue((nowSeconds + 61) * 1_000);
    await expect(
      retainedSession!.signTransaction({
        programAddress: "thru_program",
        instructionData: "AQID",
        stateUnits: 2,
      }),
    ).resolves.toBe("passkey_signed_transaction");

    expect(show).toHaveBeenCalledOnce();
    expect(hide).toHaveBeenCalledOnce();
    expect(sendMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: POST_MESSAGE_REQUEST_TYPES.SIGN_TRANSACTION,
        payload: expect.objectContaining({
          walletAddress: "thru_test_address",
          signingSessionId: "session_expiring",
          stateUnits: 2,
        }),
      }),
      undefined,
    );
  });

  it("forwards the fee payer and wallet nonce the app built against", async () => {
    vi.stubGlobal("window", {
      location: { origin: "https://app.example" },
    });
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "signed" },
    }));
    const chain = new EmbeddedThruChain(
      { sendMessage, show: vi.fn(), hide: vi.fn(), getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "thru_test_address" }),
      } as never,
    );

    await chain.signTransaction({
      programAddress: "thru_program",
      instructionData: "AQID",
      feePayerPublicKey: "thru_fee_payer",
      expectedWalletNonce: 7n,
    });

    expect(sendMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: POST_MESSAGE_REQUEST_TYPES.SIGN_TRANSACTION,
        payload: expect.objectContaining({
          feePayerPublicKey: "thru_fee_payer",
          expectedWalletNonce: "7",
        }),
      }),
      undefined,
    );
  });

  it("renews and broadcasts a signing session while disconnected", async () => {
    vi.stubGlobal("window", {
      location: { origin: "https://app.example" },
    });
    const expiresAt = Math.floor(Date.now() / 1000) + 3_600;
    const walletAddress = encodeAddress(new Uint8Array(32).fill(10));
    const wireSession = {
      id: "session_refresh",
      walletAddress,
      publicKey: "thru_refresh_address",
      authIdx: -1,
      expiresAt: String(expiresAt),
      createdAt: String(expiresAt - 120),
    };
    const sendMessage = vi.fn(async (request: { type: string }) => {
      if (
        request.type ===
        POST_MESSAGE_REQUEST_TYPES.CREATE_SIGNING_SESSION_INSTRUCTION
      ) {
        return {
          result: {
            session: wireSession,
            programAddress: "wallet_program",
            instructionData: "AQID",
          },
        };
      }
      if (request.type === POST_MESSAGE_REQUEST_TYPES.SIGN_TRANSACTION) {
        return { result: { signedTransaction: "signed_refresh" } };
      }
      return {
        result: {
          session: { ...wireSession, authIdx: 2 },
        },
      };
    });
    const signingSessions = new SigningSessionDescriptorStore(
      new MemoryStorage(),
      "sessions",
    );
    await signingSessions.save({
      id: "session_current",
      walletAddress,
      publicKey: "thru_current_address",
      authIdx: 1,
      expiresAt: expiresAt - 60,
      createdAt: expiresAt - 600,
    });
    const broadcastTransaction = vi.fn(async () => "signature");
    const chain = new EmbeddedThruChain(
      { sendMessage, getNetworkGeneration: () => 0 } as never,
      { isConnected: () => false } as never,
      signingSessions,
      broadcastTransaction,
    );

    const renewed = await chain.renewSession({
      walletAddress,
      expiresAt,
    });
    expect(renewed).toEqual(
      expect.objectContaining({ id: "session_refresh", authIdx: 2 }),
    );
    expect(sendMessage).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        type: POST_MESSAGE_REQUEST_TYPES.CREATE_SIGNING_SESSION_INSTRUCTION,
        origin: "https://app.example",
        payload: {
          walletAddress,
          expiresAt: String(expiresAt),
          walletAccountIdx: 2,
        },
      }),
    );
    expect(sendMessage).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        type: POST_MESSAGE_REQUEST_TYPES.SIGN_TRANSACTION,
        payload: expect.objectContaining({
          walletAddress,
          instructionData: "AQID",
          signingSessionId: "session_current",
        }),
      }),
      undefined,
    );
    expect(broadcastTransaction).toHaveBeenCalledWith("signed_refresh");
    expect(sendMessage).toHaveBeenNthCalledWith(
      3,
      expect.objectContaining({
        type: POST_MESSAGE_REQUEST_TYPES.CONFIRM_SIGNING_SESSION,
        payload: { sessionId: "session_refresh" },
      }),
    );
  });

  it("auto-selects a matching session and retries once with passkey when its wallet key is missing", async () => {
    vi.stubGlobal("window", { location: { origin: "https://app.example" } });
    const signingSessions = new SigningSessionDescriptorStore(
      new MemoryStorage(),
      "sessions",
    );
    await signingSessions.save({
      id: "session-active",
      walletAddress: "wallet-a",
      publicKey: "session-public-key",
      authIdx: 2,
      expiresAt: Math.floor(Date.now() / 1000) + 600,
      createdAt: Math.floor(Date.now() / 1000),
    });
    const show = vi.fn();
    const hide = vi.fn();
    const sendMessage = vi
      .fn()
      .mockRejectedValueOnce(
        Object.assign(new Error("Signing session key missing"), {
        code: "SIGNING_SESSION_UNAVAILABLE",
        }),
      )
      .mockResolvedValueOnce({
        result: { signedTransaction: "passkey-signed" },
      });
    const chain = new EmbeddedThruChain(
      { sendMessage, show, hide, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "wallet-a" }),
      } as never,
      signingSessions,
    );

    await expect(
      chain.signTransaction({
      programAddress: "program",
      instructionData: "AQID",
      }),
    ).resolves.toBe("passkey-signed");

    expect(sendMessage).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        payload: expect.objectContaining({
          signingSessionId: "session-active",
        }),
      }),
      undefined,
    );
    expect(sendMessage).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        payload: expect.not.objectContaining({
          signingSessionId: expect.anything(),
        }),
      }),
      undefined,
    );
    expect(show).toHaveBeenCalledOnce();
    expect(hide).toHaveBeenCalledOnce();
    await expect(chain.getSigningSession("session-active")).resolves.toBeNull();
  });

  it("auto-selects an active session only when the stated fee payer is its key", async () => {
    vi.stubGlobal("window", { location: { origin: "https://app.example" } });
    const signingSessions = new SigningSessionDescriptorStore(
      new MemoryStorage(),
      "sessions",
    );
    await signingSessions.save({
      id: "session-active",
      walletAddress: "wallet-a",
      publicKey: "session-public-key",
      authIdx: 2,
      expiresAt: Math.floor(Date.now() / 1000) + 600,
      createdAt: Math.floor(Date.now() / 1000),
    });
    const show = vi.fn();
    const hide = vi.fn();
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "signed" },
    }));
    const chain = new EmbeddedThruChain(
      { sendMessage, show, hide, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "wallet-a" }),
      } as never,
      signingSessions,
    );

    await chain.signTransaction({
      programAddress: "program",
      instructionData: "AQID",
      feePayerPublicKey: "managed-fee-payer",
    });
    expect(sendMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        payload: expect.not.objectContaining({
          signingSessionId: expect.anything(),
        }),
      }),
      undefined,
    );
    expect(show).toHaveBeenCalledOnce();

    await chain.signTransaction({
      programAddress: "program",
      instructionData: "AQID",
      feePayerPublicKey: "session-public-key",
    });
    expect(sendMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        payload: expect.objectContaining({
          signingSessionId: "session-active",
        }),
      }),
      undefined,
    );
    expect(show).toHaveBeenCalledOnce();
    await expect(
      chain.getSigningSession("session-active"),
    ).resolves.not.toBeNull();
  });

  it("passes the caller's abort signal to the wallet, through a signing session too", async () => {
    vi.stubGlobal("window", { location: { origin: "https://app.example" } });
    const signingSessions = new SigningSessionDescriptorStore(
      new MemoryStorage(),
      "sessions",
    );
    await signingSessions.save({
      id: "session-active",
      walletAddress: "wallet-a",
      publicKey: "session-public-key",
      authIdx: 2,
      expiresAt: Math.floor(Date.now() / 1000) + 600,
      createdAt: Math.floor(Date.now() / 1000),
    });
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "signed" },
    }));
    const chain = new EmbeddedThruChain(
      { sendMessage, show: vi.fn(), hide: vi.fn(), getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "wallet-a" }),
      } as never,
      signingSessions,
    );
    const { signal } = new AbortController();

    const session = await chain.getSigningSession("session-active");
    await session!.signTransaction(
      { programAddress: "program", instructionData: "AQID" },
      { signal },
    );

    expect(sendMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        payload: expect.objectContaining({ signingSessionId: "session-active" }),
      }),
      signal,
    );
  });
});
