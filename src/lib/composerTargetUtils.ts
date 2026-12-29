import { nip19 } from "nostr-tools";
import { RelayConfigUtils } from "./relayConfigUtils";
import { parseProfilePointer, type ProfileMention } from "./profileMention";
import { parseProfileNaddr } from "./profileReference";
import { SENSITIVE_CONTENT_PAYLOAD_KIND } from "./sensitiveContentPayload";
import { POLL_KIND } from "./tags/pollTags";

export const COMPOSER_TARGET_INPUT_MAX_LENGTH = 5_000;
export const COMPOSER_TARGET_CHANNEL_ABOUT_PREVIEW_LENGTH = 200;
// This is a collapsed-render performance budget, not a user-visible content limit.
export const COMPOSER_TARGET_COLLAPSED_CONTENT_RENDER_LIMIT = 2_000;

export interface ComposerTargetCollapsedContent {
    content: string;
    exceedsRenderLimit: boolean;
}

/** Hints read from a pasted pointer, including the ones beyond the usual limit. */
const COMPOSER_TARGET_RELAY_HINT_MAX = 8;

export interface ComposerTargetPointer {
    format: "note" | "nevent";
    eventId: string;
    relayHints: string[];
    /** Valid hints beyond the usual limit, kept only for posts whose reactions need more relays. */
    overflowRelayHints?: string[];
    authorHint: string | null;
    kindHint: number | null;
}

export type ComposerTargetParseResult =
    | { status: "empty" }
    | { status: "supported"; pointer: ComposerTargetPointer }
    | { status: "profile"; profile: ProfileMention }
    | { status: "unsupported"; format: "naddr" }
    | { status: "secret-key" }
    | { status: "invalid"; reason: "too-long" | "invalid-format" };

export type ComposerTargetAction = "reply" | "quote" | "channel" | "reaction";

export function parseComposerTargetInput(rawInput: string): ComposerTargetParseResult {
    if (rawInput.length > COMPOSER_TARGET_INPUT_MAX_LENGTH) {
        return { status: "invalid", reason: "too-long" };
    }

    const trimmed = rawInput.trim();
    if (!trimmed) {
        return { status: "empty" };
    }

    const value = /^nostr:/i.test(trimmed)
        ? trimmed.slice("nostr:".length)
        : trimmed;
    if (!value) {
        return { status: "invalid", reason: "invalid-format" };
    }

    const profile = parseProfilePointer(value) ?? parseProfileNaddr(value);
    if (profile) return { status: "profile", profile };

    try {
        const decoded = nip19.decode(value);
        if (decoded.type === "note") {
            return {
                status: "supported",
                pointer: {
                    format: "note",
                    eventId: decoded.data as string,
                    relayHints: [],
                    authorHint: null,
                    kindHint: null,
                },
            };
        }

        if (decoded.type === "nevent") {
            const pointer = decoded.data as nip19.EventPointer;
            // A profile is replaced on every update, so the person is meant, not that version.
            const profileOwner = pointer.kind === 0 && pointer.author
                ? parseProfilePointer(nip19.nprofileEncode({ pubkey: pointer.author, relays: pointer.relays ?? [] })) : null;
            if (profileOwner) return { status: "profile", profile: profileOwner };
            const relayHints = RelayConfigUtils.sanitizeExternalRelayUrls(
                pointer.relays,
                { limit: COMPOSER_TARGET_RELAY_HINT_MAX },
            );
            const overflowRelayHints = relayHints.splice(RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT);
            return {
                status: "supported",
                pointer: {
                    format: "nevent",
                    eventId: pointer.id,
                    relayHints,
                    ...(overflowRelayHints.length > 0 ? { overflowRelayHints } : {}),
                    authorHint: pointer.author ?? null,
                    kindHint: typeof pointer.kind === "number"
                        ? pointer.kind
                        : null,
                },
            };
        }

        if (decoded.type === "naddr") {
            return { status: "unsupported", format: decoded.type };
        }

        if (decoded.type === "nsec") {
            return { status: "secret-key" };
        }

        return { status: "invalid", reason: "invalid-format" };
    } catch {
        return { status: "invalid", reason: "invalid-format" };
    }
}

export function getComposerTargetActions(
    kind: number,
    hasResolvedChannel: boolean,
): ComposerTargetAction[] {
    // 9735: NIP-57 zap receipt; 1068: NIP-88 poll. Replies to both are NIP-22 comments.
    if ([1, 6, 7, 16, 1111, 9735, POLL_KIND].includes(kind)) return ["reply", "quote", "reaction"];
    if (kind === 40) return hasResolvedChannel ? ["channel", "quote", "reaction"] : ["quote", "reaction"];
    // A profile is quoted and reacted to; a conversation with its owner is a mention.
    if (kind === 0) return ["quote", "reaction"];
    if (kind === 42) {
        return hasResolvedChannel ? ["reply", "quote", "reaction"] : ["reaction"];
    }
    // The payload of a sensitive post is never a target; its structure event is.
    if (kind === SENSITIVE_CONTENT_PAYLOAD_KIND) return [];
    // Any event can be quoted (NIP-18 `q` tag), as with a `nostr:nevent` in the text.
    return ["quote"];
}

export function truncateComposerTargetPreview(
    value: string,
    limit: number,
): string {
    const characters = Array.from(value);
    if (characters.length <= limit) return value;
    return `${characters.slice(0, limit).join("")}…`;
}

export function limitComposerTargetCollapsedContent(
    value: string,
    limit = COMPOSER_TARGET_COLLAPSED_CONTENT_RENDER_LIMIT,
): ComposerTargetCollapsedContent {
    if (value.length <= limit) {
        return {
            content: value,
            exceedsRenderLimit: false,
        };
    }

    let sliceEnd = limit;
    const lastCodeUnit = value.charCodeAt(sliceEnd - 1);
    if (lastCodeUnit >= 0xd800 && lastCodeUnit <= 0xdbff) {
        sliceEnd -= 1;
    }

    return {
        content: value.slice(0, sliceEnd),
        exceedsRenderLimit: true,
    };
}
