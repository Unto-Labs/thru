import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  PASSKEY_CEREMONY_TIMEOUT_MS,
  PASSKEY_POPUP_READY_EVENT,
  PASSKEY_POPUP_REQUEST_EVENT,
  PASSKEY_POPUP_RESPONSE_EVENT,
  PASSKEY_POPUP_TIMEOUT_MS,
  requestPasskeyPopup,
  setPasskeyPopupErrorDetails,
} from './popup';
import { setPasskeyPopupReview } from './capabilities';
import type { PasskeyPopupRequest, PasskeyPopupReview } from './types';

const ORIGIN = 'https://wallet.example';
const GET_PAYLOAD = {
  credentialId: 'AQID',
  challengeBase64Url: 'BAUG',
  rpId: 'wallet.example',
};
const GET_INFO = {
  kind: 'get',
  mode: 'popup',
  allowCredentials: true,
} as const;

function createHarness(blocked = false) {
  const listeners = new Set<(event: MessageEvent) => void>();
  const popup = {
    closed: false,
    close: vi.fn(),
    postMessage: vi.fn(),
    document: { open: vi.fn(), write: vi.fn(), close: vi.fn() },
    location: { replace: vi.fn() },
  };
  popup.close.mockImplementation(() => {
    popup.closed = true;
  });
  const browser = {
    location: { origin: ORIGIN },
    open: vi.fn(() => (blocked ? null : popup)),
    addEventListener: vi.fn((event: string, listener: (event: MessageEvent) => void) => {
      if (event === 'message') listeners.add(listener);
    }),
    removeEventListener: vi.fn((event: string, listener: (event: MessageEvent) => void) => {
      if (event === 'message') listeners.delete(listener);
    }),
  };
  vi.stubGlobal('window', browser);
  const reporter = { started: vi.fn(), finished: vi.fn(), failed: vi.fn() };
  const emit = (data: unknown, origin = ORIGIN, source: unknown = popup) => {
    for (const listener of [...listeners]) {
      listener({ origin, source, data } as unknown as MessageEvent);
    }
  };
  const ready = () => {
    emit({ type: PASSKEY_POPUP_READY_EVENT });
    return popup.postMessage.mock.calls[0][0] as PasskeyPopupRequest;
  };
  const expectCleanedUp = () => {
    expect(listeners.size).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
  };
  return { popup, browser, reporter, emit, ready, expectCleanedUp };
}

