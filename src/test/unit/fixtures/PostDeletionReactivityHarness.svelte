<script lang="ts">
    import { onMount, untrack } from "svelte";
    import { useNotificationPostInteractions } from "../../../lib/hooks/useNotificationPostInteractions.svelte";
    import { usePostEventOperations } from "../../../lib/hooks/usePostEventOperations.svelte";
    import { pendingDeletionRequestsState } from "../../../stores/postHistoryDeletionLifecycleStore.svelte";

    interface Props {
        ids: string[];
        onReady: (api: {
            interactions: ReturnType<typeof useNotificationPostInteractions>;
            operations: ReturnType<typeof usePostEventOperations>;
            getNotificationEvalCount: () => number;
            resetNotificationEvalCount: () => void;
            getOperationsEvalCount: () => number;
            resetOperationsEvalCount: () => void;
            getPendingStoreEvalCount: () => number;
            resetPendingStoreEvalCount: () => void;
        }) => void;
    }

    let { ids, onReady }: Props = $props();

    const interactions = useNotificationPostInteractions(
        () => ({
            show: true,
            pubkeyHex: "a".repeat(64),
            rxNostr: undefined,
            relayConfig: null,
            onClose: () => {},
            onReplyPost: async () => false,
            onReactionPost: async () => false,
            readOnly: false,
        }),
        () => true,
    );

    const operations = usePostEventOperations(
        () => undefined,
        () => true,
    );

    let notificationEvalCount = 0;
    let operationsEvalCount = 0;
    let pendingStoreEvalCount = 0;

    for (const id of untrack(() => ids)) {
        $effect(() => {
            interactions.isDeleted(id);
            notificationEvalCount += 1;
        });
        $effect(() => {
            operations.isPending(`delete:${id}`);
            operationsEvalCount += 1;
        });
        $effect(() => {
            pendingDeletionRequestsState[id];
            pendingStoreEvalCount += 1;
        });
    }

    onMount(() => {
        onReady({
            interactions,
            operations,
            getNotificationEvalCount: () => notificationEvalCount,
            resetNotificationEvalCount: () => {
                notificationEvalCount = 0;
            },
            getOperationsEvalCount: () => operationsEvalCount,
            resetOperationsEvalCount: () => {
                operationsEvalCount = 0;
            },
            getPendingStoreEvalCount: () => pendingStoreEvalCount,
            resetPendingStoreEvalCount: () => {
                pendingStoreEvalCount = 0;
            },
        });
    });
</script>
