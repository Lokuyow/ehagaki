// jsdom has no Web Animations API; verify notification lifetime without the fade.
vi.mock("svelte/transition", async (importOriginal) => ({
    ...await importOriginal<typeof import("svelte/transition")>(),
    fade: () => ({ duration: 0 }),
}));

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { tick } from 'svelte';
import {
    PUBKEY_HEX,
    PostHistoryDialog,
    cleanupPostHistoryDialogHarness,
    createDeferred,
    createRecord,
    createRelayFetchResult,
    getJumpDateSubmitButton,
    openJumpDatePanel,
    relayFetchServiceMock,
    repositoryMock,
    resetPostHistoryDialogHarness,
    seedPostHistoryCoverage,
    setJumpDateValue,
} from './postHistoryDialogTestHarness';
import { postHistoryLocalRelayService, type LocalRelayHistoryReadResult } from '../../lib/postHistoryLocalRelayService';
import { settingsStore } from '../../stores/settingsStore.svelte';

const RELAY_BUTTON_NAME = 'リレーから続きを取得';
const OLDER_SENTINEL_SELECTOR =
    '.post-history-auto-load-sentinel:not(.post-history-auto-load-newer-sentinel)';

class MockIntersectionObserver {
    static instances: MockIntersectionObserver[] = [];

    readonly observedTargets = new Set<Element>();
    readonly disconnect = vi.fn(() => {
        this.observedTargets.clear();
    });
    readonly observe = vi.fn((target: Element) => {
        this.observedTargets.add(target);
    });
    readonly unobserve = vi.fn((target: Element) => {
        this.observedTargets.delete(target);
    });
    readonly takeRecords = vi.fn(() => []);

    constructor(private readonly callback: IntersectionObserverCallback) {
        MockIntersectionObserver.instances.push(this);
    }

    trigger(target: Element, isIntersecting: boolean): void {
        this.callback(
            [{ target, isIntersecting } as IntersectionObserverEntry],
            this as unknown as IntersectionObserver,
        );
    }
}

function stubAutoLoadEnvironment(): void {
    MockIntersectionObserver.instances = [];
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver as unknown as typeof IntersectionObserver);
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function (this: HTMLElement) {
        return this.classList.contains('post-history-container') ? 320 : 0;
    });
}

function findOlderSentinel(): HTMLElement | null {
    return document.querySelector<HTMLElement>(OLDER_SENTINEL_SELECTOR);
}

/** Deliver an intersection to the observer currently watching the older sentinel. */
async function approachOlderEdge(): Promise<void> {
    let sentinel: HTMLElement | null = null;
    let observer: MockIntersectionObserver | undefined;
    await waitFor(() => {
        sentinel = findOlderSentinel();
        expect(sentinel).toBeInstanceOf(HTMLElement);
        observer = MockIntersectionObserver.instances.findLast(
            (item) => item.observedTargets.has(sentinel!),
        );
        expect(observer).toBeTruthy();
    });
    observer!.trigger(sentinel!, true);
}

function emptyRelayFetch(fetchedAt: number) {
    return {
        promise: Promise.resolve(createRelayFetchResult({
            fetchedAt,
            relayUrls: ['wss://relay.example.com/'],
        })),
        cancel: vi.fn(),
    };
}

function setupLocalEndAtLatest() {
    const latest = createRecord({
        eventId: 'auto-relay-latest',
        content: '現在の投稿',
        createdAt: 1_700_000_000,
        postedAt: Date.UTC(2024, 0, 3, 0, 0, 0),
    });
    repositoryMock.countForPubkey.mockResolvedValue(1);
    repositoryMock.countVisibleForPubkey.mockResolvedValue(1);
    repositoryMock.getLatestVisibleChunk.mockResolvedValue([latest]);
    repositoryMock.getNewerVisibleChunk.mockResolvedValue([]);
    repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
    return latest;
}

