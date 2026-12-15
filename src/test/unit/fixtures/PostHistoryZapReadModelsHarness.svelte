<script lang="ts">
    import {
        usePostHistoryZapReadModels,
        type PostHistoryZapReadModelTarget,
    } from "../../../lib/hooks/usePostHistoryZapReadModels.svelte";
    import type { postHistoryChildInteractionsRepository } from "../../../lib/storage/postHistoryChildInteractionsRepository";

    interface Props {
        show: boolean;
        owner: string | null;
        targets: PostHistoryZapReadModelTarget[];
        probeIds: string[];
        repository: Pick<typeof postHistoryChildInteractionsRepository, "getZapInteractionsForParents">;
    }

    let { show, owner, targets, probeIds, repository }: Props = $props();
    const zaps = usePostHistoryZapReadModels({
        getShow: () => show,
        getOwnerPubkey: () => owner,
        getTargets: () => targets,
        repository: { getZapInteractionsForParents: (parentEventIds) => repository.getZapInteractionsForParents(parentEventIds) },
    });
</script>

{#each probeIds as eventId (eventId)}
    {@const model = zaps.getReadModel(eventId)}
    <output data-testid={`zap-${eventId}`}>{model ? `${model.count}:${model.totalMsat}:${model.items.map((item) => item.event.id.slice(0, 8)).join("|")}` : "none"}</output>
{/each}
