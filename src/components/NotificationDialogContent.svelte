<script lang="ts">
    import { onDestroy, onMount, tick, untrack } from 'svelte';
    import { SvelteMap } from 'svelte/reactivity';
    import { useNotificationViewport } from '../lib/hooks/useNotificationViewport.svelte';
    import { useNotificationRendering } from '../lib/hooks/useNotificationRendering.svelte';
    import { observeListEnd } from '../lib/listEdgeObserver';
    import { createNotificationTargetQueue } from '../lib/notificationTargetQueue';
    import { liveQuery } from 'dexie';
    import { _ } from 'svelte-i18n';
    import type { RxNostr } from 'rx-nostr';
    import type { NotificationDialogProps } from '../lib/notificationDialogTypes';
    import { useNotificationPostInteractions } from '../lib/hooks/useNotificationPostInteractions.svelte';
    import PostRepostFeedback from './PostRepostFeedback.svelte';
    import Button from './Button.svelte';
    import FloatingCollapseButton from './FloatingCollapseButton.svelte';
    import EmptyStamp from './EmptyStamp.svelte';
    import { resolveAppAssetUrl } from '../lib/appAssetUrl';
    import NotificationPost from './NotificationPost.svelte';
    import ProfileReferenceCard from './ProfileReferenceCard.svelte';
    import { parseProfileInteractionTarget } from '../lib/profileReference';
    import NotificationQuoteList from './NotificationQuoteList.svelte';
    import PostHistoryThreadToggleButton from './PostHistoryThreadToggleButton.svelte';
    import ImageFullscreen from './ImageFullscreen.svelte';
    import ProfileAvatar from './ProfileAvatar.svelte';
    import PostHistoryReactionDetails from './PostHistoryReactionDetails.svelte';
    import { buildPostHistoryReactionReadModel, type PostHistoryReactionReadModel } from '../lib/postHistoryReactionReadModel';
    import { usePostHistoryEmojiState } from '../lib/hooks/usePostHistoryEmojiState.svelte';
    import { buildEmojiUrlPreviewIndex, collectPreviewEventIdsForEmojiUrls } from '../lib/postPreviewEmojiIndex';
    import { usePostHistoryPreviewCollapse } from '../lib/hooks/usePostHistoryPreviewCollapse.svelte';
    import { notificationRepository, type NotificationRecord } from '../lib/storage/notificationRepository';
    import { notificationType } from '../lib/notification';
    import { postHistoryReplyParentTargetDiscoveryAdapter } from '../lib/postHistoryRelatedTargetDiscoveryAdapter';
    import { buildThreadGraphNode } from '../lib/postHistoryThreadGraphUtils';
    import { groupNotifications, notificationCardParts, notificationGroupSourceIds, notificationGroupSources, notificationTargetReference, reuseNotificationRecords, shareNotificationGroups, type NotificationGroup } from '../lib/notificationGrouping';
    import { NOTIFICATION_PAGE_SIZE, notificationInboxPreview } from '../lib/notificationInboxPreview';
    import type { NotificationArrivals } from '../lib/notificationArrivals.svelte';
    import { formatPostedAtCompact } from '../lib/postHistoryDialogUtils';
    import { syncNotifications } from '../lib/notificationSyncService';
    import { createPostHistoryProfileSyncCoordinator } from '../lib/postHistoryProfileSync';
    import { createPostHistoryRelatedTargetResolver, type RelatedTargetDescriptor } from '../lib/postHistoryRelatedTargetResolver.svelte';
    import { usePostHistoryQuotePreviews } from '../lib/hooks/usePostHistoryQuotePreviews.svelte';
    import { createSensitiveBodyLoaderCache } from '../lib/sensitiveBodyLoaderCache';
    import { shareStructure } from '../lib/utils/structuralSharing';
    import type { PostHistoryRelatedTargetSnapshot } from '../lib/postHistoryRelatedTargetResolver.svelte';
    import { verifyRelatedEvent } from '../lib/relatedEventVerification';
    import { repostTargetToPost } from '../lib/postRepostUtils';
    import { shortenMiddle } from '../lib/utils/textDisplayUtils';
    import { getPostHistoryAuthoredRelayScopeKey } from '../lib/postHistoryRelayResolver';
    import type { FullscreenMediaItem, NostrEvent, ProfileData } from '../lib/types';
    import type { PostHistoryRecord } from '../lib/storage/ehagakiDb';
    import NotificationZapChips from './NotificationZapChips.svelte';
    import { ZAP_RECEIPT_KIND, resolveEventDisplayAuthorPubkey } from '../lib/zap/zapReceipt';
    import { isDisplayableZapReceipt, zapSignerDirectory } from '../lib/zap/zapSignerDirectory.svelte';

    interface Props extends NotificationDialogProps {
        /** Which notifications are new since the list was last opened. */
        arrivals: NotificationArrivals;
        presentationReady?: boolean;
        onInitialReady?: () => void;
    }
    let { show = $bindable(false), arrivals, pubkeyHex, rxNostr, relayConfig,
        readOnly = false, onClose, onReplyPost, onReactionPost, onZapPost, onOpenTarget, reconcileDirectReplyCandidates, onQuotePost, onRepostPost, repostPending, repostSaveFailure, onRetryRepostSave, presentationReady = false, onInitialReady }: Props = $props();
    let listElement = $state<HTMLElement | null>(null);
    const replyTargetPrefix = $props.id();
    let expandedReplyTargets = $state<Record<string, boolean>>({});
    const viewport = useNotificationViewport(() => listElement, () => show && visible && !invalidated);
    // The first page is already in memory, so opening does not wait for IndexedDB.
    const preview = untrack(() => show ? notificationInboxPreview.get(pubkeyHex) : null);
    if (preview) untrack(() => { arrivals.start(preview.ownerPubkeyHex, preview.oldestReadAt); arrivals.add(preview.unreadIds); });
    let records = $state.raw<NotificationRecord[]>(preview?.records.slice(0, NOTIFICATION_PAGE_SIZE) ?? []);
    let limit = $state(NOTIFICATION_PAGE_SIZE), localMore = $state((preview?.records.length ?? 0) > NOTIFICATION_PAGE_SIZE), exhausted = $state(false);
    let appliedLimit = $state(preview ? NOTIFICATION_PAGE_SIZE : 0);
    let readApplied = false;
    let loaded = $state(!!preview), busy = $state(false), failed = $state(false), visible = $state(document.visibilityState === 'visible');
    let retryOlder = $state(false);
    let invalidated = $state(false);
    // Keyed reactivity: a profile arriving re-renders only the cards showing that author.
    const profiles = new SvelteMap<string, ProfileData>();
    let media = $state.raw<FullscreenMediaItem[]>([]), mediaIndex = $state(-1);
    let task: ReturnType<typeof syncNotifications> | null = null;
    let generation = $state(0);
    let listRevision = $state(0), localReadFailed = $state(false);
    const interactions = useNotificationPostInteractions(() => ({ show, pubkeyHex, rxNostr, relayConfig, onClose, readOnly,
        onReplyPost: post => apply(post, false), onReactionPost: post => apply(post, true),
        onQuotePost: post => { const applied = onQuotePost?.(post) ?? false; if (applied) close(); return applied; },
        onZapPost, onRepostPost, repostPending }), () => show && visible && !invalidated);
    function openNotificationTarget(eventId: string) {
        const record = records.find(item => item.eventId === eventId);
        if (!record || !onOpenTarget) return;
        const post = repostTargetToPost(record.event, record.relayUrls);
        if (close()) onOpenTarget(post);
    }
    const reactionInput = (items: NotificationRecord[]) => items.map(({ event }) => ({ eventId: event.id, authorPubkey: event.pubkey,
        kind: event.kind, content: event.content, tags: event.tags, createdAt: event.created_at }));
    const reactionModels = new WeakMap<NotificationGroup | NotificationRecord, PostHistoryReactionReadModel>();
    /** Unchanged data keeps the previous model, so the reaction details are left alone. */
    function reactionModel(owner: NotificationGroup | NotificationRecord, reactions: NotificationRecord[]) {
        const model = shareStructure(reactionModels.get(owner), buildPostHistoryReactionReadModel(reactionInput(reactions), profiles));
        reactionModels.set(owner, model);
        return model;
    }
    const reactionEmojiUrlsByGroup = new WeakMap<NotificationGroup, string[]>();
    function reactionEmojiUrls(group: NotificationGroup) {
        let urls = reactionEmojiUrlsByGroup.get(group);
        if (!urls) {
            urls = buildPostHistoryReactionReadModel(reactionInput(notificationGroupSources(group))).groups.flatMap(item => item.emojiUrl ? [item.emojiUrl] : []);
            reactionEmojiUrlsByGroup.set(group, urls);
        }
        return urls;
    }
    const profileSync = createPostHistoryProfileSyncCoordinator({ getShow: () => show && visible && !invalidated, getRxNostr: () => rxNostr });
    const unsubscribeProfile = profileSync.subscribe((key, profile) => { if (profiles.get(key) !== profile) profiles.set(key, profile); });
    const resolver = createNotificationTargetQueue(createPostHistoryRelatedTargetResolver({ getShow: () => show && visible && !invalidated,
        getOwner: () => pubkeyHex,
        getRxNostr: () => rxNostr, getRelayConfig: () => relayConfig, profileSyncCoordinator: profileSync, notificationPreviews: true }), () => show && visible && !invalidated);
    if (preview) untrack(() => resolver.seedVerifiedTargets(preview.targets.values()));
    // Receipts signed by anyone other than the owner's own LNURL service are left out (NIP-57 Appendix F).
    $effect(() => {
        if (show && visible && !invalidated && pubkeyHex) untrack(() => zapSignerDirectory.ensure(pubkeyHex!, { rxNostr }));
    });
    let previousDisplayedRecords: NotificationRecord[] = [];
    const displayedRecords = $derived.by(() => {
        const next = records.filter(record => record.event.kind !== ZAP_RECEIPT_KIND || isDisplayableZapReceipt(record.event));
        if (next.length !== previousDisplayedRecords.length || next.some((record, index) => record !== previousDisplayedRecords[index])) previousDisplayedRecords = next;
        return previousDisplayedRecords;
    });
    let previousGroups: NotificationGroup[] = [];
    const notificationGroups = $derived.by(() => previousGroups = shareNotificationGroups(previousGroups,
        groupNotifications(displayedRecords, id => resolver.getTargetSnapshot(id)?.event ?? null, arrivals.isNew)));
    /** Profile zaps name no event, so they have no target post. */
    function hasTarget(record: NotificationRecord): boolean {
        return !!notificationTargetReference(record);
    }
    let painted = $state(false);
    $effect(() => {
        if (!presentationReady || painted) return;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const frame = requestAnimationFrame(() => { timer = setTimeout(() => { painted = true; }); });
        return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
    });
    const rendering = useNotificationRendering(() => notificationGroups, () => painted);
    const scrollRoot = $derived(listElement?.closest<HTMLElement>('.dialog-content') ?? null);
    const canAutoLoad = $derived(show && visible && presentationReady && painted && !invalidated && mediaIndex < 0);
    const readingLocalPage = $derived(loaded && appliedLimit !== limit && !localReadFailed);

    function loadLocalPage() {
        if (!localMore || localReadFailed || appliedLimit !== limit) return false;
        limit += NOTIFICATION_PAGE_SIZE;
        return true;
    }

    function loadMore() {
        if (failed || localReadFailed) void refresh(retryOlder);
        else if (localMore) loadLocalPage();
        else void refresh(true);
    }
    // One collapse measurement and one emoji state for the whole list, as in post history.
    const previewCollapse = usePostHistoryPreviewCollapse<{ eventId: string; content: string }>({ getShow: () => show && !invalidated,
        getPosts: () => Object.values(interactions.previews), getContainer: () => listElement, getScrollContainer: () => scrollRoot });
    // A string key, so a card mounting with already known emoji does not restart the loads.
    const emojiUrlKey = $derived([...new Set([
        ...rendering.cards.flatMap(({ group }) => reactionEmojiUrls(group)),
        ...Object.values(interactions.previews).flatMap(entry => entry.emojiUrls),
    ])].join('\n'));
    const emojiUrls = $derived(emojiUrlKey ? emojiUrlKey.split('\n') : []);
    const previewEventIdsByEmojiUrl = $derived(buildEmojiUrlPreviewIndex(Object.values(interactions.previews)));
    const emoji = usePostHistoryEmojiState({ getShow: () => show && !invalidated, getEmojiUrls: () => emojiUrls,
        onStateChanged: (changedUrls) => {
            const affectedEventIds = collectPreviewEventIdsForEmojiUrls(previewEventIdsByEmojiUrl, changedUrls);
            if (affectedEventIds.size > 0) void previewCollapse.remeasure(affectedEventIds);
        } });
    interactions.setPreviewSupport({ previewRef: previewCollapse.previewRef, isPostExpanded: previewCollapse.isPostExpanded,
        shouldCollapsePost: previewCollapse.shouldCollapsePost, togglePostExpanded: previewCollapse.togglePostExpanded,
        get emojiLoadStateByUrl() { return emoji.emojiLoadStateByUrl; }, get emojiImageMetaByUrl() { return emoji.emojiImageMetaByUrl; } });
    let previousPreparedRecords: NotificationRecord[] = [];
    const preparedRecords = $derived.by(() => {
        const ids = new Set(rendering.cards.flatMap(({ group }) => notificationGroupSourceIds(group)));
        const next = records.filter(record => ids.has(record.eventId));
        if (next.length !== previousPreparedRecords.length || next.some((record, index) => record !== previousPreparedRecords[index])) previousPreparedRecords = next;
        return previousPreparedRecords;
    });
    $effect(() => { if (listElement) viewport.observe(listElement); });
    $effect.pre(() => { notificationGroups; listElement; untrack(() => viewport.preserve()); });
    const postByRecord = new WeakMap<NotificationRecord, PostHistoryRecord>();
    function recordPost(record: NotificationRecord) {
        let post = postByRecord.get(record);
        if (!post) { post = repostTargetToPost(record.event, record.relayUrls); postByRecord.set(record, post); }
        return post;
    }
    let previousPosts: PostHistoryRecord[] = [];
    const posts = $derived.by(() => {
        const next = preparedRecords.filter(record => [1, 42, 1111].includes(record.event.kind)).map(recordPost);
        if (next.length !== previousPosts.length || next.some((post, index) => post !== previousPosts[index])) previousPosts = next;
        return previousPosts;
    });
    // Reaction/repost targets and opened reply parents are cards too, so their quotes are shown.
    let previousQuoteSources: { event: NostrEvent; relayHints: string[] }[] = [];
    const quoteSources = $derived.by(() => {
        const sources: { event: NostrEvent; relayHints: string[] }[] = [];
        for (const { group } of rendering.cards) {
            const record = group.record;
            if ([6, 7, 16, ZAP_RECEIPT_KIND].includes(record.event.kind)) {
                const snapshot = targetSnapshot(record);
                if (snapshot?.event) sources.push({ event: snapshot.event, relayHints: snapshot.relayHints });
            } else if (expandedReplyTargets[record.eventId]) {
                const parent = replyParentDescriptor(record);
                const snapshot = parent ? resolver.getTargetSnapshot(parent.targetEventId, parent) : null;
                if (snapshot?.status === 'resolved' && snapshot.event) sources.push({ event: snapshot.event, relayHints: snapshot.relayHints });
            }
        }
        return previousQuoteSources = shareStructure(previousQuoteSources, sources);
    });
    const quotes = usePostHistoryQuotePreviews({ getShow: () => show && visible && !invalidated, getPosts: () => posts,
        getSourceEvents: () => quoteSources,
        getRxNostr: () => rxNostr, getRelayConfig: () => relayConfig, profileSyncCoordinator: profileSync, relatedTargetResolver: resolver });
    function hasQuoteCards(eventId: string) {
        return quotes.getQuotePreviewsByEventId(eventId).length > 0;
    }

    export function invalidateSession() {
        viewport.reset(); invalidated = true; rendering.reset(); generation++; task?.cancel(); task = null; busy = false;
        records = []; profiles.clear(); media = []; mediaIndex = -1; sensitiveBodies.clear();
        previousQuoteSources = [];
        expandedReplyTargets = {};
        resolver.reset(); profileSync.reset();
    }
    function close() { if (mediaIndex >= 0) return false; invalidateSession(); onClose(); return true; }
    export function isFullscreen() { return mediaIndex >= 0; }
    let readyReported = false;
    $effect(() => {
        if (!loaded || readyReported || !show || invalidated) return;
        const owner = pubkeyHex;
        void tick().then(() => {
            if (!show || invalidated || pubkeyHex !== owner || readyReported) return;
            readyReported = true; onInitialReady?.();
        });
    });
    $effect(() => { if (!show || !visible || invalidated) untrack(() => viewport.reset()); });
    onMount(() => {
        const sync = () => { visible = document.visibilityState === 'visible'; };
        sync(); document.addEventListener('visibilitychange', sync);
        return () => document.removeEventListener('visibilitychange', sync);
    });
    $effect(() => {
        const owner = pubkeyHex, pageSize = limit;
        listRevision;
        if (!show || !owner || invalidated) return;
        let active = true, readVersion = 0;
        const ownsPage = () => active && show && !invalidated && pubkeyHex === owner && limit === pageSize;
        const receive = ({ value, oldestReadAt }: { value: NotificationRecord[]; oldestReadAt: number | null }) => {
            if (!ownsPage()) return;
            arrivals.start(owner, oldestReadAt);
            arrivals.add(value.flatMap(record => record.unread ? [record.eventId] : []));
            const version = ++readVersion;
            const owned = () => ownsPage() && version === readVersion;
            const page = value.slice(0, pageSize);
            // Unchanged records keep their objects, so a read-state write re-renders nothing.
            const apply = () => {
                if (!owned()) return;
                localReadFailed = false;
                records = reuseNotificationRecords(records, page);
                localMore = value.length > pageSize;
                appliedLimit = pageSize;
                loaded = readApplied = true;
            };
            const anchors = value.length > pageSize ? viewport.visibleSourceIds() : [];
            const pageIds = anchors.length ? new Set(page.map(item => item.eventId)) : null;
            if (pageIds && !anchors.every(id => pageIds.has(id))) {
                const oldestAnchor = records.filter(item => anchors.includes(item.eventId)).at(-1)?.eventId ?? anchors.at(-1)!;
                void notificationRepository.requiredLimitForEvent(owner, oldestAnchor).then(required => {
                    if (!owned()) return;
                    if (required && required > pageSize) limit = Math.max(limit, required);
                    else apply();
                }).catch(() => { if (owned()) { failed = true; apply(); } });
            } else apply();
        };
        const subscription = liveQuery(async () => {
            // Read before anything is marked, and only once per opening.
            const [value, oldestReadAt] = await Promise.all([notificationRepository.list(owner, pageSize + 1),
                arrivals.isStarted(owner) ? null : notificationRepository.oldestReadAt(owner)]);
            const result = { value, oldestReadAt };
            // liveQuery drops a result when a write lands during the read, so steady background
            // writes would keep a page from ever showing. Show it now; the requery updates it.
            // The timer leaves Dexie's observation zone before touching component state.
            const pending = () => !readApplied || appliedLimit !== pageSize;
            if (untrack(pending)) setTimeout(() => {
                if (ownsPage() && pending()) receive(result);
            });
            return result;
        }).subscribe({
            next: receive,
            error: () => {
                if (ownsPage()) {
                    localReadFailed = true; failed = true; loaded = true;
                }
            },
        });
        return () => { active = false; subscription.unsubscribe(); };
    });
    $effect(() => {
        const owner = pubkeyHex, epoch = generation;
        if (!show || !visible || !presentationReady || localReadFailed || invalidated || !owner) return;
        let active = true;
        const owned = () => active && show && visible && presentationReady && !invalidated && generation === epoch && pubkeyHex === owner;
        // Opening the inbox acknowledges saved notifications, including later local pages.
        // Snapshot IDs keep arrivals after hiding/closing out of an already queued update.
        const subscription = liveQuery(() => notificationRepository.unreadEventIds(owner)).subscribe({
            next: ids => {
                if (!ids.length || !owned()) return;
                // The list may be read only after these are marked.
                arrivals.add(ids);
                void tick().then(() => notificationRepository.markRead(owner, ids, owned))
                    .catch(() => { if (owned()) failed = true; });
            },
            error: () => { if (owned()) failed = true; },
        });
        return () => { active = false; subscription.unsubscribe(); };
    });
    $effect(() => {
        if (!show || !visible || invalidated) return;
        for (const record of preparedRecords) {
            const displayAuthor = resolveEventDisplayAuthorPubkey(record.event);
            if (displayAuthor) profileSync.ensureProfile(displayAuthor, record.relayUrls);
        }
    });
    function descriptor(record: NotificationRecord): RelatedTargetDescriptor | null {
        const reference = notificationTargetReference(record);
        return reference ? { targetEventId: reference.eventId, authorHint: reference.authorHint,
            authorHints: reference.authorHints, targetKindHint: reference.targetKindHint,
            excludedKinds: reference.excludedKinds,
            relayHints: [...reference.relayHints, ...record.relayUrls], relationKind: 'notification',
            scopeKey: 'notifications', sourceEventId: record.eventId } : null;
    }
    const replyParentByRecord = new WeakMap<NotificationRecord, RelatedTargetDescriptor | null>();
    function replyParentDescriptor(record: NotificationRecord): RelatedTargetDescriptor | null {
        if (replyParentByRecord.has(record)) return replyParentByRecord.get(record)!;
        const node = buildThreadGraphNode({ event: record.event, relayUrls: record.relayUrls, sources: ['inbound-sync'] });
        const context = postHistoryReplyParentTargetDiscoveryAdapter.buildContext(recordPost(record), record.eventId, node);
        const result = context ? postHistoryReplyParentTargetDiscoveryAdapter.toDescriptor(context, 'notification-reply-parents') : null;
        replyParentByRecord.set(record, result);
        return result;
    }
    function toggleReplyParent(record: NotificationRecord) {
        if (!show || invalidated) return;
        const target = replyParentDescriptor(record);
        if (!target) return;
        const expanded = !expandedReplyTargets[record.eventId];
        expandedReplyTargets = { ...expandedReplyTargets, [record.eventId]: expanded };
        if (expanded) void resolver.ensureTarget(target);
    }
    const groupDescriptorByGroup = new WeakMap<NotificationGroup, RelatedTargetDescriptor | null>();
    function groupDescriptor(group: NotificationGroup): RelatedTargetDescriptor | null {
        if (groupDescriptorByGroup.has(group)) return groupDescriptorByGroup.get(group)!;
        const value = descriptor(group.record);
        const result = value ? { ...value, relayHints: [...new Set(notificationGroupSources(group).flatMap(record => descriptor(record)?.relayHints ?? []))] } : null;
        groupDescriptorByGroup.set(group, result);
        return result;
    }
    // Verification hashes the event, so its outcome is kept per snapshot and record.
    const checkedSnapshots = new WeakMap<PostHistoryRelatedTargetSnapshot, WeakMap<NotificationRecord, PostHistoryRelatedTargetSnapshot>>();
    function targetSnapshot(record: NotificationRecord) {
        const reference = notificationTargetReference(record);
        const snapshot = reference ? resolver.getTargetSnapshot(reference.eventId) : null;
        if (!snapshot?.event || !reference) return snapshot;
        let byRecord = checkedSnapshots.get(snapshot);
        const cached = byRecord?.get(record);
        if (cached) return cached;
        const kindValid = record.event.kind === 6 ? snapshot.event.kind === 1
            : record.event.kind === 16 ? snapshot.event.kind !== 1 : true;
        const result = kindValid && verifyRelatedEvent(snapshot.event, reference) ? snapshot : { ...snapshot, event: null, status: 'error' as const };
        if (!byRecord) { byRecord = new WeakMap(); checkedSnapshots.set(snapshot, byRecord); }
        byRecord.set(record, result);
        return result;
    }
    const sourceIdsJsonByGroup = new WeakMap<NotificationGroup, string>();
    function sourceIdsJson(group: NotificationGroup) {
        let value = sourceIdsJsonByGroup.get(group);
        if (value === undefined) { value = JSON.stringify(notificationGroupSourceIds(group)); sourceIdsJsonByGroup.set(group, value); }
        return value;
    }
    const typeByRecord = new WeakMap<NotificationRecord, ReturnType<typeof notificationType>>();
    function recordType(record: NotificationRecord) {
        let value = typeByRecord.get(record);
        if (value === undefined) { value = notificationType(record.event, record.ownerPubkeyHex); typeByRecord.set(record, value); }
        return value;
    }
    $effect(() => {
        if (!show || !visible || invalidated) return;
        preparedRecords;
        // The rendered cards already hold the groups of these records.
        const targets = untrack(() => rendering.cards.map(card => card.group).flatMap(group => {
            const record = group.record;
            if (![6, 7, 16, ZAP_RECEIPT_KIND].includes(record.event.kind)) return [];
            const value = groupDescriptor(group);
            if (value && resolver.getTargetSnapshot(value.targetEventId)?.event && targetSnapshot(record)?.status === 'error') return [];
            return value ? [value] : [];
        }));
        let active = true;
        const byTarget = new Map<string, RelatedTargetDescriptor[]>();
        for (const target of targets) byTarget.set(target.targetEventId, [...(byTarget.get(target.targetEventId) ?? []), target]);
        untrack(() => {
            void Promise.all([...byTarget.values()].map(async candidates => {
                let result = await resolver.ensureTarget(candidates[0]);
                for (const candidate of candidates.slice(1)) {
                    if (!active || result?.status !== 'error' || result.errorCode !== 'invalid_event') break;
                    result = await resolver.retryTarget(candidate);
                }
            }));
        });
        return () => { active = false; };
    });
    async function refresh(older = false) {
        if (localReadFailed) { localReadFailed = false; listRevision++; }
        if (busy || !show || !visible || invalidated || !pubkeyHex || !rxNostr) return;
        const epoch = generation, owner = pubkeyHex, runtime = rxNostr;
        const scope = getPostHistoryAuthoredRelayScopeKey(relayConfig);
        const owned = () => show && visible && !invalidated && epoch === generation && owner === pubkeyHex
            && runtime === rxNostr && scope === getPostHistoryAuthoredRelayScopeKey(relayConfig);
        busy = true; failed = false; retryOlder = older;
        const current = syncNotifications(runtime, { ownerPubkeyHex: owner, relayConfig, older,
            reconcileDirectReplyCandidates, isActive: owned });
        task = current;
        try {
            const result = await current.promise;
            if (!owned()) return;
            // Successful saturated pages continue through "more", using the saved pending interval.
            failed = !!result && result.status !== 'success';
            if (result?.maybeIncomplete) exhausted = false;
            if (older) { exhausted = !result || result.notificationsExhausted === true; limit += NOTIFICATION_PAGE_SIZE; }
        } catch { if (owned()) failed = true; }
        finally { if (task === current) { task = null; busy = false; } }
    }
    $effect(() => {
        // Saving fetched notifications locks the stores of the first local page, so read that first.
        const open = show, owner = pubkeyHex, runtime = rxNostr, foreground = visible, localReady = loaded;
        getPostHistoryAuthoredRelayScopeKey(relayConfig);
        if (!open || !owner || !foreground || !localReady || invalidated) return;
        untrack(() => { generation++; task?.cancel(); task = null; busy = false; void refresh(); });
        return () => { generation++; task?.cancel(); task = null; busy = false; expandedReplyTargets = {}; resolver.reset(); profileSync.reset(); };
    });
    async function apply(post: PostHistoryRecord, reaction: boolean) {
        const epoch = generation;
        const applied = await (reaction ? onReactionPost(post) : onReplyPost(post));
        if (applied && epoch === generation && !invalidated) close();
        return applied;
    }
    const sensitiveBodies = createSensitiveBodyLoaderCache();
    function sensitiveBody(structure: NostrEvent, relayHints: string[] = []) {
        return sensitiveBodies.get(structure, { ownerPubkey: pubkeyHex, rxNostr, relayConfig }, relayHints);
    }
    function openImage(value: { index: number; mediaList: FullscreenMediaItem[] }) { media = value.mediaList; mediaIndex = value.index; }
    onDestroy(() => { invalidateSession(); unsubscribeProfile(); profileSync.dispose(); });
