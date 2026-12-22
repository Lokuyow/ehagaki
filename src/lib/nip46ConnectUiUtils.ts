import { EHAGAKI_LOGIN_STORAGE_KEYS } from './appLoginStorageKeys';
import { NIP46_DEFAULT_NOSTRCONNECT_RELAYS } from '@ehagaki/nostr-login-core/nip46/constants';
import { sanitizeNip46NostrConnectRelays } from '@ehagaki/nostr-login-core/nip46/relayUrls';
import {
    NIP46_ERROR_MESSAGES,
    NIP46_LOCAL_RELAY_HINT_OPENINGS,
    NIP46_NO_REACHABLE_RELAYS_DETAILS,
    NIP46_RELAY_CONNECTION_FAILED_PREFIX,
} from '@ehagaki/nostr-login-core/nip46ErrorMessages';

// Default relay candidates for the initial NIP-46 connection attempt: the
// package's defaults. The published nostrconnect URI is rebuilt from the ready
// relay subset, not from this full candidate list.
export const DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES = NIP46_DEFAULT_NOSTRCONNECT_RELAYS;

export type Nip46ConnectionRelayValidationErrorKey =
    | 'loginDialog.nostrconnect_relay_required'
    | 'loginDialog.nostrconnect_relay_invalid';

export type Nip46ConnectionRelayValidationResult = {
    relays: string[];
    errorKey: Nip46ConnectionRelayValidationErrorKey | null;
};

function normalizeDraftRelay(relay: string): string | null {
    const [normalized] = sanitizeNip46NostrConnectRelays([relay]);
    return normalized ?? null;
}

export function createNip46ConnectionRelayDrafts(
    relays: readonly string[],
): string[] {
    return relays.length > 0 ? [...relays] : [''];
}

export function ensureNip46ConnectionRelayDraftRows(
    relays: string[],
): string[] {
    return relays.length > 0 ? [...relays] : [''];
}

export function getDefaultNip46ConnectionRelayCandidates(): string[] {
    const sanitized = sanitizeNip46NostrConnectRelays([
        ...DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES,
    ]);

    return sanitized.length === DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES.length
        ? sanitized
        : [];
}

export function validateNip46ConnectionRelayDrafts(
    relays: string[],
): Nip46ConnectionRelayValidationResult {
    const trimmedRelays = relays
        .map((relay) => relay.trim())
        .filter((relay) => relay.length > 0);

    if (trimmedRelays.length === 0) {
        return {
            relays: [],
            errorKey: 'loginDialog.nostrconnect_relay_required',
        };
    }

    const hasInvalidRelay = trimmedRelays.some(
        (relay) => normalizeDraftRelay(relay) === null,
    );
    const sanitizedRelays = sanitizeNip46NostrConnectRelays(trimmedRelays);

    if (sanitizedRelays.length === 0 || hasInvalidRelay) {
        return {
            relays: sanitizedRelays,
            errorKey: 'loginDialog.nostrconnect_relay_invalid',
        };
    }

    return {
        relays: sanitizedRelays,
        errorKey: null,
    };
}

export function loadLastUsedNip46ConnectionRelayCandidates(
    storage: Storage | null | undefined,
): string[] {
    if (!storage) {
        return [];
    }

    try {
        const rawValue = storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46ConnectRelays);
        if (!rawValue) {
            return [];
        }

        const parsed = JSON.parse(rawValue) as unknown;
        if (!Array.isArray(parsed)) {
            return [];
        }

        const validationResult = validateNip46ConnectionRelayDrafts(
            parsed.filter((relay): relay is string => typeof relay === 'string'),
        );

        return validationResult.errorKey === null ? validationResult.relays : [];
    } catch {
        return [];
    }
}

export function resolveInitialNip46ConnectionRelayCandidates(
    storage: Storage | null | undefined,
): string[] {
    const savedRelays = loadLastUsedNip46ConnectionRelayCandidates(storage);
    if (savedRelays.length > 0) {
        return savedRelays;
    }

    return getDefaultNip46ConnectionRelayCandidates();
}

