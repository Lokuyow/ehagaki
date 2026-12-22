import { Nip46Service } from '@ehagaki/nostr-login-core/nip46Service';
import type { Nip46ClientMetadata } from '@ehagaki/nostr-login-core/nip46/identity';
import { createBrowserClientKeyProtection } from '@ehagaki/nostr-login-core/nip46/clientKeyProtection';
import { EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES } from './appKeyProtectionNames';
import { EHAGAKI_NIP46_PERMISSIONS } from './appNip46Permissions';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from './appLoginStorageKeys';
import { EHAGAKI_APP_NAME } from './tags/clientTag';

/** How eHagaki introduces itself to remote signers. */
export const EHAGAKI_NIP46_CLIENT_METADATA: Nip46ClientMetadata = {
    name: EHAGAKI_APP_NAME,
    url: 'https://lokuyow.github.io/ehagaki/',
    image: 'https://lokuyow.github.io/ehagaki/ehagaki_icon.webp',
};

/** The app's NIP-46 remote signer service. */
export const nip46Service = new Nip46Service({
    clientMetadata: EHAGAKI_NIP46_CLIENT_METADATA,
    // The kinds eHagaki signs; the package asks for the public key only by default.
    permissions: EHAGAKI_NIP46_PERMISSIONS,
    // Saved sessions keep the client key sealed with a key that stays in this browser.
    clientKeyProtection: createBrowserClientKeyProtection(EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES),
    storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS,
});
