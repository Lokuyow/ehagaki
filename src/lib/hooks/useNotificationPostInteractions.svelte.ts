import { setContext, getContext, onDestroy, untrack } from 'svelte';
import { liveQuery } from 'dexie';
import type { NotificationDialogProps } from '../notificationDialogTypes';
import type { PostHistoryRecord } from '../storage/ehagakiDb';
import { usePostEventOperations } from './usePostEventOperations.svelte';
import type { usePostHistoryEmojiState } from './usePostHistoryEmojiState.svelte';
import { postHistoryDeletionRequestsRepository as deletions } from '../storage/postHistoryDeletionRequestsRepository';

type DeletionTarget = Pick<PostHistoryRecord, 'eventId' | 'pubkeyHex'>;

/** A mounted card's text, read by the list-level collapse and emoji state. */
export interface NotificationPreviewEntry {
    eventId: string;
    content: string;
    emojiUrls: string[];
}

export interface NotificationPreviewSupport {
    previewRef: (node: HTMLElement, eventId: string) => { destroy?: () => void } | void;
    isPostExpanded: (post: { eventId: string; content: string }) => boolean;
    shouldCollapsePost: (post: { eventId: string; content: string }) => boolean;
    togglePostExpanded: (eventId: string) => void;
    readonly emojiLoadStateByUrl: ReturnType<typeof usePostHistoryEmojiState>['emojiLoadStateByUrl'];
    readonly emojiImageMetaByUrl: ReturnType<typeof usePostHistoryEmojiState>['emojiImageMetaByUrl'];
}

const key = Symbol('notification-post-interactions');
export function useNotificationPostInteractions(props: () => NotificationDialogProps, active: () => boolean) {
    let disposed = false;
    const activeInput = active; active = () => !disposed && activeInput();
    onDestroy(() => { disposed = true; });
    const registrationsById = new Map<string, { targetKey: string; target: DeletionTarget }>();
    const targetRefCounts = new Map<string, { count: number; target: { targetEventId: string; targetAuthorPubkey: string } }>();
    let watchedTargetsVersion = $state(0);
    let previews = $state.raw<Record<string, NotificationPreviewEntry>>({});
    let preview: NotificationPreviewSupport | null = null;
    const deleted = $state<Record<string, true>>({});
    const operations = usePostEventOperations(() => props().rxNostr, active, () => `${props().pubkeyHex}:${JSON.stringify(props().relayConfig)}`);
    // Cards register as they come into view; the query only restarts when the
    // set of watched targets changes, not on every registration object.
    $effect(() => {
        watchedTargetsVersion;
        if (!active() || targetRefCounts.size === 0) return;
        const targets = untrack(() => Array.from(targetRefCounts.values(), entry => entry.target));
        let current = true;
        const sub = liveQuery(() => deletions.getDeletedTargets(targets)).subscribe(map => {
            if (!current) return;
            const next = new Set<string>();
            for (const ids of map.values()) {
                for (const id of ids) next.add(id);
            }
            for (const id of Object.keys(deleted)) {
                if (!next.has(id)) delete deleted[id];
            }
            for (const id of next) {
                if (!deleted[id]) deleted[id] = true;
            }
        });
        return () => { current = false; sub.unsubscribe(); };
    });
    onDestroy(() => operations.reset());
    const api = { operations, active, props,
        isDeleted: (id: string) => !!deleted[id],
        register(id: string, post: DeletionTarget) {
            const nextKey = `${post.eventId}\n${post.pubkeyHex}`;
            const previous = registrationsById.get(id);
            if (previous?.targetKey === nextKey) return;
            let targetsChanged = false;
            if (previous) {
                const prevEntry = targetRefCounts.get(previous.targetKey);
                if (prevEntry) {
                    if (prevEntry.count <= 1) {
                        targetRefCounts.delete(previous.targetKey);
                        targetsChanged = true;
                    } else {
                        prevEntry.count -= 1;
                    }
                }
            }
            registrationsById.set(id, { targetKey: nextKey, target: { eventId: post.eventId, pubkeyHex: post.pubkeyHex } });
            const nextEntry = targetRefCounts.get(nextKey);
            if (nextEntry) {
                nextEntry.count += 1;
            } else {
                targetRefCounts.set(nextKey, {
                    count: 1,
                    target: { targetEventId: post.eventId, targetAuthorPubkey: post.pubkeyHex },
                });
                targetsChanged = true;
            }
            if (targetsChanged) watchedTargetsVersion += 1;
        },
        unregister(id: string) {
            const previous = registrationsById.get(id);
            if (!previous) return;
            registrationsById.delete(id);
            const entry = targetRefCounts.get(previous.targetKey);
            if (entry) {
                if (entry.count <= 1) {
                    targetRefCounts.delete(previous.targetKey);
                    watchedTargetsVersion += 1;
                } else {
                    entry.count -= 1;
                }
            }
        },
        deleted(id: string) { if (id && !deleted[id]) deleted[id] = true; },
        get previews() { return previews; },
        registerPreview(entry: NotificationPreviewEntry) {
            const previous = previews[entry.eventId];
            if (previous?.content === entry.content && previous.emojiUrls.length === entry.emojiUrls.length
                && previous.emojiUrls.every((url, index) => url === entry.emojiUrls[index])) return;
            previews = { ...previews, [entry.eventId]: entry };
        },
        unregisterPreview(id: string) { if (!(id in previews)) return; const next = { ...previews }; delete next[id]; previews = next; },
        /** Provided by the list so every card shares one collapse and emoji state. */
        setPreviewSupport(value: NotificationPreviewSupport) { preview = value; },
        get preview() { return preview; },
    };
    setContext(key, api); return api;
}
export const getNotificationPostInteractions = () => getContext<ReturnType<typeof useNotificationPostInteractions>>(key);
