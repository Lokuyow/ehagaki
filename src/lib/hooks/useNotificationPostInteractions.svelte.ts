import { setContext, getContext, onDestroy, untrack } from 'svelte';
import { liveQuery } from 'dexie';
import type { NotificationDialogProps } from '../notificationDialogTypes';
import type { PostHistoryRecord } from '../storage/ehagakiDb';
import { usePostEventOperations } from './usePostEventOperations.svelte';
import type { usePostHistoryEmojiState } from './usePostHistoryEmojiState.svelte';
import {
    postHistoryDeletionRequestsRepository as deletions,
    type PostHistoryDeletionTarget,
} from '../storage/postHistoryDeletionRequestsRepository';
import { RefCountedTargetRegistry } from '../refCountedTargetRegistry';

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
    const watchedTargets = new RefCountedTargetRegistry<PostHistoryDeletionTarget>();
    // Bumped only when the set of distinct watched targets changes.
    let watchedTargetsVersion = $state(0);
    let previews = $state.raw<Record<string, NotificationPreviewEntry>>({});
    let preview: NotificationPreviewSupport | null = null;
    // Keyed per event id so a deletion re-renders only the cards that read it.
    const deleted = $state<Record<string, true>>({});
    const operations = usePostEventOperations(() => props().rxNostr, active, () => `${props().pubkeyHex}:${JSON.stringify(props().relayConfig)}`);
    // Cards register as they come into view; the query only restarts when the
    // set of watched targets changes, not on every registration object.
    $effect(() => {
        watchedTargetsVersion;
        if (!active() || watchedTargets.size === 0) return;
        const targets = untrack(() => watchedTargets.targets());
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
            const changed = watchedTargets.register(id, `${post.eventId}\n${post.pubkeyHex}`, {
                targetEventId: post.eventId,
                targetAuthorPubkey: post.pubkeyHex,
            });
            if (changed) watchedTargetsVersion += 1;
        },
        unregister(id: string) {
            if (watchedTargets.unregister(id)) watchedTargetsVersion += 1;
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
