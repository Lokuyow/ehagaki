<script lang="ts">
    import { onDestroy } from "svelte";
    import { isPostHistoryFavoriteReactionContent } from "../lib/postHistoryDialogPresentation";
    import { formatPostHistoryReactionActorLabel, type PostHistoryReactionReadModel } from "../lib/postHistoryReactionReadModel";
    import { useReactionActorProfileContext } from "../lib/hooks/useReactionActorProfileContext.svelte";
    import type { PostContentEmojiImageMeta, PostContentEmojiLoadState } from "../lib/postContentPreview";
    import ProfileAvatar from "./ProfileAvatar.svelte";

    interface Props {
        readModel: PostHistoryReactionReadModel;
        emojiLoadStateByUrl?: Record<string, PostContentEmojiLoadState | undefined>;
        emojiImageMetaByUrl?: Record<string, PostContentEmojiImageMeta | undefined>;
        showCount?: boolean;
        showSingleCount?: boolean;
        onSelectActor?: (eventId: string) => void;
        showSingleActorName?: boolean;
    }
    let { readModel, emojiLoadStateByUrl = {}, emojiImageMetaByUrl = {}, showCount = true, showSingleCount = false, onSelectActor, showSingleActorName = false }: Props = $props();

    const requestActorProfile = useReactionActorProfileContext();
    const pubkeyByActorNode = new WeakMap<Element, string>();
    const actorObserver = requestActorProfile && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries, observer) => {
            for (const { isIntersecting, target } of entries) {
                if (!isIntersecting) continue;
                observer.unobserve(target);
                const pubkey = pubkeyByActorNode.get(target);
                if (pubkey) requestActorProfile(pubkey);
            }
        }, { rootMargin: "200px 0px" })
        : null;
    onDestroy(() => actorObserver?.disconnect());

    /** A long list looks up only the reactors that are scrolled to. */
    function requestProfileWhenShown(node: Element, pubkey: string) {
        if (!actorObserver) {
            requestActorProfile?.(pubkey);
            return;
        }
        pubkeyByActorNode.set(node, pubkey);
        actorObserver.observe(node);
        return { destroy: () => actorObserver.unobserve(node) };
    }

    function slotStyle(url: string): string {
        const ratio = emojiImageMetaByUrl[url]?.aspectRatio;
        const width = typeof ratio === "number" && Number.isFinite(ratio) && ratio > 0 ? 18 * ratio : 18;
        return `width:${width}px;height:18px;vertical-align:bottom;`;
    }
</script>

