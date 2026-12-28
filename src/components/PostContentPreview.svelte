<script lang="ts">
    import { onDestroy, untrack, type Snippet } from "svelte";
    import { _ } from "svelte-i18n";
    import PostHistoryMediaList from "./PostHistoryMediaList.svelte";
    import PostHistoryPreviewContent from "./PostHistoryPreviewContent.svelte";
    import EventMetadataCard from "./EventMetadataCard.svelte";
    import { getProfileMentionPreview } from "../lib/profileMentionPreviewContext";
    import { formatShortNpub } from "../lib/utils/nostrUtils";
    import PollSummary from "./PollSummary.svelte";
    import type {
        PostContentEmojiImageMeta,
        PostContentEmojiLoadState,
        PostContentRenderModel,
        SensitiveBodyLoader,
    } from "../lib/postContentPreview";
    import type { FullscreenMediaItem } from "../lib/types";
    import { buildPostContentRenderModelWithBody } from "../lib/postContentPreview";

    type PreviewRefAction = (
        node: HTMLDivElement,
        eventId: string,
    ) => { destroy?: () => void } | void;
    type Density = "standard" | "compact" | "reply" | "dialog";

    interface Props {
        model: PostContentRenderModel;
        loadSensitiveBody?: SensitiveBodyLoader;
        resolveSensitiveDisplayContent?: (rawBody: string) => string;
        contentWarningEventId?: string;
        density?: Density;
        emojiLoadStateByUrl?: Record<
            string,
            PostContentEmojiLoadState | undefined
        >;
        emojiImageMetaByUrl?: Record<
            string,
            PostContentEmojiImageMeta | undefined
        >;
        scrollRoot?: HTMLElement | null;
        previewContentId?: string;
        isTextCollapsed?: boolean;
        previewCollapseAction?: PreviewRefAction;
        previewCollapseEventId?: string;
        contentClass?: string;
        collapsedContentClass?: string;
        renderWhenEmpty?: boolean;
        onImageOpen?: (params: {
            index: number;
            mediaList: FullscreenMediaItem[];
            focusOrigin: HTMLElement | null;
        }) => void;
        betweenContentAndMedia?: Snippet;
        footer?: Snippet;
        afterContentAndMedia?: Snippet;
        textOverlay?: Snippet;
    }

    let {
        model,
        loadSensitiveBody = undefined,
        resolveSensitiveDisplayContent = undefined,
        contentWarningEventId = undefined,
        density = "standard",
        emojiLoadStateByUrl = {},
        emojiImageMetaByUrl = {},
        scrollRoot = null,
        previewContentId = undefined,
        isTextCollapsed = false,
        previewCollapseAction = (() => ({})) as PreviewRefAction,
        previewCollapseEventId = "",
        contentClass = "",
        collapsedContentClass = "",
        renderWhenEmpty = false,
        onImageOpen = undefined,
        betweenContentAndMedia = undefined,
        footer = undefined,
        afterContentAndMedia = undefined,
        textOverlay = undefined,
    }: Props = $props();

    const ProfileCard = getProfileMentionPreview()?.ProfileCard;

    const EMPTY_EMOJI_LOAD_STATE: Record<
        string,
        PostContentEmojiLoadState | undefined
    > = {};
    const EMPTY_EMOJI_IMAGE_META: Record<
        string,
        PostContentEmojiImageMeta | undefined
    > = {};

    let contentWarningRevealedForEventId = $state<string | null>(null);
    let contentWarningRevealedWithoutEventId = $state(false);
    let sensitiveBody = $state<string | undefined>(undefined);
    let sensitiveBodyLoading = $state(false);
    let sensitiveBodyFailed = $state(false);
    let sensitiveBodyLoadGeneration = 0;
    let bodyLoadController: AbortController | undefined;
    let payloadEmojiStates = $state<Record<string, PostContentEmojiLoadState>>({});
    let payloadEmojiMeta = $state<Record<string, PostContentEmojiImageMeta>>({});
    let isContentWarningRevealed = $derived(
        contentWarningEventId === undefined
            ? contentWarningRevealedWithoutEventId
            : contentWarningRevealedForEventId === contentWarningEventId,
    );
    function resetSensitiveBody(): void {
        bodyLoadController?.abort();
        bodyLoadController = undefined;
        sensitiveBodyLoadGeneration += 1;
        contentWarningRevealedForEventId = null;
        contentWarningRevealedWithoutEventId = false;
        sensitiveBody = undefined;
        sensitiveBodyLoading = false;
        sensitiveBodyFailed = false;
        payloadEmojiStates = {};
        payloadEmojiMeta = {};
    }
    let previousEventId: string | undefined;
    let previousLoader: SensitiveBodyLoader | undefined;
    // Read through deriveds so the subscription below is rebuilt only when the
    // event or the loader itself changes, not whenever a parent re-evaluates them.
    const observedEventId = $derived(contentWarningEventId);
    const observedLoader = $derived(loadSensitiveBody);
    $effect(() => {
        const eventId = observedEventId;
        const loader = observedLoader;
        const sameLoaderScope = loader === previousLoader || (!!loader?.scope && !!previousLoader?.scope
            && loader.scope.runtime === previousLoader.scope.runtime
            && loader.scope.ownerPubkey === previousLoader.scope.ownerPubkey);
        if (eventId !== previousEventId || !sameLoaderScope) untrack(resetSensitiveBody);
        previousEventId = eventId;
        previousLoader = loader;
        let active = true;
        const stopObserving = loader?.observe?.((status) => {
            if (!active) return;
            if (status === "deleted" || status === "invalid" || (status === "missing" && sensitiveBody !== undefined)) {
                resetSensitiveBody();
                sensitiveBodyFailed = true;
            }
        });
        return () => {
            active = false;
            stopObserving?.();
        };
    });
    onDestroy(resetSensitiveBody);

    let displayModel = $derived(
        sensitiveBody === undefined
            ? model
            : buildPostContentRenderModelWithBody(
                  model,
                  sensitiveBody,
                  resolveSensitiveDisplayContent?.(sensitiveBody) ?? sensitiveBody,
              ),
    );
    // The parent model has no payload text. Preload its emoji only after reveal,
    // using the app-owned loader so this renderer has no storage/relay dependency.
    $effect(() => {
        if (!isContentWarningRevealed || sensitiveBody === undefined || !loadSensitiveBody?.loadEmoji) return;
        const urls = displayModel.previewContent.emojiUrls;
        const loadEmoji = loadSensitiveBody.loadEmoji;
        const generation = sensitiveBodyLoadGeneration;
        for (const url of urls) {
            if (untrack(() => payloadEmojiStates[url]) || emojiLoadStateByUrl[url] === "ready") continue;
            payloadEmojiStates = { ...untrack(() => payloadEmojiStates), [url]: "loading" };
            void loadEmoji(url).then((result) => {
                if (generation !== sensitiveBodyLoadGeneration) return;
                payloadEmojiStates = { ...payloadEmojiStates, [url]: result.ready ? "ready" : "failed" };
                if (result.ready && result.aspectRatio) {
                    payloadEmojiMeta = { ...payloadEmojiMeta, [url]: { aspectRatio: result.aspectRatio } };
                }
            }).catch(() => {
                if (generation === sensitiveBodyLoadGeneration) {
                    payloadEmojiStates = { ...payloadEmojiStates, [url]: "failed" };
                }
            });
        }
    });

    async function revealContentWarning(): Promise<void> {
        if (loadSensitiveBody) {
            const loadGeneration = sensitiveBodyLoadGeneration;
            bodyLoadController?.abort();
            bodyLoadController = new AbortController();
            sensitiveBodyLoading = true;
            sensitiveBodyFailed = false;
            try {
                const body = await loadSensitiveBody(bodyLoadController.signal);
                if (loadGeneration !== sensitiveBodyLoadGeneration) return;
                if (body === null) {
                    sensitiveBodyFailed = true;
                    return;
                }
                sensitiveBody = body;
            } catch {
                if (loadGeneration !== sensitiveBodyLoadGeneration) return;
                sensitiveBodyFailed = true;
                return;
            } finally {
                if (loadGeneration === sensitiveBodyLoadGeneration) {
                    sensitiveBodyLoading = false;
                }
            }
        }
        if (contentWarningEventId === undefined) {
            contentWarningRevealedWithoutEventId = true;
        } else {
            contentWarningRevealedForEventId = contentWarningEventId;
        }
    }

    // Cards without emoji never read the shared emoji maps, and the shared maps
    // are passed through as-is unless a revealed CW payload loaded its own emoji.
    function mergePayloadEmojiRecord<T>(
        shared: Record<string, T | undefined>,
        payload: Record<string, T>,
        empty: Record<string, T | undefined>,
    ): Record<string, T | undefined> {
        if (displayModel.previewContent.emojiUrls.length === 0) return empty;
        return Object.keys(payload).length > 0 ? { ...shared, ...payload } : shared;
    }
    const effectiveEmojiLoadStateByUrl = $derived(
        mergePayloadEmojiRecord(emojiLoadStateByUrl, payloadEmojiStates, EMPTY_EMOJI_LOAD_STATE),
    );
    const effectiveEmojiImageMetaByUrl = $derived(
        mergePayloadEmojiRecord(emojiImageMetaByUrl, payloadEmojiMeta, EMPTY_EMOJI_IMAGE_META),
    );

    const presentation = $derived.by(() => {
        switch (density) {
            case "compact":
                return {
                    emojiSize: 24,
                    fontSize: "inherit",
                    lineHeight: 1.45,
                    gap: 4,
                };
            case "reply":
                return {
                    emojiSize: 30,
                    fontSize: "inherit",
                    lineHeight: 1.4,
                    gap: 6,
                };
            case "dialog":
                return {
                    emojiSize: 30,
                    fontSize: "inherit",
                    lineHeight: 1.45,
                    gap: 6,
                };
            default:
                return {
                    emojiSize: 30,
                    fontSize: "1rem",
                    lineHeight: 1.5,
                    gap: 6,
                };
        }
    });
