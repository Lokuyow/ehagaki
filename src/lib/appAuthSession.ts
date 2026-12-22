import type { AuthSessionSink } from '@ehagaki/nostr-login-core/authSessionSink';
import { getAppStorage } from './appStorage';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from './appLoginStorageKeys';
import { KeyManager } from './keyManager.svelte';
import {
    clearAuthState,
    secretKeyStore,
    setAuthInitialized,
    setNip07Auth,
    setNip46Auth,
    setNosskeyAuth,
    setNsecAuth,
    setParentClientAuth,
    setPublicKeyAuth,
} from '../stores/authStore.svelte';

/** Binds the login services' session output to eHagaki's `authStore`. */
export const authStoreSessionSink: AuthSessionSink = {
    setPublicKeyAuth,
    setNsecAuth,
    setNip07Auth,
    setNip46Auth,
    setParentClientAuth,
    setNosskeyAuth,
    clearAuthState: () => clearAuthState(),
    markAuthInitialized: setAuthInitialized,
    secretKey: secretKeyStore,
};

/** The app's key manager; it shares the in-memory nsec with `authService`. */
export const keyManager = new KeyManager({ secretKeyStore, localStorage: getAppStorage(), storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS });
