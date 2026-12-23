import { getContext, setContext, type Component } from "svelte";
import type { ChannelContextCoordinatorHandle } from "./channelContextCoordinator";
import type { ProfileMention } from "./profileMention";
import type { RelayProfileService } from "./relayProfileService";
import type { ChannelContextQueryTarget, ProfileData } from "./types";

interface ProfileMentionPreviewContext {
    read(pubkey: string): ProfileData | null | undefined;
    load(mentions: ProfileMention[]): void;
    /**
     * Card for a quoted profile. Passed in by the full app: it reads the profile cache
     * and relays, which the host-owned Lite build must not include.
     */
    ProfileCard?: Component<{ profile: ProfileMention }>;
    /** Fetches a whole profile for its card. */
    getProfileService?(): Pick<RelayProfileService, "fetchProfile"> | undefined;
    /** Looks up the latest metadata of a channel for its card. */
    resolveChannel?(query: ChannelContextQueryTarget): ChannelContextCoordinatorHandle;
    /** False while the composer cannot take a mention, e.g. when it is writing a reaction. */
    canMention?(): boolean;
}

const contextKey = Symbol("profileMentionPreview");

export function provideProfileMentionPreview(context: ProfileMentionPreviewContext): void {
    setContext(contextKey, context);
}

export function getProfileMentionPreview(): ProfileMentionPreviewContext | undefined {
    return getContext(contextKey);
}
