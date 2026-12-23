import { normalizeChannelPictureUrl } from "./channelPictureUrlUtils";
import { readProfileNip05 } from "./profileMention";
import { RelayConfigUtils } from "./relayConfigUtils";

export const PROFILE_METADATA_KIND = 0;
export const CHANNEL_CREATION_KIND = 40;

/** Kinds whose content is a JSON description of a profile or a channel, not text. */
export function isMetadataKind(kind: number | undefined): boolean {
    return kind === PROFILE_METADATA_KIND || kind === CHANNEL_CREATION_KIND;
}

const NAME_LIMIT = 1_000;
const ABOUT_LIMIT = 5_000;
const RELAY_LIMIT = 10;

export interface EventMetadata {
    type: "profile" | "channel";
    eventId: string | null;
    name: string | null;
    /** The profile's `name` when `name` above shows its display name. */
    handle: string | null;
    about: string;
    picture: string | null;
    banner: string | null;
    /** Claimed address; it is not verified. */
    nip05: string | null;
    website: string | null;
    relays: string[];
    /** Set only when the picture belongs to verified channel metadata. */
    pictureCacheEligible?: boolean;
}

function readText(value: unknown, limit: number): string {
    return typeof value === "string" ? Array.from(value.trim().slice(0, limit * 2)).slice(0, limit).join("") : "";
}

function readName(value: unknown): string {
    return readText(value, NAME_LIMIT).replace(/\s+/g, " ");
}

function readImageUrl(value: unknown): string | null {
    return typeof value === "string" ? normalizeChannelPictureUrl(value) : null;
}

function readWebsite(value: unknown): string | null {
    const raw = typeof value === "string" ? value.trim() : "";
    if (!raw || raw.length > 2_000) return null;
    try {
        const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
        return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password ? url.href : null;
    } catch {
        return null;
    }
}

/** Returns null for other kinds and for content that is not a JSON object. */
export function parseEventMetadata(event: { kind?: number; content: string; eventId?: string | null }): EventMetadata | null {
    if (!isMetadataKind(event.kind)) return null;
    let record: Record<string, unknown>;
    try {
        const parsed: unknown = JSON.parse(event.content);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
        record = parsed as Record<string, unknown>;
    } catch {
        return null;
    }
    const isProfile = event.kind === PROFILE_METADATA_KIND;
    const name = readName(record.name);
    const displayName = isProfile ? readName(record.display_name) : "";
    return {
        type: isProfile ? "profile" : "channel",
        eventId: event.eventId ?? null,
        name: displayName || name || null,
        handle: displayName && name && name !== displayName ? name : null,
        about: readText(record.about, ABOUT_LIMIT),
        picture: readImageUrl(record.picture),
        banner: isProfile ? readImageUrl(record.banner) : null,
        nip05: isProfile ? readProfileNip05(record.nip05) : null,
        website: isProfile ? readWebsite(record.website) : null,
        relays: !isProfile && Array.isArray(record.relays)
            ? RelayConfigUtils.sanitizeExternalRelayUrls(
                record.relays.filter((relay): relay is string => typeof relay === "string"), { limit: RELAY_LIMIT })
            : [],
    };
}

/** The readable text of an event, for search and one-line summaries. */
export function getEventReadableText(event: { kind?: number; content: string }): string {
    const metadata = parseEventMetadata(event);
    return metadata
        ? [metadata.name, metadata.handle, metadata.nip05, metadata.about].filter(Boolean).join("\n")
        : event.content;
}
