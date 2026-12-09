export type {
  PasskeyRegistrationResult,
  PasskeySigningResult,
  PasskeyDiscoverableSigningResult,
  PasskeyStoredSigningResult,
  PasskeyMetadata,
  PasskeyClientCapabilities,
  PasskeyPopupContext,
  PasskeyPopupReview,
  PasskeyPopupAccount,
  PasskeyStoredSigningOptions,
  PasskeyRegistrationOptions,
} from './types';

export { registerPasskey } from './register';
export { createDistinctPasskeyLabel } from './label';
export type { DistinctPasskeyLabelOptions } from './label';

export { signWithPasskey, signWithStoredPasskey, signWithDiscoverablePasskey } from './sign';

export {
  parseDerSignature,
  normalizeLowS,
  normalizeSignatureComponent,
  P256_N,
  P256_HALF_N,
  bytesToBigIntBE,
  bigIntToBytesBE,
} from '@thru/programs/wallet';

export {
  isWebAuthnSupported,
  preloadPasskeyClientCapabilities,
  getPasskeyClientCapabilities,
  getCachedPasskeyClientCapabilities,
  shouldUsePasskeyPopup,
  setPasskeyPopupReview,
  getPasskeyPopupReview,
  isInIframe,
  type PasskeyPromptAction,
} from './capabilities';

export {
  arrayBufferToBase64Url,
  base64UrlToArrayBuffer,
  bytesToBase64,
  bytesToBase64Url,
  base64UrlToBytes,
  bytesToHex,
  hexToBytes,
  bytesEqual,
  compareBytes,
  uniqueAccounts,
} from '@thru/programs/wallet';

export type {
  PasskeyCeremonyReporter,
  PasskeyCeremonyInfo,
  PasskeyCeremonyCredentialJson,
  PasskeyReportingOptions,
} from './reporter';

export {
  setPasskeyRecoveryHandler,
  cancelPasskeyCeremony,
  preopenPasskeyPopup,
  releasePreopenedPasskeyPopup,
  type PasskeyRecoveryRequest,
  type PasskeyRouteEvent,
} from './ceremony';
export { PasskeyIframeRestrictionError, type PasskeyRestrictionReason } from './capabilities';
export { setPasskeyPopupErrorDetails } from './popup';
