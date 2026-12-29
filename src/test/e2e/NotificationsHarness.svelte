<script lang="ts">
    import { onMount } from 'svelte';
    import { finalizeEvent, generateSecretKey, getPublicKey, matchFilter, nip19 } from 'nostr-tools';
    import { Observable, Subject } from 'rxjs';
    import { liveQuery } from 'dexie';
    import type { RxNostr } from 'rx-nostr';
    import FooterComponent from '../../components/FooterComponent.svelte';
    import ComposerTargetDialog from '../../components/ComposerTargetDialog.svelte';
    import { buildPostHistoryNevent } from '../../lib/postHistoryNevent';
    import NotificationDialog from '../../components/NotificationDialog.svelte';
    import { notificationRepository } from '../../lib/storage/notificationRepository';
    import { postHistoryVisibleRangeChildInteractionRepairService as relatedRepair } from '../../lib/postHistoryVisibleRangeChildInteractionRepairService';
    import { postHistoryChildInteractionsRepository } from '../../lib/storage/postHistoryChildInteractionsRepository';
    import { EventRepository } from '../../lib/storage/eventRepository';
    import { profilesRepository } from '../../lib/storage/profilesRepository';
    import { ehagakiDb } from '../../lib/storage/ehagakiDb';
    import { profileMetadataCacheInternals } from '../../lib/profileMetadataCache.svelte';
    import { notificationInboxPreview } from '../../lib/notificationInboxPreview';
    import { useNotifications } from '../../lib/hooks/useNotifications.svelte';
    import { usePostHistoryInboundInteractionsRealtime } from '../../lib/hooks/usePostHistoryInboundInteractionsRealtime.svelte';
    import { profileLoadedStore } from '../../stores/profileStore.svelte';
    import { footerSettingShortcutsStore } from '../../stores/footerSettingShortcutsStore.svelte';
    import type { NostrEvent } from '../../lib/types';
    import { configureAppRuntimeEnvironment } from '../../lib/appRuntimeEnvironment';

    const relatedActivity = { childReads: 0, repairs: 0 };
    const readChildren = postHistoryChildInteractionsRepository.getChildInteractionsForParents.bind(postHistoryChildInteractionsRepository);
    postHistoryChildInteractionsRepository.getChildInteractionsForParents = (...args) => { relatedActivity.childReads++; return readChildren(...args); };
    const repairChildren = relatedRepair.repairVisibleRangeChildInteractions.bind(relatedRepair);
    relatedRepair.repairVisibleRangeChildInteractions = (...args) => { relatedActivity.repairs++; return repairChildren(...args); };
    const repairReactions = relatedRepair.repairRelatedCardReactions.bind(relatedRepair);
    relatedRepair.repairRelatedCardReactions = (...args) => { relatedActivity.repairs++; return repairReactions(...args); };
    // These modes cover the dialog's own read, so the page kept in memory is turned off.
    if (new URLSearchParams(location.search).has('opening')) notificationInboxPreview.watch = () => () => {};
    // Holds the shared events store as post history does, so that every later read has to wait.
    let releaseEvents = () => {};
    async function holdEvents() {
        let held = true;
        releaseEvents = () => { held = false; };
        await new Promise<void>((resolve, reject) => {
            void ehagakiDb.transaction('rw', ehagakiDb.events, async () => {
                await ehagakiDb.events.count();
                resolve();
                while (held) await ehagakiDb.events.count();
            }).catch(reject);
        });
    }
    let releaseInitialList = () => {};
    const listGate = new Promise<void>(resolve => releaseInitialList = resolve);
    const listMethod = notificationRepository.list.bind(notificationRepository);
    const openingMode = new URLSearchParams(location.search).get('opening');
    let localListUnavailable = openingMode === 'fail';
    let staleReload = false;
    let busyWrites = 0, firstReadFailed = false;
    if (openingMode) notificationRepository.list = async (...args) => {
        if (openingMode === 'delay') await listGate;
        // The first read fails; the automatic retry stays pending until released.
        if (openingMode === 'slow-retry') {
            if (!firstReadFailed) { firstReadFailed = true; throw new Error('Fixture local read failure'); }
            await listGate;
        }
        if (localListUnavailable) throw new Error('Fixture local read failure');
        if (openingMode === 'empty') return [];
        const rows = await listMethod(...args);
        // A write that lands during every read, as background history sync can do.
        // The timer leaves the liveQuery scope, where writes are not allowed.
        if (openingMode === 'busy') await new Promise<void>(resolve => setTimeout(() => void notificationRepository
            .upsert(owner, [{ event: sign(`Background write ${++busyWrites}`) }]).then(resolve)));
        return rows;
    };
    const authorKey = generateSecretKey();
    // Fixtures are saved history: well before the first opening, so that it groups them.
    // Only live events are stamped with the current time.
    const now = Math.floor(Date.now() / 1000) - 600, relay = 'wss://fixture.example/';
    const config = { [relay]: { read: true, write: false } };
    // Persist public signed fixture events only, so reloads and a second tab
    // exercise the same account without storing any fixture signing keys.
    const savedFixture = localStorage.getItem('notificationPublicFixture');
    let originalDeletion: NostrEvent | undefined;
    const fixture = savedFixture ? JSON.parse(savedFixture) as { owner: string; original: NostrEvent; incoming: NostrEvent[] } : (() => {
        const ownerKey = generateSecretKey(), owner = getPublicKey(ownerKey);
        const original = finalizeEvent({ kind: 1, created_at: now - 10, tags: [], content: 'Original notification target' }, ownerKey);
        originalDeletion = finalizeEvent({ kind: 5, created_at: now, tags: [['e', original.id]], content: '' }, ownerKey);
        const sign = (content: string, tags: string[][], kind = 1) => finalizeEvent({ kind, content, tags, created_at: now }, authorKey);
        const incoming = [sign('A mention addressed to you', [['p', owner]]),
            sign('Quote notification text', [['p', owner], ['q', original.id, relay]]),
            sign('+', [['p', owner], ['e', original.id, relay]], 7), sign('', [['p', owner], ['e', original.id, relay]], 6)];
        const result = { owner, original, incoming };
        localStorage.setItem('notificationPublicFixture', JSON.stringify(result));
        return result;
    })();
    const { owner, original, incoming } = fixture;
    const relayTargets = new Map([[original.id, original]]);
    const quoteTarget = finalizeEvent({ kind: 1, content: 'Shared quote with independent author hints', tags: [], created_at: now - 1 }, authorKey);
    const wrongQuoteAuthor = getPublicKey(generateSecretKey());
    const sign = (content: string) => finalizeEvent({ kind: 1, content, tags: [['p', owner]], created_at: now + 1 }, authorKey);
    let open = $state(false), ready = $state(false), applied = $state('');
    let targetOpen = $state(false), targetInput = $state('');
    let trigger = $state<HTMLElement | null>(null);
    let dialogRef = $state<{ requestClose(restoreFocus?: boolean): boolean } | null>(null);
    let liveSequence = 0;
    const liveReceivers = new Set<(event: NostrEvent) => void>();
    const performanceTargets = new Map<string, NostrEvent>();
    let holdTargets = false;
    const heldTargets = new Set<() => void>();
    let holdDeletion = new URLSearchParams(location.search).has('hold-deletion');
    let deliveredDeletion: NostrEvent | undefined;
    const heldDeletions = new Set<() => void>();
    type FixtureFilter = { kinds?: number[]; ids?: string[]; since?: number; until?: number; '#p'?: string[]; '#e'?: string[] };
    const requests: FixtureFilter[][] = [];
    const messages = new Subject();
    let notificationPage: NostrEvent[] | null = null;
    let notificationFetchFails = new URLSearchParams(location.search).has('sync-fail');
    const runtime = { createAllMessageObservable: () => messages,
        use: (req: { rxReqId: string; strategy?: string; getReqPacketObservable: () => Observable<{ filters: FixtureFilter[] }> }) => new Observable(observer => {
        const ownedDeliveries = new Set<() => void>();
        const ownedDeletions = new Set<() => void>();
        let currentFilters: FixtureFilter[] = [];
        let requestIndex = 0;
        const receive = (event: NostrEvent) => { if (currentFilters.some(filter => matchFilter(filter, event))) observer.next({ event, from: relay }); };
        if (req.strategy === 'forward') liveReceivers.add(receive);
        const subscription = req.getReqPacketObservable().subscribe(({ filters }) => {
            currentFilters = filters;
            requests.push(filters);
            const subId = `${req.rxReqId}:${requestIndex++}`;
            const deliver = () => {
                if (notificationFetchFails && req.strategy !== 'forward' && filters.some(filter => filter.kinds?.includes(16))) {
                    observer.error('Fixture notification fetch failure');
                    return;
                }
                if (notificationPage && req.strategy !== 'forward' && filters.some(filter => filter.kinds?.includes(16))) {
                    const events = notificationPage;
                    notificationPage = null;
                    for (const event of events) if (filters.some(filter => matchFilter(filter, event))) observer.next({ event, from: relay });
                }
                if (!new URLSearchParams(location.search).has('missing')) for (const target of relayTargets.values()) {
                    if (filters.some(filter => filter.ids?.includes(target.id))) observer.next({ event: target, from: relay });
                }
                for (const target of performanceTargets.values()) if (filters.some(filter => filter.ids?.includes(target.id))) observer.next({ event: target, from: relay });
                if (deliveredDeletion) receive(deliveredDeletion);
                if (req.strategy !== 'forward') {
                    messages.next({ type: 'EOSE', from: relay, subId, message: ['EOSE', subId] });
                    observer.complete();
                }
            };
            if (holdDeletion && filters.some(filter => filter.kinds?.includes(5) && filter['#e']?.includes(original.id))) {
                heldDeletions.add(deliver);
                ownedDeletions.add(deliver);
            } else if (holdTargets && filters.some(filter => filter.ids?.some(id => performanceTargets.has(id)))) { heldTargets.add(deliver); ownedDeliveries.add(deliver); }
            else queueMicrotask(deliver);
        });
        return () => {
            subscription.unsubscribe();
            liveReceivers.delete(receive);
            ownedDeliveries.forEach(deliver => heldTargets.delete(deliver));
            ownedDeletions.forEach(deliver => heldDeletions.delete(deliver));
        };
    }) } as unknown as RxNostr;
    if (new URLSearchParams(location.search).has('container')) configureAppRuntimeEnvironment({ layoutMode: 'container' });
    useNotifications({ getEnabled: () => footerSettingShortcutsStore.notificationsEnabled, getOwner: () => ready ? owner : null, getRxNostr: () => runtime, getRelayConfig: () => config });
    usePostHistoryInboundInteractionsRealtime({ getIsAuthenticated: () => ready, getPubkeyHex: () => owner,
        getRxNostr: () => runtime, getRelayConfig: () => config, getNotificationsEnabled: () => footerSettingShortcutsStore.notificationsEnabled });
    $effect(() => { if (!footerSettingShortcutsStore.notificationsEnabled) open = false; });
    onMount(() => {
        document.body.classList.add('ehagaki-app-root');
        profileLoadedStore.set(true);
        document.documentElement.classList.add('light');
        if (!savedFixture) footerSettingShortcutsStore.set({ left: 'image-quality', right: 'notifications' });
        void profilesRepository.put(incoming[0]!.pubkey, {
            name: 'Fixture sender', displayName: 'Fixture sender',
            picture: 'https://profiles.example/large-avatar.png', npub: '', nprofile: '',
        }).then(() => notificationRepository.upsert(owner, incoming.map(event => ({ event, relayUrls: [relay] }))))
            .then(() => ready = true);
        Reflect.set(window, '__NOTIFICATIONS__', {
            requireStaleReload: () => { staleReload = true; },
            releaseInitialList, holdEvents, releaseEvents: () => releaseEvents(),
            previewTargets: () => notificationInboxPreview.get(owner)?.targets.size ?? 0,
            previewKnowsReadHistory: () => notificationInboxPreview.get(owner)?.oldestReadAt != null,
            releaseTargets: () => { holdTargets = false; heldTargets.forEach(deliver => deliver()); heldTargets.clear(); },
            heldDeletionCount: () => heldDeletions.size,
            releaseDeletion: () => {
                deliveredDeletion = originalDeletion;
                holdDeletion = false;
                heldDeletions.forEach(deliver => deliver());
                heldDeletions.clear();
            },
            performanceActivity: () => ({ held: heldTargets.size,
                targetRequests: requests.flatMap(filters => filters.flatMap(filter => filter.ids ?? [])).filter(id => performanceTargets.has(id)),
                targetIds: [...performanceTargets.keys()] }),
            seedPerformance: async (cached = true, mixed = false) => {
                holdTargets = !cached;
                const events: NostrEvent[] = [];
                const rows = [];
                for (let index = 0; index < 120; index++) {
                    const target = finalizeEvent({ kind: 1, content: `Performance target ${index}\n` + 'Long line\n'.repeat(24) + Array.from({ length: 8 }, (_, n) => `https://profiles.example/perf-${index}-${n}.png`).join('\n'), tags: [], created_at: now - 300 - index }, authorKey);
                    performanceTargets.set(target.id, target);
                    if (cached || (mixed && index === 8)) await new EventRepository(ehagakiDb).save(target, [relay], () => true);
                    const kind = index % 3 === 0 ? 1 : index % 3 === 1 ? 7 : 6;
                    const tags = [['p', owner], ['p', target.pubkey], [kind === 1 ? 'q' : 'e', target.id, relay]];
                    const event = finalizeEvent({ kind, content: kind === 1 ? `Performance quote ${index}` : kind === 7 ? '+' : '', tags, created_at: now - index }, authorKey);
                    events.push(event); rows.push({ event, relayUrls: [relay] });
                }
                await ehagakiDb.notifications.clear();
                await notificationRepository.upsert(owner, rows);
                return events.map(event => event.id);
            },
            recoverLocalList: () => { localListUnavailable = false; },
            setNotificationFetchFailure: (value: boolean) => { notificationFetchFails = value; },
            notificationRequests: () => requests.flat().filter(filter => filter.kinds?.includes(16) && filter.until != null),
            saturateNextNotificationFetch: () => {
                notificationPage = Array.from({ length: 100 }, (_, index) => finalizeEvent({ kind: 1,
                    content: `Saturated notification ${index}`, tags: [['p', owner]], created_at: Math.floor(Date.now() / 1000) - index }, authorKey));
                return notificationPage.at(-1)!.created_at;
            },
            liveSubscriptions: () => liveReceivers.size,
            addLive: async (count = 1, reaction = false) => {
                const events = Array.from({ length: count }, () => finalizeEvent({ kind: reaction ? 7 : 1,
                    content: reaction ? '+' : `Live notification ${++liveSequence}`,
                    tags: reaction ? [['p', owner], ['e', original.id, relay]] : [['p', owner]], created_at: Math.floor(Date.now() / 1000) + ++liveSequence }, authorKey));
                // Wait for real inbound persistence, not an arbitrary UI delay. The
                // browser assertion separately waits for the dialog's DB observer.
                const committed = new Promise<void>((resolve, reject) => {
                    const subscription = liveQuery(() => ehagakiDb.notifications.bulkGet(events.map(event => `${owner}:${event.id}`)))
                        .subscribe({ next: rows => { if (rows.every(Boolean)) { subscription.unsubscribe(); resolve(); } },
                            error: error => { subscription.unsubscribe(); reject(error); } });
                });
                events.forEach(event => liveReceivers.forEach(receive => receive(event)));
                await committed;
                return events.map(event => event.id);
            },
            setActorName: async (name: string) => { await profilesRepository.put(incoming[0]!.pubkey, {
                name, displayName: name, picture: 'https://profiles.example/large-avatar.png', npub: '', nprofile: '',
            });
                // Written behind the in-memory profiles, which are already warm by now.
                profileMetadataCacheInternals.resetForTests(); },
            seedInteractions: async () => {
                const child = finalizeEvent({ kind: 1, content: 'Shared footer child reply', tags: [['p', original.pubkey], ['e', original.id, relay, 'reply']], created_at: now + 9 }, authorKey);
                const reaction = finalizeEvent({ kind: 7, content: ':fixture:', tags: [['p', original.pubkey], ['e', original.id], ['k', '1'], ['emoji', 'fixture', 'https://profiles.example/large-avatar.png']], created_at: now + 10 }, authorKey);
                await postHistoryChildInteractionsRepository.upsertChildInteractions({ parentEventId: original.id, events: [child, reaction].map(event => ({ event, relayUrls: [relay] })),
                    reactionTarget: { eventId: original.id, targetAuthorPubkey: original.pubkey, targetKind: 1 }, fetchedAt: Date.now() });
            },
            addOlder: async (count: number, reset = false) => {
                if (reset) await ehagakiDb.notifications.clear();
                return notificationRepository.upsert(owner, Array.from({ length: count }, (_, index) => ({
                event: finalizeEvent({ kind: 1, content: `Older notification ${index}`, tags: [['p', owner]], created_at: now - index - 100 }, authorKey),
                })));
            },
            add: async () => notificationRepository.upsert(owner, [{ event: sign('New incoming notification') }]),
            addReply: async () => notificationRepository.upsert(owner, [{ event: finalizeEvent({ kind: 1, content: 'Reply notification text', tags: [['p', owner], ['e', original.id, relay, 'reply']], created_at: now + 1 }, authorKey) }]),
            addReplyWithParent: async (missing = false) => {
                const parent = finalizeEvent({ kind: 1, content: 'Direct reply parent', tags: [], created_at: now - 1 }, authorKey);
                if (!missing) await new EventRepository(ehagakiDb).save(parent, [relay], () => true);
                const reply = finalizeEvent({ kind: 1, content: 'Nested reply notification',
                    tags: [['p', owner], ['e', original.id, relay, 'root'], ['e', parent.id, relay, 'reply', parent.pubkey]], created_at: now + 1 }, authorKey);
                await notificationRepository.upsert(owner, [{ event: reply, relayUrls: [relay] }]);
                return parent.id;
            },
            addRepost: async () => {
                const key = generateSecretKey(), pubkey = getPublicKey(key);
                await profilesRepository.put(pubkey, { name: 'Second reposter', displayName: 'Second reposter', picture: 'https://profiles.example/second-reposter.png', npub: '', nprofile: '' });
                await notificationRepository.upsert(owner, [{ event: finalizeEvent({ kind: 6, content: '', tags: [['p', owner], ['e', original.id, relay]], created_at: now + 8 }, key) }]);
            },
            addReaction: async () => notificationRepository.upsert(owner, [{ event: finalizeEvent({ kind: 7,
                content: ':demo:', tags: [['p', owner], ['e', original.id], ['k', '1'], ['emoji', 'demo', 'https://profiles.example/large-avatar.png']],
                created_at: now + 2 }, authorKey) }]),
            addGroupedReaction: async () => notificationRepository.upsert(owner, [{ event: finalizeEvent({ kind: 7,
                content: '+', tags: [['p', owner], ['e', original.id]], created_at: now + 3 }, authorKey) }]),
            addManyActors: async (count: number) => notificationRepository.upsert(owner, Array.from({ length: count }, (_, index) => [
                { event: finalizeEvent({ kind: 7, content: '+', tags: [['p', owner], ['e', original.id]], created_at: now + 20 + index }, generateSecretKey()) },
                { event: finalizeEvent({ kind: 6, content: '', tags: [['p', owner], ['e', original.id, relay]], created_at: now + 20 + index }, generateSecretKey()) },
            ]).flat()),
            addZaps: async (longComments = false) => {
                const zapService = generateSecretKey();
                const receipt = (amountSats: number, comment: string, createdAt: number) => {
                    const request = finalizeEvent({ kind: 9734, content: comment, created_at: createdAt - 1, tags: [
                        ['relays', relay], ['p', owner], ['e', original.id], ['k', '1'], ['amount', String(amountSats * 1000)],
                    ] }, generateSecretKey());
                    return finalizeEvent({ kind: 9735, content: '', created_at: createdAt, tags: [
                        ['p', owner], ['e', original.id], ['P', request.pubkey], ['bolt11', `lnbc${amountSats}0n1${'p'.repeat(60)}`],
                        ['description', JSON.stringify(request)],
                    ] }, zapService);
                };
                await notificationRepository.upsert(owner, [receipt(21, longComments ? `Zap comment one ${'とても長いコメント'.repeat(12)}` : 'Zap comment one', now + 30),
                    receipt(1000, longComments ? `Zap comment two ${'longcommentwithoutspaces'.repeat(6)}` : 'Zap comment two', now + 31)]
                    .map(event => ({ event, relayUrls: [relay] })));
            },
            addProfileZap: async () => {
                const request = finalizeEvent({ kind: 9734, content: 'Profile zap comment', created_at: now + 34, tags: [
                    ['relays', relay], ['p', owner], ['amount', '5000'],
                ] }, generateSecretKey());
                const receipt = finalizeEvent({ kind: 9735, content: '', created_at: now + 35, tags: [
                    ['p', owner], ['P', request.pubkey], ['bolt11', `lnbc50n1${'p'.repeat(60)}`], ['description', JSON.stringify(request)],
                ] }, generateSecretKey());
                await notificationRepository.upsert(owner, [{ event: receipt, relayUrls: [relay] }]);
            },
            addQuotedZap: async () => {
                const zapServiceKey = generateSecretKey(), zapServicePubkey = getPublicKey(zapServiceKey);
                const zapSenderKey = generateSecretKey(), zapSenderPubkey = getPublicKey(zapSenderKey);
                const zapRecipientPubkey = getPublicKey(generateSecretKey());
                await profilesRepository.put(zapServicePubkey, {
                    name: 'Alby Zapper', displayName: 'Alby Zapper',
                    picture: 'https://profiles.example/large-avatar.png', npub: nip19.npubEncode(zapServicePubkey), nprofile: '',
                });
                await profilesRepository.put(zapSenderPubkey, {
                    name: 'Zap Sender', displayName: 'Zap Sender',
                    picture: 'https://profiles.example/second-reposter.png', npub: nip19.npubEncode(zapSenderPubkey), nprofile: '',
                });
                await profilesRepository.put(zapRecipientPubkey, {
                    name: 'Zap Recipient', displayName: 'Zap Recipient',
                    picture: '', npub: nip19.npubEncode(zapRecipientPubkey), nprofile: '',
                });
                const request = finalizeEvent({
                    kind: 9734,
                    content: 'Nice zap comment!',
                    created_at: now + 39,
                    tags: [['relays', relay], ['p', zapRecipientPubkey], ['e', original.id], ['k', '1'], ['amount', '21000']],
                }, zapSenderKey);
                const receiptEvent = finalizeEvent({
                    kind: 9735,
                    content: 'UNTRUSTED SERVICE TEXT',
                    created_at: now + 40,
                    tags: [
                        ['p', zapRecipientPubkey],
                        ['e', original.id],
                        ['P', zapSenderPubkey],
                        ['bolt11', `lnbc210n1${'p'.repeat(60)}`],
                        ['description', JSON.stringify(request)],
                    ],
                }, zapServiceKey);
                relayTargets.set(receiptEvent.id, receiptEvent);
                const quoteUri = `nostr:${nip19.neventEncode({ id: receiptEvent.id, relays: [relay], author: zapServicePubkey })}`;
                const quotingPost = finalizeEvent({
                    kind: 1,
                    content: `QUOTED-ZAP-HOST\n${quoteUri}`,
                    created_at: now + 41,
                    tags: [['p', owner], ['q', receiptEvent.id, relay, zapServicePubkey]],
                }, authorKey);
                await notificationRepository.upsert(owner, [{ event: quotingPost, relayUrls: [relay] }]);
                return { receiptId: receiptEvent.id, quotingPostId: quotingPost.id };
            },
            addMismatchedReaction: async () => notificationRepository.upsert(owner, [{ event: finalizeEvent({ kind: 7,
                content: '-', tags: [['p', owner], ['e', original.id], ['k', '42']], created_at: now + 4 }, authorKey) }]),
            addConflictingReposts: async () => {
                const target = finalizeEvent({ kind: 1, content: 'Cold-cache valid repost target', tags: [], created_at: now - 1 }, authorKey);
                relayTargets.set(target.id, target);
                const tags = [['p', owner], ['p', target.pubkey], ['e', target.id, relay]];
                const valid = finalizeEvent({ kind: 6, content: '', tags, created_at: now + 10 }, generateSecretKey());
                const invalid = finalizeEvent({ kind: 16, content: '', tags, created_at: now + 11 }, generateSecretKey());
                await notificationRepository.upsert(owner, [invalid, valid].map(event => ({ event, relayUrls: [relay] })));
                return { targetId: target.id, validId: valid.id, invalidId: invalid.id };
            },
            addNestedQuotes: async () => {
                const sign = (content: string, tags: string[][], createdAt: number, kind = 1) =>
                    finalizeEvent({ kind, content, tags, created_at: createdAt }, authorKey);
                const level3 = sign('NESTED-THIRD-LEVEL', [], now - 5);
                const level2 = sign(`NESTED-SECOND-LEVEL nostr:${nip19.noteEncode(level3.id)}`,
                    [['q', level3.id, relay, level3.pubkey]], now - 4);
                const level1 = sign(`NESTED-FIRST-LEVEL nostr:${nip19.noteEncode(level2.id)}`,
                    [['q', level2.id, relay, level2.pubkey]], now - 3);
                const reposted = sign('NESTED-REPOST-TARGET', [['q', level1.id, relay, level1.pubkey]], now - 2);
                for (const event of [level1, level2, level3, reposted]) relayTargets.set(event.id, event);
                const quote = sign('NESTED-QUOTE-NOTIFICATION', [['p', owner], ['q', level1.id, relay, level1.pubkey]], now + 13);
                const repost = finalizeEvent({ kind: 6, content: '', created_at: now + 14,
                    tags: [['p', owner], ['p', reposted.pubkey], ['e', reposted.id, relay]] }, generateSecretKey());
                await notificationRepository.upsert(owner, [quote, repost].map(event => ({ event, relayUrls: [relay] })));
                return { level3Id: level3.id };
            },
            addConflictingQuotes: async (includeInvalid = true) => {
                relayTargets.set(quoteTarget.id, quoteTarget);
                const valid = finalizeEvent({ kind: 1, content: 'Quote with a valid author hint',
                    tags: [['p', owner], ['q', quoteTarget.id, relay, quoteTarget.pubkey]], created_at: now + 11 }, authorKey);
                const invalid = finalizeEvent({ kind: 1, content: 'Quote with an invalid author hint',
                    tags: [['p', owner], ['q', quoteTarget.id, relay, wrongQuoteAuthor]], created_at: now + 12 }, authorKey);
                await notificationRepository.upsert(owner, (includeInvalid ? [invalid, valid] : [valid]).map(event => ({ event, relayUrls: [relay] })));
                return quoteTarget.id;
            },
            addLongPosts: async () => {
                const lines = Array.from({ length: 24 }, (_, index) => `Long line ${index + 1}`).join('\n');
                const target = finalizeEvent({ kind: 30023, content: `LONG-ARTICLE-START\n${lines}\nLONG-ARTICLE-END`, tags: [], created_at: now }, authorKey);
                const mention = finalizeEvent({ kind: 1, content: `LONG-NOTE-START\n${lines}\nLONG-NOTE-END`, tags: [['p', owner]], created_at: now + 5 }, authorKey);
                const warning = finalizeEvent({ kind: 1, content: `LONG-CW-START\n${lines}\nLONG-CW-END`, tags: [['p', owner], ['content-warning']], created_at: now + 6 }, authorKey);
                const reaction = finalizeEvent({ kind: 7, content: '+', tags: [['p', owner], ['p', target.pubkey], ['e', target.id], ['k', '30023']], created_at: now + 7 }, generateSecretKey());
                await new EventRepository(ehagakiDb).save(target, [relay], () => true);
                await notificationRepository.upsert(owner, [mention, warning, reaction].map(event => ({ event, relayUrls: [relay] })));
            },
            addImagePosts: async () => {
                const images = (prefix: string, count: number) => Array.from({ length: count }, (_, index) => `https://profiles.example/${prefix}-${index}.png`).join('\n');
                const target = finalizeEvent({ kind: 30023, content: `MANY-ARTICLE-IMAGES\n${images('article', 8)}`, tags: [], created_at: now }, authorKey);
                const mention = finalizeEvent({ kind: 1, content: `MANY-NOTE-IMAGES\n${images('note', 5)}`, tags: [['p', owner]], created_at: now + 5 }, authorKey);
                const reaction = finalizeEvent({ kind: 7, content: '+', tags: [['p', owner], ['p', target.pubkey], ['e', target.id], ['k', '30023']], created_at: now + 6 }, generateSecretKey());
                await new EventRepository(ehagakiDb).save(target, [relay], () => true);
                await notificationRepository.upsert(owner, [mention, reaction].map(event => ({ event, relayUrls: [relay] })));
            },
            unread: () => notificationRepository.hasUnread(owner),
            replay: () => notificationRepository.upsert(owner, incoming.map(event => ({ event }))),
            setShortcuts: (value: unknown) => footerSettingShortcutsStore.set(value),
            requests: () => requests,
            sourceEvents: async () => (await notificationRepository.list(owner, 100)).map(({ event }) => ({ id: event.id, pubkey: event.pubkey, kind: event.kind })),
            relatedActivity: () => ({ ...relatedActivity }),
            cachedChildCount: () => ehagakiDb.postHistoryChildInteractions.count(),
            storage: async () => ({ event: await ehagakiDb.events.get(original.id), notifications: await ehagakiDb.notifications.toArray() }),
            count: () => ehagakiDb.notifications.where('ownerPubkeyHex').equals(owner).count(),
        });
    });
