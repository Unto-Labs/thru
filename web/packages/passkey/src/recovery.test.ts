import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import {
  runPasskeyCeremony,
  preopenPasskeyPopup,
  releasePreopenedPasskeyPopup,
  setPasskeyRecoveryHandler,
  type PasskeyRecoveryRequest,
} from './ceremony';
import { resetInlinePasskeyRefusal, setPasskeyPopupReview } from './capabilities';
import type { PasskeyPopupReview } from './types';
import { registerPasskey } from './register';
import { signWithPasskey, signWithStoredPasskey, signWithDiscoverablePasskey } from './sign';

let dispose: (() => void) | undefined;
let request: PasskeyRecoveryRequest | null;
let opened: {
  close: ReturnType<typeof vi.fn>;
  closed: boolean;
  location: { replace: ReturnType<typeof vi.fn> };
};
let open: ReturnType<typeof vi.fn>;
let recovery: Mock<(next: PasskeyRecoveryRequest | null) => void>;
function setup(policy = true) {
  opened = { close: vi.fn(), closed: false, location: { replace: vi.fn() } };
  open = vi.fn(() => opened);
  const parent: any = { location: { origin: 'https://wallet.tid.sh' } };
  parent.parent = parent;
  vi.stubGlobal('window', {
    self: {},
    top: parent,
    parent,
    location: { origin: 'https://app.tid.sh' },
    PublicKeyCredential: function () {},
    isSecureContext: true,
    open,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  vi.stubGlobal('navigator', {
    userAgent: 'Chrome/130.0',
    credentials: { get: vi.fn(), create: vi.fn() },
  });
  vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => policy } });
  request = null;
  recovery = vi.fn((next: PasskeyRecoveryRequest | null) => {
    request = next;
  });
  dispose = setPasskeyRecoveryHandler(recovery);
}
beforeEach(() => {
  resetInlinePasskeyRefusal();
  setup();
});
afterEach(() => {
  releasePreopenedPasskeyPopup();
  dispose?.();
  dispose = undefined;
  vi.unstubAllGlobals();
});
const flush = async () => {
  for (let i = 0; i < 8; i++) await Promise.resolve();
};
const frameError = () =>
  new DOMException(
    'The origin of the document is not the same as its ancestors.',
    'NotAllowedError'
  );

describe('approval window ceremony routing', () => {
  const review: PasskeyPopupReview = {
    site: { appName: 'Meridian', origin: 'https://meridian.xyz' },
    title: 'Approve transaction',
    account: 'taAccount',
    rows: [{ label: 'Program', value: 'taProgram' }],
  };

  afterEach(() => setPasskeyPopupReview?.(null));

  it('uses the preopened get window for a review without ever running inline', async () => {
    setPasskeyPopupReview(review);
    preopenPasskeyPopup('get');
    expect(open).toHaveBeenCalledOnce();
    const inline = vi.fn().mockResolvedValue('inline');
    const popup = vi.fn().mockResolvedValue('signed');

    await expect(runPasskeyCeremony('get', inline, popup)).resolves.toBe('signed');
    expect(inline).not.toHaveBeenCalled();
    expect(popup).toHaveBeenCalledExactlyOnceWith(opened, expect.any(AbortSignal));
    expect(open).toHaveBeenCalledOnce();
    expect(recovery.mock.calls).toEqual([[null]]);
    expect(opened.close).toHaveBeenCalledOnce();
  });

  it('sends a blocked review window to recovery and never falls back to inline', async () => {
    setPasskeyPopupReview(review);
    open.mockReturnValueOnce(null);
    preopenPasskeyPopup('get');
    const inline = vi.fn().mockResolvedValue('inline');
    const popup = vi.fn().mockResolvedValue('signed');
    const result = runPasskeyCeremony('get', inline, popup);

    expect(open).toHaveBeenCalledOnce();
    expect(inline).not.toHaveBeenCalled();
    expect(popup).not.toHaveBeenCalled();
    expect(request).toMatchObject({
      action: 'get',
      route: 'popup',
      restriction: { reason: 'consent-window' },
    });
    request!.retry();
    await expect(result).resolves.toBe('signed');
    expect(popup).toHaveBeenCalledExactlyOnceWith(opened, expect.any(AbortSignal));
    expect(inline).not.toHaveBeenCalled();
  });

  it('ends the request when a recovered review window is cancelled or closed', async () => {
    setPasskeyPopupReview(review);
    open.mockReturnValueOnce(null).mockReturnValueOnce(null);
    preopenPasskeyPopup('get');
    const popup = vi.fn().mockRejectedValue(new Error('Passkey popup was closed'));
    const result = runPasskeyCeremony('get', vi.fn(), popup);
    result.catch(() => {});

    /* Still blocked: the sheet keeps offering the window. */
    request!.retry();
    await flush();
    expect(request?.error).toContain('blocked');
    expect(popup).not.toHaveBeenCalled();

    request!.retry();
    await expect(result).rejects.toThrow('Passkey popup was closed');
    expect(popup).toHaveBeenCalledOnce();
    expect(request).toBeNull();
  });

  it('rejects a blocked review window without a recovery handler instead of running inline', async () => {
    dispose!();
    dispose = undefined;
    setPasskeyPopupReview(review);
    open.mockReturnValueOnce(null);
    preopenPasskeyPopup('get');
    const inline = vi.fn().mockResolvedValue('inline');
    const popup = vi.fn();

    await expect(runPasskeyCeremony('get', inline, popup)).rejects.toMatchObject({
      name: 'PasskeyIframeRestrictionError',
      action: 'get',
      reason: 'consent-window',
    });
    expect(open).toHaveBeenCalledOnce();
    expect(inline).not.toHaveBeenCalled();
    expect(popup).not.toHaveBeenCalled();
    expect(recovery).not.toHaveBeenCalled();
  });
});

