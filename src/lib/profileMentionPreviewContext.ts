import { getContext, setContext, type Component } from "svelte";
import type { ProfileMention } from "./profileMention";
import type { RelayProfileService } from "./relayProfileService";
import type { ProfileData } from "./types";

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
}

const contextKey = Symbol("profileMentionPreview");

export function provideProfileMentionPreview(context: ProfileMentionPreviewContext): void {
    setContext(contextKey, context);
}

export function getProfileMentionPreview(): ProfileMentionPreviewContext | undefined {
    return getContext(contextKey);
}
