/**
 * NIP-46 relay URL rules: which relays a session may use, and hints for
 * local (loopback) relays that cannot be reached, for example from an iframe.
 */
import type { Nip46RelayResolution } from './types';
import { normalizeExternalRelayUrl } from '../relayUrl';

export const LOCAL_NETWORK_IFRAME_ALLOW_VALUE = 'local-network-access; local-network; loopback-network';

export const LOCAL_NETWORK_PERMISSION_FEATURES = [
    'loopback-network',
    'local-network',
    'local-network-access',
] as const;

export type PermissionsPolicyLike = {
    allowedFeatures?: () => string[];
    allowsFeature?: (feature: string) => boolean;
};

export function isRunningInIframe(): boolean {
    const windowObj = (globalThis as typeof globalThis & { window?: Window }).window;
    if (!windowObj) {
        return false;
    }

    try {
        return windowObj.self !== windowObj.top;
    } catch {
        return true;
    }
}

export function getPermissionsPolicy(): PermissionsPolicyLike | null {
    const documentObj = (globalThis as typeof globalThis & { document?: Document }).document as
        | (Document & {
            permissionsPolicy?: PermissionsPolicyLike;
            featurePolicy?: PermissionsPolicyLike;
        })
        | undefined;

    return documentObj?.permissionsPolicy ?? documentObj?.featurePolicy ?? null;
}

export function getBlockedLocalNetworkPermissionFeatures(): string[] {
    const policy = getPermissionsPolicy();
    if (!policy?.allowedFeatures || !policy.allowsFeature) {
        return [];
    }

    const availableFeatures = new Set(policy.allowedFeatures());
    const recognizedFeatures = LOCAL_NETWORK_PERMISSION_FEATURES.filter((feature) =>
        availableFeatures.has(feature),
    );

    return recognizedFeatures.filter((feature) => !policy.allowsFeature?.(feature));
}

export function getIframeLoopbackPermissionHint(): string | null {
    if (!isRunningInIframe()) {
        return null;
    }

    const blockedFeatures = getBlockedLocalNetworkPermissionFeatures();
    if (blockedFeatures.length > 0) {
        return `This page is running inside an iframe and the browser reports that ${blockedFeatures.join(', ')} is not delegated to that frame. Add allow="${LOCAL_NETWORK_IFRAME_ALLOW_VALUE}" to the parent iframe and reload.`;
    }

    return `This page is running inside an iframe. On Chrome-based browsers, local ws://127.0.0.1 relays may require the parent iframe to delegate local/loopback network access. Add allow="${LOCAL_NETWORK_IFRAME_ALLOW_VALUE}" to the parent iframe and reload.`;
}

export function normalizeIpHostname(hostname: string): string {
    return hostname
        .replace(/^\[/, '')
        .replace(/\]$/, '')
        .split('%')[0];
}

/** One part of an IPv4 address: decimal, octal with a leading 0, or hex with 0x. */
const IPV4_PART = '(\\d+|0x[a-f0-9]+)';
/** IPv4 written as four, three, two or one parts (127.0.0.1, 127.1, 2130706433). */
const IPV4_FORMS = [4, 3, 2, 1].map(
    (count) => new RegExp(`^${Array.from({ length: count }, () => IPV4_PART).join('\\.')}$`, 'i'),
);
/** The largest value of the last part, by the number of parts. */
const IPV4_LAST_PART_MAX = [0xffffffff, 0xffffff, 0xffff, 0xff];

function parseIpv4Part(part: string): number | null {
    if (/^0x[a-f0-9]+$/i.test(part)) return parseInt(part, 16);
    if (part[0] === '0' && /\d/.test(part[1] ?? '')) {
        return /^0[0-7]+$/.test(part) ? parseInt(part, 8) : null;
    }
    return parseInt(part, 10);
}

/** The first octet of an IPv4 address in any of the forms above, or null when it is not one. */
function ipv4FirstOctet(text: string): number | null {
    for (const form of IPV4_FORMS) {
        const match = text.match(form);
        if (!match) continue;
        const parts = match.slice(1).map(parseIpv4Part);
        if (parts.some((part) => part === null || Number.isNaN(part))) return null;
        const values = parts as number[];
        const last = values[values.length - 1];
        if (last > IPV4_LAST_PART_MAX[values.length - 1]) return null;
        if (values.slice(0, -1).some((value) => value > 255)) return null;
        return values.length === 1 ? Math.floor(last / 0x1000000) : values[0];
    }
    return null;
}

