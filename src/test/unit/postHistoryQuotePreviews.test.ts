import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/svelte';
import { tick } from 'svelte';
import { finalizeEvent, generateSecretKey, getPublicKey } from 'nostr-tools';
import type { RxNostr } from 'rx-nostr';
import QuotePreviewsHarness from './fixtures/QuotePreviewsHarness.svelte';
import { createPostHistoryRelatedTargetResolver } from '../../lib/postHistoryRelatedTargetResolver.svelte';
import { repostTargetToPost } from '../../lib/postRepostUtils';
import { createDeferred } from '../deferredTestUtils';
import type { NostrEvent, ProfileData } from '../../lib/types';

afterEach(cleanup);

function setup(holdFirst = false) {
    const target = finalizeEvent({ kind: 1, content: 'independent quote target', tags: [], created_at: 1 }, generateSecretKey());
    const wrongAuthor = getPublicKey(generateSecretKey());
    const posts = [wrongAuthor, target.pubkey].map((author, index) => repostTargetToPost(finalizeEvent({ kind: 1,
        content: `quote ${index}`, tags: [['q', target.id, '', author]], created_at: 3 - index }, generateSecretKey())));
    const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
    const cancel = vi.fn();
    const fetchEventById = vi.fn((_runtime: RxNostr, params: { authorHint?: string | null }) => ({ cancel,
        promise: holdFirst && params.authorHint === wrongAuthor ? deferred.promise
            : Promise.resolve({ event: params.authorHint === target.pubkey ? target : null, relayUrl: null }),
    }));
    const runtime = {} as RxNostr;
    const resolver = createPostHistoryRelatedTargetResolver({ getShow: () => true, getRxNostr: () => runtime,
        getRelayConfig: () => null, requireFullVerification: true,
        postHistoryRepositoryImpl: { getByEventId: async () => null }, contextFetchService: { fetchEventById },
        deletionRequestsRepositoryImpl: { getDeletedTargets: async () => new Map(), upsertValidDeletionRequests: vi.fn() },
        deletionFetchService: { fetchDeletionRequests: () => ({ promise: Promise.resolve({ status: 'success' as const,
            events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() }) },
        profileSyncCoordinator: { ensureProfile: vi.fn(), subscribe: () => () => undefined, reset: vi.fn(), dispose: vi.fn() },
    });
    return { target, wrongAuthor, posts, deferred, cancel, fetchEventById, runtime, resolver };
}

it('tries the correct source author after the newer quote cannot locate the target', async () => {
    const fixture = setup();
    const { resolver, posts, runtime, target, wrongAuthor, fetchEventById } = fixture;
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        await vi.waitFor(() => expect(within(screen.getByTestId(posts[1].eventId)).getByText('resolved')).toBeTruthy());
        expect(within(screen.getByTestId(posts[0].eventId)).getByText('error')).toBeTruthy();
        expect(fetchEventById.mock.calls.map(([, params]) => params.authorHint)).toEqual([wrongAuthor, target.pubkey]);
        expect(resolver.getTargetSnapshot(target.id)).toMatchObject({ status: 'resolved', event: target });
    } finally { view.unmount(); resolver.reset(); }
});

it('stops alternate-author lookup after the quote scope closes', async () => {
    const fixture = setup(true);
    const { resolver, posts, runtime, deferred, cancel, fetchEventById } = fixture;
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        await vi.waitFor(() => expect(fetchEventById).toHaveBeenCalledOnce());
        await view.rerender({ show: false });
        await vi.waitFor(() => expect(cancel).toHaveBeenCalledOnce());
        deferred.resolve({ event: null, relayUrl: null });
        await tick();
        expect(fetchEventById).toHaveBeenCalledOnce();
    } finally { view.unmount(); resolver.reset(); }
});

