import { createPlainNostrEventSnapshot, extractPostHistoryChannelReference } from "./postHistoryEventUtils";
import { extractPostHistoryMedia } from "./postHistoryMediaUtils";
import { RAW_EVENT_VERIFICATION_RULE_VERSION } from "./postHistoryRawEventVerification";
import { verifyRelatedEvent, type RelatedEventReference } from "./relatedEventVerification";
import type { PostHistoryRelatedTargetSnapshot } from "./postHistoryRelatedTargetResolver.svelte";
import { RelayConfigUtils } from "./relayConfigUtils";
import type { NostrEvent } from "./types";
import type { PostHistoryRecord, PostHistoryRepostTarget } from "./storage/ehagakiDb";
import { isHex64 } from "./utils/nostrHexUtils";

export interface RepostReference {
    outerKind: 6 | 16;
    targetKindHint: number | null;
    eventId: string;
    authorHint: string | null;
    authorHints?: string[];
    relayHints: string[];
}

export function isRepostOuterKind(kind: number): kind is 6 | 16 {
    return kind === 6 || kind === 16;
}

/** Kinds that can be reposted; anything but kind 1, including a profile (0), a channel (40), a repost, a NIP-88 poll (1068) or a zap receipt (9735), is a generic kind 16 (NIP-18). */
export const REPOST_TARGET_KINDS = [0, 1, 6, 7, 16, 40, 42, 1068, 1111, 9735] as const;
export type RepostTargetKind = typeof REPOST_TARGET_KINDS[number];

export function isRepostTargetKind(kind: number): kind is RepostTargetKind {
    return (REPOST_TARGET_KINDS as readonly number[]).includes(kind);
}

export function classifyRepostTargetKind(outerKind: 6 | 16, targetKind: number, supportedKinds: readonly number[] = REPOST_TARGET_KINDS) {
    if (outerKind === 6) return targetKind === 1 ? "supported" : "outer-target-kind-mismatch";
    if (targetKind === 1) return "outer-target-kind-mismatch";
    return supportedKinds.includes(targetKind) ? "supported" : "unsupported-target-kind";
}

type RepostReferenceResult = { status: "valid"; reference: RepostReference }
    | { status: "invalid-reference" | "unsupported-reference"; reference: null };

/** Content is opaque: even valid embedded JSON is never a target source. */
export function parseRepostReference(event: Pick<NostrEvent, "kind" | "tags">): RepostReferenceResult {
    const invalid = { status: "invalid-reference", reference: null } as const;
    if (!isRepostOuterKind(event.kind)) return invalid;
    const references = event.tags.filter((tag) => tag[0] === "e");
    if (references.some((tag) => !isHex64(tag[1]))) return invalid;
    const ids = new Set(references.map((tag) => tag[1]));
    const authors = event.tags.filter((tag) => tag[0] === "p");
    if (ids.size > 1 || authors.some((tag) => !isHex64(tag[1]))) return invalid;
    const kindTags = event.kind === 16 ? event.tags.filter((tag) => tag[0] === "k") : [];
    const kinds = new Set<number>();
    for (const tag of kindTags) {
        const value = tag[1];
        const kind = Number(value);
        if (value === undefined || !Number.isInteger(kind) || kind < 0 || kind > 65535 || value !== String(kind)) return invalid;
        kinds.add(kind);
    }
    if (kinds.size > 1) return invalid;
    if (!references.length) return event.kind === 16 && event.tags.some((tag) => tag[0] === "a")
        ? { status: "unsupported-reference", reference: null } : invalid;
    const pubkeys = new Set(authors.map((tag) => tag[1]!));
    return { status: "valid", reference: { outerKind: event.kind, targetKindHint: [...kinds][0] ?? null,
        eventId: references[0]![1]!, authorHint: pubkeys.size === 1 ? authors[0]![1]! : null,
        ...(pubkeys.size > 1 ? { authorHints: [...pubkeys] } : {}),
        relayHints: RelayConfigUtils.sanitizeExternalRelayUrls(references.map((tag) => tag[2] ?? "")) } };
}

