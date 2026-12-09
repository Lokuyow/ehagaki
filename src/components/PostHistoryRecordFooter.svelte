<script lang="ts">
    import type { ComponentProps } from "svelte";
    import { DropdownMenu } from "bits-ui";
    import { _, locale } from "svelte-i18n";
    import {
        formatPostedAtCompact,
        formatPostedAtExact,
    } from "../lib/postHistoryDialogUtils";
    import type { PostHistoryRecord } from "../lib/storage/ehagakiDb";
    import PostHistoryActionMenu from "./PostHistoryActionMenu.svelte";
    import PostHistoryPostActions from "./PostHistoryPostActions.svelte";
    import PostHistoryPreviewFooter from "./PostHistoryPreviewFooter.svelte";
    import PostHistoryReactionActionButton from "./PostHistoryReactionActionButton.svelte";
    import PostHistoryReactionDetails from "./PostHistoryReactionDetails.svelte";
    import PostHistoryRecordActionItems from "./PostHistoryRecordActionItems.svelte";
    import PostHistoryRepliesBadgeButton from "./PostHistoryRepliesBadgeButton.svelte";
    import PostHistoryThreadGraphPanel from "./PostHistoryThreadGraphPanel.svelte";
    import PostHistoryZapDetails from "./PostHistoryZapDetails.svelte";
    import PostHistoryZapTotalButton from "./PostHistoryZapTotalButton.svelte";
    import type { RxNostr } from "rx-nostr";
    import type { PostHistoryZapReadModel } from "../lib/postHistoryZapReadModel";

    type PostActionsProps = ComponentProps<typeof PostHistoryPostActions>;
    type ReactionDetailsProps = ComponentProps<typeof PostHistoryReactionDetails>;

    interface Props {
        post: PostHistoryRecord;
        showTimestampMenu: boolean;
        graphState: ComponentProps<typeof PostHistoryThreadGraphPanel>["state"];
        emojiLoadStateByUrl: ReactionDetailsProps["emojiLoadStateByUrl"];
        emojiImageMetaByUrl: ReactionDetailsProps["emojiImageMetaByUrl"];
        onReactionPost: PostActionsProps["onReactionPost"];
        onZapPost?: PostActionsProps["onZapPost"];
        onReplyPost: PostActionsProps["onReplyPost"];
        onQuotePost: PostActionsProps["onQuotePost"];
        repliesActionLabel: string;
        onRepliesAction: () => void;
        reactionsExpanded: boolean;
        reactionsActionLabel: string;
        onToggleReactions: () => void;
        menuOpen: boolean;
        onMenuOpenChange: (open: boolean) => void;
        externalClientLabel: string;
        onOpenExternalClient: () => void;
        onRefreshRelatedEvents: () => void;
        isSearchMode: boolean;
        onShowSurroundingPosts: () => void;
        /** Read only while the menu is open, so the items are built lazily. */
        /** Received zaps on the owner's own post. */
        zapReadModel?: PostHistoryZapReadModel | null;
        zapsExpanded?: boolean;
        onToggleZaps?: () => void;
        rxNostr?: RxNostr;
        getActionItems: () => Omit<
            ComponentProps<typeof PostHistoryRecordActionItems>,
            "order" | "showDeleteSeparator"
        >;
    }

    let {
        post,
        showTimestampMenu,
        graphState,
        emojiLoadStateByUrl,
        emojiImageMetaByUrl,
        onReactionPost,
        onZapPost,
        onReplyPost,
        onQuotePost,
        repliesActionLabel,
        onRepliesAction,
        reactionsExpanded,
        reactionsActionLabel,
        onToggleReactions,
        menuOpen,
        onMenuOpenChange,
        externalClientLabel,
        onOpenExternalClient,
        onRefreshRelatedEvents,
        isSearchMode,
        onShowSurroundingPosts,
        getActionItems,
        zapReadModel = null,
        zapsExpanded = false,
        onToggleZaps = undefined,
        rxNostr = undefined,
    }: Props = $props();
    const hasZaps = $derived(!!zapReadModel && zapReadModel.count > 0);
</script>

