import { afterEach, describe, expect, it, vi } from "vitest";
import { POST_MESSAGE_REQUEST_TYPES } from "../../../protocol";
import { SigningSessionDescriptorStore } from "../../../signing-sessions";
import { NativeThruChain } from "./ThruChain";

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

describe("NativeThruChain signing-session fallback", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows the wallet when a retained signing session has expired locally", async () => {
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
    const requestShow = vi.fn(async () => Symbol("surface"));
    const requestHide = vi.fn();
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "passkey_signed_transaction" },
    }));
    const chain = new NativeThruChain(
      { sendMessage, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        requestShow,
        requestHide,
      } as never,
      "thru-mobile://token-dummy",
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

    expect(requestShow).toHaveBeenCalledWith("sign-transaction-open");
    expect(requestHide).toHaveBeenCalledWith(
      "sign-transaction-settled",
      expect.any(Symbol),
    );
    expect(sendMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: POST_MESSAGE_REQUEST_TYPES.SIGN_TRANSACTION,
        payload: expect.objectContaining({
          walletAddress: "thru_test_address",
          signingSessionId: "session_expiring",
          stateUnits: 2,
        }),
      }),
    );
  });

  it("forwards the fee payer and wallet nonce the app built against", async () => {
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "signed" },
    }));
    const chain = new NativeThruChain(
      { sendMessage, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "thru_test_address" }),
        requestShow: vi.fn(async () => Symbol("surface")),
        requestHide: vi.fn(),
      } as never,
      "thru-mobile://token-dummy",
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
    );
  });

  it("uses the selected account session without UI and opens UI only for stale-key fallback", async () => {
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
    const requestShow = vi.fn(async () => Symbol("surface"));
    const requestHide = vi.fn();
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
    const chain = new NativeThruChain(
      { sendMessage, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "wallet-a" }),
        requestShow,
        requestHide,
      } as never,
      "thru-mobile://app",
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
    );
    expect(sendMessage).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        payload: expect.not.objectContaining({
          signingSessionId: expect.anything(),
        }),
      }),
    );
    expect(requestShow).toHaveBeenCalledWith(
      "sign-transaction-session-fallback",
    );
    expect(requestHide).toHaveBeenCalledWith(
      "sign-transaction-settled",
      expect.any(Symbol),
    );
    await expect(chain.getSigningSession("session-active")).resolves.toBeNull();
  });
  it("auto-selects an active session only when the stated fee payer is its key", async () => {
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
    const requestShow = vi.fn(async () => Symbol("surface"));
    const requestHide = vi.fn();
    const sendMessage = vi.fn(async () => ({
      result: { signedTransaction: "signed" },
    }));
    const chain = new NativeThruChain(
      { sendMessage, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => true,
        getSelectedAccount: () => ({ address: "wallet-a" }),
        requestShow,
        requestHide,
      } as never,
      "thru-mobile://app",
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
    );
    expect(requestShow).toHaveBeenCalledOnce();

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
    );
    expect(requestShow).toHaveBeenCalledOnce();
    await expect(
      chain.getSigningSession("session-active"),
    ).resolves.not.toBeNull();
  });
  it("rejects a revoked session fallback while disconnected instead of signing with a passkey", async () => {
    const sendMessage = vi.fn().mockRejectedValue(
      Object.assign(new Error("revoked"), {
        code: "SIGNING_SESSION_UNAVAILABLE",
      }),
    );
    const requestShow = vi.fn(async () => Symbol("surface"));
    const requestHide = vi.fn();
    const chain = new NativeThruChain(
      { sendMessage, getNetworkGeneration: () => 0 } as never,
      {
        isConnected: () => false,
        getSelectedAccount: () => null,
        requestShow,
        requestHide,
      } as never,
      "thru-mobile://app",
    );
    await expect(
      chain.signTransaction({
        programAddress: "program",
        instructionData: "AQID",
        walletAddress: "wallet-a",
        signingSessionId: "revoked",
      }),
    ).rejects.toThrow("Wallet not connected");
    expect(sendMessage).toHaveBeenCalledOnce();
    expect(sendMessage.mock.calls[0][0].payload.signingSessionId).toBe(
      "revoked",
    );
    expect(requestHide).toHaveBeenCalledWith(
      "sign-transaction-settled",
      expect.any(Symbol),
    );
  });
});
