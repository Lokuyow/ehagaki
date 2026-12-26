import { isLowerHex64 } from "./hex";

/** The login methods the session layer handles. `npub` is view-only: it has no key and cannot sign. */
export type LoginSessionMethod = "nsec" | "nip07" | "nip46" | "nosskey" | "npub";

/** The session kept across reloads. It holds no key. */
export interface SavedLoginSession {
    method: LoginSessionMethod;
    pubkey: string;
}

const METHODS: readonly string[] = ["nsec", "nip07", "nip46", "nosskey", "npub"] satisfies LoginSessionMethod[];

/** The method and account in a parsed value from the storage, or null for anything else. */
export function asSavedLogin(value: unknown): SavedLoginSession | null {
    if (typeof value !== "object" || value === null) return null;
    const { method, pubkey } = value as { method?: unknown; pubkey?: unknown };
    if (typeof method !== "string" || !METHODS.includes(method) || !isLowerHex64(pubkey)) return null;
    return { method: method as LoginSessionMethod, pubkey };
}
