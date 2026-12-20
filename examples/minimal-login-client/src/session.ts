import type { SessionAuthSnapshot } from "@ehagaki/nostr-login-core/session";
import { isLowerHex64 } from "@ehagaki/nostr-login-core/hex";

/** The login methods this example offers. */
export type ClientLoginMethod = "nsec" | "nip07" | "nip46" | "nosskey";

const METHODS: readonly string[] = ["nsec", "nip07", "nip46", "nosskey"] satisfies ClientLoginMethod[];

/** The session saved across reloads. It holds no key. */
export interface SavedSession {
    version: 1;
    method: ClientLoginMethod;
    pubkey: string;
}

/** The example's own key, next to the package's `nostr-secret-key-*` keys. */
export const SESSION_STORAGE_KEY = "minimal-login-client:session";

const SIGNED_OUT: SessionAuthSnapshot = { type: "none", isAuthenticated: false, pubkey: "" };

/**
 * The client's auth state. The package reads it through `value`
 * (`NostrAuthContext.authState`); each change makes a new snapshot, so a
 * signer started for an old session sees that the session changed.
 */
export class SessionStore {
    value: SessionAuthSnapshot = SIGNED_OUT;
    private readonly listeners = new Set<(session: SessionAuthSnapshot) => void>();

    constructor(private readonly storage: Storage) {}

    /** The session saved before the last reload, if it is well-formed. */
    readSaved(): SavedSession | null {
        try {
            const parsed: unknown = JSON.parse(this.storage.getItem(SESSION_STORAGE_KEY) ?? "null");
            if (typeof parsed !== "object" || parsed === null) return null;
            const { version, method, pubkey } = parsed as Partial<SavedSession>;
            if (version !== 1 || typeof method !== "string" || !METHODS.includes(method) || !isLowerHex64(pubkey)) return null;
            return { version, method: method as ClientLoginMethod, pubkey };
        } catch {
            return null;
        }
    }

    signIn(method: ClientLoginMethod, pubkey: string): void {
        this.value = { type: method, isAuthenticated: true, pubkey };
        const saved: SavedSession = { version: 1, method, pubkey };
        try {
            this.storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(saved));
        } catch {
            // A full or blocked storage keeps the session for this page only.
        }
        this.notify();
    }

    signOut(): void {
        this.value = SIGNED_OUT;
        try {
            this.storage.removeItem(SESSION_STORAGE_KEY);
        } catch {
            // Nothing was saved, or the storage is blocked.
        }
        this.notify();
    }

    subscribe(listener: (session: SessionAuthSnapshot) => void): () => void {
        this.listeners.add(listener);
        listener(this.value);
        return () => this.listeners.delete(listener);
    }

    private notify(): void {
        for (const listener of this.listeners) listener(this.value);
    }
}
