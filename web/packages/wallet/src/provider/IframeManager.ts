import { BridgeNetworkState } from '../bridge-network-state';
import { TELEMETRY_EVENTS, type TelemetryAppContext } from '../observability';
import type {
  InferSuccessfulPostMessageResponse,
  PostMessageEvent,
  PostMessageRequest,
  PostMessageResponse,
  TelemetryContextMessage,
} from './types/messages';
import type {
  IframeReadyData,
  RequestKeepAliveEventPayload,
  UiHideEventPayload,
  UiEdgeEventPayload,
  WalletCancelRequestMessage,
  WalletDeveloperModeMessage,
  WalletTheme,
  WalletThemeMessage,
} from '../protocol';
import {
  WALLET_CANCEL_REQUEST_MESSAGE_TYPE,
  WALLET_DEVELOPER_MODE_MESSAGE_TYPE,
  WALLET_DEVELOPER_MODE_SEARCH_PARAM,
  WALLET_THEME_MESSAGE_TYPE,
} from '../protocol';
import {
  getSafeRequestTelemetryFields,
  getSafeResponseTelemetryFields,
} from '../internal/telemetry-fields';
import type { TelemetryClient } from '../telemetry';
import {
  EMBEDDED_PROVIDER_EVENTS,
  ErrorCode,
  IFRAME_READY_EVENT,
  POST_MESSAGE_EVENT_TYPE,
  POST_MESSAGE_REQUEST_TYPES,
  TELEMETRY_CONTEXT_MESSAGE_TYPE,
  createRequestId,
} from './types/messages';

const TRUSTED_IFRAME_ORIGINS = [
  'https://app.tid.sh',
  'https://staging-app.tid.sh',
  'https://wallet.tid.sh',
  'https://wallet.staging.web.5f1.net',
];

/* How long a request may go without a sign of life from the wallet. While
   the wallet shows a sheet for a request it sends `request_keepalive`, which
   restarts the timer (a Ledger review with blind signing or account settings
   can take far longer than 5 minutes), so the timeout only releases a host
   whose wallet frame stopped answering. */
const SLOW_REQUEST_TIMEOUT_MS = 5 * 60 * 1000;
const FAST_REQUEST_TIMEOUT_MS = 30 * 1000;
const MANAGED_HIDE_MAX_EXIT_MS = 1000;
const MANAGED_HIDE_FALLBACK_MS = 4000;
const PARENT_ORIGIN_SEARCH_PARAM = 'tn_parent_origin';
const THEME_SEARCH_PARAM = 'tn_theme';
/* A cross-origin frame needs each feature delegated: WebAuthn for passkeys,
   payment for Coinbase Apple Pay, clipboard-write (Chromium blocks it
   otherwise), and web-share for the system share sheet. */
export function walletIframeAllow(walletUrl: string): string {
  const origin = new URL(walletUrl).origin;
  return `publickey-credentials-get ${origin}; publickey-credentials-create ${origin}; payment *; clipboard-write ${origin}; web-share ${origin}`;
}

/** @deprecated Use walletIframeAllow with the configured wallet URL. */
export const WALLET_IFRAME_ALLOW = walletIframeAllow('https://app.tid.sh');
const WALLET_IFRAME_BACKGROUND = 'transparent';

/* Requests the wallet answers by asking the user, disconnect included. */
const SLOW_REQUEST_TYPES: ReadonlySet<string> = new Set([
  POST_MESSAGE_REQUEST_TYPES.CONNECT,
  POST_MESSAGE_REQUEST_TYPES.DISCONNECT,
  POST_MESSAGE_REQUEST_TYPES.SIGN_MESSAGE,
  POST_MESSAGE_REQUEST_TYPES.SIGN_TRANSACTION,
  POST_MESSAGE_REQUEST_TYPES.MANAGE_ACCOUNTS,
  POST_MESSAGE_REQUEST_TYPES.ACCOUNT_MENU,
  POST_MESSAGE_REQUEST_TYPES.CREATE_SIGNING_SESSION,
  POST_MESSAGE_REQUEST_TYPES.CREATE_SIGNING_SESSION_INSTRUCTION,
  POST_MESSAGE_REQUEST_TYPES.CONFIRM_SIGNING_SESSION,
  POST_MESSAGE_REQUEST_TYPES.DEPOSIT,
]);

function isPrivateIpv4Host(hostname: string): boolean {
  const parts = hostname.split('.').map((part) => Number(part));
  if (
    parts.length !== 4 ||
    parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)
  ) {
    return false;
  }

  const [a, b] = parts;
  return (
    a === 10 ||
    a === 127 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 100 && b >= 64 && b <= 127)
  );
}

