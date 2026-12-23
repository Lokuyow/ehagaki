import type { RxNostr } from "rx-nostr";
import {
    postHistoryDeletionFetchService,
    type PostHistoryDeletionFetchService,
    type PostHistoryDeletionFetchTask,
} from "./postHistoryDeletionFetchService";
import {
    postHistoryDeletionRequestsRepository,
    type PostHistoryDeletionRequestsRepository,
} from "./storage/postHistoryDeletionRequestsRepository";
import type { NostrEvent, RelayConfig } from "./types";

/** Whether a deletion request by the event's author is already stored locally. */
export async function isLocallyDeletedEvent(
    event: Pick<NostrEvent, "id" | "pubkey">,
    repository: Pick<PostHistoryDeletionRequestsRepository, "getDeletedTargets"> =
        postHistoryDeletionRequestsRepository,
): Promise<boolean> {
    try {
        const deleted = await repository.getDeletedTargets([
            { targetAuthorPubkey: event.pubkey, targetEventId: event.id },
        ]);
        return deleted.get(event.pubkey)?.has(event.id) ?? false;
    } catch {
        // Unreadable storage must not block an otherwise valid target.
        return false;
    }
}

export interface ComposerTargetDeletionCheckParams {
    event: NostrEvent;
    relayHints: string[];
    rxNostr: RxNostr;
    relayConfig?: RelayConfig | null;
}

export interface ComposerTargetDeletionCheckTask {
    promise: Promise<boolean>;
    cancel(): void;
}

/** Asks relays for deletion requests of a target that is already on screen. */
export function createComposerTargetDeletionChecker(deps: {
    repository?: Pick<
        PostHistoryDeletionRequestsRepository,
        "getDeletedTargets" | "upsertValidDeletionRequests"
    >;
    fetchService?: Pick<PostHistoryDeletionFetchService, "fetchDeletionRequests">;
} = {}) {
    const repository = deps.repository ?? postHistoryDeletionRequestsRepository;
    const fetchService = deps.fetchService ?? postHistoryDeletionFetchService;

    function check(params: ComposerTargetDeletionCheckParams): ComposerTargetDeletionCheckTask {
        let cancelled = false;
        let task: PostHistoryDeletionFetchTask | null = null;
        const promise = (async () => {
            task = fetchService.fetchDeletionRequests(params.rxNostr, {
                targets: [{ event: params.event, relayUrls: params.relayHints }],
                relayConfig: params.relayConfig,
            });
            const result = await task.promise;
            if (cancelled || result.events.length === 0) return false;
            // The repository verifies each request's signature and author.
            await repository.upsertValidDeletionRequests({
                targetEvents: [params.event],
                deletionEvents: result.events,
                fetchedAt: result.fetchedAt,
            });
            const deleted = await isLocallyDeletedEvent(params.event, repository);
            return !cancelled && deleted;
        })().catch(() => false);

        return {
            promise,
            cancel() {
                cancelled = true;
                task?.cancel();
            },
        };
    }

    return { check };
}

export type ComposerTargetDeletionChecker = ReturnType<
    typeof createComposerTargetDeletionChecker
>;
