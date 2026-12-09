<script lang="ts">
    import { onMount } from 'svelte';
    import { Tooltip } from 'bits-ui';
    import { Subject } from 'rxjs';
    import type { RxNostr } from 'rx-nostr';
    import { finalizeEvent, generateSecretKey, getPublicKey, nip19, type EventTemplate } from 'nostr-tools';
    import PostHistoryPreviewFooter from '../../components/PostHistoryPreviewFooter.svelte';
    import PostHistoryPostActions from '../../components/PostHistoryPostActions.svelte';
    import ZapDialog from '../../components/ZapDialog.svelte';
    import PostHistoryZapTotalButton from '../../components/PostHistoryZapTotalButton.svelte';
    import PostHistoryZapDetails from '../../components/PostHistoryZapDetails.svelte';
    import { buildPostHistoryZapReadModels } from '../../lib/postHistoryZapReadModel';
    import { setNip07Auth } from '../../stores/authStore.svelte';
    import { ZapService } from '../../lib/zap/zapService';
    import type { PostHistoryRecord } from '../../lib/storage/ehagakiDb';
    import type { NostrEvent } from '../../lib/types';

    const query = new URLSearchParams(location.search);
    const userKey = generateSecretKey(); const user = getPublicKey(userKey);
    const authorKey = generateSecretKey();
    const serviceKey = generateSecretKey(); const servicePubkey = getPublicKey(serviceKey);
    const lightningAddress = query.get('lud16') ?? 'alice@pay.example';
    // 21 sats on mainnet. The decoder reads only the amount part of the prefix.
    const invoice = `lnbc210n1${'p'.repeat(80)}`;

    const target = finalizeEvent({ kind: 1, content: 'Zap fixture', tags: [], created_at: 1_700_000_000 }, authorKey) as NostrEvent;
    const own = finalizeEvent({ kind: 1, content: 'Own fixture', tags: [], created_at: 1_700_000_001 }, userKey) as NostrEvent;
    function record(event: NostrEvent): PostHistoryRecord {
        return { id: event.id, eventId: event.id, pubkeyHex: event.pubkey, kind: event.kind, content: event.content, tags: event.tags,
            createdAt: event.created_at * 1000, postedAt: event.created_at * 1000, relayHints: ['wss://hint.example/'], acceptedRelays: [],
            media: [], rawEvent: event, updatedAt: 0, schemaVersion: 1 };
    }
    const posts = [record(target), record(own)];

    // Received zaps on the user's own post, signed by a service the user does not run.
    function receivedZap(amountSats: number, comment: string, createdAt: number): NostrEvent {
        const request = finalizeEvent({ kind: 9734, content: comment, created_at: createdAt - 1, tags: [
            ['relays', 'wss://hint.example/'], ['p', user], ['e', own.id], ['k', '1'], ['amount', String(amountSats * 1000)],
        ] }, generateSecretKey());
        return finalizeEvent({ kind: 9735, content: '', created_at: createdAt, tags: [
            ['p', user], ['e', own.id], ['P', request.pubkey], ['bolt11', `lnbc${amountSats}0n1${'p'.repeat(60)}`],
            ['description', JSON.stringify(request)],
        ] }, serviceKey) as NostrEvent;
    }
    const ownZaps = query.get('ownZaps') === '0' ? null : buildPostHistoryZapReadModels(
        [receivedZap(21, 'Thanks for the post', 1_700_000_100), receivedZap(1200, 'Big zap', 1_700_000_200)]
            .map((event) => ({ eventId: event.id, parentEventId: own.id, rawEvent: event }) as never),
        { recipientPubkey: user },
    ).get(own.id) ?? null;
    let ownZapsExpanded = $state(false);

    const receipts = new Subject<{ event: NostrEvent; from: string }>();
    const subscriptions: { filters: unknown[]; relays: unknown }[] = [];
    let activeSubscriptions = 0;
    const rxNostr = {
        use: (rxReq: { emit: (filters: unknown) => void }, options: { on?: unknown }) => {
            const entry = { filters: [] as unknown[], relays: options.on };
            subscriptions.push(entry);
            const emit = rxReq.emit.bind(rxReq);
            rxReq.emit = (filters: unknown) => { entry.filters.push(filters); emit(filters); };
            return {
                subscribe: (observer: { next: (packet: { event: NostrEvent; from: string }) => void }) => {
                    activeSubscriptions += 1;
                    const subscription = receipts.subscribe(observer);
                    return { unsubscribe: () => { activeSubscriptions -= 1; subscription.unsubscribe(); } };
                },
            };
        },
    } as unknown as RxNostr;

    let lastZapRequest: string | null = null;
    const zapRequests: string[] = [];
    let signs = 0;
    const service = new ZapService({
        getNip07Signer: () => ({ signEvent: async (template: EventTemplate) => { signs++; return finalizeEvent(template, userKey); } }),
        loadMetadataRaw: async () => JSON.stringify({ name: 'alice', lud16: lightningAddress }),
        lookupRecipientReadRelays: async () => ['wss://recipient-read.example/'],
        getOwnReadRelays: () => ['wss://own-read.example/'],
        fetch: async (url, init) => {
            const nostr = new URL(url).searchParams.get('nostr');
            if (nostr) { lastZapRequest = nostr; zapRequests.push(nostr); }
            return window.fetch(url, init);
        },
    });

    let zapTarget = $state.raw<NostrEvent | null>(null);
    let ready = $state(false);

    onMount(() => {
        // The app adds this class to its overlay scope as well; dialogs portal to body here.
        document.body.classList.add('ehagaki-app-root');
        window.nostr = { getPublicKey: async () => user, signEvent: async (template: EventTemplate) => finalizeEvent(template, userKey) } as typeof window.nostr;
        setNip07Auth(user, nip19.npubEncode(user), nip19.nprofileEncode({ pubkey: user }));
        ready = true;
        (window as unknown as { __ZAP__: unknown }).__ZAP__ = {
            servicePubkey,
            invoice,
            read: () => ({ signs, lastZapRequest, subscriptions, activeSubscriptions, open: zapTarget !== null }),
            emitReceipt: (options: { wrongSigner?: boolean; requestIndex?: number } = {}) => {
                const description = options.requestIndex === undefined ? lastZapRequest : zapRequests[options.requestIndex];
                if (!description) throw new Error('no zap request');
                const zapRequest = JSON.parse(description) as NostrEvent;
                const event = finalizeEvent({ kind: 9735, created_at: Math.floor(Date.now() / 1000), content: '', tags: [
                    ['p', target.pubkey], ['e', target.id], ['P', zapRequest.pubkey], ['bolt11', invoice], ['description', description],
                ] }, options.wrongSigner ? generateSecretKey() : serviceKey) as NostrEvent;
                receipts.next({ event, from: 'wss://own-read.example/' });
            },
        };
    });
