<script lang="ts">
    import { untrack, type ComponentProps } from "svelte";
    import PostHistoryReactionDetails from "../../../components/PostHistoryReactionDetails.svelte";
    import { setReactionActorProfileContext } from "../../../lib/hooks/useReactionActorProfileContext.svelte";

    interface Props {
        readModel: ComponentProps<typeof PostHistoryReactionDetails>["readModel"];
        requestProfile: (pubkey: string) => void;
    }

    let { readModel, requestProfile }: Props = $props();
    untrack(() => setReactionActorProfileContext(requestProfile));
</script>

<PostHistoryReactionDetails {readModel} />
