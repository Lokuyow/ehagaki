<script lang="ts">
    import { DropdownMenu } from "bits-ui";
    import { _ } from "svelte-i18n";
    import type { Snippet } from "svelte";
    import PostRepostMenuItem from "./PostRepostMenuItem.svelte";
    import { resolveAppAssetUrl } from "../lib/appAssetUrl";

    type ActionOrder = "standard" | "raw-json-first";

    interface Props {
        order: ActionOrder;
        copyFailed: boolean;
        /** Kind of the event. A profile (0) is copied as its public key. */
        kind?: number;
        showBroadcast: boolean;
        broadcastSending: boolean;
        showDelete: boolean;
        showDeleteSeparator: boolean;
        deletionSending: boolean;
        onCopyPointerDown: (event: PointerEvent) => void;
        onCopyNevent: (event: Event) => void;
        externalClientLabel?: string;
        onOpenExternalClient?: (event: Event) => void;
        afterExternalClient?: Snippet;
        onShowRawJson: () => void;
        onRepost?: (event: Event) => void;
        repostPending?: boolean;
        onBroadcastPointerDown: (event: PointerEvent) => void;
        onBroadcastPost: (event: Event) => void;
        onOpenDeleteConfirm: () => void;
    }

    let {
        order,
        copyFailed,
        kind = undefined,
        showBroadcast,
        broadcastSending,
        showDelete,
        showDeleteSeparator,
        deletionSending,
        onCopyPointerDown,
        onCopyNevent,
        externalClientLabel = undefined,
        onOpenExternalClient = undefined,
        afterExternalClient = undefined,
        onShowRawJson,
        onRepost = undefined,
        repostPending = false,
        onBroadcastPointerDown,
        onBroadcastPost,
        onOpenDeleteConfirm,
    }: Props = $props();
</script>

{#snippet copyItem()}
    <DropdownMenu.Item
        class="menu-action-button"
        onpointerdown={onCopyPointerDown}
        onSelect={onCopyNevent}
    >
        <div class="copy-icon svg-icon" style:mask-image={`url("${resolveAppAssetUrl('icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg')}")`} aria-hidden="true"></div>
        <span>
            {copyFailed
                ? $_("postHistory.copyFailed")
                : $_(kind === 0 ? "postHistory.copyProfile" : "postHistory.copyNevent")}
        </span>
    </DropdownMenu.Item>
{/snippet}

{#snippet rawJsonItem()}
    {#if onRepost}<PostRepostMenuItem pending={repostPending} onSelect={onRepost} />{/if}
    <DropdownMenu.Item
        class="menu-action-button"
        onSelect={() => onShowRawJson()}
    >
        <div class="raw-json-icon svg-icon" style:mask-image={`url("${resolveAppAssetUrl('icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg')}")`} aria-hidden="true"></div>
        <span>{$_("postHistory.rawJson")}</span>
    </DropdownMenu.Item>
{/snippet}

{#if externalClientLabel && onOpenExternalClient}
    <DropdownMenu.Item
        class="menu-action-button"
        onSelect={onOpenExternalClient}
    >
        <div class="open-in-new-icon svg-icon" aria-hidden="true"></div>
        <span>{externalClientLabel}</span>
    </DropdownMenu.Item>
    <DropdownMenu.Separator class="post-history-menu-separator" />
{/if}

{@render afterExternalClient?.()}

{#if order === "raw-json-first"}
    {@render rawJsonItem()}
    {@render copyItem()}
{:else}
    {@render copyItem()}
    {@render rawJsonItem()}
{/if}

{#if showBroadcast}
    <DropdownMenu.Item
        class="menu-action-button"
        disabled={broadcastSending}
        onpointerdown={onBroadcastPointerDown}
        onSelect={onBroadcastPost}
    >
        <div class="broadcast-icon svg-icon" style:mask-image={`url("${resolveAppAssetUrl('icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg')}")`} aria-hidden="true"></div>
        <span>{$_("postHistory.broadcast")}</span>
    </DropdownMenu.Item>
{/if}

{#if showDelete}
    {#if showDeleteSeparator}
        <DropdownMenu.Separator class="post-history-menu-separator" />
    {/if}
    <DropdownMenu.Item
        class="menu-action-button menu-action-button-danger"
        disabled={deletionSending}
        onSelect={() => onOpenDeleteConfirm()}
    >
        <div class="trash-icon svg-icon" style:mask-image={`url("${resolveAppAssetUrl('icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg')}")`} aria-hidden="true"></div>
        <span>
            {deletionSending
                ? $_("postHistory.deleteSending")
                : $_("postHistory.delete")}
        </span>
    </DropdownMenu.Item>
{/if}

<style>
    :global(.open-in-new-icon) {
        mask-image: url("/icons/open_in_new_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
