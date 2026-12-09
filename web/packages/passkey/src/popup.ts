import { PASSKEY_POPUP_LAUNCH_HTML } from './launch-splash';
import { getPasskeyPopupReview } from './capabilities';
import {
  reportPasskeyCeremony,
  type PasskeyReportingOptions,
} from './reporter';
import type {
  PasskeyPopupAction,
  PasskeyPopupRequestPayload,
  PasskeyPopupRequest,
  PasskeyPopupResponse,
} from './types';

export const PASSKEY_POPUP_PATH = '/passkey/popup';
export const PASSKEY_POPUP_READY_EVENT = 'thru:passkey-popup-ready';
export const PASSKEY_POPUP_REQUEST_EVENT = 'thru:passkey-popup-request';
export const PASSKEY_POPUP_RESPONSE_EVENT = 'thru:passkey-popup-response';
export const PASSKEY_POPUP_CHANNEL = 'thru:passkey-popup-channel';

/** The WebAuthn `timeout` hint for create() and get(). Its clock starts when
 *  the ceremony starts, not when the popup opens. */
export const PASSKEY_CEREMONY_TIMEOUT_MS = 60000;

/** How long the opener waits for a popup response, counted from when it
 *  sends the request (a window preopened on the tap opened a moment
 *  earlier): a minute to start the ceremony plus the ceremony's own
 *  timeout, so a slow passkey sheet is not closed mid-ceremony. The popup page
 *  uses it to stay inside that window. */
export const PASSKEY_POPUP_TIMEOUT_MS = 60000 + PASSKEY_CEREMONY_TIMEOUT_MS;

export function closePopup(popup: Window | null | undefined): void {
  if (popup && !popup.closed) {
    popup.close();
  }
}

export function openPasskeyPopupWindow(): Window {
  const url = new URL(PASSKEY_POPUP_PATH, window.location.origin);
  const params = new URLSearchParams(window.location.search);
  for (const key of [
    'tn_wallet_network',
    'tn_network_switching',
    'tn_default_rpc_url',
    'tn_default_network_name',
    'tn_transaction_signing_scheme',
    'tn_parent_origin',
  ]) {
    const value = params.get(key);
    if (value !== null) url.searchParams.set(key, value);
  }
  const active = params.get('tn_active_network');
  if (active) url.searchParams.set('tn_wallet_network', active);
  url.searchParams.set('tn_network_pinned', '1');
  const popupUrl = url.toString();
  const popup = window.open(
    '',
    'thru_passkey_popup',
    'popup=yes,width=440,height=640',
  );

  if (!popup) {
    throw new Error('Passkey popup was blocked');
  }

  /* A new window is blank white until the popup page's first byte; paint the
     launch splash into it now. The browser keeps it on screen until the popup
     page paints. */
  try {
    popup.document.open();
    popup.document.write(PASSKEY_POPUP_LAUNCH_HTML);
    popup.document.close();
  } catch {
    /* Cosmetic only: navigate regardless. */
  }
  popup.location.replace(popupUrl);

  return popup;
}

let popupShowsErrorDetails = false;

/** Let later popup requests from this document show raw error text. The
 *  hosted wallet enables it in developer mode; production shows only that the
 *  request failed. */
export function setPasskeyPopupErrorDetails(show: boolean): void {
  popupShowsErrorDetails = show;
}

function createPopupRequestId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `passkey_${Date.now()}_${rand}`;
}

export async function requestPasskeyPopup<T>(
  action: PasskeyPopupAction,
  payload: PasskeyPopupRequestPayload,
  preopenedPopup?: Window | null,
  options: PasskeyReportingOptions = {},
): Promise<T> {
  return reportPasskeyCeremony(
    options.ceremonyReporter,
    {
      kind: action === 'create' ? 'create' : 'get',
      mode: 'popup',
      allowCredentials: action === 'get' ? true : undefined,
    },
    () =>
      requestPasskeyPopupImpl<T>(
        action,
        payload,
        preopenedPopup,
        options.signal,
      ),
  );
}