function setupChain() {
    const keys = Array.from({ length: 4 }, () => generateSecretKey());
    const level3 = finalizeEvent({ kind: 1, content: 'third level', tags: [], created_at: 1 }, keys[3]);
    const level2 = finalizeEvent({ kind: 1, content: 'quote of a quote',
        tags: [['q', level3.id, 'wss://level3.example.com', level3.pubkey]], created_at: 2 }, keys[2]);
    const level1 = finalizeEvent({ kind: 1, content: 'first quote',
        tags: [['q', level2.id, 'wss://level2.example.com', level2.pubkey]], created_at: 3 }, keys[1]);
    const source = finalizeEvent({ kind: 1, content: 'source',
        tags: [['q', level1.id, '', level1.pubkey]], created_at: 4 }, keys[0]);
    const events = new Map([level1, level2, level3].map(event => [event.id, event]));
    const fetchEventById = vi.fn((_runtime: RxNostr, params: { eventId: string }) => ({ cancel: vi.fn(),
        promise: Promise.resolve({ event: events.get(params.eventId) ?? null, relayUrl: null }) }));
    const save = vi.fn(async () => undefined);
    const runtime = {} as RxNostr;
    const resolver = createPostHistoryRelatedTargetResolver({ getShow: () => true, getRxNostr: () => runtime,
        getRelayConfig: () => null, requireFullVerification: true,
        postHistoryRepositoryImpl: { getByEventId: async () => null }, contextFetchService: { fetchEventById },
        eventRepositoryImpl: { get: async () => undefined, save, link: vi.fn(async () => undefined) } as never,
        deletionRequestsRepositoryImpl: { getDeletedTargets: async () => new Map(), upsertValidDeletionRequests: vi.fn() },
        deletionFetchService: { fetchDeletionRequests: () => ({ promise: Promise.resolve({ status: 'success' as const,
            events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() }) },
        profileSyncCoordinator: { ensureProfile: vi.fn(), subscribe: () => () => undefined, reset: vi.fn(), dispose: vi.fn() },
    });
    return { source, level1, level2, level3, fetchEventById, save, runtime, resolver };
}

it('shows a quote of a quote and never looks up a third level', async () => {
    const { source, level1, level2, level3, fetchEventById, save, runtime, resolver } = setupChain();
    const posts = [repostTargetToPost(source)];
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        const nested = await vi.waitFor(() => {
            const element = screen.getByTestId(`nested-${level1.id}`);
            expect(within(element).getByText('quote of a quote')).toBeTruthy();
            return element;
        });
        expect(within(nested).getByTestId('third-level-count').textContent).toBe('0');
        await tick();
        const fetched = fetchEventById.mock.calls.map(([, params]) => params.eventId);
        expect(fetched).toEqual([level1.id, level2.id]);
        expect(fetched).not.toContain(level3.id);
        // The quote of a quote is kept, linked to the quoted event that references it.
        await vi.waitFor(() => expect(save).toHaveBeenCalledWith(expect.objectContaining({ id: level2.id }), expect.any(Array), expect.any(Function), level1.id));
        const level2Request = fetchEventById.mock.calls.find(([, params]) => params.eventId === level2.id)?.[1] as
            { relayHints: string[]; authorHint: string | null } | undefined;
        expect(level2Request?.authorHint).toBe(level2.pubkey);
        expect(level2Request?.relayHints).toContain('wss://level2.example.com/');
    } finally { view.unmount(); resolver.reset(); }
});

it('treats source events such as repost targets as cards whose quotes are shown', async () => {
    const { source, level1, level2, runtime, resolver } = setupChain();
    const view = render(QuotePreviewsHarness, { resolver, posts: [], runtime,
        sourceEvents: [{ event: source, relayHints: [] }] });
    try {
        await vi.waitFor(() => expect(within(screen.getByTestId(source.id)).getByText('first quote')).toBeTruthy());
        await vi.waitFor(() => expect(within(screen.getByTestId(`nested-${level1.id}`)).getByText(level2.content)).toBeTruthy());
    } finally { view.unmount(); resolver.reset(); }
});

it('keeps a pending quote load when another source event arrives', async () => {
    const keys = Array.from({ length: 4 }, () => generateSecretKey());
    const [firstTarget, secondTarget] = [0, 1].map(index =>
        finalizeEvent({ kind: 1, content: `target ${index}`, tags: [], created_at: 1 }, keys[index]));
    const [firstSource, secondSource] = [firstTarget, secondTarget].map((target, index) =>
        finalizeEvent({ kind: 1, content: `source ${index}`, tags: [['q', target.id, '', target.pubkey]], created_at: 2 }, keys[index + 2]));
    const held = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
    const cancel = vi.fn();
    const fetchEventById = vi.fn((_runtime: RxNostr, params: { eventId: string }) => ({
        cancel: params.eventId === firstTarget.id ? cancel : vi.fn(),
        promise: params.eventId === firstTarget.id ? held.promise : Promise.resolve({ event: secondTarget, relayUrl: null }) }));
    const runtime = {} as RxNostr;
    const resolver = createPostHistoryRelatedTargetResolver({ getShow: () => true, getRxNostr: () => runtime,
        getRelayConfig: () => null, requireFullVerification: true,
        postHistoryRepositoryImpl: { getByEventId: async () => null }, contextFetchService: { fetchEventById },
        deletionRequestsRepositoryImpl: { getDeletedTargets: async () => new Map(), upsertValidDeletionRequests: vi.fn() },
        deletionFetchService: { fetchDeletionRequests: () => ({ promise: Promise.resolve({ status: 'success' as const,
            events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() }) },
        profileSyncCoordinator: { ensureProfile: vi.fn(), subscribe: () => () => undefined, reset: vi.fn(), dispose: vi.fn() },
    });
    const view = render(QuotePreviewsHarness, { resolver, posts: [], runtime,
        sourceEvents: [{ event: firstSource, relayHints: [] }] });
    try {
        await vi.waitFor(() => expect(fetchEventById).toHaveBeenCalledOnce());
        // A repost target or thread node resolving later adds a source; the first load stays.
        await view.rerender({ sourceEvents: [{ event: firstSource, relayHints: [] }, { event: secondSource, relayHints: [] }] });
        await vi.waitFor(() => expect(within(screen.getByTestId(secondSource.id)).getByText('target 1')).toBeTruthy());
        expect(cancel).not.toHaveBeenCalled();
        held.resolve({ event: firstTarget, relayUrl: null });
        await vi.waitFor(() => expect(within(screen.getByTestId(firstSource.id)).getByText('target 0')).toBeTruthy());
        expect(fetchEventById.mock.calls.filter(([, params]) => params.eventId === firstTarget.id)).toHaveLength(1);
    } finally { view.unmount(); resolver.reset(); }
});

function setupShared(profileListeners: Set<(pubkey: string, profile: ProfileData) => void>) {
    const target = finalizeEvent({ kind: 1, content: 'shared quote target', tags: [], created_at: 1 }, generateSecretKey());
    const quoting = [0, 1].map(index => repostTargetToPost(finalizeEvent({ kind: 1, content: `quote ${index}`,
        tags: [['q', target.id, '', target.pubkey]], created_at: 3 - index }, generateSecretKey())));
    const plain = repostTargetToPost(finalizeEvent({ kind: 1, content: 'no quote', tags: [], created_at: 4 }, generateSecretKey()));
    const fetchEventById = vi.fn((_runtime: RxNostr, params: { eventId: string }) => ({ cancel: vi.fn(),
        promise: Promise.resolve({ event: params.eventId === target.id ? target : null, relayUrl: null }) }));
    const runtime = {} as RxNostr;
    const resolver = createPostHistoryRelatedTargetResolver({ getShow: () => true, getRxNostr: () => runtime,
        getRelayConfig: () => null, requireFullVerification: true,
        postHistoryRepositoryImpl: { getByEventId: async () => null }, contextFetchService: { fetchEventById },
        deletionRequestsRepositoryImpl: { getDeletedTargets: async () => new Map(), upsertValidDeletionRequests: vi.fn() },
        deletionFetchService: { fetchDeletionRequests: () => ({ promise: Promise.resolve({ status: 'success' as const,
            events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() }) },
        profileSyncCoordinator: { ensureProfile: vi.fn(() => null), reset: vi.fn(), dispose: vi.fn(),
            subscribe: (listener) => { profileListeners.add(listener); return () => profileListeners.delete(listener); } },
    });
    return { target, posts: [plain, ...quoting], plain, quoting, fetchEventById, runtime, resolver };
}

it('keeps a post without quotes empty while other posts resolve a shared quote once', async () => {
    const { target, posts, plain, quoting, fetchEventById, runtime, resolver } = setupShared(new Set());
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        for (const post of quoting) {
            await vi.waitFor(() => expect(within(screen.getByTestId(post.eventId)).getByText(target.content)).toBeTruthy());
        }
        expect(screen.getByTestId(`quote-count-${plain.eventId}`).textContent).toBe('0');
        expect(screen.queryByTestId(plain.eventId)).toBeNull();
        expect(fetchEventById.mock.calls.filter(([, params]) => params.eventId === target.id)).toHaveLength(1);
    } finally { view.unmount(); resolver.reset(); }
});

it('shows a quoted author profile that arrives after the quote resolved', async () => {
    const listeners = new Set<(pubkey: string, profile: ProfileData) => void>();
    const { target, posts, quoting, runtime, resolver } = setupShared(listeners);
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        await vi.waitFor(() => expect(within(screen.getByTestId(quoting[0].eventId)).getByText(target.content)).toBeTruthy());
        const profile: ProfileData = { name: 'quoted author', displayName: '', picture: '', npub: '', nprofile: '' };
        for (const listener of listeners) listener(target.pubkey, profile);
        for (const post of quoting) {
            await vi.waitFor(() => expect(within(screen.getByTestId(post.eventId)).getByTestId('quote-profile').textContent)
                .toBe('quoted author'));
        }
    } finally { view.unmount(); resolver.reset(); }
});

it('drops the previews of a quote scope that closes and restores them when shown again', async () => {
    const { target, posts, quoting, runtime, resolver } = setupShared(new Set());
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        await vi.waitFor(() => expect(within(screen.getByTestId(quoting[0].eventId)).getByText(target.content)).toBeTruthy());
        await view.rerender({ show: false });
        expect(screen.queryByTestId(quoting[0].eventId)).toBeNull();
        await view.rerender({ show: true });
        await vi.waitFor(() => expect(within(screen.getByTestId(quoting[1].eventId)).getByText(target.content)).toBeTruthy());
    } finally { view.unmount(); resolver.reset(); }
});

it('shows the quotes of a post that leaves the list and comes back', async () => {
    const { target, posts, quoting, runtime, resolver } = setupShared(new Set());
    const view = render(QuotePreviewsHarness, { resolver, posts, runtime });
    try {
        await vi.waitFor(() => expect(within(screen.getByTestId(quoting[0].eventId)).getByText(target.content)).toBeTruthy());
        await view.rerender({ posts: posts.filter(post => post !== quoting[0]) });
        expect(screen.queryByTestId(quoting[0].eventId)).toBeNull();
        expect(within(screen.getByTestId(quoting[1].eventId)).getByText(target.content)).toBeTruthy();
        await view.rerender({ posts });
        await vi.waitFor(() => expect(within(screen.getByTestId(quoting[0].eventId)).getByText(target.content)).toBeTruthy());
    } finally { view.unmount(); resolver.reset(); }
});