describe('explicit ceremony recovery', () => {
  it('uses a restricted create window preopened by the original click without recovery', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    preopenPasskeyPopup('create');
    expect(open).toHaveBeenCalledOnce();
    const inline = vi.fn();
    const popup = vi.fn().mockResolvedValue('created');
    await expect(runPasskeyCeremony('create', inline, popup)).resolves.toBe('created');
    expect(popup).toHaveBeenCalledExactlyOnceWith(opened, expect.any(AbortSignal));
    expect(inline).not.toHaveBeenCalled();
    expect(open).toHaveBeenCalledOnce();
    expect(recovery.mock.calls).toEqual([[null]]);
    expect(opened.close).toHaveBeenCalledOnce();
    releasePreopenedPasskeyPopup();
    expect(opened.close).toHaveBeenCalledOnce();
  });
  it('releases a preopened window no ceremony took', () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    preopenPasskeyPopup('create');
    releasePreopenedPasskeyPopup();
    releasePreopenedPasskeyPopup();
    expect(opened.close).toHaveBeenCalledOnce();
  });
  it('releases an earlier preopened window before opening its replacement', () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    const abandoned = { close: vi.fn(), closed: false, location: { replace: vi.fn() } };
    open.mockReturnValueOnce(abandoned);
    preopenPasskeyPopup('create');
    preopenPasskeyPopup('create');
    expect(abandoned.close).toHaveBeenCalledOnce();
    expect(open).toHaveBeenCalledTimes(2);
    expect(opened.close).not.toHaveBeenCalled();
  });
  it('falls back to recovery when preopening was blocked', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    open.mockReturnValueOnce(null);
    expect(() => preopenPasskeyPopup('create')).not.toThrow();
    const popup = vi.fn().mockResolvedValue('created');
    const result = runPasskeyCeremony('create', vi.fn(), popup);
    expect(request?.route).toBe('popup');
    expect(popup).not.toHaveBeenCalled();
    request!.retry();
    await expect(result).resolves.toBe('created');
    expect(open).toHaveBeenCalledTimes(2);
  });
  it('does not preopen without a restriction', () => {
    preopenPasskeyPopup('create');
    expect(open).not.toHaveBeenCalled();
  });
  it.each(['closed', 'different action'])('ignores a preopened window with %s', async (reason) => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    preopenPasskeyPopup(reason === 'different action' ? 'get' : 'create');
    if (reason === 'closed') opened.closed = true;
    const popup = vi.fn().mockResolvedValue('created');
    const result = runPasskeyCeremony('create', vi.fn(), popup);
    expect(opened.close).toHaveBeenCalledTimes(reason === 'closed' ? 0 : 1);
    expect(popup).not.toHaveBeenCalled();
    expect(request?.route).toBe('popup');
    request!.retry();
    await expect(result).resolves.toBe('created');
  });
  it('rejects a preopened popup failure without showing recovery', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    preopenPasskeyPopup('create');
    await expect(
      runPasskeyCeremony('create', vi.fn(), vi.fn().mockRejectedValue(new Error('Popup closed')))
    ).rejects.toThrow('Popup closed');
    expect(recovery.mock.calls).toEqual([[null]]);
    expect(opened.close).toHaveBeenCalledOnce();
  });
  it('calls inline immediately without capability waits or windows', async () => {
    const inline = vi.fn().mockResolvedValue('signed');
    const result = runPasskeyCeremony('get', inline, vi.fn());
    expect(inline).toHaveBeenCalledOnce();
    await expect(result).resolves.toBe('signed');
    expect(open).not.toHaveBeenCalled();
  });
  it('waits for a fresh click after restriction, prevents duplicates, and returns one result', async () => {
    const inline = vi.fn().mockRejectedValue(frameError());
    let resolve!: (value: string) => void;
    const popup = vi.fn(
      () =>
        new Promise<string>((done) => {
          resolve = done;
        })
    );
    const continuation = vi.fn();
    const result = runPasskeyCeremony('get', inline, popup).then(continuation);
    await flush();
    expect(request?.restriction?.reason).toBe('ancestor-restriction');
    expect(open).not.toHaveBeenCalled();
    const retry = request!.retry;
    retry();
    retry();
    expect(open).toHaveBeenCalledOnce();
    expect(popup).toHaveBeenCalledOnce();
    await expect(runPasskeyCeremony('create', vi.fn(), vi.fn())).rejects.toThrow(
      'already in progress'
    );
    resolve('signed');
    await result;
    expect(continuation).toHaveBeenCalledExactlyOnceWith('signed');
    expect(inline).toHaveBeenCalledOnce();
    expect(request).toBe(null);
    expect(opened.close).toHaveBeenCalled();
  });
  it('sends an HTTP host page straight to popup recovery', async () => {
    Object.assign((window as any).location, {
      hostname: 'app.tid.sh',
      ancestorOrigins: ['http://localhost:3100'],
    });
    const inline = vi.fn();
    const popup = vi.fn().mockResolvedValue('signed');
    const result = runPasskeyCeremony('get', inline, popup);
    await flush();
    expect(inline).not.toHaveBeenCalled();
    expect(request?.route).toBe('popup');
    expect(request?.restriction?.reason).toBe('insecure-host');
    request!.retry();
    await expect(result).resolves.toBe('signed');
    expect(open).toHaveBeenCalledOnce();
  });
  it('keeps blocked and closed popup retries in the recovery sheet', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    open.mockReturnValueOnce(null);
    const popup = vi
      .fn()
      .mockRejectedValueOnce(new Error('Passkey popup was closed'))
      .mockResolvedValue('signed');
    const inline = vi.fn();
    const result = runPasskeyCeremony('get', inline, popup);
    request!.retry();
    await flush();
    expect(request?.error).toContain('blocked');
    request!.retry();
    await flush();
    expect(request?.error).toContain('closed');
    request!.retry();
    await expect(result).resolves.toBe('signed');
    expect(popup).toHaveBeenCalledTimes(2);
    expect(inline).not.toHaveBeenCalled();
  });
  it('cancels waiting recovery and releases the ceremony lock', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    const result = runPasskeyCeremony('get', vi.fn(), vi.fn());
    const rejected = expect(result).rejects.toMatchObject({ name: 'AbortError' });
    request!.cancel();
    await rejected;
    expect(open).not.toHaveBeenCalled();
    vi.stubGlobal('document', {});
    await expect(runPasskeyCeremony('get', async () => 'ok', vi.fn())).resolves.toBe('ok');
  });
  it('unmount aborts popup and ignores late success', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    let resolve!: (value: string) => void;
    const result = runPasskeyCeremony(
      'get',
      vi.fn(),
      () =>
        new Promise<string>((done) => {
          resolve = done;
        })
    );
    const rejected = expect(result).rejects.toMatchObject({ name: 'AbortError' });
    request!.retry();
    dispose!();
    dispose = undefined;
    await rejected;
    resolve('late');
    await flush();
    expect(opened.close).toHaveBeenCalled();
    expect(request).toBe(null);
  });
  it('requires a fresh in-frame click when create lost activation', async () => {
    (navigator as any).userActivation = { isActive: false };
    const inline = vi.fn().mockResolvedValue('created');
    const result = runPasskeyCeremony('create', inline, vi.fn());
    expect(inline).not.toHaveBeenCalled();
    expect(request?.route).toBe('inline');
    request!.retry();
    expect(inline).toHaveBeenCalledOnce();
    await expect(result).resolves.toBe('created');
    expect(open).not.toHaveBeenCalled();
  });
  it('reports typed restrictions without a registered UI', async () => {
    dispose!();
    dispose = undefined;
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    await expect(runPasskeyCeremony('create', vi.fn(), vi.fn())).rejects.toMatchObject({
      name: 'PasskeyIframeRestrictionError',
      action: 'create',
      reason: 'policy-denied',
    });
    expect(open).not.toHaveBeenCalled();
  });
  it('explicit popup mode opens synchronously but respects popup prohibition', async () => {
    const allowsFeature = vi.fn(() => false);
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature } });
    const result = runPasskeyCeremony('get', vi.fn(), async () => 'ok', { promptMode: 'popup' });
    expect(open).toHaveBeenCalledOnce();
    await result;
    await expect(
      runPasskeyCeremony('get', vi.fn(), vi.fn(), {
        promptMode: 'popup',
        allowPopupFallback: false,
      })
    ).rejects.toThrow('disabled');
    expect(open).toHaveBeenCalledOnce();
    expect(allowsFeature).not.toHaveBeenCalled();
  });
  it.each(['NotAllowedError', 'SecurityError', 'AbortError'])(
    'does not recover generic %s with a popup',
    async (name) => {
      await expect(
        runPasskeyCeremony(
          'get',
          async () => {
            throw new DOMException('failure', name);
          },
          vi.fn()
        )
      ).rejects.toMatchObject({ name });
      expect(request).toBe(null);
      expect(open).not.toHaveBeenCalled();
    }
  );
  it('does not open a popup in an insecure context', async () => {
    (window as any).isSecureContext = false;
    await expect(
      runPasskeyCeremony('get', vi.fn(), vi.fn(), { promptMode: 'popup' })
    ).rejects.toThrow('HTTPS');
    expect(open).not.toHaveBeenCalled();
  });
  it('fails closed with an HTTPS error under a non-localhost HTTP page', async () => {
    /* What Chrome exposes to the wallet frame under http://dapp.example. */
    const frame = window as any;
    frame.isSecureContext = false;
    delete frame.PublicKeyCredential;
    Object.assign(frame.location, {
      hostname: 'app.tid.sh',
      ancestorOrigins: ['http://dapp.example'],
    });
    vi.stubGlobal('navigator', { userAgent: 'Chrome/153.0' });
    for (const action of ['get', 'create'] as const) {
      const inline = vi.fn();
      const popup = vi.fn();
      await expect(runPasskeyCeremony(action, inline, popup)).rejects.toThrow(
        'Passkeys require a secure HTTPS connection.'
      );
      expect(inline).not.toHaveBeenCalled();
      expect(popup).not.toHaveBeenCalled();
    }
    expect(request).toBe(null);
    expect(open).not.toHaveBeenCalled();
  });
  it('enforces popup-disabled options across every public ceremony entry point', async () => {
    vi.stubGlobal('document', { permissionsPolicy: { allowsFeature: () => false } });
    vi.mocked(navigator.credentials.get).mockRejectedValue(frameError());
    vi.mocked(navigator.credentials.create).mockRejectedValue(frameError());
    const options = { allowPopupFallback: false };
    for (const call of [
      () => registerPasskey('Wallet', 'id', 'app.tid.sh', options),
      () => signWithPasskey('AQID', new Uint8Array(32), 'app.tid.sh', options),
      () => signWithStoredPasskey(new Uint8Array(32), 'app.tid.sh', null, [], undefined, options),
      () => signWithDiscoverablePasskey(new Uint8Array(32), 'app.tid.sh', options),
    ])
      await expect(call()).rejects.toThrow('ancestors');
    expect(request).toBe(null);
    expect(open).not.toHaveBeenCalled();
  });
});