</script>

{#snippet ownZapTotal(_post: PostHistoryRecord)}
    {#if ownZaps}
        <PostHistoryZapTotalButton totalMsat={ownZaps.totalMsat} count={ownZaps.count} expanded={ownZapsExpanded}
            onToggle={() => { ownZapsExpanded = !ownZapsExpanded; }} />
    {/if}
{/snippet}

<Tooltip.Provider>
    {#if ready}
        <main class="zap-harness ehagaki-app-root">
            {#each posts as post (post.id)}
                <article class="zap-harness-post" data-testid={post.pubkeyHex === user ? 'own-post' : 'other-post'}>
                    <p>{post.content}</p>
                    <PostHistoryPreviewFooter formattedDate="12:34">
                        {#snippet actions()}
                            <PostHistoryPostActions {post} onReplyPost={() => true} onQuotePost={() => undefined}
                                onReactionPost={() => true} onZapPost={(value) => { zapTarget = value.rawEvent as NostrEvent; }}
                                zapExtras={post.pubkeyHex === user && ownZaps ? ownZapTotal : undefined}>
                                {#snippet replyExtras()}<button type="button" class="post-preview-replies-badge-button">9</button>{/snippet}
                                {#snippet reactionExtras()}<button type="button" class="post-preview-reactions-button">99</button>{/snippet}
                            </PostHistoryPostActions>
                        {/snippet}
                        {#snippet trailing()}<button type="button" class="zap-harness-menu" aria-label="menu">…</button>{/snippet}
                    </PostHistoryPreviewFooter>
                    {#if post.pubkeyHex === user && ownZaps && ownZapsExpanded}
                        <PostHistoryZapDetails readModel={ownZaps} />
                    {/if}
                </article>
            {/each}
        </main>
        {#if zapTarget}
            {#key zapTarget}
                <ZapDialog open={true} target={zapTarget} relayHints={['wss://hint.example/']} rxNostr={query.get('noRelay') === '1' ? undefined : rxNostr} {service}
                    onOpenChange={(open) => { if (!open) zapTarget = null; }} />
            {/key}
        {/if}
    {/if}
</Tooltip.Provider>

<style>
    .zap-harness { display: flex; flex-direction: column; gap: 12px; padding: 8px; }
    .zap-harness-post { border: 1px solid var(--border-hr); border-radius: 8px; padding: 8px 0; }
    .zap-harness-post p { margin: 0 1rem 8px; }
    .zap-harness-menu { width: 36px; }
</style>