</script>

{#snippet quoteCards(sourceEventId: string)}
    <NotificationQuoteList previews={quotes.getQuotePreviewsByEventId(sourceEventId)}
        getNested={(eventId) => quotes.getNestedQuotePreviews(eventId)} sensitiveBody={sensitiveBody}
        onRetry={(eventId) => quotes.retryQuotePreview(eventId)} onImageOpen={openImage} />
{/snippet}
{#snippet repostChips(reposts: NotificationRecord[])}
    <div class="notification-actor">
        <svelte:element this={reposts.length === 1 ? 'button' : 'div'}
            type={reposts.length === 1 ? 'button' : undefined} role={reposts.length === 1 ? 'button' : undefined}
            data-notification-event={reposts.length === 1 ? reposts[0].eventId : undefined}
            class="notification-repost-chip post-preview-reaction-chip"
            onclick={reposts.length === 1 ? () => openNotificationTarget(reposts[0].eventId) : undefined}>
            <span class="notification-kind-icon notification-repost-icon svg-icon" role="img" aria-label={$_('notifications.repost')}></span>
            {#if reposts.length > 1}
                <span class="post-preview-reaction-count">{reposts.length}</span>
            {/if}
            <div class="post-preview-reaction-actors">
                {#each reposts as repost (repost.eventId)}
                    {@const reposter = profiles.get(repost.event.pubkey)}
                    {@const label = reposter?.displayName || reposter?.name || shortenMiddle(repost.event.pubkey, 12, 4)}
                    <svelte:element this={reposts.length > 1 ? 'button' : 'span'}
                        type={reposts.length > 1 ? 'button' : undefined} role={reposts.length > 1 ? 'button' : undefined}
                        data-notification-event={repost.eventId} class="notification-reposter post-preview-reaction-actor" title={label} aria-label={label}
                        onclick={reposts.length > 1 ? () => openNotificationTarget(repost.eventId) : undefined}>
                        <ProfileAvatar pubkeyHex={repost.event.pubkey} displayName={reposter?.displayName}
                            src={reposter?.picture} alt={label} rootClassName="notification-avatar"
                            imageClassName="notification-avatar-image" fallbackDelayMs={0} />
                    </svelte:element>
                {/each}
            </div>
            {#if reposts.length === 1}
                {@const repost = reposts[0]}
                {@const reposter = profiles.get(repost.event.pubkey)}
                <span class="notification-repost-name" title={reposter?.displayName || reposter?.name}>{reposter?.displayName || reposter?.name || shortenMiddle(repost.event.pubkey, 12, 4)}</span>
            {/if}
        </svelte:element>
    </div>
{/snippet}
{#snippet zapChips(zaps: NotificationRecord[])}
    <div class="notification-zaps" data-notification-zap-count={zaps.length}>
        <NotificationZapChips {zaps} {profiles} onSelect={openNotificationTarget} />
    </div>
{/snippet}
{#snippet reactionChips(owner: NotificationGroup | NotificationRecord, reactions: NotificationRecord[])}
    <div class="notification-reaction">
        <PostHistoryReactionDetails readModel={reactionModel(owner, reactions)} onSelectActor={openNotificationTarget} showSingleActorName={reactions.length === 1}
            emojiLoadStateByUrl={emoji.emojiLoadStateByUrl} emojiImageMetaByUrl={emoji.emojiImageMetaByUrl} />
    </div>
{/snippet}
    <PostRepostFeedback result={null} saveFailure={repostSaveFailure} pending={repostPending} onRetrySave={onRetryRepostSave} />
    <div class="notification-list" bind:this={listElement} aria-busy={busy || !loaded}>
        {#if loaded && !busy && !readingLocalPage && !failed && !localReadFailed && !records.length}
            <EmptyStamp>
                {#snippet icon()}<span class="svg-icon" style:mask-image={`url("${resolveAppAssetUrl('icons/notifications_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg')}")`}></span>{/snippet}
                <p>{$_('notifications.empty')}</p>
            </EmptyStamp>
        {/if}
        {#each rendering.cards as card (card.key)}
            {@const group = card.group}
            {@const record = group.record}
            {@const type = recordType(record)}
            <article class="notification-entry" class:notification-new={group.isNew} data-notification-id={group.id} data-notification-target={group.targetId} data-notification-events={sourceIdsJson(group)}>
                {#if group.isNew}<span class="visually-hidden">{$_('notifications.new')}</span>{/if}
                {#if type === 'reaction' || type === 'repost' || type === 'zap'}
                    {@const parts = notificationCardParts(group)}
                    {#each parts.recent as item (item.eventId)}
                        {@const itemType = recordType(item)}
                        <div class="notification-row">
                            {#if itemType === 'repost'}{@render repostChips([item])}
                            {:else if itemType === 'zap'}{@render zapChips([item])}
                            {:else}{@render reactionChips(item, [item])}{/if}
                            <time class="notification-time" datetime={new Date(item.createdAt * 1000).toISOString()}>{formatPostedAtCompact(item.createdAt * 1000)}</time>
                        </div>
                    {/each}
                    {#if parts.reposts.length}{@render repostChips(parts.reposts)}{/if}
                    {#if parts.zaps.length}{@render zapChips(parts.zaps)}{/if}
                    {#if parts.reactions.length}{@render reactionChips(group, parts.reactions)}{/if}
                    {@const target = groupDescriptor(group)}
                    {@const snapshot = targetSnapshot(record)}
                    {@const profileTarget = parseProfileInteractionTarget(record.event)}
                    {#if !hasTarget(record) && type === 'zap'}
                        <!-- Profile zap: nothing to show below the zap. -->
                    {:else if snapshot?.event}
                        {#snippet targetQuoteCards()}
                            {@render quoteCards(snapshot.event!.id)}
                        {/snippet}
                        <NotificationPost plain={true} relayUrls={snapshot.relayHints} event={snapshot.event} profile={snapshot.profile} onImageOpen={openImage}
                            loadSensitiveBody={sensitiveBody(snapshot.event, snapshot.relayHints)}
                            afterContent={hasQuoteCards(snapshot.event.id) ? targetQuoteCards : undefined} />
                    {:else if snapshot?.status !== 'deleted' && profileTarget}
                        <!-- The version reacted to or reposted is gone once the profile is updated. -->
                        <ProfileReferenceCard profile={profileTarget} />
                    {:else}
                        {#if !snapshot || snapshot.status === 'loading'}
                            <div class="notification-target-placeholder" aria-hidden="true"></div>
                        {:else}<p role="status">{$_('notifications.targetUnavailable')}</p>{/if}
                        {#if target && snapshot?.status !== 'loading'}
                            <Button variant="default" shape="rounded" onClick={() => resolver.retryTarget(target)}>{$_('notifications.retry')}</Button>
                        {/if}
                    {/if}
                {:else}
                    {#if type === 'reply' && expandedReplyTargets[record.eventId]}
                        {@const parent = replyParentDescriptor(record)}
                        {@const snapshot = parent ? resolver.getTargetSnapshot(parent.targetEventId, parent) : null}
                        <div class="notification-reply-parent" id={`${replyTargetPrefix}-${record.eventId}`}>
                            {#if snapshot?.status === 'resolved' && snapshot.event}
                                {#snippet parentQuoteCards()}
                                    {@render quoteCards(snapshot.event!.id)}
                                {/snippet}
                                <NotificationPost event={snapshot.event} profile={snapshot.profile} relayUrls={snapshot.relayHints}
                                    loadSensitiveBody={sensitiveBody(snapshot.event, snapshot.relayHints)} onImageOpen={openImage}
                                    afterContent={hasQuoteCards(snapshot.event.id) ? parentQuoteCards : undefined} />
                            {:else if snapshot?.status === 'deleted'}
                                <p role="status">{$_('postHistory.replyTargetDeleted')}</p>
                            {:else if snapshot?.status === 'not-found' || snapshot?.status === 'error'}
                                <p role="status">{$_(snapshot.status === 'not-found' ? 'postHistory.contextNotFound' : 'postHistory.contextFetchFailed')}</p>
                                {#if parent}<Button className="notification-reply-retry" variant="default" shape="rounded" onClick={() => resolver.retryTarget(parent)}>{$_('postHistory.contextRetry')}</Button>{/if}
                            {:else}
                                <p role="status">{$_('postHistory.contextLoading')}</p>
                            {/if}
                        </div>
                    {/if}
                    {#if type === 'reply'}
                        <PostHistoryThreadToggleButton
                            expanded={!!expandedReplyTargets[record.eventId]}
                            controls={`${replyTargetPrefix}-${record.eventId}`}
                            onClick={() => toggleReplyParent(record)}
                        />
                    {/if}
                    {#snippet entryQuoteCards()}
                        {@render quoteCards(record.eventId)}
                    {/snippet}
                    <NotificationPost plain={true} event={record.event} profile={profiles.get(resolveEventDisplayAuthorPubkey(record.event) ?? '')} relayUrls={record.relayUrls} loadSensitiveBody={sensitiveBody(record.event, record.relayUrls)}
                        onImageOpen={openImage} afterContent={hasQuoteCards(record.eventId) ? entryQuoteCards : undefined} />
                {/if}
            </article>
        {/each}
        {#if rendering.hasMore}
            {#if canAutoLoad}
                {#key rendering.cards.length}
                    <div class="notification-render-sentinel" aria-hidden="true"
                        {@attach node => observeListEnd(scrollRoot, node, () => canAutoLoad && rendering.renderMore())}></div>
                {/key}
            {/if}
        {:else}
            {#if canAutoLoad && localMore && !readingLocalPage && !localReadFailed}
                {#key appliedLimit}
                    <div class="notification-local-sentinel" aria-hidden="true"
                        {@attach node => observeListEnd(scrollRoot, node, () => canAutoLoad && !rendering.hasMore && loadLocalPage())}></div>
                {/key}
            {/if}
            {#if failed || localReadFailed || localMore || !exhausted}
                <Button className="notification-load-more" variant="default" shape="rounded" disabled={busy || !loaded || readingLocalPage} onClick={loadMore}>{$_('notifications.more')}</Button>
            {/if}
        {/if}
    </div>
    {#if previewCollapse.floatingCollapseEventId}
        <FloatingCollapseButton sticky onCollapse={previewCollapse.collapseFloatingPost} />
    {/if}

{#if mediaIndex >= 0}
    <ImageFullscreen show={true} mediaList={media} currentIndex={mediaIndex} onNavigate={(index) => mediaIndex = index} onClose={() => mediaIndex = -1} />
{/if}

<style>
    .notification-target-placeholder { height: 100px; border-radius: var(--radius); background: var(--text); opacity: .05; }
    .notification-list { width: 100%; display: grid; min-width: 0; overflow-wrap: anywhere; }
    .notification-render-sentinel, .notification-local-sentinel { height: 1px; }
    .notification-list :global(.notification-load-more) { margin-top: 8px; }
    .notification-entry { display: grid; min-width: 0; gap: 6px; padding-block: 8px; border-bottom: 1px solid var(--border-hr); }
    .notification-entry > :global(.notification-post), .notification-entry > :global(.post-history-quote-status-card), .notification-target-placeholder { margin-inline-start: 16px; }
    .notification-reply-parent { display: grid; gap: 6px; min-width: 0; margin-inline-start: 16px; }
    .notification-reply-parent p { margin: 0; }
    .notification-reply-parent :global(.notification-reply-retry) { height: 36px; justify-self: start; }
    .notification-reply-parent :global(.notification-post) { margin-inline-start: 0; }
    /* A chip keeps a 34px single row and grows when many avatars wrap, instead of overflowing its fixed height. */
    .notification-entry :global(.post-preview-reaction-chip) { min-height: 34px; box-sizing: border-box; max-width: 100%; min-width: 0; }
    .notification-entry :global(.post-preview-reaction-summary) { flex-shrink: 0; flex-wrap: nowrap; }
    .notification-entry :global(.post-preview-reaction-actors) { min-width: 0; }
    .notification-entry :global(.post-preview-reaction-count), .notification-repost-chip > .notification-kind-icon { flex-shrink: 0; white-space: nowrap; overflow-wrap: normal; }
    .notification-repost-chip { max-width: 100%; min-width: 0; font: inherit; }
    .notification-reposter { padding: 0; min-height: 0; border: 0; background: transparent; color: inherit; }
    button.notification-repost-chip > .post-preview-reaction-actors { flex-shrink: 0; }
    .notification-repost-name { min-width: 0; max-inline-size: 16ch; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .notification-actor { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
    .notification-reaction { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
    .notification-actor + .notification-reaction { margin-top: -2px; }
    .notification-reaction :global(.post-preview-reactions-panel) { padding: 0; min-width: 0; max-width: 100%; }
    .notification-reaction :global(.post-preview-reaction-symbol) { --icon-hover-color: rgb(249, 24, 128); --icon-selected-hover-color: rgb(249, 24, 128); }
    .notification-actor :global(.notification-avatar) {
        display: block;
        width: 100%;
        height: 100%;
        flex: 0 0 auto;
        border-radius: var(--radius);
        overflow: hidden;
    }
    .notification-actor :global(.notification-avatar-image) {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .notification-kind-icon { --icon-size: 22px; --svg: currentColor; --icon-hover-color: var(--svg); --icon-selected-hover-color: var(--svg); width: 22px; height: 22px; flex: 0 0 22px; }
    .notification-repost-icon { --svg: var(--accent-color); mask-image: url('/icons/repost.svg'); }
    .notification-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 8px; min-width: 0; }
    /* Level with the chip's first line, also when a zap comment makes the chip taller. */
    .notification-time { line-height: 34px; white-space: nowrap; font-size: 0.875rem; color: var(--text-muted); }
    /* New since the list was last opened: a dot on the corner of the first avatar of every row and grouped chip, with an edge in the color behind it. */
    .notification-new > :is(.notification-row, .notification-actor, .notification-reaction, .notification-zaps) :global(.post-preview-reaction-actors),
    .notification-new:not(:has(> .notification-row)) > :global(.notification-post > .post-history-related-card > .post-history-related-card-body > .post-history-related-author) { position: relative; }
    .notification-new > :is(.notification-row, .notification-actor, .notification-reaction, .notification-zaps) :global(.post-preview-reaction-actors::after),
    .notification-new:not(:has(> .notification-row)) > :global(.notification-post > .post-history-related-card > .post-history-related-card-body > .post-history-related-author::after) {
        content: '';
        position: absolute;
        inset-block-start: -4px;
        inset-inline-start: -4px;
        width: 8px;
        height: 8px;
        border: 2px solid var(--dialog-bg);
        border-radius: 50%;
        background: var(--theme);
        box-sizing: content-box;
    }
    /* The chip's own background, which lets the panel show through. */
    .notification-new > :is(.notification-row, .notification-actor, .notification-reaction, .notification-zaps) :global(.post-preview-reaction-actors::after) { border-color: color-mix(in srgb, var(--btn-bg) 60%, var(--dialog-bg)); }
    /* The avatar is 24px high and centered on the name's line. */
    .notification-new:not(:has(> .notification-row)) > :global(.notification-post > .post-history-related-card > .post-history-related-card-body > .post-history-related-author::after) { inset-block-start: calc(50% - 16px); }
    .notification-zaps { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
</style>