</script>
<div class="ehagaki-app-root">
    <p data-testid="applied">{applied}</p>
    {#if ready}
        <FooterComponent isAuthenticated={true} isAuthInitialized={true} isSwitchingAccount={false} swNeedRefresh={false}
            onToggleLogin={() => {}} onTogglePostHistory={() => {}} onToggleSettings={() => {}} onToggleProfile={() => {}}
            notificationOpen={open}
            onToggleNotification={(next, element) => { if (!next) { dialogRef?.requestClose(); return; } trigger = element; open = true; }} />
        {#if open}
            <NotificationDialog bind:this={dialogRef} show={true} isStaleAssetReloadRequired={() => staleReload} pubkeyHex={owner} rxNostr={runtime} relayConfig={config} returnFocus={trigger}
                readOnly={new URLSearchParams(location.search).has('read-only')}
                onOpenTarget={post => { targetInput = buildPostHistoryNevent(post, []); targetOpen = true; }}
                onClose={() => open = false} onReplyPost={async post => { applied = `reply:${post.content}`; return true; }}
                onQuotePost={post => { applied = `quote:${post.content}`; return true; }}
                onReactionPost={async post => { applied = `reaction:${post.content}`; return true; }} />
        {/if}
        {#if targetOpen}
            <ComposerTargetDialog show={true} initialInput={targetInput} rxNostr={runtime} relayConfig={config} pubkeyHex={owner}
                onClose={() => targetOpen = false} onApply={() => true} />
        {/if}
    {/if}
</div>