/** The IPv6 address as the URL parser writes it (lowercase, shortest form), or null when it is not one. */
function canonicalIpv6(text: string): string | null {
    // Only address characters, so the text cannot close the brackets and
    // hand the parser a host of its own (`evil.example:1@[::1`).
    if (!/^[0-9a-f:.]+$/.test(text)) return null;
    try {
        return new URL(`ws://[${text}]/`).hostname.slice(1, -1);
    } catch {
        return null;
    }
}

/**
 * Whether the host is this device: `localhost` and its subdomains, IPv4
 * 127.0.0.0/8, IPv6 `::1`, and IPv4-mapped IPv6 for 127.0.0.0/8.
 *
 * The answers are those of ipaddr.js, which this replaces, for every host
 * that a URL gives (`new URL(relay).hostname`, what this package passes).
 * Called directly with other spellings, it reads IPv6 as the URL parser does,
 * which differs from ipaddr.js in a few: ipaddr.js took `::a.b.c.d` as
 * IPv4-mapped, so `::127.0.0.1` was loopback and `::0.0.0.1` was not, while
 * here they are `::7f00:1` (not loopback) and `::1` (loopback); and it took
 * embedded IPv4 that the URL parser refuses (`::ffff:0x7f.0.0.1`,
 * `::ffff:127.0.0.01`), which here is not loopback.
 */
export function isLoopbackRelayHostname(hostname: string): boolean {
    const normalized = hostname.trim().toLowerCase();
    if (!normalized) {
        return false;
    }

    if (
        normalized === 'localhost'
        || normalized.endsWith('.localhost')
    ) {
        return true;
    }

    const ipHostname = normalizeIpHostname(normalized);
    if (!ipHostname) {
        return false;
    }
    if (!ipHostname.includes(':')) {
        return ipv4FirstOctet(ipHostname) === 127;
    }
    const ipv6 = canonicalIpv6(ipHostname);
    return ipv6 === '::1' || (ipv6 !== null && /^::ffff:7f[0-9a-f]{2}:[0-9a-f]{1,4}$/.test(ipv6));
}

export function isLoopbackRelayUrl(relay: string): boolean {
    try {
        const relayUrl = new URL(relay);
        return relayUrl.protocol === 'ws:'
            && isLoopbackRelayHostname(relayUrl.hostname);
    } catch {
        return false;
    }
}

export function getRelayConnectionFailureHint(relays: string[]): string | null {
    for (const relay of relays) {
        if (isLoopbackRelayUrl(relay)) {
            const iframeHint = getIframeLoopbackPermissionHint();
            const localRelayHint = '127.0.0.1/localhost points to the browser device itself, so confirm the local relay app is running and listening on that device.';

            if (iframeHint) {
                return `${iframeHint} ${localRelayHint}`;
            }

            return `The browser is attempting the local ws:// relay, but the connection is being refused. ${localRelayHint}`;
        }
    }

    return null;
}

export function normalizePublicWssRelay(relay: string): string | null {
    const normalized = normalizeExternalRelayUrl(relay);
    if (!normalized) {
        return null;
    }

    try {
        const relayUrl = new URL(normalized);
        if (relayUrl.protocol === 'wss:') {
            return normalized;
        }

        // Allow local ws relays for signers that don't support
        // switch_relays negotiation.
        if (
            relayUrl.protocol === 'ws:'
            && (
                relayUrl.hostname === '~'
                || isLoopbackRelayHostname(relayUrl.hostname)
            )
        ) {
            return normalized;
        }

        return null;
    } catch {
        return null;
    }
}

export function normalizeSupportedNip46FinalRelay(relay: string): string | null {
    const normalized = normalizeExternalRelayUrl(relay);
    if (!normalized) {
        return null;
    }

    try {
        const relayUrl = new URL(normalized);
        if (relayUrl.protocol === 'wss:') {
            return normalized;
        }

        if (
            relayUrl.protocol === 'ws:'
            && isLoopbackRelayHostname(relayUrl.hostname)
        ) {
            return normalized;
        }

        return null;
    } catch {
        return null;
    }
}

export function normalizeRelayResolution(
    value: unknown,
): Nip46RelayResolution | undefined {
    switch (value) {
        case 'signer-negotiated':
        case 'signer-confirmed-unchanged':
        case 'client-initial-fallback':
        case 'client-initial-unconfirmed':
            return value;
        default:
            return undefined;
    }
}

export function sanitizeNip46NostrConnectRelays(relays: string[]): string[] {
    const seen = new Set<string>();
    const sanitized: string[] = [];

    for (const relay of relays) {
        const normalized = normalizePublicWssRelay(relay);
        if (!normalized || seen.has(normalized)) {
            continue;
        }

        seen.add(normalized);
        sanitized.push(normalized);
    }

    return sanitized;
}
