import type { AuthState, StoredAccount } from '../lib/types';

// --- 認証状態管理 ---
const initialAuthState: AuthState = {
    type: 'none',
    isAuthenticated: false,
    pubkey: '',
    npub: '',
    nprofile: '',
    isValid: false,
    isInitialized: false,
    isExtensionLogin: false
};

let authStateValue = $state<AuthState>({ ...initialAuthState });
let nosskeySessionGeneration = 0;

// The secret key is kept in memory only while an nsec session is active.
// Signing falls back to per-account storage when it is absent.
let secretKey = $state<string | null>(null);

export const authState = {
    get value() {
        return authStateValue || initialAuthState;
    }
};

export function updateAuthState(newState: Partial<AuthState>): void {
    const current = authStateValue;
    const updated = { ...current, ...newState };
    updated.isAuthenticated = updated.type !== 'none' && updated.isValid;
    updated.isExtensionLogin = updated.type === 'nip07';
    if (updated.type !== 'nosskey') delete updated.nosskeySessionGeneration;

    authStateValue = updated;
    if (updated.type !== 'nsec') {
        secretKey = null;
    }

    console.log('[updateAuthState] 認証状態を更新:', {
        type: updated.type,
        isAuthenticated: updated.isAuthenticated,
        isValid: updated.isValid,
    });
}

export function clearAuthState(preserveInitialized: boolean = true): void {
    authStateValue = {
        ...initialAuthState,
        isInitialized: preserveInitialized ? authStateValue.isInitialized : false
    };
    secretKey = null;
}

export function setPublicKeyAuth(pubkey: string, npub: string, nprofile: string): void {
    updateAuthState({ type: 'npub', pubkey, npub, nprofile, isValid: true });
}

export function setNsecAuth(pubkey: string, npub: string, nprofile: string): void {
    if (!pubkey || !npub || !nprofile) {
        console.warn('setNsecAuth: All parameters are required');
        return;
    }
    updateAuthState({ type: 'nsec', pubkey, npub, nprofile, isValid: true });
}

export function setNosskeyAuth(pubkey: string, npub: string, nprofile: string): void {
    updateAuthState({ type: 'nosskey', pubkey, npub, nprofile, isValid: true,
        nosskeySessionGeneration: ++nosskeySessionGeneration });
}

export function setNip07Auth(pubkey: string, npub: string, nprofile: string): void {
    if (!pubkey || !npub || !nprofile) {
        console.warn('setNip07Auth: All parameters are required');
        return;
    }
    updateAuthState({ type: 'nip07', pubkey, npub, nprofile, isValid: true });
}

export function setNip46Auth(pubkey: string, npub: string, nprofile: string): void {
    if (!pubkey || !npub || !nprofile) {
        console.warn('setNip46Auth: All parameters are required');
        return;
    }
    updateAuthState({ type: 'nip46', pubkey, npub, nprofile, isValid: true });
}

export function setParentClientAuth(pubkey: string, npub: string, nprofile: string): void {
    if (!pubkey || !npub || !nprofile) {
        console.warn('setParentClientAuth: All parameters are required');
        return;
    }
    updateAuthState({ type: 'parentClient', pubkey, npub, nprofile, isValid: true });
}

export function setAuthInitialized(): void {
    updateAuthState({ isInitialized: true });
}

// --- 秘密鍵管理 ---
export const secretKeyStore = {
    get value() { return secretKey; },
    set: (value: string | null) => { secretKey = value; }
};

// --- マルチアカウント管理 ---
export type CachedAccountProfile = { name: string; displayName: string; picture: string };

let accountList = $state<StoredAccount[]>([]);
let accountProfileCache = $state<Map<string, CachedAccountProfile>>(new Map());

function areCachedProfilesEqual(
    a: CachedAccountProfile | undefined,
    b: CachedAccountProfile,
): boolean {
    return a !== undefined
        && a.name === b.name
        && a.displayName === b.displayName
        && a.picture === b.picture;
}

export const accountListStore = {
    get value() { return accountList; },
    set: (accounts: StoredAccount[]) => { accountList = accounts; }
};

export const accountProfileCacheStore = {
    get value() { return accountProfileCache; },
    set: (cache: Map<string, CachedAccountProfile>) => { accountProfileCache = cache; },
    setProfile: (pubkeyHex: string, profile: CachedAccountProfile) => {
        if (areCachedProfilesEqual(accountProfileCache.get(pubkeyHex), profile)) {
            return;
        }
        const next = new Map(accountProfileCache);
        next.set(pubkeyHex, profile);
        accountProfileCache = next;
    },
    setProfiles: (entries: ReadonlyArray<readonly [string, CachedAccountProfile]>) => {
        if (entries.length === 0) {
            return;
        }
        let next: Map<string, CachedAccountProfile> | null = null;
        for (const [pubkeyHex, profile] of entries) {
            const current = (next ?? accountProfileCache).get(pubkeyHex);
            if (areCachedProfilesEqual(current, profile)) {
                continue;
            }
            next ??= new Map(accountProfileCache);
            next.set(pubkeyHex, profile);
        }
        if (next) {
            accountProfileCache = next;
        }
    }
};
