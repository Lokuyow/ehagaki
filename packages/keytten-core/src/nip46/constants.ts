/**
 * Shared NIP-46 constants (timings and default relays). Kept dependency-free
 * so the lazy facade, the runtime and UI code can share them without pulling
 * the protocol graph into startup.
 */
export const NIP46_RETIRED_RUNTIME_TIMEOUT_MS = 30000;
/** How long `saveSession` waits for the client key to be sealed (IndexedDB can stay blocked). */
export const NIP46_SESSION_SAVE_WAIT_MS = 3000;
export const NIP46_NOSTRCONNECT_TIMEOUT_MS = 300000;
export const NIP46_INITIAL_READINESS_RETRY_WINDOW_MS = 40000;
export const NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS = 5000;
export const NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS = 1000;
export const NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS = 1500;
/** How long a request that got an `auth_url` still waits for its answer. */
export const NIP46_AUTH_URL_WAIT_MS = 60_000;
/** The same when the client shows the page to the user (`onApprovalNeeded`), also during a login. */
export const NIP46_APPROVAL_WAIT_MS = 5 * 60_000;
/**
 * How long a connection that was replaced while it was good may wait for the
 * answers to its open requests. The user may still be approving them.
 */
export const NIP46_HANDED_OVER_TIMEOUT_MS = 10 * 60_000;
/** How long to wait for the answer to `logout`, which nothing depends on. */
export const NIP46_LOGOUT_TIMEOUT_MS = 5000;

/**
 * Relays a client can offer in a nostrconnect:// URI when it has no list of
 * its own. `startNostrConnect` still takes the relays as an argument, so a
 * client passes these (or its own) explicitly. The URI is built from the ones
 * that answer first.
 */
export const NIP46_DEFAULT_NOSTRCONNECT_RELAYS: readonly string[] = Object.freeze([
    'wss://nostr.oxtr.dev/',
    'wss://theforest.nostr1.com/',
    'wss://relay.primal.net/',
    'wss://ephemeral.snowflare.cc/',
]);
