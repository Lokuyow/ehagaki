import { nip19 } from "nostr-tools";
import { encodeProfilePointer, sanitizeProfileRelayHints, type ProfileMention } from "./profileMention";
import { isHex64, isLowerHex64 } from "./utils/nostrHexUtils";

/**
 * A profile (kind 0) is replaceable, so it is referenced by its address
 * (`0:<pubkey>:`, `naddr` with an empty identifier) and never by an event ID:
 * relays drop the old event as soon as the profile is updated.
 */
type TaggedEvent = { content?: string; tags: string[][] };

const INLINE_NADDR_PATTERN = /nostr:(naddr1[a-z0-9]+)/gi;

export function profileAddress(pubkey: string): string {
    return `0:${pubkey}:`;
}

export function parseProfileAddress(value: unknown): string | null {
    const match = typeof value === "string" ? /^0:([0-9a-f]{64}):$/.exec(value) : null;
    return match?.[1] ?? null;
}

/** Reads an `naddr` that points to a profile. Any other address returns null. */
export function parseProfileNaddr(value: string): ProfileMention | null {
    if (!/^naddr1/i.test(value)) return null;
    try {
        const decoded = nip19.decode(value);
        if (decoded.type !== "naddr" || decoded.data.kind !== 0 || decoded.data.identifier !== ""
            || !isLowerHex64(decoded.data.pubkey)) return null;
        return { pubkey: decoded.data.pubkey, relayHints: sanitizeProfileRelayHints(decoded.data.relays) };
    } catch {
        return null;
    }
}

export function profileQuoteUri({ pubkey, relayHints }: ProfileMention): string {
    return `nostr:${nip19.naddrEncode({ kind: 0, pubkey, identifier: "",
        relays: sanitizeProfileRelayHints(relayHints).slice(0, 3) })}`;
}

/** `nprofile` (or `npub` without relays) for copying a profile event. */
export function profileEventPointer(post: { pubkeyHex: string; acceptedRelays?: string[]; relayHints?: string[] }): string {
    return encodeProfilePointer({ pubkey: post.pubkeyHex,
        relayHints: [...(post.acceptedRelays ?? []), ...(post.relayHints ?? [])].slice(0, 3) });
}

export function scanProfileNaddrs(content: string): ProfileMention[] {
    return [...content.matchAll(INLINE_NADDR_PATTERN)].flatMap((match) => {
        const profile = parseProfileNaddr(match[1]!);
        return profile ? [profile] : [];
    });
}

/** Profiles quoted with a `q` tag, with relay hints from the tag and from the URI in the text. */
export function parseProfileQuotes(event: TaggedEvent): ProfileMention[] {
    const byPubkey = new Map<string, string[]>();
    for (const tag of event.tags) {
        const pubkey = tag[0] === "q" ? parseProfileAddress(tag[1]) : null;
        if (pubkey) byPubkey.set(pubkey, [...(byPubkey.get(pubkey) ?? []), ...(tag[2] ? [tag[2]] : [])]);
    }
    if (byPubkey.size === 0) return [];
    for (const inline of scanProfileNaddrs(event.content ?? "")) {
        byPubkey.get(inline.pubkey)?.push(...inline.relayHints);
    }
    return [...byPubkey].map(([pubkey, relays]) => ({ pubkey, relayHints: sanitizeProfileRelayHints(relays) }));
}

/** The profile a repost (kind 16) or reaction (kind 7) points to, whichever version it names. */
export function parseProfileInteractionTarget(event: { kind: number; tags: string[][] }): ProfileMention | null {
    if (event.kind !== 7 && event.kind !== 16) return null;
    const address = event.tags.find((tag) => tag[0] === "a" && parseProfileAddress(tag[1]));
    const author = event.tags.findLast((tag) => tag[0] === "p");
    const kindTag = event.tags.find((tag) => tag[0] === "k");
    if (kindTag && kindTag[1] !== "0") return null;
    const pubkey = parseProfileAddress(address?.[1]) ?? (kindTag && isHex64(author?.[1]) ? author![1]! : null);
    if (!pubkey) return null;
    return { pubkey, relayHints: sanitizeProfileRelayHints(
        [address, author, event.tags.find((tag) => tag[0] === "e")].flatMap((tag) => tag?.[2] ? [tag[2]] : [])) };
}