function isDevelopmentHostname(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '::1' ||
    !hostname.includes('.') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.ts.net') ||
    isPrivateIpv4Host(hostname)
  );
}

function isAllowedDevelopmentOrigin(url: URL): boolean {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  if (process.env.NODE_ENV === 'production') return false;

  /* A dev SSR pass constructs the SDK before a window exists; the client
     re-validates, so allow only a development-shaped wallet hostname. */
  if (typeof window === 'undefined') {
    return isDevelopmentHostname(url.hostname.toLowerCase());
  }

  const appHostname = window.location.hostname.toLowerCase();
  if (!isDevelopmentHostname(appHostname)) return false;

  return isDevelopmentHostname(url.hostname.toLowerCase());
}

function validateIframeOrigin(iframeUrl: string): void {
  let url: URL;
  try {
    url = new URL(iframeUrl);
  } catch {
    throw new Error(
      `Invalid iframe URL: ${iframeUrl}. URL must be a valid absolute URL.`,
    );
  }

  const origin = url.origin;
  const isAllowed =
    TRUSTED_IFRAME_ORIGINS.includes(origin) || isAllowedDevelopmentOrigin(url);

  if (!isAllowed) {
    throw new Error(
      `Untrusted iframe origin: ${origin}. ` +
        `Only trusted wallet origins are allowed: ${TRUSTED_IFRAME_ORIGINS.join(', ')}. ` +
        `Development builds also allow localhost, LAN, and Tailscale wallet origins. ` +
        `This security check prevents malicious websites from loading unauthorized wallet iframes.`,
    );
  }
}

function getCurrentWindowOrigin(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const origin = window.location.origin;
  if (!origin || origin === 'null') {
    return null;
  }

  return origin;
}

const HTTPS_DEVELOPMENT_DOCS_URL =
  'https://thru.org/docs/wallet/embedded-wallet-integration/#serve-your-app-over-https-in-development';
let warnedHttpHost = false;

function isLocalhostHostname(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname === '[::1]' ||
    hostname.startsWith('127.')
  );
}

/* Browsers refuse passkeys inside the wallet frame when this page is plain
   HTTP, even http://localhost (Chrome reports "TLS certificate errors"). On a
   localhost page the wallet continues them in a new window, and a localhost
   wallet frame is exempt. Any other HTTP page is not a secure context, which
   leaves the frame without passkeys at all. */
function warnIfHttpHost(walletOrigin: string): void {
  if (warnedHttpHost || typeof window === 'undefined') return;
  if (window.location.protocol !== 'http:') return;
  const insecurePage = window.isSecureContext === false;
  if (!insecurePage && isLocalhostHostname(new URL(walletOrigin).hostname))
    return;
  warnedHttpHost = true;
  console.warn(
    `[WalletSDK] ${window.location.origin} is served over HTTP. ` +
      (insecurePage
        ? `Passkeys are unavailable in the embedded wallet on this page. ` +
          `Serve your app over HTTPS, or use http://localhost during development: `
        : `Browsers block passkeys inside the embedded wallet on HTTP pages, so passkey ` +
          `prompts continue in a new window. Serve your app over HTTPS in development: `) +
      HTTPS_DEVELOPMENT_DOCS_URL,
  );
}

export class IframeManager {
  private readonly networkState = new BridgeNetworkState(
    () => this.rejectPendingRequests(
      'Wallet network changed; reconnect.', ErrorCode.NETWORK_CHANGED,
    ),
    (network) => this.onEvent?.('network_changed', network),
  );
  waitForNetwork(scope: string, name?: string): Promise<void> {
    return this.networkState.waitForNetwork(scope, name);
  }
  supportsNetworkSwitching() {
    return this.networkState.supported;
  }
  getNetwork() {
    return this.networkState.network;
  }
  getNetworkGeneration() {
    return this.networkState.generation;
  }