describe('PostHistoryDialog older relay auto fetch', () => {
    beforeEach(() => {
        resetPostHistoryDialogHarness({ coverageMode: 'entry' });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
        cleanupPostHistoryDialogHarness();
    });

    it('ローカルを読み切った下端に近づくとボタンを押さずにリレーから取得する', async () => {
        stubAutoLoadEnvironment();
        setupLocalEndAtLatest();
        // Open refresh, then the automatic older fetch (which explores up to
        // the per-request attempt limit when every window is empty).
        relayFetchServiceMock.fetchLatest.mockImplementation(() => emptyRelayFetch(1000));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();

        await approachOlderEdge();

        await waitFor(() => {
            expect(relayFetchServiceMock.fetchLatest.mock.calls.length).toBeGreaterThan(1);
        });
        // The empty result hands control back to the manual button.
        const button = await screen.findByRole('button', { name: RELAY_BUTTON_NAME });
        await waitFor(() => expect(button.hasAttribute('disabled')).toBe(false));
        expect(findOlderSentinel()).toBeNull();

        view.unmount();
    });

    it('開いた直後のリレー同期中は自動取得せず、同期が終わってから下端で取得する', async () => {
        stubAutoLoadEnvironment();
        setupLocalEndAtLatest();
        let resolveOpenRefresh: ((value: ReturnType<typeof createRelayFetchResult>) => void) | null = null;
        relayFetchServiceMock.fetchLatest
            .mockImplementationOnce(() => ({
                promise: new Promise((resolve) => {
                    resolveOpenRefresh = resolve;
                }),
                cancel: vi.fn(),
            }))
            .mockImplementation(() => emptyRelayFetch(2000));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        // While the open refresh runs there is no edge to approach and no button.
        expect(findOlderSentinel()).toBeNull();
        expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();

        resolveOpenRefresh!(createRelayFetchResult({
            fetchedAt: 1000,
            relayUrls: ['wss://relay.example.com/'],
        }));
        await approachOlderEdge();

        await waitFor(() => {
            expect(relayFetchServiceMock.fetchLatest.mock.calls.length).toBeGreaterThan(1);
        });

        view.unmount();
    });

    it('TTL 内に開き直したときのローカルリレー同期中は、取得可能でも自動取得しない', async () => {
        stubAutoLoadEnvironment();
        const latest = setupLocalEndAtLatest();
        // Saved external coverage keeps the latest row covered, so the reopen
        // stays within the open-refresh TTL path.
        seedPostHistoryCoverage(latest.createdAt - 10);
        settingsStore.setLocalRelayUrl('ws://127.0.0.1:4869/');
        postHistoryLocalRelayService.configureSession({
            ownerPubkeyHex: PUBKEY_HEX,
            url: settingsStore.localRelayUrl,
            isActive: () => true,
        });
        const emptyLocalPage = (): LocalRelayHistoryReadResult => ({
            ownerPubkeyHex: PUBKEY_HEX,
            sessionGeneration: postHistoryLocalRelayService.getSessionGeneration(),
            localRevision: 0,
            changed: false,
            eventIds: [],
            nextUntil: null,
            hasMore: false,
            browsingRanges: [],
        });
        const pendingReopenRead = createDeferred<LocalRelayHistoryReadResult | null>();
        const read = vi.spyOn(postHistoryLocalRelayService, 'read')
            .mockImplementationOnce(() => ({ cancel: vi.fn(), promise: Promise.resolve(emptyLocalPage()) }))
            .mockImplementation(() => ({ cancel: vi.fn(), promise: pendingReopenRead.promise }));
        relayFetchServiceMock.fetchLatest.mockImplementation(() => emptyRelayFetch(1000));
        const props = { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any };

        try {
            const first = render(PostHistoryDialog, { props });
            await screen.findByText('現在の投稿');
            await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
            await waitFor(() => expect(findOlderSentinel()).toBeInstanceOf(HTMLElement));
            first.unmount();

            // Within the open-refresh TTL only the local relay is re-read. That
            // sync leaves the external older fetch available, so the edge must
            // wait for the sync instead of racing it.
            const reopened = render(PostHistoryDialog, { props });
            await screen.findByText('現在の投稿');
            await waitFor(() => expect(read).toHaveBeenCalledTimes(2));
            expect(read.mock.calls[1][0].reason).toBe('dialog-open-refresh');
            await tick();
            await tick();
            expect(findOlderSentinel()).toBeNull();
            expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();
            expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1);

            pendingReopenRead.resolve(emptyLocalPage());
            await approachOlderEdge();
            await waitFor(() => {
                expect(relayFetchServiceMock.fetchLatest.mock.calls.length).toBeGreaterThan(1);
            });

            reopened.unmount();
        } finally {
            postHistoryLocalRelayService.cancelSession();
            settingsStore.setLocalRelayUrl('');
        }
    });

    it('日付へ移動した先でローカルを読み切っても、下端でリレーから取得する', async () => {
        stubAutoLoadEnvironment();
        const latest = setupLocalEndAtLatest();
        const target = createRecord({
            eventId: 'auto-relay-jump-target',
            content: '日付移動先の投稿',
            createdAt: 1_704_067_200,
            postedAt: 1_704_067_200_000,
        });
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.countVisibleForPubkey.mockResolvedValue(2);
        repositoryMock.getVisibleChunkFromCreatedAt.mockResolvedValue([target]);
        repositoryMock.getNewerVisibleChunk.mockImplementation(async (options: {
            cursor?: { eventId: string };
        }) => options.cursor?.eventId === target.eventId ? [latest] : []);
        relayFetchServiceMock.fetchLatest.mockImplementation(() => emptyRelayFetch(1000));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        await openJumpDatePanel();
        await setJumpDateValue('2024-01-01');
        await fireEvent.click(getJumpDateSubmitButton());
        await screen.findByText('日付移動先の投稿');
        const callsAfterJump = relayFetchServiceMock.fetchLatest.mock.calls.length;

        // The jump keeps explicit-navigation mode; the local end must still
        // continue from relays instead of offering neither path.
        await approachOlderEdge();
        await waitFor(() => {
            expect(relayFetchServiceMock.fetchLatest.mock.calls.length).toBeGreaterThan(callsAfterJump);
        });

        view.unmount();
    });

    it('自動取得中は取得中の状態表示を出し、ボタンは出さない', async () => {
        stubAutoLoadEnvironment();
        setupLocalEndAtLatest();
        let resolveOlder: ((value: ReturnType<typeof createRelayFetchResult>) => void) | null = null;
        relayFetchServiceMock.fetchLatest
            .mockReturnValueOnce(emptyRelayFetch(1000))
            .mockImplementation(() => ({
                promise: new Promise((resolve) => {
                    resolveOlder = resolve;
                }),
                cancel: vi.fn(),
            }));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        await approachOlderEdge();

        await waitFor(() => {
            expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(2);
            expect(document.querySelector('.post-history-auto-relay-fetch-status[role="status"]')).toBeTruthy();
        });
        expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();

        resolveOlder!(createRelayFetchResult({
            status: 'timeout',
            fetchedAt: 2000,
            relayUrls: ['wss://relay.example.com/'],
        }));

        // A timeout is not retried automatically; the button takes over.
        await screen.findByRole('button', { name: RELAY_BUTTON_NAME });
        expect(document.querySelector('.post-history-auto-relay-fetch-status')).toBeNull();
        expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(2);

        view.unmount();
    });

    it('空振りで保留した後はボタンで取得し、成功すると自動取得に戻る', async () => {
        stubAutoLoadEnvironment();
        const latest = setupLocalEndAtLatest();
        const olderPost = createRecord({
            eventId: 'auto-relay-older',
            content: 'リレーから取得した古い投稿',
            createdAt: 140,
            postedAt: Date.UTC(2024, 0, 2, 0, 0, 0),
        });
        let allowOlderChunk = false;
        repositoryMock.getOlderVisibleChunk.mockImplementation(async (options: {
            cursor?: { eventId: string };
            limit?: number;
        }) => {
            if (allowOlderChunk && options.cursor?.eventId === latest.eventId) {
                return options.limit === 1 ? [olderPost] : [olderPost];
            }
            return [];
        });
        repositoryMock.upsertFetchedEvents.mockImplementation(async ({ events }: { events: unknown[] }) => {
            if (events.length === 0) {
                return { insertedCount: 0, updatedCount: 0, unchangedCount: 0 };
            }
            allowOlderChunk = true;
            return { insertedCount: events.length, updatedCount: 0, unchangedCount: 0 };
        });

        let olderFetchCount = 0;
        let returnEventOnManualFetch = false;
        relayFetchServiceMock.fetchLatest.mockImplementation(() => {
            olderFetchCount += 1;
            if (olderFetchCount === 1 || !returnEventOnManualFetch) return emptyRelayFetch(1000 + olderFetchCount);
            returnEventOnManualFetch = false;
            return {
                promise: Promise.resolve(createRelayFetchResult({
                    fetchedAt: 9000,
                    oldestCreatedAt: 140,
                    newestCreatedAt: 140,
                    events: [{
                        event: {
                            id: 'e'.repeat(64),
                            pubkey: PUBKEY_HEX,
                            kind: 1,
                            content: olderPost.content,
                            tags: [],
                            created_at: 140,
                            sig: 'd'.repeat(128),
                        },
                        relayUrls: ['wss://relay.example.com/'],
                    }],
                    relayUrls: ['wss://relay.example.com/'],
                })),
                cancel: vi.fn(),
            };
        });

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        await approachOlderEdge();

        const button = await screen.findByRole('button', { name: RELAY_BUTTON_NAME });
        await waitFor(() => expect(button.hasAttribute('disabled')).toBe(false));
        const callsAfterAutoFetch = relayFetchServiceMock.fetchLatest.mock.calls.length;
        expect(findOlderSentinel()).toBeNull();

        returnEventOnManualFetch = true;
        await fireEvent.click(button);

        await screen.findByText('リレーから取得した古い投稿');
        expect(relayFetchServiceMock.fetchLatest.mock.calls.length).toBeGreaterThan(callsAfterAutoFetch);
        // After a successful manual fetch the sentinel and automatic mode return.
        await waitFor(() => {
            expect(findOlderSentinel()).toBeInstanceOf(HTMLElement);
            expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();
        });

        view.unmount();
    });

    it('自動取得で投稿が増えたら、次に下端へ近づいたときも続けて取得する', async () => {
        stubAutoLoadEnvironment();
        const latest = setupLocalEndAtLatest();
        const olderPost = createRecord({
            eventId: 'auto-relay-continued',
            content: '自動取得した古い投稿',
            createdAt: 140,
            postedAt: Date.UTC(2024, 0, 2, 0, 0, 0),
        });
        let allowOlderChunk = false;
        repositoryMock.getOlderVisibleChunk.mockImplementation(async (options: {
            cursor?: { eventId: string };
        }) => allowOlderChunk && options.cursor?.eventId === latest.eventId ? [olderPost] : []);
        repositoryMock.upsertFetchedEvents.mockImplementation(async ({ events }: { events: unknown[] }) => {
            if (events.length > 0) allowOlderChunk = true;
            return { insertedCount: events.length, updatedCount: 0, unchangedCount: 0 };
        });
        relayFetchServiceMock.fetchLatest
            .mockReturnValueOnce(emptyRelayFetch(1000))
            .mockReturnValueOnce({
                promise: Promise.resolve(createRelayFetchResult({
                    fetchedAt: 2000,
                    oldestCreatedAt: 140,
                    newestCreatedAt: 140,
                    events: [{
                        event: {
                            id: 'f'.repeat(64),
                            pubkey: PUBKEY_HEX,
                            kind: 1,
                            content: olderPost.content,
                            tags: [],
                            created_at: 140,
                            sig: 'd'.repeat(128),
                        },
                        relayUrls: ['wss://relay.example.com/'],
                    }],
                    relayUrls: ['wss://relay.example.com/'],
                })),
                cancel: vi.fn(),
            })
            .mockImplementation(() => emptyRelayFetch(3000));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        await approachOlderEdge();

        await screen.findByText('自動取得した古い投稿');
        await waitFor(() => expect(findOlderSentinel()).toBeInstanceOf(HTMLElement));
        expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();
        const callsAfterFirstAutoFetch = relayFetchServiceMock.fetchLatest.mock.calls.length;

        await approachOlderEdge();

        await waitFor(() => {
            expect(relayFetchServiceMock.fetchLatest.mock.calls.length).toBeGreaterThan(callsAfterFirstAutoFetch);
        });

        view.unmount();
    });

    it('取得した投稿の表示後にスクロールしたら、取得の完了時に元の位置へ戻さない', async () => {
        stubAutoLoadEnvironment();
        const latest = setupLocalEndAtLatest();
        const olderPost = createRecord({
            eventId: 'auto-relay-scroll-kept',
            content: '表示後にスクロールする古い投稿',
            createdAt: 140,
            postedAt: Date.UTC(2024, 0, 2, 0, 0, 0),
        });
        let allowOlderChunk = false;
        // Holds the reads that follow the commit, so the fetch settles later.
        const afterCommit = createDeferred<never[]>();
        repositoryMock.getOlderVisibleChunk.mockImplementation(async (options: {
            cursor?: { eventId: string };
        }) => {
            if (options.cursor?.eventId === olderPost.eventId) return afterCommit.promise;
            return allowOlderChunk && options.cursor?.eventId === latest.eventId ? [olderPost] : [];
        });
        repositoryMock.upsertFetchedEvents.mockImplementation(async ({ events }: { events: unknown[] }) => {
            if (events.length > 0) allowOlderChunk = true;
            return { insertedCount: events.length, updatedCount: 0, unchangedCount: 0 };
        });
        relayFetchServiceMock.fetchLatest
            .mockReturnValueOnce(emptyRelayFetch(1000))
            .mockReturnValueOnce({
                promise: Promise.resolve(createRelayFetchResult({
                    fetchedAt: 2000,
                    oldestCreatedAt: 140,
                    newestCreatedAt: 140,
                    events: [{
                        event: {
                            id: 'e'.repeat(64),
                            pubkey: PUBKEY_HEX,
                            kind: 1,
                            content: olderPost.content,
                            tags: [],
                            created_at: 140,
                            sig: 'd'.repeat(128),
                        },
                        relayUrls: ['wss://relay.example.com/'],
                    }],
                    relayUrls: ['wss://relay.example.com/'],
                })),
                cancel: vi.fn(),
            })
            .mockImplementation(() => emptyRelayFetch(3000));
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
            const container = this.closest<HTMLElement>('.post-history-container');
            const items = [...(container?.querySelectorAll('[data-post-history-event-id]') ?? [])];
            const index = items.indexOf(this);
            const top = index < 0 ? 0 : index * 200 - container!.scrollTop;
            return new DOMRect(0, top, 320, index < 0 ? 320 : 200);
        });

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        await approachOlderEdge();
        await screen.findByText(olderPost.content);
        expect(document.querySelector('.post-history-auto-relay-fetch-status')).toBeTruthy();

        const container = document.querySelector<HTMLElement>('.post-history-container')!;
        container.scrollTop = 150;
        afterCommit.resolve([]);

        await waitFor(() => {
            expect(document.querySelector('.post-history-auto-relay-fetch-status')).toBeNull();
        });
        await tick();
        expect(container.scrollTop).toBe(150);

        view.unmount();
    });

    it('オフライン中は自動取得せずボタンを出し、オンライン復帰で自動取得に戻る', async () => {
        stubAutoLoadEnvironment();
        setupLocalEndAtLatest();
        let online = false;
        vi.spyOn(navigator, 'onLine', 'get').mockImplementation(() => online);
        relayFetchServiceMock.fetchLatest.mockImplementation(() => emptyRelayFetch(1000));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        await screen.findByRole('button', { name: RELAY_BUTTON_NAME });
        expect(findOlderSentinel()).toBeNull();

        online = true;
        window.dispatchEvent(new Event('online'));

        await waitFor(() => {
            expect(findOlderSentinel()).toBeInstanceOf(HTMLElement);
            expect(screen.queryByRole('button', { name: RELAY_BUTTON_NAME })).toBeNull();
        });

        view.unmount();
    });

    it('IntersectionObserver 非対応時は従来どおりボタンで取得する', async () => {
        vi.stubGlobal('IntersectionObserver', undefined);
        setupLocalEndAtLatest();
        relayFetchServiceMock.fetchLatest.mockImplementation(() => emptyRelayFetch(1000));

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX, rxNostr: {} as any },
        });

        await screen.findByText('現在の投稿');
        await waitFor(() => expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1));
        const button = await screen.findByRole('button', { name: RELAY_BUTTON_NAME });
        await waitFor(() => expect(button.hasAttribute('disabled')).toBe(false));
        expect(findOlderSentinel()).toBeNull();
        expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalledTimes(1);

        view.unmount();
    });
});
