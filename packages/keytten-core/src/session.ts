/** The login methods the login services know. */
export type LoginMethod = "nsec" | "nip07" | "nip46" | "parentClient" | "npub" | "nosskey";

/**
 * The part of a client's auth state the login services read. A client's own
 * state may carry more fields; it only has to include these.
 */
export interface SessionAuthSnapshot {
    type: "none" | LoginMethod;
    isAuthenticated: boolean;
    pubkey: string;
    /** Changes each time a Nosskey session starts, even for the same account. */
    nosskeySessionGeneration?: number;
}
