<script lang="ts">
    import type { Snippet } from "svelte";
    import PostHistoryRelatedEventCard from "./PostHistoryRelatedEventCard.svelte";
    import type {
        PostContentEmojiImageMeta,
        PostContentEmojiLoadState,
        PostContentRenderModel,
    } from "../lib/postContentPreview";
    import type { PostHistoryThreadGraphNode } from "../lib/postHistoryThreadGraphUtils";
    import type { FullscreenMediaItem } from "../lib/types";

    interface Props {
        node: PostHistoryThreadGraphNode;
        model?: PostContentRenderModel;
        loadSensitiveBody?: () => Promise<string | null>;
        emojiLoadStateByUrl?: Record<
            string,
            PostContentEmojiLoadState | undefined
        >;
        emojiImageMetaByUrl?: Record<
            string,
            PostContentEmojiImageMeta | undefined
        >;
        scrollRoot?: HTMLElement | null;
        onImageOpen?: (params: {
            index: number;
            mediaList: FullscreenMediaItem[];
        }) => void;
        topActions?: Snippet;
        footerLeftExtras?: Snippet;
        footerActions?: Snippet;
        footerDetails?: Snippet;
        footerMenu?: Snippet;
        afterContent?: Snippet;
    }

    let {
        node,
        model = undefined,
        loadSensitiveBody = undefined,
        emojiLoadStateByUrl = {},
        emojiImageMetaByUrl = {},
        scrollRoot = null,
        onImageOpen = undefined,
        topActions = undefined,
        footerLeftExtras = undefined,
        footerActions = undefined,
        footerDetails = undefined,
        footerMenu = undefined,
        afterContent = undefined,
    }: Props = $props();

</script>

<PostHistoryRelatedEventCard
    event={node.event}
    profile={node.profile}
    {model}
    {loadSensitiveBody}
    {emojiLoadStateByUrl}
    {emojiImageMetaByUrl}
    {scrollRoot}
    {onImageOpen}
    {topActions}
    {footerLeftExtras}
    {footerActions}
    {footerDetails}
    {footerMenu}
    {afterContent}
/>