  private iframe: HTMLIFrameElement | null = null;
  private edgeStrip: HTMLDivElement | null = null;
  private iframeUrl: string;
  private iframeOrigin: string;
  private frameId: string;
  private messageHandlers = new Map<
    string,
    (response: PostMessageResponse) => void
  >();
  /* Restarts a pending request's timeout; called on a keep-alive. */
  private requestTimers = new Map<string, () => void>();
  private messageListener: ((event: MessageEvent) => void) | null = null;
  private readyPromise: Promise<void> | null = null;
  private displayMode: 'modal' | 'inline' = 'modal';
  private inlineContainer: HTMLElement | null = null;
  private visible = false;
  private hostInerted = new Set<Element>();
  private hostInertObserver: MutationObserver | null = null;
  private hostFocus: Element | null = null;
  private managedHide = false;
  private uiClaimed = false;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  private hideFallbackTimer: ReturnType<typeof setTimeout> | null = null;
  private hiddenWaiters: Array<() => void> = [];
  private telemetry?: TelemetryClient;
  private theme: WalletTheme = 'light';
  /* The theme changed after the frame URL was built, so a wallet document
     that reloads in place must be told again. */
  private themeUpdated = false;
  /* The host's developer mode: on the URL for the first load, by message
     when it changes (see setDeveloperMode). */
  private developerMode = false;
  private developerModeUpdated = false;
  private telemetryAppContextId?: string;
  private telemetryContext?: TelemetryAppContext;
  private telemetryContextUpdated = false;

  public onEvent?: (eventType: string, payload: any) => void;

  constructor(
    iframeUrl: string,
    telemetry?: TelemetryClient,
    options: { theme?: WalletTheme; developerMode?: boolean } = {},
  ) {
    validateIframeOrigin(iframeUrl);

    this.iframeUrl = iframeUrl;
    this.theme = options.theme ?? 'light';
    this.developerMode = options.developerMode === true;
    this.iframeOrigin = new URL(iframeUrl).origin;
    /* Used to correlate postMessage traffic with the correct iframe instance.
       Important in dev (React Strict Mode) where iframes can be created twice. */
    this.frameId = createRequestId('frame');
    this.telemetry = telemetry;
    this.record(TELEMETRY_EVENTS.BRIDGE_CONSTRUCTED, {
      severity: 'debug',
    });
  }

  private record(
    event: string,
    fields: Parameters<TelemetryClient['record']>[1] = {},
  ): void {
    this.telemetry?.record(event, {
      source: 'bridge',
      frameId: this.frameId,
      ...fields,
    });
  }

  getWalletOrigin(): string {
    return this.iframeOrigin;
  }

  getIframeSrc(): string {
    const url = new URL(this.iframeUrl);
    url.searchParams.set('tn_frame_id', this.frameId);
    const parentOrigin = getCurrentWindowOrigin();
    if (parentOrigin) {
      url.searchParams.set(PARENT_ORIGIN_SEARCH_PARAM, parentOrigin);
    }
    url.searchParams.set(THEME_SEARCH_PARAM, this.theme);
    if (this.developerMode) url.searchParams.set(WALLET_DEVELOPER_MODE_SEARCH_PARAM, '1');
    else url.searchParams.delete(WALLET_DEVELOPER_MODE_SEARCH_PARAM);
    return url.toString();
  }

  setDeveloperMode(enabled: boolean): void {
    if (enabled === this.developerMode) return;
    this.developerMode = enabled;
    this.developerModeUpdated = true;
    this.sendDeveloperMode();
  }

  private sendDeveloperMode(): void {
    this.postControlMessage({
      type: WALLET_DEVELOPER_MODE_MESSAGE_TYPE,
      enabled: this.developerMode,
    });
  }

  /* Best effort: a frame not on the wallet origin yet has no listener and
     holds no request, and its ready handshake resends theme and developer
     mode. */
  private postControlMessage(
    message:
      | Pick<WalletThemeMessage, 'type' | 'theme'>
      | Pick<WalletDeveloperModeMessage, 'type' | 'enabled'>
      | Pick<WalletCancelRequestMessage, 'type' | 'requestId'>,
  ): void {
    const target = this.iframe?.contentWindow;
    const origin = getCurrentWindowOrigin();
    if (!target || !origin) return;
    try {
      target.postMessage({ ...message, origin, frameId: this.frameId }, this.iframeOrigin);
    } catch {
      /* Not on the wallet origin yet. */
    }
  }

  getTheme(): WalletTheme {
    return this.theme;
  }

  setTheme(theme: WalletTheme): void {
    if (theme === this.theme) return;
    this.theme = theme;
    this.themeUpdated = true;
    if (this.iframe) {
      this.applyIframeStyles();
      /* applyIframeStyles replaces cssText, which drops the visibility styles. */
      this.setVisibility(this.visible);
    }
    this.sendTheme();
  }

  private sendTheme(): void {
    this.postControlMessage({ type: WALLET_THEME_MESSAGE_TYPE, theme: this.theme });
  }