async function requestPasskeyPopupImpl<T>(
  action: PasskeyPopupAction,
  payload: PasskeyPopupRequestPayload,
  preopenedPopup?: Window | null,
  signal?: AbortSignal,
): Promise<T> {
  if (typeof window === 'undefined') {
    throw new Error('Passkey popup is only available in the browser');
  }

  const requestId = createPopupRequestId();
  const targetOrigin = window.location.origin;
  let popup: Window | null = preopenedPopup ?? null;
  const channel =
    typeof BroadcastChannel !== 'undefined'
      ? new BroadcastChannel(PASSKEY_POPUP_CHANNEL)
      : null;

  return new Promise<T>((resolve, reject) => {
    let timeout: ReturnType<typeof setTimeout> | null = null;
    let closePoll: ReturnType<typeof setInterval> | null = null;
    let requestSent = false;

    const cleanup = () => {
      signal?.removeEventListener('abort', onAbort);
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      if (closePoll) {
        clearInterval(closePoll);
        closePoll = null;
      }
      window.removeEventListener('message', handleMessage);
      if (channel) {
        channel.removeEventListener('message', handleChannelMessage);
        channel.close();
      }
    };

    const onAbort = () => {
      cleanup();
      closePopup(popup);
      reject(new DOMException('Passkey request cancelled', 'AbortError'));
    };

    const sendRequest = (viaChannel: boolean) => {
      if (requestSent) {
        return;
      }
      requestSent = true;

      const review = getPasskeyPopupReview();
      const request: PasskeyPopupRequest = {
        type: PASSKEY_POPUP_REQUEST_EVENT,
        requestId,
        action,
        payload,
        ...(popupShowsErrorDetails ? { showErrorDetails: true } : {}),
        ...(review ? { review } : {}),
      };

      if (viaChannel) {
        channel?.postMessage(request);
        return;
      }

      popup?.postMessage(request, targetOrigin);
    };

    const handleResponse = (data: PasskeyPopupResponse) => {
      if (data.requestId !== requestId) {
        return;
      }

      cleanup();
      if (popup && !popup.closed) {
        popup.close();
      }

      if (data.success) {
        resolve(
          (data as Extract<PasskeyPopupResponse, { success: true }>)
            .result as T,
        );
      } else {
        const err = new Error(data.error?.message || 'Passkey popup failed');
        if (data.error?.name) {
          (err as { name?: string }).name = data.error.name;
        }
        reject(err);
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== targetOrigin || event.source !== popup) {
        return;
      }

      const data = event.data as PasskeyPopupResponse | { type?: string };
      if (!data || typeof data !== 'object') {
        return;
      }

      if (data.type === PASSKEY_POPUP_READY_EVENT) {
        if (popup && event.source !== popup) {
          return;
        }
        sendRequest(false);
        return;
      }

      if (data.type === PASSKEY_POPUP_RESPONSE_EVENT && 'requestId' in data) {
        handleResponse(data as PasskeyPopupResponse);
      }
    };

    window.addEventListener('message', handleMessage);

    const handleChannelMessage = (event: MessageEvent) => {
      const data = event.data as PasskeyPopupResponse | { type?: string };
      if (!data || typeof data !== 'object') {
        return;
      }

      if (data.type === PASSKEY_POPUP_READY_EVENT) {
        sendRequest(true);
        return;
      }

      if (data.type === PASSKEY_POPUP_RESPONSE_EVENT && 'requestId' in data) {
        handleResponse(data as PasskeyPopupResponse);
      }
    };

    if (channel) {
      channel.addEventListener('message', handleChannelMessage);
    }

    signal?.addEventListener('abort', onAbort, { once: true });
    if (signal?.aborted) {
      onAbort();
      return;
    }

    if (!popup) {
      try {
        popup = openPasskeyPopupWindow();
      } catch (error) {
        cleanup();
        reject(error);
        return;
      }
    }

    timeout = setTimeout(() => {
      cleanup();
      try {
        popup?.close();
      } catch {
        /* ignore */
      }
      reject(
        new Error(
          requestSent
            ? 'Passkey popup timed out'
            : 'Passkey popup did not load',
        ),
      );
    }, PASSKEY_POPUP_TIMEOUT_MS);

    closePoll = setInterval(() => {
      if (popup && popup.closed) {
        cleanup();
        reject(new Error('Passkey popup was closed'));
      }
    }, 250);
  });
}
