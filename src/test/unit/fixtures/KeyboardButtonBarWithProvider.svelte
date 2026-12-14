<script lang="ts">
    import { Tooltip } from "bits-ui";
    import KeyboardButtonBar from "../../../components/KeyboardButtonBar.svelte";

    interface Props {
        showPostButton?: boolean;
        postLoading?: boolean;
        pollAvailable?: boolean;
        pollDisabled?: boolean;
        onOpenPollDialog?: () => void;
    }

    let {
        showPostButton = true,
        postLoading,
        pollAvailable = false,
        pollDisabled = false,
        onOpenPollDialog,
    }: Props = $props();
</script>

<Tooltip.Provider>
    <KeyboardButtonBar
        {showPostButton}
        {postLoading}
        {pollAvailable}
        {pollDisabled}
        {onOpenPollDialog}
    />
</Tooltip.Provider>
