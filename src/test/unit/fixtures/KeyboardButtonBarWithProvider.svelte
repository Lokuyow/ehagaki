<script lang="ts">
    import { Tooltip } from "bits-ui";
    import KeyboardButtonBar from "../../../components/KeyboardButtonBar.svelte";

    interface Props {
        showPostButton?: boolean;
        postLoading?: boolean;
        hasPostingCapability?: boolean;
        mediaEnabled?: boolean;
        fileAttachmentAvailable?: boolean;
        fileAttachmentDisabled?: boolean;
        pollAvailable?: boolean;
        pollDisabled?: boolean;
        onUploadImage?: () => void;
        onUploadFile?: () => void;
        onOpenPollDialog?: (trigger: HTMLElement | null) => void;
    }

    let {
        showPostButton = true,
        postLoading,
        hasPostingCapability = false,
        mediaEnabled = true,
        fileAttachmentAvailable = false,
        fileAttachmentDisabled = false,
        pollAvailable = false,
        pollDisabled = false,
        onUploadImage,
        onUploadFile,
        onOpenPollDialog,
    }: Props = $props();
</script>

<Tooltip.Provider>
    <KeyboardButtonBar
        {showPostButton}
        {postLoading}
        {hasPostingCapability}
        {mediaEnabled}
        {fileAttachmentAvailable}
        {fileAttachmentDisabled}
        {pollAvailable}
        {pollDisabled}
        {onUploadImage}
        {onUploadFile}
        {onOpenPollDialog}
    />
</Tooltip.Provider>