  get walletOrigin(): string {
    return this.iframeOrigin;
  }

  rejectPendingRequests(
    message = 'User rejected the request',
    code: ErrorCode = ErrorCode.USER_REJECTED,
  ): void {
    for (const [id, handler] of Array.from(this.messageHandlers.entries())) {
      handler({
        id,
        success: false,
        error: {
          code,
          message,
        },
      });
    }
  }

  async createIframe(): Promise<void> {
    if (this.readyPromise) {
      this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_CREATE_REUSED, {
        severity: 'debug',
      });
      return this.readyPromise;
    }

    warnIfHttpHost(this.iframeOrigin);
    const startedAt = Date.now();
    this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_CREATE_STARTED, {
      operation: 'initialize',
    });
    this.readyPromise = (async () => {
      if (!this.iframe) {
        this.iframe = document.createElement('iframe');
        this.iframe.title = 'Thru Wallet';
        this.iframe.src = this.getIframeSrc();
        this.iframe.addEventListener('load', () => {
          this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_LOADED, {
            operation: 'initialize',
            durationMs: Date.now() - startedAt,
          });
        });
        this.iframe.addEventListener('error', () => {
          this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_LOAD_FAILED, {
            operation: 'initialize',
            outcome: 'error',
            severity: 'error',
            durationMs: Date.now() - startedAt,
          });
        });
        this.iframe.allow = walletIframeAllow(this.iframe.src);
        this.applyIframeStyles();
        this.setVisibility(false);

        if (this.displayMode === 'inline' && this.inlineContainer) {
          this.inlineContainer.appendChild(this.iframe);
        } else {
          document.body.appendChild(this.iframe);
        }

        this.messageListener = this.handleMessage.bind(this);
        window.addEventListener('message', this.messageListener);
      }

      try {
        await this.waitForReady();
      } catch (error) {
        /* One more try before giving up: a slow first load (cold caches, a
           slow name lookup) can push the wallet's ready past the deadline
           while the second load, warm, is quick. Without this a host that
           auto-restores its session shows "signed out" until the user
           reloads by hand. */
        if (
          !(error instanceof Error) ||
          !/ready timeout/i.test(error.message) ||
          !this.iframe
        ) {
          throw error;
        }
        this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_READY_RETRY, {
          operation: 'initialize',
          outcome: 'retry',
          severity: 'warn',
          durationMs: Date.now() - startedAt,
        });
        this.iframe.src = this.getIframeSrc();
        await this.waitForReady();
      }
      this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_READY, {
        operation: 'initialize',
        outcome: 'success',
        durationMs: Date.now() - startedAt,
      });
    })().catch((error) => {
      this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_CREATE_FAILED, {
        operation: 'initialize',
        outcome: 'error',
        severity: 'error',
        durationMs: Date.now() - startedAt,
        message: error,
      });
      this.readyPromise = null;
      throw error;
    });

    return this.readyPromise;
  }

  private waitForReady(): Promise<void> {
    return new Promise((resolve, reject) => {
      let resolved = false;
      let readyHandler: (event: MessageEvent) => void;
      const cleanup = () => {
        if (resolved) {
          return;
        }
        resolved = true;
        window.removeEventListener('message', readyHandler);
        clearTimeout(timeout);
      };

      const timeout = setTimeout(() => {
        cleanup();
        this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_READY_TIMEOUT, {
          operation: 'initialize',
          outcome: 'timeout',
          severity: 'error',
          errorCode: 'IFRAME_READY_TIMEOUT',
          durationMs: 10_000,
        });
        reject(new Error('Iframe ready timeout - wallet failed to load'));
      }, 10000);

      readyHandler = (event: MessageEvent) => {
        if (!this.isMessageFromIframe(event)) {
          return;
        }

        if (event.data?.type === IFRAME_READY_EVENT) {
          this.readCapabilities(event.data);
          cleanup();
          resolve();
        }
      };

      window.addEventListener('message', readyHandler);
    });
  }

  /**
   * Record the load-time correlation values, which the iframe URL already
   * carries, so a later update never clears them by omission.
   */
  primeTelemetryContext(
    appContextId: string | null,
    context: TelemetryAppContext | null,
  ): void {
    this.telemetryAppContextId = appContextId ?? undefined;
    this.telemetryContext = context ?? undefined;
  }

  setTelemetryAppContextId(value: string | null): void {
    this.telemetryAppContextId = value ?? undefined;
    this.telemetryContextUpdated = true;
    this.sendTelemetryContext();
  }

  setTelemetryContext(value: TelemetryAppContext | null): void {
    this.telemetryContext = value ?? undefined;
    this.telemetryContextUpdated = true;
    this.sendTelemetryContext();
  }

  /**
   * Push the current correlation values to an already-loaded wallet so its own
   * telemetry carries them too. Best effort, and only once the host app has
   * changed them: the iframe URL already carries the load-time values.
   */
  sendTelemetryContext(): void {
    if (!this.telemetryContextUpdated) return;
    const target = this.iframe?.contentWindow;
    const parentOrigin = getCurrentWindowOrigin();
    if (!target || !parentOrigin) return;
    const message: TelemetryContextMessage = {
      type: TELEMETRY_CONTEXT_MESSAGE_TYPE,
      origin: parentOrigin,
      frameId: this.frameId,
      ...(this.telemetryAppContextId
        ? { appContextId: this.telemetryAppContextId }
        : {}),
      ...(this.telemetryContext ? { appContext: this.telemetryContext } : {}),
    };
    try {
      target.postMessage(message, this.iframeOrigin);
    } catch {
      /* Telemetry correlation is best effort and never blocks wallet use. */
    }
  }

  async mountInline(container: HTMLElement): Promise<void> {
    this.inlineContainer = container;
    this.displayMode = 'inline';
    await this.createIframe();
    this.showInline();
  }

  showInline(): void {
    this.clearHideTimers();
    this.settleHiddenWaiters();
    if (!this.iframe) {
      this.record(TELEMETRY_EVENTS.BRIDGE_VISIBILITY_IGNORED, {
        severity: 'warn',
        operation: 'show_inline',
        outcome: 'iframe_missing',
      });
      return;
    }
    this.displayMode = 'inline';
    if (
      this.inlineContainer &&
      this.iframe.parentElement !== this.inlineContainer
    ) {
      this.inlineContainer.appendChild(this.iframe);
    }
    this.applyIframeStyles();
    this.setVisibility(true);
  }

  showModal(): void {
    this.clearHideTimers();
    this.settleHiddenWaiters();
    if (!this.iframe) {
      this.record(TELEMETRY_EVENTS.BRIDGE_VISIBILITY_IGNORED, {
        severity: 'warn',
        operation: 'show_modal',
        outcome: 'iframe_missing',
      });
      return;
    }
    this.displayMode = 'modal';
    if (this.iframe.parentElement !== document.body) {
      document.body.appendChild(this.iframe);
    }
    this.applyIframeStyles();
    this.setVisibility(true);
  }

  show(): void {
    this.showModal();
  }

  hide(): Promise<void> {
    if (this.managedHide && this.uiClaimed && this.visible) {
      if (!this.hideFallbackTimer) {
        this.hideFallbackTimer = setTimeout(
          () => this.finishHide(),
          MANAGED_HIDE_FALLBACK_MS,
        );
      }
      return new Promise((resolve) => {
        this.hiddenWaiters.push(resolve);
      });
    }
    this.finishHide();
    return Promise.resolve();
  }

  isInline(): boolean {
    return this.displayMode === 'inline';
  }

  private applyIframeStyles(): void {
    if (!this.iframe) {
      return;
    }

    /* Chrome paints a cross-origin iframe opaque when the element's color
       scheme differs from the embedded document's, so the element carries it. */
    if (this.displayMode === 'inline') {
      this.iframe.style.cssText = `
        position: relative;
        width: 100%;
        height: 100%;
        border: none;
        z-index: 1;
        display: block;
        background: ${WALLET_IFRAME_BACKGROUND};
        color-scheme: ${this.theme};
      `;
      return;
    }

    /* Hosts may set --thru-wallet-frame-max-width to keep the wallet in a
       fixed-width column; unset, the overlay is full-bleed. */
    this.iframe.style.cssText = `
      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: var(--thru-wallet-frame-max-width, none);
      height: 100%;
      border: none;
      z-index: 999999;
      display: block;
      background: ${WALLET_IFRAME_BACKGROUND};
      color-scheme: ${this.theme};
    `;
  }

  private setVisibility(visible: boolean): void {
    if (!this.iframe) {
      return;
    }
    const changed = this.visible !== visible;
    this.visible = visible;
    this.iframe.style.opacity = visible ? '1' : '0';
    this.iframe.style.pointerEvents = visible ? 'auto' : 'none';
    this.iframe.style.visibility = visible ? 'visible' : 'hidden';
    this.setHostInert(visible && this.displayMode === 'modal');
    if (changed) {
      this.record(visible ? 'bridge.iframe.shown' : 'bridge.iframe.hidden', {
        severity: 'debug',
        operation: this.displayMode,
      });
    }
  }

  /* Safari tints its toolbar from a short fixed bottom element, but keeps a stale sample
     from the full-screen transparent frame. 12px clears WebKit's 10px minimum; opacity
     0.2 exceeds its 10% cut-off and is invisible over the sheet's padding. */
  private showEdgeStrip(edgeColor: string): void {
    this.edgeStrip?.remove();
    if (edgeColor.length > 64) return;
    const strip = this.edgeStrip ??= document.createElement('div');
    strip.setAttribute('aria-hidden', 'true');
    strip.style.cssText = `
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      margin: 0 auto;
      width: 100%;
      max-width: var(--thru-wallet-frame-max-width, none);
      height: 12px;
      z-index: 1000000;
      pointer-events: none;
      opacity: 0.2;
    `;
    strip.style.backgroundColor = edgeColor;
    if (strip.style.backgroundColor) document.body.appendChild(strip);
  }

  private setHostInert(inert: boolean): void {
    if (!inert || !this.iframe?.isConnected) {
      /* The edge strip is part of the same hold on the host page. */
      this.edgeStrip?.remove();
      this.hostInertObserver?.disconnect();
      this.hostInertObserver = null;
      this.hostInerted.forEach((element) => element.removeAttribute('inert'));
      this.hostInerted.clear();
      const savedFocus = this.hostFocus;
      this.hostFocus = null;
      if (
        (document.activeElement === document.body || document.activeElement === this.iframe) &&
        (savedFocus instanceof HTMLElement || savedFocus instanceof SVGElement) &&
        savedFocus.isConnected &&
        !savedFocus.closest('[inert]')
      ) {
        savedFocus.focus({ preventScroll: true });
      }
      return;
    }

    if (!this.hostInertObserver) this.hostFocus = document.activeElement === this.iframe ? null : document.activeElement;
    for (const element of Array.from(document.body.children)) {
      if (element === this.iframe || element === this.edgeStrip || element.hasAttribute('inert')) continue;
      /* Popovers may host passkey prompts outside the wallet iframe. */
      if (element.hasAttribute('popover')) continue;
      element.setAttribute('inert', '');
      this.hostInerted.add(element);
    }
    if (!this.hostInertObserver) {
      this.hostInertObserver = new MutationObserver(() => this.setHostInert(true));
      this.hostInertObserver.observe(document.body, { childList: true });
    }
  }

  /* Aborting `signal` asks the wallet to withdraw the request. The request
     still waits for the wallet's answer, and a success that arrives after the
     abort rejects with USER_REJECTED. */
  async sendMessage<TRequest extends PostMessageRequest>(
    request: TRequest,
    signal?: AbortSignal,
  ): Promise<InferSuccessfulPostMessageResponse<TRequest>> {
    const queuedGeneration = this.networkState.network
      ? this.networkState.generation
      : null;
    const startedAt = Date.now();
    const safeRequestFields = getSafeRequestTelemetryFields(request);
    this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_QUEUED, {
      requestId: request.id,
      operation: request.type,
      ...safeRequestFields,
    });
    /* Ensure the iframe has navigated to the wallet origin before we try to
       postMessage to a strict targetOrigin. Otherwise the iframe can still be
       about:blank (same-origin with the dapp) and postMessage will throw. */
    try {
      if (this.readyPromise) {
        await this.readyPromise;
      } else {
        await this.createIframe();
      }
    } catch (error) {
      this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_FAILED, {
        requestId: request.id,
        operation: request.type,
        outcome: 'iframe_not_ready',
        severity: 'error',
        durationMs: Date.now() - startedAt,
        message: error,
      });
      throw error;
    }

    if (!this.iframe?.contentWindow) {
      this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_FAILED, {
        requestId: request.id,
        operation: request.type,
        outcome: 'iframe_missing',
        severity: 'error',
        durationMs: Date.now() - startedAt,
      });
      throw new Error('Iframe not initialized - call createIframe() first');
    }

    if (
      queuedGeneration !== null &&
      queuedGeneration !== this.networkState.generation
    )
      throw Object.assign(new Error('Wallet network changed; reconnect.'), {
        code: ErrorCode.NETWORK_CHANGED,
      });
    if (signal?.aborted)
      throw Object.assign(new Error('User rejected the request'), {
        code: ErrorCode.USER_REJECTED,
      });

    return new Promise<InferSuccessfulPostMessageResponse<TRequest>>(
      (resolve, reject) => {
      const timeoutMs = SLOW_REQUEST_TYPES.has(request.type)
        ? SLOW_REQUEST_TIMEOUT_MS
        : FAST_REQUEST_TIMEOUT_MS;

      const expire = () => {
        this.messageHandlers.delete(request.id);
        this.requestTimers.delete(request.id);
        this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_TIMEOUT, {
          requestId: request.id,
          operation: request.type,
          outcome: 'timeout',
          severity: 'error',
          errorCode: 'TIMEOUT',
          durationMs: Date.now() - startedAt,
        });
        reject(new Error('Request timeout - wallet did not respond'));
      };
      let timeout = setTimeout(expire, timeoutMs);
      this.requestTimers.set(request.id, () => {
        clearTimeout(timeout);
        timeout = setTimeout(expire, timeoutMs);
      });

        this.messageHandlers.set(
          request.id,
          (response: PostMessageResponse) => {
        clearTimeout(timeout);
        this.messageHandlers.delete(request.id);
        this.requestTimers.delete(request.id);

        if (response.success && signal?.aborted) {
          reject(
            Object.assign(new Error('User rejected the request'), {
              code: ErrorCode.USER_REJECTED,
            }),
          );
          return;
        }
        if (response.success) {
          this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_COMPLETED, {
            requestId: request.id,
            operation: request.type,
            outcome: 'success',
            durationMs: Date.now() - startedAt,
            ...safeRequestFields,
                ...getSafeResponseTelemetryFields(
                  request.type,
                  response.result,
                ),
          });
          resolve(response as InferSuccessfulPostMessageResponse<TRequest>);
        } else {
              const error = new Error(
                response.error?.message || 'Unknown error',
              );
          (error as any).code = response.error?.code;
          (error as any).data = response.error?.data;
          this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_FAILED, {
            requestId: request.id,
            operation: request.type,
            outcome: 'wallet_error',
            severity: 'error',
            errorCode: response.error?.code,
            durationMs: Date.now() - startedAt,
            message: error,
            ...safeRequestFields,
          });
          reject(error);
        }
          },
        );
      signal?.addEventListener(
        'abort',
        () => {
          if (this.messageHandlers.has(request.id))
            this.postControlMessage({
              type: WALLET_CANCEL_REQUEST_MESSAGE_TYPE,
              requestId: request.id,
            });
        },
        { once: true },
      );

      try {
          this.iframe!.contentWindow!.postMessage(
            {
              ...request,
              networkScope: this.networkState.network?.scope,
              networkGeneration:
                request.networkGeneration ?? this.networkState.generation,
            },
            this.iframeOrigin,
          );
        this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_STARTED, {
          requestId: request.id,
          operation: request.type,
          ...safeRequestFields,
        });
      } catch (error) {
        clearTimeout(timeout);
        this.messageHandlers.delete(request.id);
        this.requestTimers.delete(request.id);
        this.record(TELEMETRY_EVENTS.BRIDGE_REQUEST_FAILED, {
          requestId: request.id,
          operation: request.type,
          outcome: 'post_message_error',
          severity: 'error',
          durationMs: Date.now() - startedAt,
          message: error,
        });
        reject(error);
      }
      },
    );
  }

  private handleMessage(event: MessageEvent): void {
    const rejection = this.messageRejectionReason(event);
    if (rejection) {
      const cameFromManagedIframe =
        !!event.source &&
        !!this.iframe?.contentWindow &&
        event.source === this.iframe.contentWindow;
      if (rejection !== 'origin_mismatch' || cameFromManagedIframe) {
        this.record(TELEMETRY_EVENTS.BRIDGE_MESSAGE_IGNORED, {
          severity: 'warn',
          outcome: rejection,
        });
      }
      return;
    }

    const data = event.data;

    if (data.id && this.messageHandlers.has(data.id)) {
      const handler = this.messageHandlers.get(data.id);
      if (handler) {
        handler(data as PostMessageResponse);
      }
      return;
    }

    if (data?.id) {
      this.record(TELEMETRY_EVENTS.BRIDGE_RESPONSE_IGNORED, {
        severity: 'warn',
        outcome: 'unknown_request',
      });
      return;
    }

    if (data?.type === IFRAME_READY_EVENT) {
      this.readCapabilities(data);
      this.record(TELEMETRY_EVENTS.BRIDGE_IFRAME_READY_RECEIVED, {
        severity: 'debug',
      });
      this.sendTelemetryContext();
      if (this.themeUpdated) this.sendTheme();
      if (this.developerModeUpdated) this.sendDeveloperMode();
      return;
    }

    if (data.type === POST_MESSAGE_EVENT_TYPE) {
      this.handleEvent(data as PostMessageEvent);
      return;
    }

    this.record(TELEMETRY_EVENTS.BRIDGE_MESSAGE_MALFORMED, {
      severity: 'warn',
      outcome: 'unknown_shape',
    });
  }

  private handleEvent(data: PostMessageEvent): void {
    /* The user is still on the wallet's sheet for this request: restart its
       timeout. Bridge housekeeping, not an app event, so it is not passed on. */
    if (data.event === EMBEDDED_PROVIDER_EVENTS.REQUEST_KEEPALIVE) {
      const requestId = (data.data as RequestKeepAliveEventPayload | undefined)
        ?.requestId;
      if (typeof requestId === 'string') this.requestTimers.get(requestId)?.();
      return;
    }
    this.record(TELEMETRY_EVENTS.BRIDGE_EVENT_RECEIVED, {
      operation: data.event,
    });
    if (data.event === EMBEDDED_PROVIDER_EVENTS.UI_SHOW) {
      this.uiClaimed = true;
    } else if (data.event === EMBEDDED_PROVIDER_EVENTS.UI_EDGE) {
      const color = (data.data as UiEdgeEventPayload | undefined)?.color;
      if (this.displayMode === 'modal' && this.visible && typeof color === 'string') {
        this.showEdgeStrip(color);
      } else {
        this.edgeStrip?.remove();
      }
    } else if (data.event === EMBEDDED_PROVIDER_EVENTS.UI_HIDE) {
      const exitMs = (data.data as UiHideEventPayload | undefined)?.exitMs;
      this.hideAfterExit(typeof exitMs === 'number' ? exitMs : 0);
    }
    if (this.onEvent) {
      this.onEvent(data.event, data.data);
    }
  }

  private readCapabilities(data: { data?: unknown }): void {
    const ready = data.data as IframeReadyData | undefined;
    this.networkState.readReady(ready);
    if (ready?.capabilities?.managedHide === true) {
      this.managedHide = true;
    }
  }

  private clearHideTimers(): void {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    if (this.hideFallbackTimer) {
      clearTimeout(this.hideFallbackTimer);
      this.hideFallbackTimer = null;
    }
  }

  private hideAfterExit(exitMs: number): void {
    if (this.displayMode === 'inline' || !this.visible) {
      return;
    }
    this.clearHideTimers();
    this.setHostInert(false);
    const delay = Math.min(Math.max(exitMs, 0), MANAGED_HIDE_MAX_EXIT_MS);
    if (delay === 0) {
      this.finishHide();
      return;
    }
    this.hideTimer = setTimeout(() => this.finishHide(), delay);
  }

  private finishHide(): void {
    this.clearHideTimers();
    this.uiClaimed = false;
    this.setVisibility(false);
    this.settleHiddenWaiters();
  }

  private settleHiddenWaiters(): void {
    const waiters = this.hiddenWaiters;
    this.hiddenWaiters = [];
    waiters.forEach((resolve) => resolve());
  }

  private isMessageFromIframe(event: MessageEvent): boolean {
    return this.messageRejectionReason(event) === null;
  }

  private messageRejectionReason(event: MessageEvent): string | null {
    if (event.origin !== this.iframeOrigin) return 'origin_mismatch';

    const data = event.data as any;
    if (!data || typeof data !== 'object') return 'malformed';
    if (data.frameId !== this.frameId) return 'frame_mismatch';

    /* Some browsers (notably Safari) can provide a null `event.source` for
       cross-origin postMessage events. Frame id + origin is sufficient. */
    if (!event.source) return null;
    if (
      this.iframe?.contentWindow &&
      event.source !== this.iframe.contentWindow
    ) {
      return 'source_mismatch';
    }
    return null;
  }

  destroy(): void {
    this.clearHideTimers();
    this.setHostInert(false);
    this.settleHiddenWaiters();
    this.record(TELEMETRY_EVENTS.BRIDGE_DESTROYED, {
      severity: 'debug',
      outcome:
        this.messageHandlers.size > 0 ? 'pending_requests_dropped' : 'success',
    });
    if (this.iframe) {
      this.iframe.remove();
      this.iframe = null;
    }

    this.readyPromise = null;

    if (this.messageListener) {
      window.removeEventListener('message', this.messageListener);
      this.messageListener = null;
    }

    this.messageHandlers.clear();
    this.requestTimers.clear();
  }
}