{#if readModel.totalCount > 0}
    <div class="post-preview-reactions-panel" class:has-named-actor={showSingleActorName}>
        {#each readModel.groups as reactionGroup (reactionGroup.content)}
            {@const single = reactionGroup.reactors.length === 1 ? reactionGroup.reactors[0] : null}
            <svelte:element this={onSelectActor && single ? 'button' : 'div'}
                type={onSelectActor && single ? 'button' : undefined} role={onSelectActor && single ? 'button' : undefined}
                data-notification-event={single?.eventId} class="post-preview-reaction-chip" class:selectable={!!onSelectActor && !!single}
                title={single ? formatPostHistoryReactionActorLabel(single) : undefined}
                aria-label={onSelectActor && single ? formatPostHistoryReactionActorLabel(single) : undefined}
                onclick={onSelectActor && single ? () => onSelectActor?.(single.eventId) : undefined}>
                <div class="post-preview-reaction-summary">
                    {#if isPostHistoryFavoriteReactionContent(reactionGroup.content)}
                        <div class="favorite-icon svg-icon post-preview-reaction-symbol" aria-hidden="true"></div>
                    {:else if reactionGroup.emojiUrl}
                        {#if emojiLoadStateByUrl[reactionGroup.emojiUrl] === "failed"}
                            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
                            <span class="post-preview-reaction-emoji-slot post-preview-reaction-emoji-failed" style={slotStyle(reactionGroup.emojiUrl)} role="img" tabindex="0" aria-label={reactionGroup.content} title={reactionGroup.content}>{reactionGroup.content}</span>
                        {:else}
                            <span class="post-preview-reaction-emoji-slot" style={slotStyle(reactionGroup.emojiUrl)}>
                                {#if emojiLoadStateByUrl[reactionGroup.emojiUrl] === "ready"}
                                    <img src={reactionGroup.emojiUrl} alt={reactionGroup.content} title={reactionGroup.content} class="post-preview-reaction-emoji" draggable="false" loading="lazy" decoding="async" />
                                {:else}<span class="post-preview-reaction-emoji-placeholder" aria-hidden="true"></span>{/if}
                            </span>
                        {/if}
                    {:else}
                        <span class="post-preview-reaction-content">{reactionGroup.content}</span>
                    {/if}
                    {#if showCount && (showSingleCount || reactionGroup.count > 1)}
                        <span class="post-preview-reaction-count">{reactionGroup.count}</span>
                    {/if}
                </div>
                <div class="post-preview-reaction-actors">
                    {#each reactionGroup.reactors as actor (actor.eventId)}
                        {@const actorLabel = formatPostHistoryReactionActorLabel(actor)}
                        <svelte:element this={onSelectActor && !single ? 'button' : 'span'} use:requestProfileWhenShown={actor.pubkey}
                            type={onSelectActor && !single ? 'button' : undefined} role={onSelectActor && !single ? 'button' : undefined}
                            data-notification-event={actor.eventId} class="post-preview-reaction-actor" class:actor-selectable={!!onSelectActor && !single}
                            title={actorLabel} aria-label={actorLabel}
                            onclick={onSelectActor && !single ? () => onSelectActor?.(actor.eventId) : undefined}>
                            <ProfileAvatar
                                pubkeyHex={actor.pubkey}
                                displayName={actor.profile?.displayName}
                                name={actor.profile?.name}
                                src={actor.profile?.picture || ""}
                                alt={actorLabel}
                                rootClassName="post-preview-reaction-avatar"
                                imageClassName="post-preview-reaction-avatar-image"
                                fallbackClassName="post-preview-reaction-avatar-fallback"
                                fallbackAriaLabel={actorLabel}
                                fallbackDelayMs={0}
                            />
                        </svelte:element>
                    {/each}
                </div>
                {#if single && showSingleActorName}<span class="single-actor-name" title={formatPostHistoryReactionActorLabel(single)}>{formatPostHistoryReactionActorLabel(single)}</span>{/if}
            </svelte:element>
        {/each}
    </div>
{/if}

<style>
    .selectable { font: inherit; text-align: start; max-width: 100%; min-width: 0; }
    .has-named-actor { min-width: 0; max-width: 100%; }
    .selectable .post-preview-reaction-summary,
    .selectable .post-preview-reaction-actors { flex-shrink: 0; }
    .single-actor-name { min-width: 0; max-inline-size: 16ch; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .actor-selectable { padding: 0; min-height: 0; border: 0; background: transparent; color: inherit; }

    :global(.post-preview-reactions-panel) {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        padding: 0 16px;
    }

    :global(.post-preview-reaction-chip) {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-height: 32px;
        padding: 4px 8px;
        border-radius: var(--radius);
        background: color-mix(in srgb, var(--btn-bg), transparent 40%);
        color: var(--text);
    }

    :global(.post-preview-reaction-summary) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        row-gap: 4px;
        flex-wrap: wrap;
    }

    :global(.post-preview-reaction-content) {
        font-size: 20px;
        line-height: 1;
    }

    :global(.post-preview-reaction-count) {
        font-size: 1rem;
        line-height: 1;
        white-space: nowrap;
        color: var(--text-muted);
    }

    :global(.post-preview-reaction-emoji-slot) {
        display: inline-grid;
        margin: 0;
        padding: 0;
    }

    :global(.post-preview-reaction-emoji),
    :global(.post-preview-reaction-emoji-placeholder) {
        width: 100%;
        height: 100%;
    }

    :global(.post-preview-reaction-emoji) {
        display: block;
        margin: 0;
        padding: 0;
        object-fit: contain;
        user-select: none;
        -webkit-user-drag: none;
    }

    :global(.post-preview-reaction-emoji-placeholder) {
        display: block;
        border-radius: var(--radius);
        background: rgba(127, 127, 127, 0.18);
    }

    :global(.post-preview-reaction-emoji-failed) {
        display: inline-grid;
        place-items: center;
        overflow: hidden;
        border-radius: var(--radius);
        background: rgba(127, 127, 127, 0.18);
        font-size: 0.45em;
        line-height: 1;
        white-space: nowrap;
        cursor: help;
    }

    :global(.post-preview-reaction-actors) {
        display: inline-flex;
        /* The avatars give way first, down to one column, so the emoji and its count stay side by side. */
        flex-shrink: 99999;
        flex-wrap: wrap;
        gap: 2px;
        align-items: center;
    }

    :global(.post-preview-reaction-actor) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: var(--radius);
        overflow: hidden;
        flex: 0 0 auto;
    }

    :global(.post-preview-reaction-avatar),
    :global(.post-preview-reaction-avatar-image),
    :global(.post-preview-reaction-avatar-fallback) {
        width: 100%;
        height: 100%;
    }

    :global(.post-preview-reaction-avatar-image) {
        object-fit: cover;
    }

    :global(.post-preview-reaction-symbol) {
        width: 18px;
        height: 18px;
        background-color: rgb(249, 24, 128);
        mask-image: url("/icons/favorite_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }
</style>
