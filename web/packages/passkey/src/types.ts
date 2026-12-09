import type {
  PasskeyRegistrationResult as ProgramRegistrationResult,
  PasskeySigningResult as ProgramSigningResult,
  PasskeyDiscoverableSigningResult as ProgramDiscoverableSigningResult,
  PasskeyMetadata,
} from '@thru/programs/wallet';
import type { PasskeyCeremonyResult, PasskeyReportingOptions } from './reporter';

export type PasskeyRegistrationResult = ProgramRegistrationResult & PasskeyCeremonyResult;
export type PasskeySigningResult = ProgramSigningResult & PasskeyCeremonyResult;
export type PasskeyDiscoverableSigningResult = ProgramDiscoverableSigningResult &
  PasskeyCeremonyResult;

export type { PasskeyMetadata } from '@thru/programs/wallet';

/**
 * Signing result with stored passkey metadata attached.
 */
export interface PasskeyStoredSigningResult extends PasskeySigningResult {
  passkey: PasskeyMetadata;
  accounts?: PasskeyPopupAccount[];
}

/**
 * WebAuthn client capabilities map.
 */
export interface PasskeyClientCapabilities {
  conditionalCreate?: boolean;
  conditionalGet?: boolean;
  credentialProtectionPolicy?: boolean;
  credProps?: boolean;
  minPinLength?: boolean;
  multiFactor?: boolean;
  passkeyPlatformAuthenticator?: boolean;
  largeBlob?: boolean;
  rpId?: boolean;
  userVerifyingPlatformAuthenticator?: boolean;
  relatedOrigins?: boolean;
}

/**
 * Context sent to popup for display purposes.
 */
export interface PasskeyPopupContext {
  appId?: string;
  appName?: string;
  origin?: string;
  /** Set by the wallet when the native host declared the request origin. */
  originIsAppDeclared?: boolean;
  imageUrl?: string;
  preferStoredPasskey?: boolean;
}

/** What the user is approving, shown in the wallet's own top-level window when
 *  the host page could hide the framed sheet. Plain data: it crosses postMessage. */
export interface PasskeyPopupReview {
  site: PasskeyPopupContext;
  title: string;
  description?: string;
  account: string;
  rows: { label: string; value: string; isAddress?: boolean }[];
  /** What the wallet itself read from the transaction, for Developer mode:
   *  the accounts it touches, its decoded instruction and its raw bytes. */
  accounts?: { name: string; address: string; roles: string[] }[];
  instruction?: { typeName: string; value?: unknown; error?: string };
  rawHex?: string;
}

/**
 * Options for stored passkey signing in embedded contexts.
 */
export interface PasskeyStoredSigningOptions extends PasskeyReportingOptions {
  allowPopupFallback?: boolean;
  allowDiscoverableFallback?: boolean;
  /** Prefer an RP-scoped discoverable credential prompt over a stored
   * credential-id lookup. Native WebViews can show misleading
   * app-level "no passkey" UI when allowCredentials is stale, while a
   * discoverable prompt correctly lets the wallet/RP choose the passkey. */
  preferDiscoverable?: boolean;
}

/**
 * Options for passkey registration in embedded contexts.
 */
export interface PasskeyRegistrationOptions extends PasskeyReportingOptions {
  allowPopupFallback?: boolean;
}

/**
 * Account info passed through popup bridge.
 */
export interface PasskeyPopupAccount {
  index: number;
  label?: string;
  publicKey: string;
  path?: string;
  createdAt?: string;
  addressType?: string;
  publicKeyRawBase64?: string;
}

export type PasskeyPopupAction = 'get' | 'create' | 'getStored';

export interface PasskeyPopupGetRequestPayload {
  credentialId: string;
  challengeBase64Url: string;
  rpId: string;
  /** Lead the popup's prompt with the hybrid (phone QR) option. */
  preferHybrid?: boolean;
}

export interface PasskeyPopupCreateRequestPayload {
  alias: string;
  userId: string;
  rpId: string;
}

export interface PasskeyPopupGetStoredRequestPayload {
  rpId?: string;
  preferDiscoverable?: boolean;
  /** Lead the popup's prompt with the hybrid (phone QR) option. */
  preferHybrid?: boolean;
  challengeBase64Url: string;
  context?: PasskeyPopupContext;
}

export type PasskeyPopupRequestPayload =
  | PasskeyPopupGetRequestPayload
  | PasskeyPopupCreateRequestPayload
  | PasskeyPopupGetStoredRequestPayload;

export interface PasskeyPopupRequest {
  type: string;
  requestId: string;
  action: PasskeyPopupAction;
  payload: PasskeyPopupRequestPayload;
  /** Approval details to review in the wallet's own window. */
  review?: PasskeyPopupReview;
  /** Whether the popup may show raw error text; set by the opener with
   *  setPasskeyPopupErrorDetails. Absent means show only that it failed. */
  showErrorDetails?: boolean;
}

export interface PasskeyPopupSigningResult extends PasskeyCeremonyResult {
  signatureBase64Url: string;
  authenticatorDataBase64Url: string;
  clientDataJSONBase64Url: string;
  signatureRBase64Url: string;
  signatureSBase64Url: string;
  authenticatorAttachment?: 'platform' | 'cross-platform' | null;
}

export interface PasskeyPopupStoredPasskey {
  credentialId: string;
  publicKeyX: string;
  publicKeyY: string;
  rpId: string;
  label?: string;
  deviceName?: string;
  devicePlatform?: string;
  browserName?: string;
  authenticatorAttachment?: 'platform' | 'cross-platform' | null;
  createdAt: string;
  lastUsedAt: string;
}

export interface PasskeyPopupStoredSigningResult extends PasskeyPopupSigningResult {
  passkey: PasskeyPopupStoredPasskey;
  accounts?: PasskeyPopupAccount[];
}

export interface PasskeyPopupRegistrationResult extends PasskeyCeremonyResult {
  credentialId: string;
  publicKeyX: string;
  publicKeyY: string;
  rpId: string;
  authenticatorAttachment?: 'platform' | 'cross-platform' | null;
}

export type PasskeyPopupResponse =
  | {
      type: string;
      requestId: string;
      action: 'get';
      success: true;
      result: PasskeyPopupSigningResult;
    }
  | {
      type: string;
      requestId: string;
      action: 'create';
      success: true;
      result: PasskeyPopupRegistrationResult;
    }
  | {
      type: string;
      requestId: string;
      action: 'getStored';
      success: true;
      result: PasskeyPopupStoredSigningResult;
    }
  | {
      type: string;
      requestId: string;
      action: PasskeyPopupAction;
      success: false;
      error: { name?: string; message: string };
    };
