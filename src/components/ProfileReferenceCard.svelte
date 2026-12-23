<script lang="ts">
    import { inViewportAction } from "../lib/hooks/inViewportAction.svelte";
    import { useProfileCardMetadata } from "../lib/hooks/useProfileCardMetadata.svelte";
    import type { ProfileMention } from "../lib/profileMention";
    import PostContentPreview from "./PostContentPreview.svelte";

    /** The latest profile of a public key, for quotes and other references to a kind 0. */
    interface Props {
        profile: ProfileMention;
    }

    let { profile }: Props = $props();

    let entered = $state(false);
    // Callers may rebuild the reference; only another key or relay list loads again.
    const key = $derived(JSON.stringify([profile.pubkey, profile.relayHints]));
    const target = $derived.by<ProfileMention>(() => {
        const [pubkey, relayHints] = JSON.parse(key) as [string, string[]];
        return { pubkey, relayHints };
    });
    const card = useProfileCardMetadata({ getTarget: () => target, getEnabled: () => entered });
</script>

<div class="profile-reference-card" data-profile-pubkey={profile.pubkey}
    use:inViewportAction={{ enabled: true, once: true, rootMargin: "160px", onEnterView: () => { entered = true; } }}>
    {#if card.model}<PostContentPreview model={card.model} density="compact" />{/if}
</div>

<style>
    .profile-reference-card { min-width: 0; }
    .profile-reference-card :global(.post-preview-content) {
        max-height: 8.7em;
        overflow: hidden;
    }
</style>