export function getRepostReference(event: Pick<NostrEvent, "kind" | "tags">): RepostReference | null {
    return parseRepostReference(event).reference;
}

/** Integrity is independent of a particular outer's product support. */
export function verifyRepostTarget(event: unknown, reference?: RelatedEventReference | null) {
    return verifyRelatedEvent(event, reference);
}

/** Each outer projects its constraints without changing the shared ID cache. */
export function resolveRepostPreview(event: Pick<NostrEvent, "kind" | "tags">,
    snapshot: PostHistoryRelatedTargetSnapshot | null, supportedKinds?: readonly number[]) {
    const parsed = parseRepostReference(event);
    const ref = parsed.reference;
    const empty = { event: null, profile: null, relayHints: snapshot?.relayHints ?? [] };
    if (!ref) return { ...empty, status: parsed.status };
    if (snapshot?.event && !verifyRepostTarget(snapshot.event, ref)) {
        return { ...empty, status: "invalid-target" as const };
    }
    if (snapshot?.event) {
        const status = classifyRepostTargetKind(ref.outerKind, snapshot.event.kind, supportedKinds);
        if (status !== "supported") return { ...empty, status };
    }
    return { status: snapshot?.status ?? "loading", event: snapshot?.event ?? null,
        profile: snapshot?.profile ?? null, relayHints: snapshot?.relayHints ?? ref.relayHints };
}

export function verifySupportedRepostTarget(event: unknown, reference: RepostReference) {
    const verified = verifyRepostTarget(event, reference);
    return verified && classifyRepostTargetKind(reference.outerKind, verified.event.kind) === "supported" ? verified : null;
}

export function createRepostTargetSnapshot(event: unknown, relayHints: string[] = [], reference?: RepostReference | null): PostHistoryRepostTarget | null {
    const verified = reference ? verifySupportedRepostTarget(event, reference) : verifyRepostTarget(event);
    if (!verified || !isRepostTargetKind(verified.event.kind)) return null;
    return { rawEvent: createPlainNostrEventSnapshot(verified.event),
        rawEventVerification: { status: "valid", ruleVersion: RAW_EVENT_VERIFICATION_RULE_VERSION },
        relayHints: RelayConfigUtils.sanitizeExternalRelayUrls(relayHints) };
}

export function buildRepostEvent(target: NostrEvent, pubkey: string, relayUrl: string, createdAt: number, clientTag?: string[] | null) {
    const verified = verifyRepostTarget(target);
    const relay = RelayConfigUtils.sanitizeExternalRelayUrls([relayUrl])[0];
    if (!verified || !isRepostTargetKind(verified.event.kind) || !relay) throw new Error("invalid_repost_target");
    const kind = verified.event.kind === 1 ? 6 : 16;
    return { kind, pubkey, created_at: createdAt, content: "" as const,
        tags: [["e", verified.event.id, relay], ["p", verified.event.pubkey],
            // NIP-18: a replaceable event is also referenced by its coordinate.
            ...(verified.event.kind === 0 ? [["a", `0:${verified.event.pubkey}:`, relay]] : []),
            ...(kind === 16 ? [["k", String(verified.event.kind)]] : []), ...(clientTag ? [clientTag] : [])] };
}

/** An action/render adapter only, never an authored persistence write. */
export function repostTargetToPost(event: NostrEvent, relayHints: string[] = []): PostHistoryRecord {
    return { id: event.id, eventId: event.id, pubkeyHex: event.pubkey, kind: event.kind,
        content: event.content, tags: event.tags, createdAt: event.created_at,
        postedAt: event.created_at * 1000, relayHints, acceptedRelays: [], media: extractPostHistoryMedia(event),
        ...extractPostHistoryChannelReference(event),
        rawEvent: event, updatedAt: 0, schemaVersion: 2 };
}
