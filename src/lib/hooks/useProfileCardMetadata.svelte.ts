import { untrack } from "svelte";
import { PROFILE_METADATA_KIND } from "../eventMetadataPreview";
import { buildPostContentRenderModel } from "../postContentPreview";
import { profileMetadataCache } from "../profileMetadataCache.svelte";
import type { ProfileMention } from "../profileMention";
import { getProfileMentionPreview } from "../profileMentionPreviewContext";
import type { RelayProfileService } from "../relayProfileService";
import { formatShortNpub } from "../utils/nostrUtils";

/**
 * Profile card for a public key rather than a kind 0 event. A cached profile shows at
 * once; its raw content (description, banner, website) is not stored, so it is
 * fetched from relays when this session does not have a fresh copy.
 */
export function useProfileCardMetadata(params: {
    getTarget: () => ProfileMention | null;
    /** Defaults to the app's profile service. */
    getProfileService?: () => Partial<Pick<RelayProfileService, "fetchProfile">> | undefined;
    /** Holds the relay request back, e.g. until the card is near the viewport. */
    getEnabled?: () => boolean;
}) {
    const context = params.getProfileService ? undefined : getProfileMentionPreview();
    let loading = $state(false);
    let settledPubkey = $state<string | null>(null);

    $effect(() => {
        const target = params.getTarget();
        const service = params.getProfileService ? params.getProfileService() : context?.getProfileService?.();
        if (!target || params.getEnabled?.() === false) return;
        const controller = new AbortController();
        const { signal } = controller;
        untrack(() => {
            loading = true;
            void (async () => {
                await profileMetadataCache.getCachedProfile(target.pubkey).catch(() => null);
                const entry = profileMetadataCache.getReactiveEntry(target.pubkey);
                if (signal.aborted || (entry?.metadataRaw && entry.staleAtMs > Date.now())) return;
                await service?.fetchProfile?.(target.pubkey, true, signal, target.relayHints);
            })().catch(() => undefined).finally(() => {
                if (signal.aborted) return;
                loading = false;
                settledPubkey = target.pubkey;
            });
        });
        return () => {
            controller.abort();
            loading = false;
            settledPubkey = null;
        };
    });

    const model = $derived.by(() => {
        const target = params.getTarget();
        if (!target) return null;
        const entry = profileMetadataCache.getReactiveEntry(target.pubkey);
        const profile = entry?.profile;
        const build = (sourceContent: string) =>
            buildPostContentRenderModel({ kind: PROFILE_METADATA_KIND, sourceContent, tags: [] });
        const fromRaw = entry?.metadataRaw ? build(entry.metadataRaw) : null;
        const result = fromRaw?.metadata ? fromRaw : build(JSON.stringify({
            name: profile?.name, display_name: profile?.displayName, picture: profile?.picture, nip05: profile?.nip05,
        }));
        return { ...result, metadata: { ...result.metadata!, name: result.metadata!.name ?? formatShortNpub(target.pubkey) } };
    });

    const settledEntry = $derived.by(() => {
        const target = params.getTarget();
        return target && settledPubkey === target.pubkey ? profileMetadataCache.getReactiveEntry(target.pubkey) : null;
    });
    const sourceEventId = $derived(settledEntry?.sourceEventId ?? null);
    const sourceRelay = $derived(settledEntry?.sourceRelay ?? null);

    return {
        get model() { return model; },
        /** The kind 0 event behind the card, once it is known to be the latest one found. */
        get sourceEventId() { return sourceEventId; },
        get sourceRelay() { return sourceRelay; },
        /** The card, when this profile is newer than the given version of it. */
        getNewerModel(createdAt: number) {
            const target = params.getTarget();
            const entry = target ? profileMetadataCache.getReactiveEntry(target.pubkey) : null;
            return entry?.metadataRaw && (entry.sourceEventCreatedAtSec ?? 0) > createdAt ? model : null;
        },
        /** Loading with no description to show yet. */
        get loading() {
            const target = params.getTarget();
            return loading && !!target && !profileMetadataCache.getReactiveEntry(target.pubkey)?.metadataRaw;
        },
    };
}