</script>

{#snippet textContent()}
    {#if displayModel.hasRenderableText}
        <div class="post-preview-content">
            <PostHistoryPreviewContent
                previewContent={displayModel.previewContent}
                emojiLoadStateByUrl={effectiveEmojiLoadStateByUrl}
                emojiImageMetaByUrl={effectiveEmojiImageMetaByUrl}
                {previewCollapseAction}
                {previewCollapseEventId}
                {previewContentId}
                {textOverlay}
                {contentClass}
                {collapsedContentClass}
                isCollapsed={isTextCollapsed}
                emojiSize={presentation.emojiSize}
                fontSize={presentation.fontSize}
                lineHeight={presentation.lineHeight}
                kind={displayModel.kind}
            />
        </div>
    {/if}
{/snippet}

{#if displayModel.hasRenderableText || displayModel.hasRenderableMedia || displayModel.poll || displayModel.metadata || displayModel.profileQuotes || displayModel.contentWarning || renderWhenEmpty || footer || afterContentAndMedia}
    <div
        class={`post-content-preview post-content-preview-${density}`}
        style={`--post-content-block-gap: ${presentation.gap}px;`}
    >
        {#if displayModel.contentWarning && !isContentWarningRevealed}
            <div class="content-warning-prompt" role="group" aria-label={$_("postContent.contentWarningTitle")}>
                <div class="content-warning-copy">
                    <strong>{$_("postContent.contentWarningTitle")}</strong>
                    {#if displayModel.contentWarning.reason}
                        <span>{displayModel.contentWarning.reason}</span>
                    {/if}
                </div>
                {#if sensitiveBodyLoading}
                    <span role="status">{$_("postContent.sensitivePayloadLoading")}</span>
                {:else if sensitiveBodyFailed}
                    <span role="status">{$_("postContent.sensitivePayloadUnavailable")}</span>
                {/if}
                <button
                    type="button"
                    class="content-warning-reveal-button"
                    disabled={sensitiveBodyLoading}
                    onclick={() => void revealContentWarning()}
                >
                    {$_(sensitiveBodyFailed ? "postContent.retrySensitivePayload" : "postContent.showContentWarningBody")}
                </button>
            </div>
            {#if footer}
                <div class="post-content-preview-footer">{@render footer()}</div>
            {/if}
        {:else}
            {#if displayModel.metadata}
                <EventMetadataCard metadata={displayModel.metadata} compact={density === "compact" || density === "reply"}>
                    {@render textContent()}
                    {@render betweenContentAndMedia?.()}
                </EventMetadataCard>
            {:else}
                {@render textContent()}
            {/if}

            {#if displayModel.poll}
                <!-- NIP-88 アンケート（kind 1068）: 本文が質問、選択肢と回答形式・期限をここに出す -->
                <div class="post-preview-poll">
                    <PollSummary
                        poll={displayModel.poll}
                        pollId={displayModel.poll.eventId}
                        relays={displayModel.poll.relays}
                        {scrollRoot}
                        allowVote
                    />
                </div>
            {/if}

            {#if !displayModel.metadata}{@render betweenContentAndMedia?.()}{/if}

            {#if displayModel.hasRenderableMedia}
                <div class="post-preview-media">
                    <PostHistoryMediaList
                        media={displayModel.media}
                        mediaLayout={displayModel.mediaLayout}
                        {scrollRoot}
                        {onImageOpen}
                    />
                </div>
            {/if}

            {#each displayModel.profileQuotes ?? [] as profile (profile.pubkey)}
                {#if ProfileCard}<ProfileCard {profile} />{:else}<span>@{formatShortNpub(profile.pubkey)}</span>{/if}
            {/each}

            {#if footer}
                <div class="post-content-preview-footer">{@render footer()}</div>
            {/if}

            {@render afterContentAndMedia?.()}
        {/if}
    </div>
{/if}

<style>
    .post-content-preview {
        display: flex;
        flex-direction: column;
        gap: var(--post-content-block-gap, 6px);
        width: 100%;
        max-width: 100%;
        min-width: 0;
    }

    .content-warning-prompt {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: color-mix(in srgb, var(--dialog-bg), var(--border-hr) 16%);
        color: var(--text);
    }

    .content-warning-copy {
        display: flex;
        flex: 1 1 0;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .content-warning-copy span {
        color: var(--text-muted);
        font-size: 0.9em;
    }

    .content-warning-reveal-button {
        flex: 0 1 auto;
        height: auto;
        max-width: 100%;
        min-width: 0;
        min-height: 40px;
        box-sizing: border-box;
        padding: 6px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--dialog-bg);
        color: var(--text);
        font: inherit;
        cursor: pointer;
        white-space: normal;
        overflow-wrap: anywhere;
    }

    .content-warning-reveal-button:hover {
        border-color: var(--theme);
    }

    .post-content-preview-footer {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

</style>