describe('popup ceremony reporting', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('BroadcastChannel', undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe('approval review payload', () => {
    afterEach(() => setPasskeyPopupReview?.(null));

    it('posts the review set at send time to the popup', async () => {
      setPasskeyPopupReview(null);
      const harness = createHarness();
      const pending = requestPasskeyPopup('get', GET_PAYLOAD);
      const review: PasskeyPopupReview = {
        site: { appName: 'Meridian', origin: 'https://meridian.xyz' },
        title: 'Approve transaction',
        account: 'taAccount',
        rows: [{ label: 'Program', value: 'taProgram' }],
      };
      setPasskeyPopupReview(review);
      const request = harness.ready();
      harness.emit({
        type: PASSKEY_POPUP_RESPONSE_EVENT,
        requestId: request.requestId,
        success: true,
        result: {},
      });
      await pending;

      expect(harness.popup.postMessage).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({ review }),
        ORIGIN
      );
      harness.expectCleanedUp();
    });

    it('omits the review key when no review is set', async () => {
      setPasskeyPopupReview(null);
      const harness = createHarness();
      const pending = requestPasskeyPopup('get', GET_PAYLOAD);
      const request = harness.ready();
      harness.emit({
        type: PASSKEY_POPUP_RESPONSE_EVENT,
        requestId: request.requestId,
        success: true,
        result: {},
      });
      await pending;

      expect(request).not.toHaveProperty('review');
      harness.expectCleanedUp();
    });
  });

  it('aborting closes the window and removes listeners and timers', async () => {
    const harness = createHarness();
    const controller = new AbortController();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
      signal: controller.signal,
    });
    const rejected = expect(pending).rejects.toMatchObject({ name: 'AbortError' });
    controller.abort();
    await rejected;
    expect(harness.popup.closed).toBe(true);
    harness.expectCleanedUp();
  });

  it('paints the launch splash into the new window, then navigates it', async () => {
    const harness = createHarness();
    const controller = new AbortController();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
      signal: controller.signal,
    });
    expect(harness.browser.open).toHaveBeenCalledExactlyOnceWith(
      '',
      'thru_passkey_popup',
      'popup=yes,width=440,height=640'
    );
    expect(harness.popup.document.write).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining('background:#181B1B')
    );
    expect(harness.popup.location.replace).toHaveBeenCalledExactlyOnceWith(
      expect.stringContaining(`${ORIGIN}/passkey/popup?`)
    );
    expect(harness.popup.document.write.mock.invocationCallOrder[0]).toBeLessThan(
      harness.popup.location.replace.mock.invocationCallOrder[0]
    );
    controller.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('reports a blocked popup once and releases its listeners', async () => {
    const harness = createHarness(true);
    await expect(
      requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
        ceremonyReporter: harness.reporter,
      })
    ).rejects.toThrow('Passkey popup was blocked');

    expect(harness.reporter.started).toHaveBeenCalledExactlyOnceWith(GET_INFO);
    expect(harness.reporter.failed).toHaveBeenCalledExactlyOnceWith({
      ...GET_INFO,
      error: expect.objectContaining({ message: 'Passkey popup was blocked' }),
    });
    expect(harness.reporter.finished).not.toHaveBeenCalled();
    harness.expectCleanedUp();
  });

  it('reports closing the popup once even after its original timeout expires', async () => {
    const harness = createHarness();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
      ceremonyReporter: harness.reporter,
    });
    const rejected = expect(pending).rejects.toThrow('Passkey popup was closed');
    harness.popup.closed = true;
    await vi.advanceTimersByTimeAsync(250);
    await rejected;
    await vi.advanceTimersByTimeAsync(PASSKEY_POPUP_TIMEOUT_MS);

    expect(harness.reporter.failed).toHaveBeenCalledOnce();
    expect(harness.reporter.finished).not.toHaveBeenCalled();
    harness.expectCleanedUp();
  });

  it.each([
    { ready: false, message: 'Passkey popup did not load' },
    { ready: true, message: 'Passkey popup timed out' },
  ])('distinguishes timeout after ready=$ready', async ({ ready, message }) => {
    const harness = createHarness();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
      ceremonyReporter: harness.reporter,
    });
    const rejected = expect(pending).rejects.toThrow(message);
    if (ready) harness.ready();
    await vi.advanceTimersByTimeAsync(PASSKEY_POPUP_TIMEOUT_MS);
    await rejected;

    expect(harness.reporter.failed).toHaveBeenCalledExactlyOnceWith({
      ...GET_INFO,
      error: expect.objectContaining({ message }),
    });
    expect(harness.reporter.finished).not.toHaveBeenCalled();
    expect(harness.popup.close).toHaveBeenCalledOnce();
    harness.expectCleanedUp();
  });

  it('lets a ceremony started a minute after the popup opened use its whole timeout', async () => {
    const harness = createHarness();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD);
    const request = harness.ready();
    await vi.advanceTimersByTimeAsync(60_000 + PASSKEY_CEREMONY_TIMEOUT_MS - 1);
    const result = { signatureBase64Url: 'late' };
    harness.emit({
      type: PASSKEY_POPUP_RESPONSE_EVENT,
      requestId: request.requestId,
      success: true,
      result,
    });
    await expect(pending).resolves.toBe(result);
    harness.expectCleanedUp();
  });

  it('tells the popup when it may show raw error text', async () => {
    for (const show of [true, false]) {
      setPasskeyPopupErrorDetails(show);
      const harness = createHarness();
      const pending = requestPasskeyPopup('get', GET_PAYLOAD);
      const request = harness.ready();
      expect(request.showErrorDetails).toBe(show ? true : undefined);
      harness.emit({
        type: PASSKEY_POPUP_RESPONSE_EVENT,
        requestId: request.requestId,
        success: true,
        result: {},
      });
      await pending;
    }
  });

  it('preserves original popup results and credential JSON with exactly one completion', async () => {
    const harness = createHarness();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
      ceremonyReporter: harness.reporter,
    });
    const request = harness.ready();
    harness.ready();
    expect(harness.popup.postMessage).toHaveBeenCalledExactlyOnceWith(
      {
        type: PASSKEY_POPUP_REQUEST_EVENT,
        requestId: expect.any(String),
        action: 'get',
        payload: GET_PAYLOAD,
      },
      ORIGIN
    );
    const result = {
      signatureBase64Url: 'normalized-wallet-signature',
      credentialJson: {
        id: 'AQID',
        rawId: 'AQID',
        type: 'public-key',
        response: {
          clientDataJSON: 'BwgJ',
          authenticatorData: 'BAUG',
          signature: 'MAYCAQECAQI',
        },
      },
    };
    const response = {
      type: PASSKEY_POPUP_RESPONSE_EVENT,
      requestId: request.requestId,
      success: true,
      result,
    };
    harness.emit(response);
    harness.emit(response);

    await expect(pending).resolves.toBe(result);
    await vi.advanceTimersByTimeAsync(PASSKEY_POPUP_TIMEOUT_MS);
    expect(harness.reporter.finished).toHaveBeenCalledExactlyOnceWith({
      ...GET_INFO,
      credential: result.credentialJson,
    });
    expect(harness.reporter.failed).not.toHaveBeenCalled();
    expect(harness.popup.close).toHaveBeenCalledOnce();
    harness.expectCleanedUp();
  });

  it('ignores unrelated responses and preserves the popup error name and message', async () => {
    const harness = createHarness();
    const pending = requestPasskeyPopup('get', GET_PAYLOAD, undefined, {
      ceremonyReporter: harness.reporter,
    });
    const request = harness.ready();
    const response = {
      type: PASSKEY_POPUP_RESPONSE_EVENT,
      requestId: request.requestId,
      success: false,
      error: {
        name: 'NotAllowedError',
        message: 'User cancelled the passkey prompt',
      },
    };
    harness.emit({ ...response, requestId: 'other-request' });
    harness.emit(response, 'https://other.example');
    harness.emit(response, ORIGIN, {});
    expect(harness.reporter.failed).not.toHaveBeenCalled();
    expect(harness.popup.close).not.toHaveBeenCalled();
    const rejected = expect(pending).rejects.toMatchObject(response.error);
    harness.emit(response);
    await rejected;

    expect(harness.reporter.failed).toHaveBeenCalledExactlyOnceWith({
      ...GET_INFO,
      error: expect.objectContaining(response.error),
    });
    expect(harness.reporter.finished).not.toHaveBeenCalled();
    harness.expectCleanedUp();
  });

  it('reports a preopened registration popup without opening another window', async () => {
    const harness = createHarness();
    const pending = requestPasskeyPopup(
      'create',
      {
        alias: 'Phone',
        userId: 'profile-1',
        rpId: 'wallet.example',
      },
      harness.popup as unknown as Window,
      { ceremonyReporter: harness.reporter }
    );
    const request = harness.ready();
    const result = {
      credentialId: 'AQID',
      publicKeyX: '00',
      publicKeyY: '11',
      rpId: 'wallet.example',
    };
    harness.emit({
      type: PASSKEY_POPUP_RESPONSE_EVENT,
      requestId: request.requestId,
      success: true,
      result,
    });

    await expect(pending).resolves.toBe(result);
    expect(harness.browser.open).not.toHaveBeenCalled();
    expect(harness.reporter.started).toHaveBeenCalledExactlyOnceWith({
      kind: 'create',
      mode: 'popup',
      allowCredentials: undefined,
    });
    expect(harness.reporter.finished).toHaveBeenCalledOnce();
    harness.expectCleanedUp();
  });
});