{#snippet zapTotal(_post: PostHistoryRecord)}
    {#if zapReadModel && onToggleZaps}
        <PostHistoryZapTotalButton totalMsat={zapReadModel.totalMsat} count={zapReadModel.count}
            expanded={zapsExpanded} onToggle={onToggleZaps} />
    {/if}
{/snippet}

<PostHistoryPreviewFooter
        formattedDate={showTimestampMenu ? formatPostedAtCompact(post.postedAt) : ""}
        dimmed={!!post.deletedAt}
    >
        {#snippet actions()}
            <PostHistoryPostActions {onReactionPost} {onZapPost}
                zapExtras={hasZaps && onToggleZaps ? zapTotal : undefined}
                {post}
                {onReplyPost}
                {onQuotePost}
            >
                {#snippet replyExtras()}
                    {#if graphState.repliesActionState.status === "loaded" && graphState.repliesActionState.replyCount > 0}
                        <PostHistoryRepliesBadgeButton
                            count={graphState.repliesActionState.replyCount}
                            selected={graphState.repliesActionState.visible}
                            ariaLabel={repliesActionLabel}
                            tooltipContent={repliesActionLabel}
                            onClick={onRepliesAction}
                        />
                    {/if}
                {/snippet}
                {#snippet reactionExtras()}
                    {#if graphState.reactionSummary.totalCount > 0}
                        <PostHistoryReactionActionButton
                            count={graphState.reactionSummary.totalCount}
                            expanded={reactionsExpanded}
                            ariaLabel={reactionsActionLabel}
                            onToggle={onToggleReactions}
                        />
                    {/if}
                {/snippet}
            </PostHistoryPostActions>
        {/snippet}
        {#snippet trailing()}
            {@const actionsLabel =
                $_("common.showActions")}
            {#if showTimestampMenu}
              <PostHistoryActionMenu
                lazy={true}
                open={menuOpen}
                onOpenChange={onMenuOpenChange}
                triggerAriaLabel={actionsLabel}
                tooltipContent={actionsLabel}
                enableTooltip={true}
                timestamp={formatPostedAtExact(
                    post.postedAt,
                    $locale,
                )}
            >
                {#snippet items()}
                    <DropdownMenu.Item
                        class="menu-action-button"
                        onSelect={onOpenExternalClient}
                    >
                        <div
                            class="open-in-new-icon svg-icon"
                            aria-hidden="true"
                        ></div>
                        <span>{externalClientLabel}</span>
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator
                        class="post-history-menu-separator"
                    />
                    <DropdownMenu.Item
                        class="menu-action-button"
                        disabled={graphState.relatedEventsStatus === "loading"}
                        onSelect={onRefreshRelatedEvents}
                    >
                        <div class="find_in_page-icon svg-icon" aria-hidden="true"></div>
                        <span>{$_("postHistory.checkRelatedEvents")}</span>
                    </DropdownMenu.Item>
                    {#if isSearchMode}
                        <DropdownMenu.Item
                            class="menu-action-button"
                            onSelect={onShowSurroundingPosts}
                        >
                            <div
                                class="calendar-icon svg-icon"
                                aria-hidden="true"
                            ></div>
                            <span>
                                {$_(
                                    "postHistory.showSurroundingPosts",
                                )}
                            </span>
                        </DropdownMenu.Item>
                    {/if}
                    <PostHistoryRecordActionItems
                        order="standard"
                        showDeleteSeparator={!!(onReplyPost || onQuotePost)}
                        {...getActionItems()}
                    />
                {/snippet}
              </PostHistoryActionMenu>
            {/if}
        {/snippet}
    </PostHistoryPreviewFooter>
    {#if graphState.relatedEventsStatus === "failed"}
        <p role="status">{$_("postHistory.relatedEventsFailed")}</p>
    {/if}
    {#if graphState.reactionSummary.totalCount > 0 && reactionsExpanded}
        <PostHistoryReactionDetails
            readModel={graphState.reactionReadModel}
            {emojiLoadStateByUrl}
            {emojiImageMetaByUrl}
        />
    {/if}
    {#if hasZaps && zapReadModel && zapsExpanded}
        <PostHistoryZapDetails readModel={zapReadModel} {rxNostr} />
    {/if}
