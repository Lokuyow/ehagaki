<script lang="ts">
    import { _ } from "svelte-i18n";
    import PostPreviewFooterActionButton from "./PostPreviewFooterActionButton.svelte";

    /** What takes the reply's place on a profile or a channel: mentioning it, or posting to it. */
    interface Props {
        type: "mention" | "channel";
        disabled?: boolean;
        onClick: () => void;
    }

    let { type, disabled = false, onClick }: Props = $props();
    const label = $derived($_(type === "mention" ? "composerTarget.mention" : "composerTarget.post"));
</script>

<PostPreviewFooterActionButton
    type="button"
    className={`post-preview-action-button post-history-action-button${type === "mention" ? " composer-target-mention-button" : ""}`}
    ariaLabel={label}
    contentLayout="icon"
    shape="rounded"
    {disabled}
    {onClick}
    tooltipContent={label}
>
    <div class="metadata-action-icon svg-icon" class:composer-target-mention-icon={type === "mention"}
        class:post-icon={type === "channel"} aria-hidden="true"></div>
</PostPreviewFooterActionButton>

<style>
    :global(.post-preview-footer) .metadata-action-icon.svg-icon {
        width: var(--post-history-preview-action-icon-size);
        height: var(--post-history-preview-action-icon-size);
    }
    .composer-target-mention-icon {
        mask-image: url("/icons/alternate_email_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
    .post-icon {
        mask-image: url("/icons/forum_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
