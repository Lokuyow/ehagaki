import { nip19 } from "nostr-tools";
import { NSEC_PATTERN } from "../constants";
import { isLowerHex64 } from "./nostrHexUtils";
import { shortenMiddle } from "./textDisplayUtils";

// =============================================================================
// Nostr Key Utilities (Pure Functions)
// =============================================================================

/**
 * 秘密鍵(nsec)が含まれているかチェック
 */
export function containsSecretKey(text: string): boolean {
    return NSEC_PATTERN.test(text);
}

export function isPublicKeyLoginInput(input: string): boolean {
    return /^(npub|nprofile)1/i.test(input.trim());
}

export function parsePublicKeyLogin(input: string): { pubkeyHex: string; relayHints: string[] } | null {
    if (!isPublicKeyLoginInput(input)) return null;
    try {
        const decoded = nip19.decode(input.trim());
        if (decoded.type === "npub" && isLowerHex64(decoded.data)) {
            return { pubkeyHex: decoded.data, relayHints: [] };
        }
        if (decoded.type === "nprofile" && isLowerHex64(decoded.data.pubkey)) {
            return { pubkeyHex: decoded.data.pubkey, relayHints: decoded.data.relays ?? [] };
        }
    } catch {
        // Invalid Bech32 or TLV input.
    }
    return null;
}

/**
 * 公開鍵hexからnpub文字列を生成
 */
export function toNpub(pubkeyHex: string): string {
    try {
        return nip19.npubEncode(pubkeyHex);
    } catch {
        return `npub1${pubkeyHex.slice(0, 10)}...`;
    }
}

function appendUniqueRelays(target: string[], source: string[], limit: number): void {
    for (const relay of source) {
        if (!relay || target.includes(relay)) continue;
        target.push(relay);
        if (target.length >= limit) return;
    }
}

/**
 * Drops relay URLs that do not fit a NIP-19 TLV value (one length byte).
 * nostr-tools throws on them since 2.26, and a long relay hint from a relay list
 * or another client must not fail the whole identifier.
 */
export function toEncodableRelayHints(relays: string[]): string[] {
    const encoder = new TextEncoder();
    return relays.filter(relay => encoder.encode(relay).length <= 255);
}

export function selectRelayHints(
    relayGroups: string[][],
    limit: number = 3,
): string[] {
    const relays: string[] = [];
    for (const group of relayGroups) {
        appendUniqueRelays(relays, toEncodableRelayHints(group), limit);
        if (relays.length >= limit) break;
    }
    return relays;
}

/**
 * 公開鍵hexとリレーリストからnprofile文字列を生成
 * @param pubkeyHex 公開鍵のhex形式
 * @param profileRelays kind:0を受信したリレーのリスト
 * @param writeRelays 書き込み先リレーのリスト
 * @returns nprofile文字列
 */
export function toNprofile(
    pubkeyHex: string,
    profileRelays: string[] = [],
    writeRelays: string[] = []
): string {
    try {
        // kind:0を受信したリレー1つ + writeリレー上から2つ = 最大3つ
        const relays = selectRelayHints([
            profileRelays.slice(0, 1),
            writeRelays,
        ], 3);

        return nip19.nprofileEncode({
            pubkey: pubkeyHex,
            relays
        });
    } catch {
        return "";
    }
}

export function toNevent(params: {
    eventId: string;
    authorPubkey: string;
    kind: number;
    acceptedRelays?: string[];
    relayHints?: string[];
    writeRelays?: string[];
}): string {
    try {
        const relays = selectRelayHints([
            params.acceptedRelays ?? [],
            params.relayHints ?? [],
            params.writeRelays ?? [],
        ], 3);

        return nip19.neventEncode({
            id: params.eventId,
            author: params.authorPubkey,
            kind: params.kind,
            relays,
        });
    } catch {
        return "";
    }
}

/**
 * Short npub label (e.g. "npub1abcdefg...wxyz") for showing an author without a
 * profile name. Never throws: invalid input falls back to the shortened value.
 */
export function formatShortNpub(pubkeyHex: string): string {
    try {
        return shortenMiddle(nip19.npubEncode(pubkeyHex), 12, 4);
    } catch {
        return shortenMiddle(pubkeyHex, 10, 4);
    }
}

/** Profile label: display name, then name, then a shortened npub. */
export function formatProfileName(
    profile: { displayName?: string | null; name?: string | null } | null | undefined,
    pubkeyHex: string,
): string {
    return profile?.displayName?.trim() || profile?.name?.trim() || formatShortNpub(pubkeyHex);
}