export function saveLastUsedNip46ConnectionRelayCandidates(
    storage: Storage | null | undefined,
    relays: string[],
): void {
    if (!storage) {
        return;
    }

    const validationResult = validateNip46ConnectionRelayDrafts(relays);
    if (validationResult.errorKey !== null) {
        return;
    }

    try {
        storage.setItem(
            EHAGAKI_LOGIN_STORAGE_KEYS.nip46ConnectRelays,
            JSON.stringify(validationResult.relays),
        );
    } catch {
        // noop
    }
}

export function extractNip46ConnectionUriRelays(
    value: string | null | undefined,
): string[] {
    if (!value || !value.startsWith('nostrconnect://')) {
        return [];
    }

    const queryStartIndex = value.indexOf('?');
    if (queryStartIndex < 0) {
        return [];
    }

    const query = value.slice(queryStartIndex + 1).split('#', 1)[0] ?? '';
    const searchParams = new URLSearchParams(query);
    return sanitizeNip46NostrConnectRelays(searchParams.getAll('relay'));
}

export async function generateNip46ConnectionQrSvg(
    value: string,
): Promise<string> {
    const { default: QRCode } = await import('qrcode');
    return await QRCode.toString(value, {
        type: 'svg',
        errorCorrectionLevel: 'M',
        margin: 2,
        width: 288,
        color: {
            dark: '#111111',
            light: '#FFFFFFFF',
        },
    });
}

export function openNip46ConnectionUri(
    value: string,
    locationLike: Pick<Location, 'assign'> | undefined = globalThis.location,
): boolean {
    if (!value || !locationLike) {
        return false;
    }

    try {
        locationLike.assign(value);
        return true;
    } catch {
        return false;
    }
}

/** How the login dialog shows a NIP-46 error (bunker:// or Nostr Connect). */
export type Nip46ErrorDisplay =
    | { kind: 'key'; key: string; values?: Record<string, string> }
    | { kind: 'hidden' }
    | { kind: 'raw'; message: string };

/** What both login sections show for these; the English text is the package's message. */
const NIP46_SHARED_ERROR_KEYS: ReadonlyArray<readonly [string, string]> = [
    [NIP46_ERROR_MESSAGES.publicKeyTimeout, 'loginDialog.nip46_public_key_timeout'],
    [NIP46_ERROR_MESSAGES.userPubkeyInvalid, 'loginDialog.nip46_user_pubkey_invalid'],
    [NIP46_ERROR_MESSAGES.authChallenge, 'loginDialog.nip46_auth_challenge'],
];

// No longer thrown by nip46Service; kept so stale messages still read well.
const LEGACY_CONNECTION_FAILED_MESSAGES = [
    'Timed out waiting for switch_relays response',
];
const LEGACY_RELAY_RECONCILIATION_FAILED_MESSAGES = [
    'Timed out waiting for final relay list',
    'Remote signer returned an unsupported final relay',
];

const NIP46_NOSTR_CONNECT_ERROR_KEYS = new Map<string, string>([
    [NIP46_ERROR_MESSAGES.nostrConnectRelayRequired, 'loginDialog.nostrconnect_relay_required'],
    [NIP46_ERROR_MESSAGES.nostrConnectTimeout, 'loginDialog.nostrconnect_timeout'],
    [NIP46_RELAY_CONNECTION_FAILED_PREFIX, 'loginDialog.nostrconnect_connection_failed'],
    [NIP46_ERROR_MESSAGES.handshakePoolUnavailable, 'loginDialog.nostrconnect_connection_failed'],
    ...LEGACY_CONNECTION_FAILED_MESSAGES.map(
        (message) => [message, 'loginDialog.nostrconnect_connection_failed'] as const,
    ),
    [NIP46_ERROR_MESSAGES.finalRelayListMissing, 'loginDialog.nostrconnect_relay_reconciliation_failed'],
    [NIP46_ERROR_MESSAGES.finalRelayListInvalid, 'loginDialog.nostrconnect_relay_reconciliation_failed'],
    ...LEGACY_RELAY_RECONCILIATION_FAILED_MESSAGES.map(
        (message) => [message, 'loginDialog.nostrconnect_relay_reconciliation_failed'] as const,
    ),
    [NIP46_ERROR_MESSAGES.finalRelayNoUsable, 'loginDialog.nostrconnect_no_usable_final_relay'],
    [NIP46_ERROR_MESSAGES.finalLocalRelayUnreachable, 'loginDialog.nostrconnect_local_final_relay_unreachable'],
    [NIP46_ERROR_MESSAGES.finalRelayVerificationFailed, 'loginDialog.nostrconnect_final_relay_verification_failed'],
    ['nip46_connection_failed', 'loginDialog.nostrconnect_connection_failed'],
    ...NIP46_SHARED_ERROR_KEYS,
]);

