<script lang="ts">
    import { untrack } from "svelte";
    import {
        usePostHistoryZapReadModels,
        type PostHistoryZapReadModelTarget,
    } from "../../../lib/hooks/usePostHistoryZapReadModels.svelte";
    import type { PostHistoryZapReadModel } from "../../../lib/postHistoryZapReadModel";
    import type { postHistoryChildInteractionsRepository } from "../../../lib/storage/postHistoryChildInteractionsRepository";

    interface Props {
        show: boolean;
        owner: string | null;
        targets: PostHistoryZapReadModelTarget[];
        probeIds: string[];
        repository: Pick<typeof postHistoryChildInteractionsRepository, "getZapInteractionsForParents">;
        onHarnessReady?: (api: { getReadModel: (eventId: string) => PostHistoryZapReadModel | null }) => void;
    }

    let { show, owner, targets, probeIds, repository, onHarnessReady }: Props = $props();
    const zaps = usePostHistoryZapReadModels({
        getShow: () => show,
        getOwnerPubkey: () => owner,
        getTargets: () => targets,
        repository: { getZapInteractionsForParents: (parentEventIds) => repository.getZapInteractionsForParents(parentEventIds) },
    });
    untrack(() => onHarnessReady)?.({ getReadModel: (eventId) => zaps.getReadModel(eventId) });
</script>

{#each probeIds as eventId (eventId)}
    {@const model = zaps.getReadModel(eventId)}
    <output data-testid={`zap-${eventId}`}>{model ? `${model.count}:${model.totalMsat}` : "none"}</output>
{/each}
