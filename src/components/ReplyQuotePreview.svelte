<script lang="ts">
    import { _ } from "svelte-i18n";
    import type { Snippet } from "svelte";
    import { Tooltip } from "bits-ui";
    import Button from "./Button.svelte";
    import ComposerContextPreviewShell from "./ComposerContextPreviewShell.svelte";
    import PostContentPreview from "./PostContentPreview.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import {
        buildPostContentRenderModel,
        resolveEventContentBody,
        type PostContentEmojiImageMeta,
        type PostContentEmojiLoadState,
        type PostContentRenderModel,
    } from "../lib/postContentPreview";
    import type {
        FullscreenMediaItem,
        ReplyQuoteMode,
        ReplyQuoteState,
    } from "../lib/types";
    import { formatShortNpub } from "../lib/utils/nostrUtils";
    import { buildComposerInteractionRenderModel } from "../lib/composerTargetRelatedPreview";
    import {
        ZAP_RECEIPT_KIND,
        isZapReceiptKind,
        msatToSats,
        parseZapReceipt,
        resolveReplyQuoteDisplayAuthorPubkey,
    } from "../lib/zap/zapReceipt";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";

    interface Props {
        reference: ReplyQuoteState;
        mode: ReplyQuoteMode;
        model?: PostContentRenderModel;
        zapRecipientName?: string | null;
        zapSignerStatus?: "verified" | "mismatch" | "unknown";
        loadSensitiveBody?: () => Promise<string | null>;
        emojiLoadStateByUrl?: Record<
            string,
            PostContentEmojiLoadState | undefined
        >;
        emojiImageMetaByUrl?: Record<
            string,
            PostContentEmojiImageMeta | undefined
        >;
        onImageOpen?: (params: {
            index: number;
            mediaList: FullscreenMediaItem[];
        }) => void;
        onClear: () => void;
        /** Quote cards of the referenced event, shown with its content. */
        quotes?: Snippet;
        quoteNotificationEnabled?: boolean;
        onToggleQuoteNotification?: (enabled: boolean) => void;
        onToggleReplyNotification?: (pubkey: string, enabled: boolean) => void;
    }
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;

    const LOADING_INDICATOR_DELAY_MS = 300;

    let {
        reference,
        mode,
        model = undefined,
        zapRecipientName = null,
        zapSignerStatus = "unknown",
        loadSensitiveBody = undefined,
        emojiLoadStateByUrl = {},
        emojiImageMetaByUrl = {},
        onImageOpen = undefined,
        onClear,
        quotes = undefined,
        quoteNotificationEnabled = undefined,
        onToggleQuoteNotification = undefined,
        onToggleReplyNotification = undefined,
    }: Props = $props();

    let expanded = $state(false);
    let showDelayedLoading = $state(false);

    let isReply = $derived(mode === "reply");

    let modeLabel = $derived(
        isReply ? $_("replyQuote.reply_label") : $_("replyQuote.quote_label"),
    );

    let modeIconClass = $derived(isReply ? "reply-icon" : "quote-icon");

    let isZapReceipt = $derived(isZapReceiptKind(reference.referencedEvent?.kind));
    let zapReceipt = $derived(isZapReceipt ? parseZapReceipt(reference.referencedEvent) : null);
    let displayAuthorPubkey = $derived(resolveReplyQuoteDisplayAuthorPubkey(reference));

    let authorDisplay = $derived.by(() => {
        if (!displayAuthorPubkey) return "";
        if (reference.authorDisplayName) return reference.authorDisplayName;
        return formatShortNpub(displayAuthorPubkey);
    });

    let zapRecipientDisplay = $derived(
        zapReceipt
            ? (zapRecipientName?.trim() || formatShortNpub(zapReceipt.recipientPubkey))
            : "",
    );

    let resolvedModel = $derived.by(() => {
        if (model) {
            return model;
        }

        const referencedEvent = reference.referencedEvent;
        if (!referencedEvent) {
            return buildPostContentRenderModel({
                sourceContent: "",
                tags: [],
            });
        }

        // Zap receipt content is written by the LNURL service; show the sender's comment instead.
        if (referencedEvent.kind === ZAP_RECEIPT_KIND) {
            return buildComposerInteractionRenderModel(referencedEvent);
        }
        const content = resolveEventContentBody(
            referencedEvent.content,
            referencedEvent.tags,
        );
        return buildPostContentRenderModel({
            kind: referencedEvent.kind,
            eventId: referencedEvent.id,
            sourceContent: content,
            displayContent: content,
            tags: referencedEvent.tags,
        });
    });

    let canToggleExpand = $derived(
        isZapReceipt || resolvedModel.hasRenderableText || resolvedModel.hasRenderableMedia || !!resolvedModel.contentWarning
            || !!quotes,
    );

    let showLoadingStatus = $derived(reference.loading && showDelayedLoading);

    let showErrorStatus = $derived(!!reference.error);

    let showHeaderStatus = $derived(showLoadingStatus || showErrorStatus);

    let effectiveQuoteNotificationEnabled = $derived(
        quoteNotificationEnabled ?? reference.quoteNotificationEnabled,
    );

    let replyNotificationRecipients = $derived(
        isReply ? (reference.replyNotificationRecipients ?? []) : [],
    );

    let quoteNotificationAriaLabel = $derived(
        effectiveQuoteNotificationEnabled
            ? $_("replyQuote.disable_quote_notification")
            : $_("replyQuote.enable_quote_notification"),
    );

    let quoteNotificationTooltip = $derived(
        effectiveQuoteNotificationEnabled
            ? $_("replyQuote.quote_notification_on_tooltip")
            : $_("replyQuote.quote_notification_off_tooltip"),
    );

    let statusLabel = $derived(
        showErrorStatus
            ? $_("replyQuote.fetch_error")
            : $_("replyQuote.loading"),
    );

    let toggleAriaLabel = $derived(
        canToggleExpand
            ? expanded
                ? $_("replyQuote.collapse")
                : $_("replyQuote.expand")
            : modeLabel,
    );

    function handleCancel() {
        onClear();
        expanded = false;
    }

    function toggleExpand() {
        expanded = !expanded;
    }

    function toggleQuoteNotification() {
        onToggleQuoteNotification?.(!effectiveQuoteNotificationEnabled);
    }

    function getRecipientDisplay(recipient: {
        pubkey: string;
        displayName: string | null;
    }): string {
        if (recipient.displayName) return recipient.displayName;
        return formatShortNpub(recipient.pubkey);
    }

    function getReplyNotificationAriaLabel(recipient: {
        pubkey: string;
        displayName: string | null;
        enabled: boolean;
    }): string {
        const display = getRecipientDisplay(recipient);
        return recipient.enabled
            ? `${display}: ${$_("replyQuote.disable_reply_notification")}`
            : `${display}: ${$_("replyQuote.enable_reply_notification")}`;
    }

    $effect(() => {
        if (!reference.loading) {
            showDelayedLoading = false;
            return;
        }

        showDelayedLoading = false;

        const timeoutId = setTimeout(() => {
            showDelayedLoading = true;
        }, LOADING_INDICATOR_DELAY_MS);

        return () => {
            clearTimeout(timeoutId);
        };
    });

    $effect(() => {
        if (!canToggleExpand && expanded) {
            expanded = false;
        }
    });