/** Maps a Nostr Connect error message to the login dialog's display. */
export function resolveNip46NostrConnectErrorDisplay(
    errorMessage: string,
): Nip46ErrorDisplay {
    if (errorMessage === NIP46_ERROR_MESSAGES.nostrConnectCancelled) {
        return { kind: 'hidden' };
    }
    const key = NIP46_NOSTR_CONNECT_ERROR_KEYS.get(errorMessage)
        ?? (errorMessage.startsWith(`${NIP46_RELAY_CONNECTION_FAILED_PREFIX}:`)
            ? 'loginDialog.nostrconnect_connection_failed'
            : undefined);
    return key ? { kind: 'key', key } : { kind: 'raw', message: errorMessage };
}

const NIP46_BUNKER_ERROR_KEYS = new Map<string, string>([
    [NIP46_ERROR_MESSAGES.invalidBunkerUrl, 'loginDialog.bunker_invalid'],
    [NIP46_ERROR_MESSAGES.bunkerUrlNoRelays, 'loginDialog.bunker_no_relays'],
    [NIP46_ERROR_MESSAGES.userPubkeyUnresolved, 'loginDialog.bunker_user_pubkey_unresolved'],
    [NIP46_ERROR_MESSAGES.bunkerNoResponse, 'loginDialog.nip46_signer_no_response'],
    [NIP46_ERROR_MESSAGES.signEventFallbackTimeout, 'loginDialog.nip46_sign_event_fallback_timeout'],
    ...NIP46_SHARED_ERROR_KEYS.filter(([message]) => message !== NIP46_ERROR_MESSAGES.publicKeyTimeout),
    // After `connect` succeeded, which may have used up a one-time secret: the same URL may not work again.
    [NIP46_ERROR_MESSAGES.publicKeyTimeout, 'loginDialog.bunker_public_key_timeout'],
    ['nip46_connection_failed', 'loginDialog.bunker_connection_failed'],
]);

/**
 * The details name the relays and what went wrong, so they are kept as they
 * are. The package's English advice about a local relay is replaced with the
 * dialog's own text.
 */
function resolveNip46BunkerRelayFailureDisplay(details: string): Nip46ErrorDisplay {
    if (details === NIP46_NO_REACHABLE_RELAYS_DETAILS) {
        return { kind: 'key', key: 'loginDialog.bunker_no_usable_relays' };
    }
    for (const opening of Object.values(NIP46_LOCAL_RELAY_HINT_OPENINGS)) {
        const hintStart = details.indexOf(`. ${opening}`);
        if (hintStart >= 0) {
            return {
                kind: 'key',
                key: 'loginDialog.bunker_local_relay_connection_failed',
                values: { details: details.slice(0, hintStart) },
            };
        }
    }
    return { kind: 'key', key: 'loginDialog.bunker_relay_connection_failed', values: { details } };
}

/**
 * Maps a bunker:// login error message to the login dialog's display. Errors
 * the remote signer returns itself pass through as they are.
 */
export function resolveNip46BunkerErrorDisplay(
    errorMessage: string,
): Nip46ErrorDisplay {
    if (errorMessage === NIP46_ERROR_MESSAGES.nostrConnectCancelled) {
        return { kind: 'hidden' };
    }
    const key = NIP46_BUNKER_ERROR_KEYS.get(errorMessage);
    if (key) {
        return { kind: 'key', key };
    }
    const relayFailurePrefix = `${NIP46_RELAY_CONNECTION_FAILED_PREFIX}: `;
    if (errorMessage.startsWith(relayFailurePrefix) && errorMessage.length > relayFailurePrefix.length) {
        return resolveNip46BunkerRelayFailureDisplay(errorMessage.slice(relayFailurePrefix.length));
    }
    return { kind: 'raw', message: errorMessage };
}
