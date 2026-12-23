import { untrack } from "svelte";
import { buildChannelCardModel } from "../channelCardModel";
import type { ChannelContextCoordinatorSnapshot } from "../channelContextCoordinator";
import { CHANNEL_CREATION_KIND, PROFILE_METADATA_KIND } from "../eventMetadataPreview";
import type { PostContentRenderModel } from "../postContentPreview";
import { getProfileMentionPreview } from "../profileMentionPreviewContext";
import type { NostrEvent } from "../types";
import { useProfileCardMetadata } from "./useProfileCardMetadata.svelte";

/**
 * A profile (kind 0) or channel (kind 40) card shows what the person or channel looks
 * like now, not the version the event holds. Any other model is returned as it is.
 */
export function useLatestMetadataModel(params: {
    getEvent: () => NostrEvent;
    getModel: () => PostContentRenderModel;
    getRelayHints: () => string[];
    /** Holds the relay requests back until the card is near the viewport. */
    getEnabled: () => boolean;
}) {
    const context = getProfileMentionPreview();
    // Callers rebuild events and hints freely; only another target starts over.
    const key = $derived.by(() => {
        const event = params.getEvent();
        // A deleted event has no metadata to replace.
        return params.getModel().metadata ? JSON.stringify([event.kind, event.id, event.pubkey, params.getRelayHints()]) : null;
    });
    const target = $derived.by(() => {
        if (!key) return null;
        const [kind, eventId, pubkey, relayHints] = JSON.parse(key) as [number, string, string, string[]];
        return { kind, eventId, pubkey, relayHints };
    });
    const profile = useProfileCardMetadata({
        getTarget: () => target?.kind === PROFILE_METADATA_KIND ? target : null,
        getEnabled: params.getEnabled,
    });

    let channel = $state.raw<ChannelContextCoordinatorSnapshot | null>(null);
    $effect(() => {
        const current = target;
        if (current?.kind !== CHANNEL_CREATION_KIND || !params.getEnabled()) return;
        const handle = context?.resolveChannel?.({ eventId: current.eventId, relayHints: current.relayHints });
        if (!handle) return;
        let active = true;
        const apply = (snapshot: ChannelContextCoordinatorSnapshot) => {
            if (active && snapshot.cache?.resolutionQuality === "verified-metadata"
                && snapshot.cache.creatorPubkey === current.pubkey) channel = snapshot;
        };
        untrack(() => {
            void handle.cacheReady.then(apply);
            void handle.refresh.then((result) => apply(result.snapshot));
        });
        return () => {
            active = false;
            handle.release();
        };
    });

    const model = $derived.by(() => {
        const own = params.getModel();
        const event = params.getEvent();
        if (!own.metadata) return own;
        if (event.kind === PROFILE_METADATA_KIND) return profile.getNewerModel(event.created_at) ?? own;
        return event.kind === CHANNEL_CREATION_KIND && channel?.context.eventId === event.id
            ? buildChannelCardModel(event, channel.context, true) : own;
    });
    return { get model() { return model; } };
}
