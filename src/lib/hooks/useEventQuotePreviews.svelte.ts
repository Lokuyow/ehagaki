import { onDestroy } from "svelte";
import type { RxNostr } from "rx-nostr";
import { buildPostContentRenderModel, type PostContentRenderModel } from "../postContentPreview";
import { buildComposerInteractionRenderModel, isComposerInteractionKind } from "../composerTargetRelatedPreview";
import { buildQuoteSourceRenderModel } from "../postHistoryQuoteUtils";
import {
    createPostHistoryRelatedTargetResolver,
    type PostHistoryRelatedTargetResolver,
} from "../postHistoryRelatedTargetResolver.svelte";
import type { PostHistoryRecord } from "../storage/ehagakiDb";
import type { NostrEvent, RelayConfig } from "../types";
import {
    usePostHistoryQuotePreviews,
    type PostHistoryQuotePreviewState,
    type PostHistoryQuoteSourceEvent,
} from "./usePostHistoryQuotePreviews.svelte";
import { loadStoredRepostTarget } from "./usePostHistoryRepostPreviews.svelte";

const NO_POSTS: PostHistoryRecord[] = [];

/**
 * Quote cards, and their quotes, for events shown one by one outside a list:
 * the composer target dialog and the composer's reply/quote bar.
 */
export function useEventQuotePreviews(params: {
    getShow: () => boolean;
    getSourceEvents: () => PostHistoryQuoteSourceEvent[];
    getRxNostr: () => RxNostr | undefined;
    getRelayConfig: () => RelayConfig | null | undefined;
    getOwner?: () => string | null | undefined;
    /** Injected by tests; otherwise one is created and reset with the caller. */
    resolver?: PostHistoryRelatedTargetResolver;
}) {
    const resolver = params.resolver ?? createPostHistoryRelatedTargetResolver({
        getShow: params.getShow,
        getRxNostr: params.getRxNostr,
        getRelayConfig: params.getRelayConfig,
        getOwner: params.getOwner,
        requireFullVerification: true,
        loadRepostTarget: loadStoredRepostTarget,
    });
    const quotes = usePostHistoryQuotePreviews({
        getShow: params.getShow,
        getPosts: () => NO_POSTS,
        getSourceEvents: params.getSourceEvents,
        getRxNostr: params.getRxNostr,
        getRelayConfig: params.getRelayConfig,
        relatedTargetResolver: resolver,
    });
    if (!params.resolver) onDestroy(() => resolver.reset());

    // A first-level quoted card shows its own quotes, so their URIs leave its text;
    // a quote of a quote is the last level and keeps them.
    const modelByEvent = new WeakMap<NostrEvent, PostContentRenderModel>();
    const nestedModelByEvent = new WeakMap<NostrEvent, PostContentRenderModel>();
    function cached(cache: WeakMap<NostrEvent, PostContentRenderModel>, event: NostrEvent,
        build: (event: NostrEvent) => PostContentRenderModel) {
        let model = cache.get(event);
        if (!model) {
            model = build(event);
            cache.set(event, model);
        }
        return model;
    }

    const cards = $derived.by(() => {
        const models: Record<string, PostContentRenderModel> = {};
        const nestedModels: Record<string, PostContentRenderModel> = {};
        for (const source of params.getSourceEvents()) {
            for (const quote of quotes.getQuotePreviewsByEventId(source.event.id)) {
                if (quote.status !== "resolved") continue;
                models[quote.event.id] = cached(modelByEvent, quote.event, (event) =>
                    isComposerInteractionKind(event.kind)
                        ? buildComposerInteractionRenderModel(event)
                        : buildQuoteSourceRenderModel(event));
                for (const nested of quotes.getNestedQuotePreviews(quote.event.id)) {
                    if (nested.status !== "resolved") continue;
                    nestedModels[nested.event.id] = cached(nestedModelByEvent, nested.event, (event) =>
                        isComposerInteractionKind(event.kind)
                            ? buildComposerInteractionRenderModel(event)
                            : buildPostContentRenderModel({ kind: event.kind, eventId: event.id, sourceContent: event.content, tags: event.tags }));
                }
            }
        }
        return { models, nestedModels };
    });

    return {
        getQuotePreviews: (eventId: string): PostHistoryQuotePreviewState[] =>
            quotes.getQuotePreviewsByEventId(eventId),
        getNestedQuotePreviews: quotes.getNestedQuotePreviews,
        retryQuotePreview: quotes.retryQuotePreview,
        getModel: (eventId: string) => cards.models[eventId],
        getNestedModel: (eventId: string) => cards.nestedModels[eventId],
        /** Custom emoji used in the quote cards, for the caller's emoji loading. */
        getEmojiUrls: () => [...Object.values(cards.models), ...Object.values(cards.nestedModels)]
            .flatMap((model) => model.previewContent.emojiUrls),
    };
}
