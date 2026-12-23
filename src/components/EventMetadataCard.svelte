<script lang="ts">
    import type { Snippet } from "svelte";
    import { _ } from "svelte-i18n";
    import { resolveAppAssetUrl } from "../lib/appAssetUrl";
    import type { EventMetadata } from "../lib/eventMetadataPreview";
    import { shortenMiddle } from "../lib/utils/textDisplayUtils";
    import ChannelPicture from "./ChannelPicture.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";

    /** Card for a profile (kind 0) or a channel (kind 40), shown in place of their JSON content. */
    interface Props {
        metadata: EventMetadata;
        compact?: boolean;
        /** The description text. */
        children?: Snippet;
    }

    let { metadata, compact = false, children = undefined }: Props = $props();

    const channelIcon = resolveAppAssetUrl("icons/forum_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    const isProfile = $derived(metadata.type === "profile");
    const name = $derived(metadata.name
        ?? (!isProfile && metadata.eventId ? `ID: ${shortenMiddle(metadata.eventId, 12, 8)}`
            : $_(isProfile ? "eventMetadata.unnamedProfile" : "eventMetadata.unnamedChannel")));
    const websiteLabel = $derived(metadata.website?.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? "");
    let failedBanner = $state<string | null>(null);
    const showBanner = $derived(!compact && !!metadata.banner && failedBanner !== metadata.banner);
</script>

<div class="event-metadata-card" class:compact class:has-banner={showBanner} data-metadata-type={metadata.type}>
    {#if showBanner}
        <img class="metadata-banner" src={metadata.banner} alt="" loading="lazy" decoding="async"
            referrerpolicy="no-referrer" onerror={() => failedBanner = metadata.banner} />
    {/if}
    <div class="metadata-body">
        <div class="metadata-header">
            {#if isProfile}
                <ProfileAvatar displayName={metadata.name ?? ""} name={metadata.handle ?? ""} src={metadata.picture ?? ""}
                    alt="" fallbackAriaLabel="" rootClassName="metadata-picture metadata-avatar"
                    imageClassName="metadata-picture-image" fallbackClassName="metadata-picture-image" />
            {:else}
                <span class="metadata-picture metadata-channel-picture">
                    <span class="metadata-channel-icon svg-icon" aria-hidden="true" style:mask-image={`url("${channelIcon}")`}></span>
                    {#if metadata.picture}
                        <ChannelPicture eventId={metadata.eventId ?? ""} pictureUrl={metadata.picture}
                            cacheEligible={metadata.pictureCacheEligible ?? false} className="channel-picture metadata-picture-image" />
                    {/if}
                </span>
            {/if}
            <div class="metadata-title">
                <span class="metadata-type">{$_(isProfile ? "eventMetadata.profile" : "eventMetadata.channel")}</span>
                <strong class="metadata-name" class:channel-name={!isProfile} title={name}>{name}</strong>
                {#if metadata.handle}<span class="metadata-sub">@{metadata.handle}</span>{/if}
                {#if metadata.nip05}<span class="metadata-sub" title={metadata.nip05}>{metadata.nip05}</span>{/if}
            </div>
        </div>
        {@render children?.()}
        {#if metadata.website}
            <a class="metadata-link" href={metadata.website} target="_blank" rel="noopener noreferrer"
                title={metadata.website}>{websiteLabel}</a>
        {/if}
        {#if metadata.relays.length > 0}
            <ul class="metadata-relays" aria-label={$_("eventMetadata.relays")}>
                {#each metadata.relays as relay (relay)}
                    <li>{relay.replace(/^wss:\/\//, "").replace(/\/$/, "")}</li>
                {/each}
            </ul>
        {/if}
    </div>
</div>

<style>
    .event-metadata-card {
        --metadata-picture-size: 56px;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--dialog-bg);
        color: var(--text);
    }
    .compact { --metadata-picture-size: 40px; }

    .metadata-banner {
        display: block;
        width: 100%;
        height: 96px;
        object-fit: cover;
    }

    .metadata-body {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        padding: 12px;
    }
    .compact .metadata-body { gap: 6px; padding: 8px; }

    .metadata-header {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
    }
    .compact .metadata-header { gap: 8px; }

    :global(.event-metadata-card .metadata-picture) {
        position: relative;
        flex: 0 0 auto;
        width: var(--metadata-picture-size);
        height: var(--metadata-picture-size);
        overflow: hidden;
    }
    :global(.event-metadata-card .metadata-avatar) { border-radius: var(--radius); }
    /* Overlap the banner, as on profile pages. */
    .has-banner .metadata-header { align-items: flex-start; }
    :global(.event-metadata-card.has-banner .metadata-avatar) {
        margin-top: -36px;
        outline: 3px solid var(--dialog-bg);
        background: var(--dialog-bg);
    }
    :global(.event-metadata-card .metadata-picture-image) {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .metadata-channel-picture {
        display: grid;
        place-items: center;
        border-radius: var(--radius);
        background: color-mix(in srgb, var(--theme) 16%, var(--dialog-bg));
    }
    .metadata-channel-picture :global(.channel-picture) { position: absolute; inset: 0; }
    .metadata-channel-icon {
        width: 55%;
        height: 55%;
        --svg: var(--theme);
    }

    .metadata-title {
        display: grid;
        flex: 1 1 0;
        min-width: 0;
        line-height: 1.35;
    }
    .metadata-type { color: var(--text-muted); font-size: 0.75rem; }
    .metadata-name {
        display: -webkit-box;
        min-width: 0;
        overflow: hidden;
        overflow-wrap: anywhere;
        font-size: 1.1rem;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
    }
    .compact .metadata-name { font-size: 1rem; }
    .metadata-sub,
    .metadata-link {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.85rem;
    }
    .metadata-sub { color: var(--text-muted); }
    .metadata-link { align-self: flex-start; max-width: 100%; }

    .metadata-relays {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin: 0;
        padding: 0;
        list-style: none;
        color: var(--text-muted);
        font-size: 0.75rem;
    }
    .metadata-relays li {
        max-width: 100%;
        box-sizing: border-box;
        padding: 1px 6px;
        overflow-wrap: anywhere;
        border: 1px solid var(--border);
        border-radius: 3px;
    }
</style>
