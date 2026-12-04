/**
 * NIP-46 relay URL rules: which relays a session may use, and hints for
 * local (loopback) relays that cannot be reached, for example from an iframe.
 */
import * as ipaddr from 'ipaddr.js';
import type { Nip46RelayResolution } from '../types';
import { RelayConfigUtils } from '../relayConfigUtils';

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
    if (!ipHostname || !ipaddr.isValid(ipHostname)) {
        return false;
    }

    try {
        const address = ipaddr.parse(ipHostname);
        if (
            address.kind() === 'ipv6'
            && (address as ipaddr.IPv6).isIPv4MappedAddress()
        ) {
            return (address as ipaddr.IPv6).toIPv4Address().range() === 'loopback';
        }

        return address.range() === 'loopback';
    } catch {
        return false;
    }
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
    const normalized = RelayConfigUtils.normalizeExternalRelayUrl(relay);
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
    const normalized = RelayConfigUtils.normalizeExternalRelayUrl(relay);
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