</script>

<ComposerContextPreviewShell
    previewClass="reply-quote-preview"
    {modeIconClass}
    {modeLabel}
    {authorDisplay}
    authorPicture={displayAuthorPubkey ? (reference.authorPicture ?? "") : ""}
    authorPubkeyHex={displayAuthorPubkey ?? ""}
    authorAvatarName={displayAuthorPubkey ? (reference.authorDisplayName ?? "") : ""}
    {expanded}
    {canToggleExpand}
    {toggleAriaLabel}
    clearAriaLabel={$_("replyQuote.cancel")}
    onToggle={toggleExpand}
    onClear={handleCancel}
>
    {#snippet meta()}
        {#if !isReply}
            <Tooltip.Provider>
                <Tooltip.Root delayDuration={500}>
                    <Tooltip.Trigger>
                        {#snippet child({ props })}
                            {@const { onclick: tooltipOnclick, ...restProps } =
                                props}
                            <Button
                                className="quote-notification-button"
                                variant="default"
                                shape="square"
                                onClick={(e) => {
                                    toggleQuoteNotification();
                                    if (typeof tooltipOnclick === "function") {
                                        tooltipOnclick(e);
                                    }
                                }}
                                aria-pressed={effectiveQuoteNotificationEnabled}
                                ariaLabel={quoteNotificationAriaLabel}
                                {...restProps}
                            >
                                <div
                                    class="quote-notification-icon svg-icon"
                                    class:bell-solid-icon={effectiveQuoteNotificationEnabled}
                                    class:bell-regular-icon={!effectiveQuoteNotificationEnabled}
                                ></div>
                            </Button>
                        {/snippet}
                    </Tooltip.Trigger>
                    <Tooltip.Portal to={overlayTarget}>
                        <Tooltip.Content
                            sideOffset={8}
                            class="tooltip-content reply-quote-tooltip-content"
                        >
                            {quoteNotificationTooltip}
                        </Tooltip.Content>
                    </Tooltip.Portal>
                </Tooltip.Root>
            </Tooltip.Provider>
        {/if}
    {/snippet}

    {#snippet headerExtra()}
        {#if replyNotificationRecipients.length > 0}
            <Tooltip.Provider>
                <div class="reply-notification-recipients">
                    {#each replyNotificationRecipients as recipient (recipient.pubkey)}
                        <Tooltip.Root delayDuration={500}>
                            <Tooltip.Trigger>
                                {#snippet child({ props })}
                                    {@const {
                                        onclick: tooltipOnclick,
                                        ...restProps
                                    } = props}
                                    <Button
                                        className="reply-notification-recipient"
                                        variant="default"
                                        onClick={(e) => {
                                            onToggleReplyNotification?.(
                                                recipient.pubkey,
                                                !recipient.enabled,
                                            );
                                            if (
                                                typeof tooltipOnclick ===
                                                "function"
                                            ) {
                                                tooltipOnclick(e);
                                            }
                                        }}
                                        aria-pressed={recipient.enabled}
                                        ariaLabel={getReplyNotificationAriaLabel(
                                            recipient,
                                        )}
                                        {...restProps}
                                    >
                                        <ProfileAvatar
                                            pubkeyHex={recipient.pubkey} displayName={recipient.displayName ?? ""}
                                            src={recipient.picture ?? ""}
                                            alt=""
                                            rootClassName="reply-quote-profile-avatar"
                                            imageClassName="reply-quote-profile-avatar-image"
                                            fallbackClassName="reply-quote-profile-avatar-fallback"
                                            fallbackAriaLabel=""
                                        />
                                        <span
                                            class="reply-notification-recipient-name"
                                        >
                                            {getRecipientDisplay(recipient)}
                                        </span>
                                        <div
                                            class="reply-notification-icon svg-icon"
                                            class:bell-solid-icon={recipient.enabled}
                                            class:bell-regular-icon={!recipient.enabled}
                                        ></div>
                                    </Button>
                                {/snippet}
                            </Tooltip.Trigger>
                            <Tooltip.Portal to={overlayTarget}>
                                <Tooltip.Content
                                    sideOffset={8}
                                    class="tooltip-content reply-quote-tooltip-content"
                                >
                                    {recipient.enabled
                                        ? $_(
                                              "replyQuote.reply_notification_on_tooltip",
                                          )
                                        : $_(
                                              "replyQuote.reply_notification_off_tooltip",
                                          )}
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    {/each}
                </div>
            </Tooltip.Provider>
        {/if}
    {/snippet}

    {#snippet status()}
        {#if showHeaderStatus}
            <div
                class="preview-status"
                class:loading-status={showLoadingStatus}
                class:error-status={showErrorStatus}
            >
                <span class="preview-status-text">{statusLabel}</span>
            </div>
        {/if}
    {/snippet}

    {#snippet content()}
        {#if isZapReceipt && !zapReceipt}
            <p class="zap-receipt-invalid" role="status">{$_("zap.receipt.invalid")}</p>
        {:else}
            {#if isZapReceipt && zapReceipt}
                <div class="reply-quote-zap-meta" data-zap-receipt-id={reference.referencedEvent?.id} data-zap-signer={zapSignerStatus}>
                    <span class="reply-quote-zap-amount">
                        <span class="reply-quote-zap-icon svg-icon" aria-hidden="true"></span>
                        <span>{$_("zap.receipt.amount", { values: { amount: msatToSats(zapReceipt.amountMsat).toLocaleString() } })}</span>
                    </span>
                    <span class="reply-quote-zap-to" title={zapRecipientDisplay}>{$_("zap.receipt.to", { values: { name: zapRecipientDisplay } })}</span>
                    {#if zapSignerStatus === "mismatch"}
                        <span class="reply-quote-zap-unverified" title={$_("zap.receipt.unverifiedTitle")}>{$_("zap.receipt.unverified")}</span>
                    {/if}
                </div>
            {/if}
            <PostContentPreview
                model={resolvedModel}
                {loadSensitiveBody}
                contentWarningEventId={reference.eventId}
                density="reply"
                {emojiLoadStateByUrl}
                {emojiImageMetaByUrl}
                {onImageOpen}
                afterContentAndMedia={quotes}
            />
            {#if isZapReceipt && zapReceipt && !zapReceipt.targetEventId}
                <p class="zap-receipt-profile-zap">{$_("zap.receipt.profileZap")}</p>
            {/if}
        {/if}
    {/snippet}
</ComposerContextPreviewShell>

<style>
    :global(.reply-quote-preview) {
        --preview-meta-gap: 12px;
        --preview-content-padding: 10px 20px;
    }

    :global(.reply-quote-preview .quote-notification-button) {
        height: 100%;
        width: 46px;
        flex-shrink: 0;
    }

    .preview-status {
        min-width: 0;
        max-width: 220px;
        flex-shrink: 1;
        text-align: end;
    }

    .preview-status-text {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.8rem;
    }

    .loading-status {
        color: var(--text-muted);
    }

    .error-status {
        color: var(--danger);
    }

    :global(.reply-quote-preview .reply-icon) {
        mask-image: url("/icons/chat_bubble_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    :global(.reply-quote-preview .quote-icon) {
        mask-image: url("/icons/format_quote_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .quote-notification-icon {
        --icon-size: 24px;
    }

    .reply-quote-zap-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 8px;
        margin-bottom: 4px;
        min-width: 0;
        color: var(--btn-post-preview-action);
        font-size: 0.9rem;
    }

    .reply-quote-zap-amount {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 2px;
        color: var(--text);
        font-weight: 600;
        white-space: nowrap;
    }

    .reply-quote-zap-icon {
        --icon-size: 18px;
        --svg: currentColor;
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .reply-quote-zap-to {
        flex: 0 1 auto;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        color: var(--text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .reply-quote-zap-unverified {
        flex: none;
        padding: 0 6px;
        border: 1px solid currentColor;
        border-radius: 4px;
        color: var(--text-muted);
        font-size: 0.75rem;
    }

    .zap-receipt-profile-zap,
    .zap-receipt-invalid {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.875rem;
    }

    .reply-notification-recipients {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 6px;
        padding: 4px 10px;
    }

    :global(.reply-notification-recipient) {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        max-width: 100%;
        height: 36px;
        border-radius: 6px;
        padding: 0 9px;
        background: color-mix(in srgb, var(--bg-input) 82%, var(--theme));
        color: var(--text-light);
    }

    :global(.reply-notification-recipient[aria-pressed="true"]) {
        background-color: light-dark(
            color-mix(in srgb, var(--btn-bg), black 18%),
            color-mix(in srgb, var(--btn-bg), white 22%)
        );
        color: var(--text);
    }

    .reply-notification-recipient-name {
        min-width: 0;
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.85rem;
    }

    .reply-notification-icon {
        --icon-size: 20px;
        flex-shrink: 0;
    }

    .bell-regular-icon {
        mask-image: url("/icons/notifications_off_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .bell-solid-icon {
        mask-image: url("/icons/notifications_active_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.reply-quote-tooltip-content) {
        --tooltip-padding: 6px 8px;
        --tooltip-font-size: 0.8rem;
        --tooltip-line-height: 1.35;
        --tooltip-z-index: 10000;
        --tooltip-max-width: 240px;

        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    }

</style>
