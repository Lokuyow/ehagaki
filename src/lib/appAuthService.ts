import { AuthService } from './authService';
import { authStoreSessionSink, keyManager } from './appAuthSession';
import { createAppNip49Codec } from './appNip49Codec';
import { createPasskeyUnlock, type PasskeyUnlock } from '@ehagaki/nostr-login-core/passkeyUnlock';
import { EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO } from './appKeyProtectionNames';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from './appLoginStorageKeys';
import { getAppRuntimeEnvironment } from './appRuntimeEnvironment';
import { getAppStorage } from './appStorage';
import { nip46Service } from './appNip46Service';
import { parentClientAuthService } from './parentClientAuthService';

export type { PendingNip46AuthSession } from './authService';

const runtimeEnvironment = getAppRuntimeEnvironment();

/** Passkey unlock for encrypted keys; only where this page keeps nsec keys itself. */
function createAppPasskeyUnlock(): PasskeyUnlock | undefined {
    if (!runtimeEnvironment.localNsecAuthEnabled || typeof window === 'undefined') return undefined;
    return createPasskeyUnlock({
        credentials: window.navigator.credentials,
        crypto: window.crypto,
        publicKeyCredential: typeof PublicKeyCredential === 'undefined' ? undefined : PublicKeyCredential,
        isSecureContext: window.isSecureContext,
        rpId: window.location.hostname,
        rpName: 'eHagaki',
        hkdfInfo: EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO,
    });
}

/** The app's login service, reporting sessions to `authStore`. */
export const authService = new AuthService({
    session: authStoreSessionSink,
    // The same instance signs, so keys unlocked here are the ones it reads.
    keyManager,
    nip49Codec: createAppNip49Codec(),
    passkeyUnlock: createAppPasskeyUnlock(),
    nip46Service,
    parentClientAuthService,
    localStorage: getAppStorage(),
    storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS,
    serviceWorkerEnabled: runtimeEnvironment.serviceWorkerEnabled,
    localNsecAuthEnabled: runtimeEnvironment.localNsecAuthEnabled,
    publicKeyAuthEnabled: runtimeEnvironment.publicKeyAuthEnabled,
});
