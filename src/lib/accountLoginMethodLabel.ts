import type { AccountAuthType } from './types';

export interface AccountLoginMethodLabelOptions {
    /** How an nsec account keeps its key on this device (`plain`, `encrypted`, `passkey`, `none`). */
    keyStorage?: string | null;
    /** Whether Nosskey accounts can be switched to here. */
    nosskeyAvailable?: boolean;
}

/** i18n keys that describe how an account logs in, in display order. */
export function getAccountLoginMethodLabelKeys(
    type: AccountAuthType,
    { keyStorage = null, nosskeyAvailable = true }: AccountLoginMethodLabelOptions = {},
): string[] {
    switch (type) {
        case 'nsec':
            return [
                'profileDialog.login_method_nsec',
                ...(keyStorage === 'encrypted' ? ['profileDialog.key_encrypted'] : []),
                ...(keyStorage === 'passkey' ? ['profileDialog.key_passkey'] : []),
                ...(keyStorage === 'none' ? ['profileDialog.key_not_saved'] : []),
            ];
        case 'nip07':
            return ['profileDialog.login_method_nip07'];
        case 'nip46':
            return ['profileDialog.login_method_nip46'];
        case 'nosskey':
            return [nosskeyAvailable ? 'nosskey.badge' : 'nosskey.standalone_only'];
        case 'npub':
            return ['profileDialog.login_method_public_key'];
        case 'parentClient':
            return ['profileDialog.login_method_parent_client'];
    }
}
