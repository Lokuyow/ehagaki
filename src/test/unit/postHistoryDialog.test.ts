import { nip19 } from 'nostr-tools';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/svelte';
import {
    PostHistoryDialog,
    authoredSyncStateRepositoryMock,
    cleanupPostHistoryDialogHarness,
    contextFetchServiceMock,
    customEmojiMock,
    deletionFetchServiceMock,
    deletionRequestsRepositoryMock,
    inboundInteractionsSyncStateRepositoryMock,
    localSearchServiceMock,
    postDeletionServiceMock,
    postHistoryJsonlExportServiceMock,
    postMediaCacheServiceMock,
    profileFetchDataMock,
    profilesRepositoryMock,
    relayFetchServiceMock,
    replyEventsRepositoryMock,
    replyFetchServiceMock,
    repositoryMock,
    expectPostHistoryCountLabel,
    readPostHistoryCountLabel,
    resetPostHistoryDialogHarness,
    setPostHistoryDialogTranslationOverrides,
    visibleRangeRepositoryMock,
} from './postHistoryDialogTestHarness';
function createRecord(overrides: Record<string, any> = {}) {
    return {
        id: 'event-1',
        eventId: 'b'.repeat(64),
        pubkeyHex: 'a'.repeat(64),
        kind: 1,
        content: '投稿本文\nhttps://example.com/image.jpg',
        tags: [],
        createdAt: 1_700_000_000,
        postedAt: Date.UTC(2024, 0, 2, 3, 4, 0),
        relayHints: ['wss://hint.example.com/'],
        acceptedRelays: ['wss://accepted.example.com/'],
        media: [
            {
                url: 'https://example.com/image.jpg',
                mimeType: 'image/jpeg',
            },
        ],
        rawEvent: {},
        updatedAt: Date.UTC(2024, 0, 2, 3, 4, 0),
        schemaVersion: 2,
        ...overrides,
    };
}

function createDeferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((resolvePromise, rejectPromise) => {
        resolve = resolvePromise;
        reject = rejectPromise;
    });

    return { promise, resolve, reject };
}

function createQuoteNoteUri(eventId: string): string {
    return `nostr:${nip19.noteEncode(eventId)}`;
}

function createQuoteNeventUri(
    eventId: string,
    authorPubkey?: string,
    relayHints: string[] = [],
): string {
    return `nostr:${nip19.neventEncode({
        id: eventId,
        author: authorPubkey,
        relays: relayHints.length > 0 ? relayHints : undefined,
    })}`;
}

function wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function controlAnimationFrames() {
    let nextId = 1;
    const callbacks = new Map<number, FrameRequestCallback>();
    const requestAnimationFrameSpy = vi
        .spyOn(window, 'requestAnimationFrame')
        .mockImplementation((callback: FrameRequestCallback) => {
            const id = nextId++;
            callbacks.set(id, callback);
            return id;
        });

    return {
        async flushFrame(): Promise<void> {
            const pending = [...callbacks.values()];
            callbacks.clear();
            pending.forEach((callback) => callback(0));
            await Promise.resolve();
            await Promise.resolve();
        },
        restore(): void {
            requestAnimationFrameSpy.mockRestore();
        },
    };
}

function createMockRect(top: number, height: number): DOMRect {
    return {
        x: 0,
        y: top,
        top,
        left: 0,
        right: 320,
        bottom: top + height,
        width: 320,
        height,
        toJSON: () => ({}),
    } as DOMRect;
}

async function findHistoryItem(eventId: string): Promise<HTMLElement> {
    let historyItem: HTMLElement | null = null;

    await waitFor(() => {
        historyItem = document.querySelector(
            `[data-post-history-event-id="${eventId}"]`,
        ) as HTMLElement | null;
        expect(historyItem).toBeTruthy();
    });

    if (!historyItem) {
        throw new Error(`History item not found: ${eventId}`);
    }

    return historyItem;
}

function expectQuotePreviewStatus(
    historyItem: HTMLElement,
    statusLabel: string,
): void {
    const statusCard = historyItem.querySelector<HTMLElement>(
        '.post-history-quote-status-card',
    );

    expect(statusCard).toBeTruthy();
    expect(within(statusCard!).getByText(statusLabel)).toBeTruthy();
    expect(
        historyItem.querySelector('.post-history-quote-lifecycle-status'),
    ).toBeNull();
}

function createReplyContextRecords() {
    const replyId = '2'.repeat(64);
    const rootId = '3'.repeat(64);
    const parentRecord = createRecord({
        eventId: replyId,
        pubkeyHex: 'd'.repeat(64),
        content: '返信先の投稿',
        rawEvent: {
            id: replyId,
            pubkey: 'd'.repeat(64),
            kind: 1,
            content: '返信先の投稿',
            tags: [],
            created_at: 1_699_999_000,
            sig: 'e'.repeat(128),
        },
    });
    const post = createRecord({
        eventId: '1'.repeat(64),
        rawEvent: {
            id: '1'.repeat(64),
            pubkey: 'a'.repeat(64),
            kind: 1,
            content: '自分の返信',
            tags: [
                ['e', rootId, 'wss://root.example.com/', 'root'],
                ['e', replyId, 'wss://reply.example.com/', 'reply'],
            ],
            created_at: 1_700_000_000,
            sig: 'c'.repeat(128),
        },
        content: '自分の返信',
        tags: [
            ['e', rootId, 'wss://root.example.com/', 'root'],
            ['e', replyId, 'wss://reply.example.com/', 'reply'],
        ],
    });

    return { parentRecord, post, replyId };
}

function createQuoteContextRecords(
    overrides: {
        postId?: string;
        postContent?: string;
        quoteId?: string;
        quoteContent?: string;
        quoteKind?: number;
        quoteAuthorPubkey?: string;
        quoteRelayHint?: string;
        includeAuthorHint?: boolean;
    } = {},
) {
    const quoteId = overrides.quoteId ?? '6'.repeat(64);
    const quoteAuthorPubkey = overrides.quoteAuthorPubkey ?? 'e'.repeat(64);
    const quoteRelayHint = overrides.quoteRelayHint ?? 'wss://quote.example.com/';
    const quoteContent = overrides.quoteContent ?? '引用元の投稿';
    const quoteTag = [
        'q',
        quoteId,
        quoteRelayHint,
        ...(overrides.includeAuthorHint === false ? [] : [quoteAuthorPubkey]),
    ];
    const quotedRecord = createRecord({
        eventId: quoteId,
        pubkeyHex: quoteAuthorPubkey,
        kind: overrides.quoteKind ?? 1,
        content: quoteContent,
        tags: [],
        rawEvent: {
            id: quoteId,
            pubkey: quoteAuthorPubkey,
            kind: overrides.quoteKind ?? 1,
            content: quoteContent,
            tags: [],
            created_at: 1_699_999_500,
            sig: '8'.repeat(128),
        },
    });
    const post = createRecord({
        eventId: overrides.postId ?? '5'.repeat(64),
        content: overrides.postContent ?? '自分の引用',
        rawEvent: {
            id: overrides.postId ?? '5'.repeat(64),
            pubkey: 'a'.repeat(64),
            kind: 1,
            content: overrides.postContent ?? '自分の引用',
            tags: [quoteTag],
            created_at: 1_700_000_000,
            sig: '9'.repeat(128),
        },
        tags: [quoteTag],
    });

    return {
        quotedRecord,
        post,
        quoteId,
        quoteAuthorPubkey,
    };
}

function createDirectReplyEventRecord(overrides: Record<string, any> = {}) {
    const parentEventId = '1'.repeat(64);
    const eventId = overrides.eventId ?? '4'.repeat(64);
    const authorPubkey = overrides.authorPubkey ?? 'd'.repeat(64);
    const rawEvent = overrides.rawEvent ?? {
        id: eventId,
        pubkey: authorPubkey,
        kind: 1,
        content: overrides.content ?? '他人からの返信',
        tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
        created_at: overrides.createdAt ?? 1_700_000_010,
        sig: 'f'.repeat(128),
    };

    return {
        id: eventId,
        eventId,
        parentEventId,
        authorPubkey,
        kind: 1,
        content: rawEvent.content,
        tags: rawEvent.tags,
        createdAt: rawEvent.created_at,
        relayUrls: ['wss://relay.example.com/'],
        discoveredAs: ['direct-reply'],
        rawEvent,
        fetchedAt: 1_700_000_020,
        updatedAt: 1_700_000_020,
        schemaVersion: 1,
        ...overrides,
    };
}

function createProfile(overrides: Record<string, any> = {}) {
    return {
        name: overrides.name ?? '',
        displayName: overrides.displayName ?? 'Thread User',
        picture: overrides.picture ?? '',
        npub: overrides.npub ?? 'npub1threaduser',
        nprofile: overrides.nprofile ?? 'nprofile1threaduser',
        ...overrides,
    };
}

function createDeletionEvent(overrides: Record<string, any> = {}) {
    const targetEventId = overrides.targetEventId ?? '4'.repeat(64);
    const pubkey = overrides.pubkey ?? 'd'.repeat(64);
    return {
        id: overrides.id ?? '7'.repeat(64),
        pubkey,
        kind: 5,
        content: overrides.content ?? '',
        tags: overrides.tags ?? [['e', targetEventId], ['k', '1']],
        created_at: overrides.createdAt ?? 1_700_000_040,
        sig: overrides.sig ?? 'a'.repeat(128),
    };
}

function mockCachedImagePreviews(entries: Record<string, string>): void {
    postMediaCacheServiceMock.getCachedMediaDescriptor.mockImplementation(async (url: string) => {
        if (!(url in entries)) {
            return null;
        }

        return {
            cacheKey: url,
            url,
            mimeType: 'image/jpeg',
            size: 10,
            source: 'uploaded',
            kind: 'image',
        };
    });

    postMediaCacheServiceMock.createCachedMediaObjectUrl.mockImplementation(async (url: string) => {
        const objectUrl = entries[url];
        if (!objectUrl) {
            return null;
        }

        return {
            cacheKey: url,
            url,
            mimeType: 'image/jpeg',
            size: 10,
            source: 'uploaded',
            kind: 'image',
            objectUrl,
        };
    });
}

async function openPostHistoryMenu(): Promise<void> {
    const trigger = await screen.findByRole('button', { name: '投稿履歴メニューを開く' });
    await fireEvent.click(trigger);
}

async function openPostActionMenu(container?: HTMLElement): Promise<void> {
    const preferredTrigger = container
        ? container.querySelector('.post-history-thread-anchor-post .post-preview-footer-right .post-history-menu-trigger')
        : document.querySelector('.post-history-thread-anchor-post .post-preview-footer-right .post-history-menu-trigger');
    if (preferredTrigger instanceof HTMLElement) {
        await fireEvent.click(preferredTrigger);
        return;
    }

    const queries = container ? within(container) : screen;
    await fireEvent.click(await queries.findByRole('button', { name: 'アクションを表示' }));
}

async function findPostRepliesMenuAction(
    name: string | RegExp = '関連イベントを確認',
    container?: HTMLElement,
): Promise<HTMLElement> {
    const existing = screen.queryByRole('menuitem', { name });
    if (existing) {
        return existing as HTMLElement;
    }

    await openPostActionMenu(container);
    return screen.findByRole('menuitem', { name }) as Promise<HTMLElement>;
}

async function clickPostRepliesMenuAction(
    name: string | RegExp = '関連イベントを確認',
    container?: HTMLElement,
): Promise<void> {
    await fireEvent.click(await findPostRepliesMenuAction(name, container));
}

async function openSearchBar(): Promise<HTMLInputElement> {
    await fireEvent.click(await screen.findByRole('button', { name: '検索' }));
    return screen.findByRole('searchbox', { name: '検索' }) as Promise<HTMLInputElement>;
}

async function toggleSearchFromMenu(): Promise<void> {
    await fireEvent.click(document.querySelector('.post-history-heading-search-button') as HTMLElement);
}

async function findRepairButton(): Promise<HTMLElement> {
    return screen.findByRole('button', { name: '表示中の投稿付近を再取得' }) as Promise<HTMLElement>;
}

describe('PostHistoryDialog', () => {
    beforeEach(() => {
        resetPostHistoryDialogHarness({ listingMode: 'page-adapter' });
        setPostHistoryDialogTranslationOverrides({
            'postHistory.import': 'JSONLをインポート',
        });
    });

    afterEach(() => {
        cleanupPostHistoryDialogHarness();
    });

    it('[empty-history] 空の投稿履歴を表示する', async () => {
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(repositoryMock.countForPubkey).toHaveBeenCalledWith('a'.repeat(64));
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalledWith({
                pubkeyHex: 'a'.repeat(64),
                limit: 50,
                visibleUntil: null,
            });
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
        });
    });

    it('[initial-local-load] IndexedDB 読込中は空状態を表示しない', async () => {
        const deferredPosts = createDeferred<any[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalled();
        });
        expect(screen.queryByText('投稿履歴はありません')).toBeNull();

        deferredPosts.resolve([]);
        await waitFor(() => {
            expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
        });
    });

    it('[initial-local-load] 200ms 未満で完了した読込は loading 表示を出さない', async () => {
        vi.useFakeTimers();
        const deferredPosts = createDeferred<any[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText('投稿履歴はありません')).toBeNull();
        expect(document.querySelector('.post-history-list-loading')).toBeNull();

        deferredPosts.resolve([]);
        await vi.advanceTimersByTimeAsync(199);
        expect(document.querySelector('.post-history-list-loading')).toBeNull();
        expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
    });

    it('[initial-local-load] 読込失敗を空状態として表示しない', async () => {
        repositoryMock.getLatestVisibleChunk.mockRejectedValue(new Error('IndexedDB read failed'));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalled();
        });
        await Promise.resolve();
        await Promise.resolve();
        expect(screen.queryByText('投稿履歴はありません')).toBeNull();
        expect(document.querySelector('.post-history-list-loading')).toBeNull();
        expect(document.querySelector('.post-history-container')?.getAttribute('aria-busy')).toBe('false');
    });

    it('[initial-local-load] unmount 後の遅延読込 resolve は状態を適用しない', async () => {
        const deferredPosts = createDeferred<any[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalled();
        });

        view.unmount();
        deferredPosts.resolve([]);
        await Promise.resolve();
        await Promise.resolve();
        expect(document.querySelector('.post-history-container')).toBeNull();
    });

    it('[initial-local-load] unmount 後の遅延読込 reject は状態を適用せず未処理拒否を残さない', async () => {
        const deferredPosts = createDeferred<any[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalled();
        });

        view.unmount();
        deferredPosts.reject(new Error('late IndexedDB read failure'));
        await Promise.resolve();
        await Promise.resolve();
        expect(document.querySelector('.post-history-container')).toBeNull();
    });

    it('[open-sync-loader] 開いた直後から同期スピナーを表示し、ローカル読込を待ってから同期を始める', async () => {
        const deferredPosts = createDeferred<any[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);
        relayFetchServiceMock.fetchLatest.mockReturnValueOnce({
            promise: new Promise(() => undefined),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalled();
        });
        const refetchButton = document.querySelector('.post-history-heading-refetch-button') as HTMLElement;
        expect(refetchButton.getAttribute('aria-busy')).toBe('true');
        expect(relayFetchServiceMock.fetchLatest).not.toHaveBeenCalled();

        deferredPosts.resolve([]);
        await waitFor(() => {
            expect(relayFetchServiceMock.fetchLatest).toHaveBeenCalled();
        });
        expect(refetchButton.getAttribute('aria-busy')).toBe('true');
    });

    it('[open-sync-loader] ローカル読込が失敗して同期しない場合は同期スピナーを止める', async () => {
        repositoryMock.getLatestVisibleChunk.mockRejectedValue(new Error('IndexedDB read failed'));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const refetchButton = await findRepairButton();
        await waitFor(() => {
            expect(refetchButton.getAttribute('aria-busy')).toBe('false');
        });
        expect(relayFetchServiceMock.fetchLatest).not.toHaveBeenCalled();
    });

    it('[search-empty] 現在の検索 request が完了するまで空状態を表示しない', async () => {
        const post = createRecord({ content: '検索前に表示する投稿' });
        const deferredSearch = createDeferred<{
            items: any[];
            total: number;
            hasNext: boolean;
        }>();
        repositoryMock.getPage.mockResolvedValue([post]);
        localSearchServiceMock.searchLocalPosts.mockReturnValue(deferredSearch.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await findHistoryItem(post.eventId);

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: '一致しない検索語' } });
        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalled();
        });
        expect(screen.queryByText('一致する投稿はありません')).toBeNull();

        deferredSearch.resolve({ items: [], total: 0, hasNext: false });
        await waitFor(() => {
            expect(screen.getByText('一致する投稿はありません')).toBeTruthy();
        });
    });

    it('[search-empty] 次の検索語の debounce 中は前の0件結果を表示しない', async () => {
        const post = createRecord({ content: 'debounce 検索前の投稿' });
        repositoryMock.getPage.mockResolvedValue([post]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [],
            total: 0,
            hasNext: false,
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await findHistoryItem(post.eventId);

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: '最初の検索語' } });
        await waitFor(() => {
            expect(screen.getByText('一致する投稿はありません')).toBeTruthy();
        });

        await fireEvent.input(searchInput, { target: { value: '次の検索語' } });
        expect(screen.queryByText('一致する投稿はありません')).toBeNull();
    });

    it('[search-empty] 検索失敗を空状態として表示しない', async () => {
        const post = createRecord({ content: '検索失敗前に表示する投稿' });
        repositoryMock.getPage.mockResolvedValue([post]);
        localSearchServiceMock.searchLocalPosts.mockRejectedValue(new Error('search failed'));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await findHistoryItem(post.eventId);

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: '失敗する検索語' } });
        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalled();
        });
        await Promise.resolve();
        await Promise.resolve();
        expect(screen.queryByText('一致する投稿はありません')).toBeNull();
    });

    it('[first-post-before-count] 総件数の完了を待たずに最新投稿を表示する', async () => {
        const post = createRecord({ content: '件数より先に表示する投稿' });
        const deferredCount = createDeferred<number>();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockReturnValue(deferredCount.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await findHistoryItem(post.eventId);
        expect(await readPostHistoryCountLabel()).toBe('件数を確認中...');

        deferredCount.resolve(1);
        await expectPostHistoryCountLabel('1件');
    });

    it('[count-after-latest-chunk] 最新チャンク反映前には総件数を開始しない', async () => {
        const post = createRecord({ content: '最新チャンク後に件数を開始する投稿' });
        const deferredPosts = createDeferred<any[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalled();
        });
        expect(repositoryMock.countForPubkey).not.toHaveBeenCalled();

        deferredPosts.resolve([post]);
        await findHistoryItem(post.eventId);

        await waitFor(() => {
            expect(repositoryMock.countForPubkey).toHaveBeenCalledWith('a'.repeat(64));
        });
    });

    it('[first-paint-order] 2回目の animation frame 後まで補助処理と media prefetch を開始しない', async () => {
        const animationFrames = controlAnimationFrames();
        const post = createRecord({
            content: '初回 paint 後に補助処理を開始する投稿',
        });
        repositoryMock.getPage.mockResolvedValue([post]);

        try {
            render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: 'a'.repeat(64),
                },
            });

            await findHistoryItem(post.eventId);
            expect(repositoryMock.countForPubkey).not.toHaveBeenCalled();
            expect(repositoryMock.getNewerVisibleChunk).not.toHaveBeenCalled();
            expect(repositoryMock.getOlderVisibleChunk).not.toHaveBeenCalled();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await animationFrames.flushFrame();
            expect(repositoryMock.countForPubkey).not.toHaveBeenCalled();
            expect(repositoryMock.getNewerVisibleChunk).not.toHaveBeenCalled();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await animationFrames.flushFrame();
            await waitFor(() => {
                expect(repositoryMock.countForPubkey).toHaveBeenCalledWith('a'.repeat(64));
                expect(repositoryMock.getNewerVisibleChunk).toHaveBeenCalled();
                expect(repositoryMock.getOlderVisibleChunk).toHaveBeenCalled();
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).toHaveBeenCalledTimes(1);
            });
        } finally {
            animationFrames.restore();
        }
    });

    it('[first-paint-stale] close または pubkey 切替後に古い初回 load の補助処理を開始しない', async () => {
        const animationFrames = controlAnimationFrames();
        const firstPubkey = 'a'.repeat(64);
        const secondPubkey = 'b'.repeat(64);
        const post = createRecord({ content: 'stale 初回 load', media: [] });
        repositoryMock.getPage.mockResolvedValue([post]);

        try {
            const view = render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: firstPubkey,
                },
            });
            await findHistoryItem(post.eventId);

            await view.rerender({
                show: false,
                onClose: vi.fn(),
                pubkeyHex: firstPubkey,
            });
            await animationFrames.flushFrame();
            await animationFrames.flushFrame();
            expect(repositoryMock.countForPubkey).not.toHaveBeenCalled();

            await view.rerender({
                show: true,
                onClose: vi.fn(),
                pubkeyHex: secondPubkey,
            });
            await waitFor(() => {
                expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalledTimes(2);
            });
            await animationFrames.flushFrame();
            await animationFrames.flushFrame();
            await waitFor(() => {
                expect(repositoryMock.countForPubkey).toHaveBeenCalledWith(secondPubkey);
            });
            expect(repositoryMock.countForPubkey).not.toHaveBeenCalledWith(firstPubkey);
        } finally {
            animationFrames.restore();
        }
    });

    it('[first-paint-pubkey-switch] 表示中の pubkey 切替でも新しい投稿の double RAF 後に補助処理を開始する', async () => {
        const animationFrames = controlAnimationFrames();
        const firstPubkey = 'a'.repeat(64);
        const secondPubkey = 'b'.repeat(64);
        const firstPost = createRecord({
            eventId: 'first-paint-pubkey-a',
            content: 'pubkey A の投稿',
            pubkeyHex: firstPubkey,
            media: [{ url: 'https://example.com/pubkey-a.jpg', mimeType: 'image/jpeg' }],
        });
        const secondPost = createRecord({
            eventId: 'first-paint-pubkey-b',
            content: 'pubkey B の投稿',
            pubkeyHex: secondPubkey,
            media: [{ url: 'https://example.com/pubkey-b.jpg', mimeType: 'image/jpeg' }],
        });
        const staleFirstCount = createDeferred<number>();
        repositoryMock.countForPubkey.mockImplementation((pubkeyHex: string) =>
            pubkeyHex === firstPubkey ? staleFirstCount.promise : Promise.resolve(1));
        repositoryMock.getPage
            .mockResolvedValueOnce([firstPost])
            .mockResolvedValueOnce([secondPost]);

        try {
            const view = render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: firstPubkey,
                },
            });

            await findHistoryItem(firstPost.eventId);
            await animationFrames.flushFrame();
            await animationFrames.flushFrame();
            await waitFor(() => {
                expect(repositoryMock.countForPubkey).toHaveBeenCalledWith(firstPubkey);
            });

            repositoryMock.countForPubkey.mockClear();
            repositoryMock.getNewerVisibleChunk.mockClear();
            repositoryMock.getOlderVisibleChunk.mockClear();
            postMediaCacheServiceMock.prefetchCachedMediaDescriptors.mockClear();

            await view.rerender({
                show: true,
                onClose: vi.fn(),
                pubkeyHex: secondPubkey,
            });
            await findHistoryItem(secondPost.eventId);

            expect(repositoryMock.countForPubkey).not.toHaveBeenCalled();
            expect(repositoryMock.getNewerVisibleChunk).not.toHaveBeenCalled();
            expect(repositoryMock.getOlderVisibleChunk).not.toHaveBeenCalled();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await animationFrames.flushFrame();
            expect(repositoryMock.countForPubkey).not.toHaveBeenCalled();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await animationFrames.flushFrame();
            await waitFor(() => {
                expect(repositoryMock.countForPubkey).toHaveBeenCalledWith(secondPubkey);
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                    .toHaveBeenCalledTimes(1);
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                    .toHaveBeenCalledWith(['https://example.com/pubkey-b.jpg']);
            });
            expect(repositoryMock.countForPubkey).not.toHaveBeenCalledWith(firstPubkey);
            staleFirstCount.resolve(99);
            await expectPostHistoryCountLabel('1件');
            view.unmount();
        } finally {
            animationFrames.restore();
        }
    });

    it('[count-survives-window-move] 古い投稿の表示中でも開始済みの総件数を適用する', async () => {
        const latestPost = createRecord({
            eventId: '1'.repeat(64),
            content: '最新投稿',
        });
        const olderPost = createRecord({
            eventId: '2'.repeat(64),
            content: '古い投稿',
            createdAt: 1_699_999_000,
            postedAt: Date.UTC(2024, 0, 1, 3, 4, 0),
        });
        const deferredCount = createDeferred<number>();
        repositoryMock.getPage.mockResolvedValue([latestPost]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValue([olderPost]);
        repositoryMock.countForPubkey.mockReturnValue(deferredCount.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await findHistoryItem(latestPost.eventId);
        await fireEvent.click(await screen.findByRole('button', {
            name: 'さらに古い投稿を表示',
        }));
        await findHistoryItem(olderPost.eventId);

        deferredCount.resolve(2);
        await expectPostHistoryCountLabel('2件');
    });

    it('[heading-actions-and-menu-summary] 頻繁な操作をヘッダーへ置き、件数と残り操作をメニューに置く', async () => {
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const repairButton = await findRepairButton();
        const calendarButton = screen.getByRole('button', { name: '日付へ移動' });
        const searchButton = screen.getByRole('button', { name: '検索' });
        const menuTrigger = screen.getByRole('button', { name: '投稿履歴メニューを開く' });
        const heading = document.body.querySelector('.post-history-heading');
        const headingActions = document.body.querySelector('.post-history-heading-actions');

        expect(heading).toBeTruthy();
        expect(heading?.querySelector('.post-history-summary-count')).toBeNull();
        expect(headingActions).toBeTruthy();
        expect(Array.from(headingActions!.querySelectorAll('button')).map((button) => button.getAttribute('aria-label'))).toEqual([
            '表示中の投稿付近を再取得',
            '検索',
            '投稿履歴メニューを開く',
        ]);
        expect(repairButton).toBeTruthy();
        expect(calendarButton).toBeTruthy();
        expect(searchButton).toBeTruthy();

        await fireEvent.click(menuTrigger);
        const menu = await screen.findByRole('menu');
        const summary = menu.querySelector<HTMLElement>('.post-history-menu-summary')!;
        expect(summary).toBeTruthy();
        expect(summary.textContent?.trim()).not.toBe('');
        expect(summary.querySelector('button, [role="menuitem"], [tabindex="0"]')).toBeNull();
        expect(summary.compareDocumentPosition(within(menu).getAllByRole('menuitem')[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(within(menu).queryByRole('menuitem', { name: '検索' })).toBeNull();
        expect(within(menu).queryByRole('menuitem', { name: '表示中の投稿付近を再取得' })).toBeNull();
        expect(within(menu).queryByRole('menuitem', { name: '日付へ移動' })).toBeNull();

        await fireEvent.click(searchButton);
        const searchInput = await screen.findByRole('searchbox', { name: '検索' });
        await waitFor(() => expect(document.activeElement).toBe(searchInput));
        const searchToggle = document.querySelector('.post-history-heading-search-button') as HTMLElement;
        expect(searchToggle.getAttribute('aria-label')).toBe('検索を閉じる');
        await fireEvent.click(searchToggle);
    });

    it('[import-menu-button] repairの後、履歴クリアの前にimportを表示する', async () => {
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await openPostHistoryMenu();
        const menuItems = await screen.findAllByRole('menuitem');
        const labels = menuItems.map((item) => item.textContent?.trim());
        expect(labels.indexOf('JSONLをインポート')).toBeGreaterThan(
            labels.indexOf('最新へ戻る'),
        );
        expect(labels.indexOf('JSONLをインポート')).toBeLessThan(
            labels.indexOf('保存済み投稿履歴をクリア'),
        );
    });

    it('[export-menu-button] repair、export、import、履歴クリアの順で表示する', async () => {
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await openPostHistoryMenu();
        const menuItems = await screen.findAllByRole('menuitem');
        const labels = menuItems.map((item) => item.textContent?.trim());
        expect(labels.indexOf('エクスポート')).toBeGreaterThan(
            labels.indexOf('最古へ移動'),
        );
        expect(labels.indexOf('エクスポート')).toBeLessThan(
            labels.indexOf('JSONLをインポート'),
        );
    });

    it('[menu-separators] importの隣に全件取得を置き、履歴クリアの前に区切りを表示する', async () => {
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await openPostHistoryMenu();
        const menu = await screen.findByRole('menu');
        const menuItems = Array.from(menu.querySelectorAll('[role="menuitem"]'));
        const separators = Array.from(
            menu.querySelectorAll('.post-history-menu-separator'),
        );
        const importIndex = menuItems.findIndex(
            (item) => item.textContent?.trim() === 'JSONLをインポート',
        );
        const deleteIndex = menuItems.findIndex(
            (item) => item.textContent?.trim() === '保存済み投稿履歴をクリア',
        );
        const scanIndex = menuItems.findIndex((item) => item.textContent?.trim() === 'postHistory.fullScanTitle');
        expect(scanIndex).toBe(importIndex + 1);
        expect(deleteIndex).toBe(scanIndex + 1);
        expect(
            separators.some(
                (separator) =>
                    Boolean(separator.compareDocumentPosition(menuItems[deleteIndex]) & Node.DOCUMENT_POSITION_FOLLOWING) &&
                    Boolean(menuItems[scanIndex].compareDocumentPosition(separator) & Node.DOCUMENT_POSITION_FOLLOWING),
            ),
        ).toBe(true);
    });

    it('[export-download] menuからJSONLをダウンロードし、ファイル情報とObject URL解放を設定する', async () => {
        vi.useFakeTimers();
        const createObjectURL = vi.fn((_blob: Blob) => 'blob:post-history');
        const revokeObjectURL = vi.fn();
        const originalCreateObjectURL = URL.createObjectURL;
        const originalRevokeObjectURL = URL.revokeObjectURL;
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: createObjectURL,
        });
        Object.defineProperty(URL, 'revokeObjectURL', {
            configurable: true,
            value: revokeObjectURL,
        });
        const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
        postHistoryJsonlExportServiceMock.exportForPubkeyInWorker.mockResolvedValueOnce({
            result: {
                exportedEventCount: 1,
                exportedPostEventCount: 1,
                exportedDeletionEventCount: 0,
                skippedPostCount: 0,
                missingDeletionRawEventCount: 0,
                invalidDeletionRawEventCount: 0,
                isPartial: false,
            },
            blob: new Blob(['{"kind":1}\n'], { type: 'application/x-ndjson;charset=utf-8' }),
        });

        try {
            render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: 'a'.repeat(64),
                },
            });
            await openPostHistoryMenu();
            await fireEvent.click(await screen.findByRole('menuitem', { name: 'エクスポート' }));

            await waitFor(() => {
                expect(postHistoryJsonlExportServiceMock.exportForPubkeyInWorker)
                    .toHaveBeenCalledWith('a'.repeat(64), expect.objectContaining({
                        signal: expect.any(AbortSignal),
                        onProgress: expect.any(Function),
                    }));
                expect(createObjectURL).toHaveBeenCalledOnce();
                expect(click).toHaveBeenCalledOnce();
            });
            const blob = createObjectURL.mock.calls[0][0] as Blob;
            expect(blob).toBeInstanceOf(Blob);
            expect(blob.type).toBe('application/x-ndjson;charset=utf-8');
            const anchor = click.mock.instances[0] as HTMLAnchorElement;
            expect(anchor.download).toMatch(/^ehagaki-post-history-\d{4}-\d{2}-\d{2}\.jsonl$/);
            expect(anchor.href).toContain('blob:post-history');
            await vi.advanceTimersByTimeAsync(1000);
            expect(revokeObjectURL).toHaveBeenCalledWith('blob:post-history');
        } finally {
            Object.defineProperty(URL, 'createObjectURL', {
                configurable: true,
                value: originalCreateObjectURL,
            });
            Object.defineProperty(URL, 'revokeObjectURL', {
                configurable: true,
                value: originalRevokeObjectURL,
            });
            click.mockRestore();
        }
    });

    it('[export-disabled-without-account] pubkeyがない場合はexportを操作不可にする', async () => {
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: null,
            },
        });

        await openPostHistoryMenu();
        const exportItem = await screen.findByRole('menuitem', { name: 'エクスポート' });
        expect(exportItem.getAttribute('data-disabled')).not.toBeNull();
        expect(postHistoryJsonlExportServiceMock.exportForPubkeyInWorker).not.toHaveBeenCalled();
    });

    it('[export-partial] raw event不足を部分成功通知で伝える', async () => {
        const originalCreateObjectURL = URL.createObjectURL;
        const originalRevokeObjectURL = URL.revokeObjectURL;
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: vi.fn((_blob: Blob) => 'blob:partial-export'),
        });
        Object.defineProperty(URL, 'revokeObjectURL', {
            configurable: true,
            value: vi.fn(),
        });
        const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
        postHistoryJsonlExportServiceMock.exportForPubkeyInWorker.mockResolvedValueOnce({
            result: {
                exportedEventCount: 1,
                exportedPostEventCount: 1,
                exportedDeletionEventCount: 0,
                skippedPostCount: 0,
                missingDeletionRawEventCount: 2,
                invalidDeletionRawEventCount: 0,
                isPartial: true,
            },
            blob: new Blob(['{"kind":1}\n'], { type: 'application/x-ndjson;charset=utf-8' }),
        });

        try {
            render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64) },
            });
            await openPostHistoryMenu();
            await fireEvent.click(await screen.findByRole('menuitem', { name: 'エクスポート' }));
            await expect(screen.findByText('1件をエクスポートしました。一部2件は復元できません')).resolves.toBeTruthy();
        } finally {
            click.mockRestore();
            Object.defineProperty(URL, 'createObjectURL', {
                configurable: true,
                value: originalCreateObjectURL,
            });
            Object.defineProperty(URL, 'revokeObjectURL', {
                configurable: true,
                value: originalRevokeObjectURL,
            });
        }
    });

    it('[export-failure] service失敗時はファイルを生成せず失敗通知を表示する', async () => {
        const createObjectURL = vi.fn((_blob: Blob) => 'blob:unexpected');
        const originalCreateObjectURL = URL.createObjectURL;
        Object.defineProperty(URL, 'createObjectURL', {
            configurable: true,
            value: createObjectURL,
        });
        postHistoryJsonlExportServiceMock.exportForPubkeyInWorker.mockRejectedValueOnce(new Error('export failed'));

        try {
            render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64) },
            });
            await openPostHistoryMenu();
            await fireEvent.click(await screen.findByRole('menuitem', { name: 'エクスポート' }));
            await expect(screen.findByText('エクスポートに失敗しました')).resolves.toBeTruthy();
            expect(createObjectURL).not.toHaveBeenCalled();
        } finally {
            Object.defineProperty(URL, 'createObjectURL', {
                configurable: true,
                value: originalCreateObjectURL,
            });
        }
    });

    it('[export-running] export実行中は再実行を操作不可にする', async () => {
        const deferred = createDeferred<any>();
        const syncCancel = vi.fn();
        const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
        relayFetchServiceMock.fetchLatest.mockReturnValueOnce({
            promise: new Promise(() => undefined),
            cancel: syncCancel,
        });
        postHistoryJsonlExportServiceMock.exportForPubkeyInWorker.mockReturnValueOnce(deferred.promise);
        try {
            render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: 'a'.repeat(64),
                    rxNostr: {} as any,
                },
            });

            const refetchButton = await findRepairButton();
            await waitFor(() => expect(refetchButton.getAttribute('aria-busy')).toBe('true'));
            await openPostHistoryMenu();
            await fireEvent.click(await screen.findByRole('menuitem', { name: 'エクスポート' }));
            await waitFor(() => {
                expect(document.querySelector('.post-history-heading .status-loading-placeholder'))
                    .toBeTruthy();
            });
            expect(document.querySelector('.post-history-sync-footer')?.textContent)
                .toContain('リレーと同期中...');
            await openPostHistoryMenu();
            const exportItem = await screen.findByRole('menuitem', { name: 'エクスポート' });
            expect(exportItem.getAttribute('data-disabled')).not.toBeNull();
            deferred.resolve({
                result: {
                    exportedEventCount: 0,
                    exportedPostEventCount: 0,
                    exportedDeletionEventCount: 0,
                    skippedPostCount: 0,
                    missingDeletionRawEventCount: 0,
                    invalidDeletionRawEventCount: 0,
                    isPartial: false,
                },
                blob: new Blob([], { type: 'application/x-ndjson;charset=utf-8' }),
            });
            await new Promise((resolve) => setTimeout(resolve, 0));
            expect(refetchButton.getAttribute('aria-busy')).toBe('true');
        } finally {
            click.mockRestore();
        }
    });

    it('[export-progress] Workerからのphaseと件数進捗を表示する', async () => {
        const deferred = createDeferred<any>();
        postHistoryJsonlExportServiceMock.exportForPubkeyInWorker
            .mockImplementationOnce((_pubkey: string, options: any) => {
                options.onProgress({
                    phase: 'verifying',
                    processed: 25,
                    total: 100,
                });
                return deferred.promise;
            });
        const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
        try {
            render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64) },
            });
            await openPostHistoryMenu();
            await fireEvent.click(await screen.findByRole('menuitem', { name: 'エクスポート' }));
            await expect(screen.findByText('未検証データを検証中... 25/100')).resolves.toBeTruthy();
            deferred.resolve({
                result: {
                    exportedEventCount: 0,
                    exportedPostEventCount: 0,
                    exportedDeletionEventCount: 0,
                    skippedPostCount: 0,
                    missingDeletionRawEventCount: 0,
                    invalidDeletionRawEventCount: 0,
                    isPartial: false,
                },
                blob: new Blob([], { type: 'application/x-ndjson;charset=utf-8' }),
            });
            await new Promise((resolve) => setTimeout(resolve, 0));
        } finally {
            click.mockRestore();
        }
    });

    it('[reply-context] 履歴内の返信投稿の上に返信先を表示し、再表示時は取得済み event を再利用する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? parentRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();

        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });

        const relatedContent = screen.getByText('返信先の投稿');
        const currentContent = screen.getByText('自分の返信');
        expect(
            relatedContent.compareDocumentPosition(currentContent) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(screen.queryByRole('button', { name: '会話の最初を見る' })).toBeNull();
        expect(screen.queryByRole('button', { name: '親投稿を見る' })).toBeNull();
        expect(repositoryMock.getByEventId).toHaveBeenCalledTimes(1);

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を隠す' }));

        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();

        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });
        expect(repositoryMock.getByEventId).toHaveBeenCalledTimes(1);
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[broadcast-menu-related-other-author] 他人の関連投稿にもブロードキャストメニューを表示する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? parentRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        const relatedText = await screen.findByText('返信先の投稿');
        const relatedNode = relatedText.closest('.post-history-thread-node-anchor');
        expect(relatedNode).toBeTruthy();

        await fireEvent.click(
            within(relatedNode as HTMLElement).getByRole('button', {
                name: 'アクションを表示',
            }),
        );

        expect(await screen.findByRole('menuitem', { name: 'ブロードキャスト' })).toBeTruthy();
        expect(await screen.findByText('イベントJSONを表示')).toBeTruthy();
    });

    it('[raw-json-dialog] 投稿メニューから生JSONを開閉しても投稿履歴は閉じない', async () => {
        const post = createRecord({
            content: '生JSONを確認する投稿',
            rawEvent: {
                id: '9'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                created_at: 1_700_000_000,
                tags: [['t', 'ehagaki']],
                content: '生JSONを確認する投稿',
                sig: 'b'.repeat(128),
            },
        });
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        await fireEvent.click(
            within(historyItem).getAllByRole('button', {
                name: 'アクションを表示',
            })[0],
        );
        const menuItems = screen.getAllByRole('menuitem', { hidden: true });
        const rawJsonMenuItem = menuItems.find((item) =>
            item.textContent?.includes('イベントJSONを表示'),
        );
        expect(rawJsonMenuItem).toBeTruthy();
        await fireEvent.click(rawJsonMenuItem as HTMLElement);

        const rawJsonDialog = await screen.findByRole('dialog', {
            name: 'イベントJSON',
        });
        expect(rawJsonDialog.textContent).toContain('"content": "生JSONを確認する投稿"');
        expect(rawJsonDialog.textContent).toContain('"tags": [');

        await fireEvent.click(within(rawJsonDialog).getByRole('button', {
            name: '閉じる',
        }));

        await waitFor(() => {
            expect(screen.queryByRole('dialog', { name: 'イベントJSON' })).toBeNull();
        });
        expect(await screen.findByRole('dialog', { name: '投稿履歴' })).toBeTruthy();
    });

    it('[quote-preview-cache-first] qタグ付き投稿の下に引用プレビューを自動表示し、履歴DBを優先する', async () => {
        const quoteId = '6'.repeat(64);
        const quoteUri = createQuoteNoteUri(quoteId);
        const { quotedRecord, post } = createQuoteContextRecords({
            quoteId,
            postContent: ['前文', quoteUri, '後文'].join('\n'),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === quoteId ? quotedRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const queries = within(historyItem);

        await waitFor(() => {
            expect(queries.getByText('引用元の投稿')).toBeTruthy();
        });

        const quotedContent = queries.getByText('引用元の投稿');
        const historyText = historyItem.textContent ?? '';
        expect(historyText).toContain('前文');
        expect(historyText).toContain('後文');
        expect(historyText).not.toContain(quoteUri);
        expect(queries.getByLabelText('postHistory.mediaNotCached image.jpg')).toBeTruthy();
        expect(historyText.indexOf('前文')).toBeLessThan(historyText.indexOf(quotedContent.textContent ?? ''));
        expect(contextFetchServiceMock.fetchEventById).not.toHaveBeenCalled();
        expect(repositoryMock.getByEventId).toHaveBeenCalledTimes(1);
    });

    it.each([0, 1])('[quote-preview-kind42-reaction] kind 42 quote with %i reactions keeps the heart independent of the count', async (count) => {
        const { quotedRecord, post, quoteId } = createQuoteContextRecords({ quoteKind: 42 });
        quotedRecord.createdAt = 1_699_999_500;
        quotedRecord.postedAt = quotedRecord.createdAt * 1000;
        quotedRecord.media = [];
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === quoteId ? quotedRecord : null,
        );
        const reaction = createDirectReplyEventRecord({
            parentEventId: quoteId,
            kind: 7,
            discoveredAs: ['reaction'],
            rawEvent: {
                id: '4'.repeat(64), pubkey: 'd'.repeat(64), kind: 7, content: '+',
                tags: [['e', quoteId], ['p', quotedRecord.pubkeyHex], ['k', '42']],
                created_at: 1_700_000_010, sig: 'f'.repeat(128),
            },
        });
        replyEventsRepositoryMock.getChildInteractions.mockImplementation(async (parentEventId: string) =>
            parentEventId === quoteId && count > 0 ? [reaction] : [],
        );
        setPostHistoryDialogTranslationOverrides({ 'reaction.action': 'リアクションする' });
        const onReactionPost = vi.fn(() => true);
        const onClose = vi.fn();
        render(PostHistoryDialog, {
            props: {
                show: true, onClose, pubkeyHex: 'a'.repeat(64),
                onReplyPost: vi.fn(), onQuotePost: vi.fn(), onReactionPost,
            },
        });
        const historyItem = await findHistoryItem(post.eventId);
        const quoteCard = (await within(historyItem).findByText('引用元の投稿'))
            .closest<HTMLElement>('.post-history-related-card')!;
        const actions = within(quoteCard);
        const heart = await actions.findByRole('button', { name: 'リアクションする' });
        expect(actions.queryByRole('button', { name: 'リプライ' })).toBeNull();
        expect(actions.queryByRole('button', { name: '引用' })).toBeNull();
        expect(quoteCard.querySelector('.post-preview-reaction-chip')).toBeNull();
        if (count === 0) {
            await waitFor(() => expect(replyEventsRepositoryMock.getChildInteractions)
                .toHaveBeenCalledWith(quoteId, expect.objectContaining({ targetKind: 42 })));
            expect(quoteCard.querySelector('.post-preview-reactions-button')).toBeNull();
        } else {
            const countButton = await actions.findByRole('button', { name: 'リアクション 1件を表示' });
            expect(countButton.textContent?.trim()).toBe('1');
            expect(countButton).not.toBe(heart);
            await fireEvent.click(countButton);
            await waitFor(() => expect(quoteCard.querySelectorAll('.post-preview-reaction-chip')).toHaveLength(1));
            expect(onReactionPost).not.toHaveBeenCalled();
            expect(onClose).not.toHaveBeenCalled();
            await fireEvent.click(actions.getByRole('button', { name: 'リアクションを隠す' }));
            expect(quoteCard.querySelector('.post-preview-reaction-chip')).toBeNull();
        }
        await fireEvent.click(heart);
        await waitFor(() => expect(onClose).toHaveBeenCalledOnce());
        expect(onReactionPost).toHaveBeenCalledOnce();
        expect(onReactionPost).toHaveBeenCalledWith(expect.objectContaining({
            eventId: quoteId, pubkeyHex: quotedRecord.pubkeyHex, kind: 42, rawEvent: quotedRecord.rawEvent,
        }));
    });

    it('[quote-preview-menu] 引用プレビューにメニューを表示し、他人の投稿では削除を出さない', async () => {
        const quoteId = '6'.repeat(64);
        const { quotedRecord, post } = createQuoteContextRecords({
            quoteId,
            quoteAuthorPubkey: 'e'.repeat(64),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === quoteId ? quotedRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const relatedCard = (await within(historyItem).findByText('引用元の投稿'))
            .closest('.post-history-related-card');
        expect(relatedCard).toBeTruthy();

        await fireEvent.click(
            within(relatedCard as HTMLElement).getByRole('button', {
                name: 'アクションを表示',
            }),
        );

        expect(await screen.findByRole('menuitem', { name: 'neventをコピー' })).toBeTruthy();
        expect(await screen.findByText('イベントJSONを表示')).toBeTruthy();
        expect(screen.queryByRole('menuitem', { name: '削除' })).toBeNull();
    });

    it('[quote-preview-menu-own-post] 自分の引用元投稿では削除メニューを表示する', async () => {
        const quoteId = '6'.repeat(64);
        const { quotedRecord, post } = createQuoteContextRecords({
            quoteId,
            quoteAuthorPubkey: 'a'.repeat(64),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === quoteId ? quotedRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const relatedCard = (await within(historyItem).findByText('引用元の投稿'))
            .closest('.post-history-related-card');
        expect(relatedCard).toBeTruthy();

        await fireEvent.click(
            within(relatedCard as HTMLElement).getByRole('button', {
                name: 'アクションを表示',
            }),
        );

        expect(await screen.findByRole('menuitem', { name: '削除' })).toBeTruthy();
    });

    it('[quote-preview-menu-isolated] 引用元が履歴にも表示されている場合、押した側のメニューだけを開く', async () => {
        const quoteId = '6'.repeat(64);
        const { quotedRecord, post } = createQuoteContextRecords({
            quoteId,
            postId: '5'.repeat(64),
            quoteAuthorPubkey: 'a'.repeat(64),
        });

        repositoryMock.getPage.mockResolvedValue([post, quotedRecord]);
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === quoteId ? quotedRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const quotingHistoryItem = await findHistoryItem(post.eventId);
        const quotedHistoryItem = await findHistoryItem(quoteId);
        const relatedCard = (await within(quotingHistoryItem).findByText('引用元の投稿'))
            .closest('.post-history-related-card');
        expect(relatedCard).toBeTruthy();

        const quotePreviewMenuButton = within(relatedCard as HTMLElement).getByRole('button', {
            name: 'アクションを表示',
        });
        const quotedHistoryMenuContainer = quotedHistoryItem.querySelector(
            '.post-preview-header-right',
        );
        expect(quotedHistoryMenuContainer).toBeTruthy();
        const quotedHistoryMenuButton = () =>
            within(quotedHistoryMenuContainer as HTMLElement).getByRole('button', {
                name: 'アクションを表示',
            });

        await fireEvent.click(quotePreviewMenuButton);

        await waitFor(() => {
            expect(quotePreviewMenuButton.getAttribute('aria-expanded')).toBe('true');
            expect(quotedHistoryMenuButton().getAttribute('aria-expanded')).toBe('false');
        });

        await fireEvent.click(quotedHistoryMenuButton());

        await waitFor(() => {
            expect(quotePreviewMenuButton.getAttribute('aria-expanded')).toBe('false');
            expect(quotedHistoryMenuButton().getAttribute('aria-expanded')).toBe('true');
        });
    });

    it('[related-card-footer-structure] 返信先・引用は同じフッターを使い、各カードの投稿をリポストする', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const { quotedRecord, post: quotePost } = createQuoteContextRecords({
            postId: post.eventId,
            quoteId: '7'.repeat(64),
        });
        post.tags = [...post.tags, ...quotePost.tags];
        post.rawEvent = { ...post.rawEvent, tags: post.tags };
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) => {
            if (eventId === replyId) {
                return parentRecord;
            }

            return eventId === quotedRecord.eventId ? quotedRecord : null;
        });
        setPostHistoryDialogTranslationOverrides({ 'repost.action': 'リポスト' });
        const onRepostPost = vi.fn().mockResolvedValue({ success: true });
        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                onRepostPost,
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await screen.findByText('返信先の投稿');
        await screen.findByText('引用元の投稿');

        for (const { content, eventId } of [parentRecord, quotedRecord]) {
            const card = screen.getByText(content).closest('.post-history-related-card');
            expect(card).toBeTruthy();

            const footer = (card as HTMLElement).querySelector('.post-preview-footer');
            expect(footer).toBeTruthy();
            expect(Array.from(footer!.children).map((element) => {
                if (element.classList.contains('post-preview-footer-left')) {
                    return 'left';
                }
                if (element.classList.contains('post-preview-footer-actions')) {
                    return 'actions';
                }
                return element.classList.contains('post-preview-footer-right') ? 'right' : 'unknown';
            })).toEqual(['left', 'actions', 'right']);
            expect(footer!.querySelector('.post-preview-footer-left .post-preview-date')).toBeTruthy();
            const menuTrigger = within(footer!.querySelector('.post-preview-footer-right') as HTMLElement).getByRole('button', {
                name: 'アクションを表示',
            });
            await fireEvent.click(menuTrigger);
            await fireEvent.click(await screen.findByRole('menuitem', { name: 'リポスト' }));
            expect(onRepostPost).toHaveBeenLastCalledWith(
                expect.objectContaining({ eventId }), expect.any(Function),
            );
        }

        expect(document.querySelector('.post-history-related-card-footer')).toBeNull();
    });

    it('[quote-preview-nested] 引用の中に引用の引用まで表示し、その先は取得しない', async () => {
        const level3Id = '3'.repeat(64);
        const level2Id = '2'.repeat(64);
        const level1Id = '1'.repeat(64);
        const level3Uri = createQuoteNoteUri(level3Id);
        const level2Uri = createQuoteNoteUri(level2Id);
        const quoteEvent = (id: string, pubkey: string, content: string, quotedId: string) => ({
            id, pubkey, kind: 1, content, tags: [['q', quotedId, 'wss://quote.example.com/', 'd'.repeat(64)]],
            created_at: 1_699_999_000, sig: '8'.repeat(128),
        });
        const level2 = quoteEvent(level2Id, 'd'.repeat(64), `引用の引用
${level3Uri}`, level3Id);
        const level1 = quoteEvent(level1Id, 'e'.repeat(64), `一段目の引用
${level2Uri}`, level2Id);
        const { post } = createQuoteContextRecords({ quoteId: level1Id });
        const events = new Map([[level1Id, level1], [level2Id, level2]]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockImplementation((_runtime: unknown, params: { eventId: string }) => ({
            promise: Promise.resolve({ event: events.get(params.eventId) ?? null, relayUrl: 'wss://quote.example.com/' }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64), rxNostr: {} as any },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const nestedCard = await waitFor(() => {
            const card = historyItem.querySelector('.post-history-related-card .post-history-related-card');
            expect(card?.textContent).toContain('引用の引用');
            return card as HTMLElement;
        });
        const outerCard = nestedCard.parentElement!.closest('.post-history-related-card') as HTMLElement;
        expect(outerCard.textContent).toContain('一段目の引用');
        // The first-level card shows its quote as a card, so its URI leaves the text.
        expect(outerCard.textContent).not.toContain(level2Uri);
        // The last level keeps its own quote URI, and nothing beyond it is drawn or fetched.
        expect(nestedCard.textContent).toContain(level3Uri);
        expect(nestedCard.querySelector('.post-history-related-card, .post-history-quote-status-card')).toBeNull();
        const fetchedIds = contextFetchServiceMock.fetchEventById.mock.calls.map(([, params]) => params.eventId);
        expect(fetchedIds).toEqual(expect.arrayContaining([level1Id, level2Id]));
        expect(fetchedIds).not.toContain(level3Id);
    });

    it('[quote-preview-dedupe] 同じ引用先を複数投稿が参照しても1回だけ取得する', async () => {
        const quoteId = '6'.repeat(64);
        const { quotedRecord, post: firstPost } = createQuoteContextRecords({
            postId: '5'.repeat(64),
            postContent: '自分の引用その1',
            quoteId,
        });
        const { post: secondPost } = createQuoteContextRecords({
            postId: '7'.repeat(64),
            postContent: '自分の引用その2',
            quoteId,
        });

        repositoryMock.getPage.mockResolvedValue([firstPost, secondPost]);
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event: quotedRecord.rawEvent,
                relayUrl: 'wss://quote.example.com/',
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const firstHistoryItem = await findHistoryItem(firstPost.eventId);
        const secondHistoryItem = await findHistoryItem(secondPost.eventId);

        await waitFor(() => {
            expect(within(firstHistoryItem).getByText('引用元の投稿')).toBeTruthy();
            expect(within(secondHistoryItem).getByText('引用元の投稿')).toBeTruthy();
        });

        expect(repositoryMock.getByEventId).toHaveBeenCalledTimes(1);
        expect(contextFetchServiceMock.fetchEventById).toHaveBeenCalledTimes(1);
    });

    it('[quote-preview-nip09] tombstone がある引用先は削除済みラベルを表示する', async () => {
        const quoteId = '6'.repeat(64);
        const quoteUri = createQuoteNoteUri(quoteId);
        const { post, quoteAuthorPubkey } = createQuoteContextRecords({
            quoteId,
            postContent: quoteUri,
        });
        const deletedTargets = new Map<string, Set<string>>([
            [quoteAuthorPubkey, new Set([quoteId])],
        ]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        deletionRequestsRepositoryMock.getDeletedTargets.mockResolvedValue(deletedTargets);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const queries = within(historyItem);

        await waitFor(() => {
            expectQuotePreviewStatus(historyItem, '引用元削除済み');
        });

        expect(historyItem.textContent).not.toContain(quoteUri);
        expect(queries.queryByText('引用元の投稿')).toBeNull();
        expect(contextFetchServiceMock.fetchEventById).not.toHaveBeenCalled();
    });

    it('[quote-preview-not-found] qタグ対象が見つからない場合は未検出ラベルを表示する', async () => {
        const quoteId = '6'.repeat(64);
        const quoteUri = createQuoteNeventUri(quoteId, undefined, ['wss://quote.example.com/']);
        const { post } = createQuoteContextRecords({
            quoteId,
            postContent: quoteUri,
            includeAuthorHint: false,
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event: null,
                relayUrl: null,
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const queries = within(historyItem);

        await waitFor(() => {
            expectQuotePreviewStatus(historyItem, '引用投稿が見つかりませんでした');
        });

        expect(historyItem.textContent).not.toContain(quoteUri);
        expect(queries.queryByText('引用元削除済み')).toBeNull();
    });

    it('[quote-preview-loading] 引用読込中は inline quote URI を表示せず loading ラベルを出す', async () => {
        const quoteId = '8'.repeat(64);
        const quoteUri = createQuoteNeventUri(quoteId, 'e'.repeat(64), ['wss://quote.example.com/']);
        const deferred = createDeferred<{ event: null; relayUrl: string | null }>();
        const { post } = createQuoteContextRecords({
            quoteId,
            postContent: ['導入', quoteUri, '末尾'].join('\n'),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const historyItem = await findHistoryItem(post.eventId);

        await waitFor(() => {
            expectQuotePreviewStatus(historyItem, '引用投稿を読み込み中...');
        });

        expect(historyItem.textContent).toContain('導入');
        expect(historyItem.textContent).toContain('末尾');
        expect(historyItem.textContent).not.toContain(quoteUri);

        deferred.resolve({
            event: null,
            relayUrl: null,
        });
    });

    it('[quote-preview-retry] 引用取得失敗時は retry を表示し、再試行で解決できる', async () => {
        const quoteId = '9'.repeat(64);
        const quoteUri = createQuoteNoteUri(quoteId);
        const { quotedRecord, post } = createQuoteContextRecords({
            quoteId,
            postContent: quoteUri,
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        const failedFetchPromise = Promise.reject(new Error('fetch failed'));
        void failedFetchPromise.catch(() => undefined);
        contextFetchServiceMock.fetchEventById
            .mockReturnValueOnce({
                promise: failedFetchPromise,
                cancel: vi.fn(),
            })
            .mockReturnValueOnce({
                promise: Promise.resolve({
                    event: quotedRecord.rawEvent,
                    relayUrl: 'wss://quote.example.com/',
                }),
                cancel: vi.fn(),
            });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const queries = within(historyItem);

        await waitFor(() => {
            expectQuotePreviewStatus(historyItem, '引用投稿を取得できませんでした');
        });

        expect(historyItem.textContent).not.toContain(quoteUri);
        await fireEvent.click(queries.getByRole('button', { name: '再試行' }));

        await waitFor(() => {
            expect(queries.getByText('引用元の投稿')).toBeTruthy();
        });

        expect(contextFetchServiceMock.fetchEventById).toHaveBeenCalledTimes(2);
    });

    it('[reply-context-scroll] 返信先の展開と折りたたみで起点投稿の表示位置を維持する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? parentRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await screen.findByText('自分の返信');
        const historyContainer = document.querySelector('.post-history-container') as HTMLDivElement;
        historyContainer.scrollTop = 100;
        const getBoundingClientRectSpy = vi
            .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
            .mockImplementation(function (this: HTMLElement) {
                if (this.classList.contains('post-history-container')) {
                    return createMockRect(0, 600);
                }

                if (
                    this.dataset.postHistoryThreadAnchorScopeId === post.eventId &&
                    this.dataset.postHistoryThreadAnchorEventId === post.eventId
                ) {
                    const hasParent = screen.queryByText('返信先の投稿') !== null;
                    const scrollOffset = historyContainer.scrollTop - 100;
                    return createMockRect((hasParent ? 260 : 160) - scrollOffset, 80);
                }

                return createMockRect(0, 0);
            });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
            expect(historyContainer.scrollTop).toBe(200);
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を隠す' }));
        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
            expect(historyContainer.scrollTop).toBe(100);
        });

        getBoundingClientRectSpy.mockRestore();
    });

    it('[reply-context-nip09] 既存tombstoneがある返信先は削除済みラベルを表示しparent cardを表示しない', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deletedTargets = new Map<string, Set<string>>([
            [parentRecord.pubkeyHex, new Set([replyId])],
        ]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? parentRecord : null,
        );
        deletionRequestsRepositoryMock.getDeletedTargets.mockResolvedValue(deletedTargets);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
            expect(screen.getByText('返信先削除済み')).toBeTruthy();
        });
        expect(screen.queryByText('返信先が見つかりませんでした')).toBeNull();
        expect(screen.queryByRole('button', { name: '返信先削除済み' })).toBeNull();
        expect(screen.queryByRole('button', { name: '返信先を隠す' })).toBeNull();
        expect(deletionFetchServiceMock.fetchDeletionRequests).not.toHaveBeenCalled();
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[reply-context-nip09] postHistory側で削除済みの返信先は削除済みラベルを表示する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deletedParentRecord = {
            ...parentRecord,
            deletedAt: 1_700_000_100,
            deletionEventId: 'delete-event-id',
        };

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? deletedParentRecord : null,
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
            expect(screen.getByText('返信先削除済み')).toBeTruthy();
        });
        expect(deletionFetchServiceMock.fetchDeletionRequests).not.toHaveBeenCalled();
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[reply-context-nip09] cached parentNodeが既存tombstoneに一致する場合は再表示せず削除済みにする', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deletedTargets = new Map<string, Set<string>>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        deletionRequestsRepositoryMock.getDeletedTargets.mockImplementation(async () => deletedTargets);
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event: parentRecord.rawEvent,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を隠す' }));
        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
        });

        deletedTargets.set(parentRecord.pubkeyHex, new Set([replyId]));
        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
            expect(screen.getByText('返信先削除済み')).toBeTruthy();
        });
        expect(contextFetchServiceMock.fetchEventById).toHaveBeenCalledTimes(1);
    });

    it('[reply-context-nip09] cached parentNodeにvalid kind:5が後から見つかる場合は削除済みにする', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deletedTargets = new Map<string, Set<string>>();
        let deletionFetchReturnsDeletion = false;

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        deletionRequestsRepositoryMock.getDeletedTargets.mockImplementation(async () => deletedTargets);
        deletionRequestsRepositoryMock.upsertValidDeletionRequests.mockImplementation(async ({ targetEvents, deletionEvents }: any) => {
            for (const item of deletionEvents) {
                for (const targetEvent of targetEvents) {
                    const hasTargetTag = item.event.tags.some((tag: string[]) =>
                        tag[0] === 'e' && tag[1] === targetEvent.id,
                    );
                    if (item.event.kind === 5 && item.event.pubkey === targetEvent.pubkey && hasTargetTag) {
                        const eventIds = deletedTargets.get(targetEvent.pubkey) ?? new Set<string>();
                        eventIds.add(targetEvent.id);
                        deletedTargets.set(targetEvent.pubkey, eventIds);
                    }
                }
            }
            return {
                insertedCount: deletionEvents.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event: parentRecord.rawEvent,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        });
        deletionFetchServiceMock.fetchDeletionRequests.mockImplementation(() => ({
            promise: Promise.resolve({
                events: deletionFetchReturnsDeletion
                    ? [{
                        event: createDeletionEvent({
                            targetEventId: replyId,
                            pubkey: parentRecord.pubkeyHex,
                        }),
                        relayUrls: ['wss://relay.example.com/'],
                    }]
                    : [],
                fetchedAt: 1_700_000_050,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を隠す' }));
        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
        });

        deletionFetchReturnsDeletion = true;
        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
            expect(screen.getByText('返信先削除済み')).toBeTruthy();
        });
        expect(contextFetchServiceMock.fetchEventById).toHaveBeenCalledTimes(1);
        expect(deletionRequestsRepositoryMock.upsertValidDeletionRequests).toHaveBeenCalledWith(expect.objectContaining({
            targetEvents: [parentRecord.rawEvent],
            deletionEvents: [expect.objectContaining({
                event: expect.objectContaining({ kind: 5, pubkey: parentRecord.pubkeyHex }),
            })],
        }));
    });

    it('[reply-context-delete] 表示中の返信先が削除成功扱いになるとparent cardを消して削除済みラベルを表示する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const ownParentRecord = {
            ...parentRecord,
            pubkeyHex: 'a'.repeat(64),
            content: '削除対象返信先',
            rawEvent: {
                ...parentRecord.rawEvent,
                pubkey: 'a'.repeat(64),
                content: '削除対象返信先',
            },
        };

        repositoryMock.getPage.mockResolvedValue([ownParentRecord, post]);
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? ownParentRecord : null,
        );
        postDeletionServiceMock.requestDeletion.mockResolvedValue({
            success: true,
            eventId: 'delete-event-id',
            deletionEventId: 'delete-event-id',
            deletedAt: 1_700_000_100,
            deletionEvent: createDeletionEvent({
                targetEventId: replyId,
                pubkey: ownParentRecord.pubkeyHex,
            }),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await screen.findByText('自分の返信');
        const replyHistoryItem = document.querySelector(`[data-post-history-event-id="${post.eventId}"]`);
        expect(replyHistoryItem).toBeTruthy();
        const replyQueries = within(replyHistoryItem as HTMLElement);

        await fireEvent.click(await replyQueries.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(replyQueries.getByText('削除対象返信先')).toBeTruthy();
        });

        const parentHistoryItem = document.querySelector(`[data-post-history-event-id="${replyId}"]`);
        expect(parentHistoryItem).toBeTruthy();
        await fireEvent.click(within(parentHistoryItem as HTMLElement).getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '削除' }));
        await fireEvent.click(await screen.findByRole('button', { name: '送信' }));

        await waitFor(() => {
            expect(replyQueries.queryByText('削除対象返信先')).toBeNull();
            expect(replyQueries.getByText('返信先削除済み')).toBeTruthy();
        });
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[reply-context-nip09] pubkey不一致のkind:5は返信先を削除済み扱いにしない', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? parentRecord : null,
        );
        deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
            promise: Promise.resolve({
                events: [{
                    event: createDeletionEvent({
                        targetEventId: replyId,
                        pubkey: '9'.repeat(64),
                    }),
                    relayUrls: ['wss://relay.example.com/'],
                }],
                fetchedAt: 1_700_000_050,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });
        expect(screen.queryByText('返信先削除済み')).toBeNull();
        expect(screen.getByRole('button', { name: '返信先を隠す' })).toBeTruthy();
        expect(deletionRequestsRepositoryMock.upsertValidDeletionRequests).toHaveBeenCalled();
    });

    it('[reply-context-nip09] network取得した返信先にvalid kind:5があれば保存して表示しない', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deletedTargets = new Map<string, Set<string>>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        deletionRequestsRepositoryMock.getDeletedTargets.mockImplementation(async () => deletedTargets);
        deletionRequestsRepositoryMock.upsertValidDeletionRequests.mockImplementation(async ({ targetEvents, deletionEvents }: any) => {
            for (const item of deletionEvents) {
                for (const targetEvent of targetEvents) {
                    const hasTargetTag = item.event.tags.some((tag: string[]) =>
                        tag[0] === 'e' && tag[1] === targetEvent.id,
                    );
                    if (item.event.kind === 5 && item.event.pubkey === targetEvent.pubkey && hasTargetTag) {
                        const eventIds = deletedTargets.get(targetEvent.pubkey) ?? new Set<string>();
                        eventIds.add(targetEvent.id);
                        deletedTargets.set(targetEvent.pubkey, eventIds);
                    }
                }
            }
            return {
                insertedCount: 1,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event: parentRecord.rawEvent,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        });
        deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
            promise: Promise.resolve({
                events: [{
                    event: createDeletionEvent({
                        targetEventId: replyId,
                        pubkey: parentRecord.pubkeyHex,
                    }),
                    relayUrls: ['wss://relay.example.com/'],
                }],
                fetchedAt: 1_700_000_050,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
            expect(screen.getByText('返信先削除済み')).toBeTruthy();
        });
        expect(screen.queryByText('返信先が見つかりませんでした')).toBeNull();
        expect(screen.queryByRole('button', { name: '返信先削除済み' })).toBeNull();
        expect(screen.queryByRole('button', { name: '返信先を隠す' })).toBeNull();
        expect(contextFetchServiceMock.fetchEventById).toHaveBeenCalled();
        expect(deletionRequestsRepositoryMock.upsertValidDeletionRequests).toHaveBeenCalledWith(expect.objectContaining({
            targetEvents: [parentRecord.rawEvent],
            deletionEvents: [expect.objectContaining({
                event: expect.objectContaining({ kind: 5, pubkey: parentRecord.pubkeyHex }),
            })],
        }));
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[reply-context-nip09] 取得失敗時は返信先削除済みと誤表示しない', async () => {
        const { post } = createReplyContextRecords();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event: null,
                relayUrl: null,
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(screen.getByText('返信先が見つかりませんでした')).toBeTruthy();
        });
        expect(screen.queryByText('返信先削除済み')).toBeNull();
        expect(screen.getByRole('button', { name: '返信先を隠す' })).toBeTruthy();
    });

    it('[reply-context-cache-first] cached parentはdeletion fetch完了前に表示する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deferredDeletion = createDeferred<any>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? parentRecord : null,
        );
        deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
            promise: deferredDeletion.promise,
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await waitFor(() => {
            expect(deletionFetchServiceMock.fetchDeletionRequests).toHaveBeenCalled();
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
            const toggleButton = screen.getByRole('button', { name: '返信先を隠す' });
            expect(toggleButton).toBeTruthy();
            expect((toggleButton as HTMLButtonElement).disabled).toBe(false);
            expect(toggleButton.querySelector('.post-history-thread-action-spinner')).toBeNull();
        });
    });

    it('[reply-context-loading] 400ms以内に返信先を解決できた場合はローダーを表示しない', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deferredRecord = createDeferred<any>();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation((eventId: string) =>
            eventId === replyId ? deferredRecord.promise : Promise.resolve(null),
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();
        const toggleButton = screen.getByRole('button', { name: '返信先を隠す' });
        expect((toggleButton as HTMLButtonElement).disabled).toBe(false);
        expect(toggleButton.querySelector('.post-history-thread-action-spinner')).toBeNull();
        await wait(350);
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();

        deferredRecord.resolve(parentRecord);
        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });

        await wait(80);
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();
    });

    it('[reply-context-loading] 400msを超えても取得中の場合はカード側ローダーを表示しない', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deferredRecord = createDeferred<any>();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation((eventId: string) =>
            eventId === replyId ? deferredRecord.promise : Promise.resolve(null),
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));

        await wait(350);
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();

        await wait(80);
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();
        expect(
            screen
                .getByRole('button', { name: '返信先を隠す' })
                .querySelector('.post-history-thread-action-spinner'),
        ).toBeTruthy();

        deferredRecord.resolve(parentRecord);
        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();
    });

    it('[reply-context-loading] loading中に閉じるとtimerを消し、完了後の再表示はローダーなしでeventを再利用する', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const deferredRecord = createDeferred<any>();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation((eventId: string) =>
            eventId === replyId ? deferredRecord.promise : Promise.resolve(null),
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await wait(350);
        await fireEvent.click(await screen.findByRole('button', { name: '返信先を隠す' }));

        await wait(120);
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();

        deferredRecord.resolve(parentRecord);
        await waitFor(() => {
            expect(screen.queryByText('返信先の投稿')).toBeNull();
        });
        expect(repositoryMock.getByEventId).toHaveBeenCalledTimes(1);

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();
        await waitFor(() => {
            expect(screen.getByText('返信先の投稿')).toBeTruthy();
        });
        expect(repositoryMock.getByEventId).toHaveBeenCalledTimes(1);
    });

    it('[reply-context-loading] dialog close時にtimerとvisual loading stateをcleanupする', async () => {
        const { post, replyId } = createReplyContextRecords();
        const deferredRecord = createDeferred<any>();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation((eventId: string) =>
            eventId === replyId ? deferredRecord.promise : Promise.resolve(null),
        );

        const { rerender } = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await wait(350);

        await rerender({
            show: false,
            onClose: vi.fn(),
            pubkeyHex: 'a'.repeat(64),
        });
        await wait(120);

        expect(screen.queryByText('関連投稿を読み込み中...')).toBeNull();
        expect(screen.queryByText('返信先の投稿')).toBeNull();
    });

    it('[thread-graph-parent] 関連イベントからさらに返信先を1段ずつ展開できる', async () => {
        const parentEventId = '2'.repeat(64);
        const grandParentEventId = '5'.repeat(64);
        const post = createRecord({
            eventId: '1'.repeat(64),
            rawEvent: {
                id: '1'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の返信',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の返信',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            media: [],
        });
        const parentEvent = {
            id: parentEventId,
            pubkey: 'd'.repeat(64),
            kind: 1,
            content: '他人の返信先',
            tags: [['e', grandParentEventId, 'wss://grand.example.com/', 'reply']],
            created_at: 1_699_999_000,
            sig: 'e'.repeat(128),
        };
        const grandParentEvent = {
            id: grandParentEventId,
            pubkey: 'e'.repeat(64),
            kind: 1,
            content: '返信先のさらに返信先',
            tags: [],
            created_at: 1_699_998_000,
            sig: 'f'.repeat(128),
        };

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                event: params.eventId === parentEventId ? parentEvent : grandParentEvent,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('他人の返信先')).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('返信先のさらに返信先')).toBeTruthy();
        });
        expect(contextFetchServiceMock.fetchEventById).toHaveBeenCalledTimes(2);
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[thread-graph-parent-media] 返信先カードで既存メディア表示を再利用する', async () => {
        const parentEventId = '2'.repeat(64);
        const parentImageUrl = 'https://example.com/parent-related.jpg';
        const post = createRecord({
            eventId: '1'.repeat(64),
            rawEvent: {
                id: '1'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の返信',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の返信',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            media: [],
        });
        const parentEvent = {
            id: parentEventId,
            pubkey: 'd'.repeat(64),
            kind: 1,
            content: '他人の返信先\n' + parentImageUrl,
            tags: [
                ['imeta', `url ${parentImageUrl}`, 'm image/jpeg', 'alt 返信先画像'],
            ],
            created_at: 1_699_999_000,
            sig: 'e'.repeat(128),
        };

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                event: params.eventId === parentEventId ? parentEvent : null,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        }));
        mockCachedImagePreviews({
            [parentImageUrl]: 'blob:parent-related-image',
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('他人の返信先')).toBeTruthy();
            expect(screen.getByAltText('返信先画像')).toBeTruthy();
        });
        expect(screen.queryByText(parentImageUrl)).toBeNull();
    });

    it('[thread-graph-related-emoji] 事前追加済みの直接親から親の親と返信を走査し共有emoji状態へ登録する', async () => {
        const anchorEventId = '1'.repeat(64);
        const parentEventId = '2'.repeat(64);
        const grandParentEventId = '5'.repeat(64);
        const parentReplyEventId = '6'.repeat(64);
        const grandParentEmojiUrl = 'https://example.com/grand-parent.webp';
        const parentReplyEmojiUrl = 'https://example.com/parent-reply.webp';
        const post = createRecord({
            eventId: anchorEventId,
            rawEvent: {
                id: anchorEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の返信',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の返信',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            media: [],
        });
        const parentEvent = {
            id: parentEventId,
            pubkey: 'd'.repeat(64),
            kind: 1,
            content: '直接の親',
            tags: [['e', grandParentEventId, 'wss://grand.example.com/', 'reply']],
            created_at: 1_699_999_000,
            sig: 'e'.repeat(128),
        };
        const grandParentEvent = {
            id: grandParentEventId,
            pubkey: 'e'.repeat(64),
            kind: 1,
            content: '親の親 :grand:',
            tags: [['emoji', 'grand', grandParentEmojiUrl]],
            created_at: 1_699_998_000,
            sig: 'f'.repeat(128),
        };
        const parentReply = createDirectReplyEventRecord({
            eventId: parentReplyEventId,
            parentEventId,
            content: '親側の返信 :child:',
            rawEvent: {
                id: parentReplyEventId,
                pubkey: 'f'.repeat(64),
                kind: 1,
                content: '親側の返信 :child:',
                tags: [
                    ['e', parentEventId, 'wss://parent.example.com/', 'reply'],
                    ['emoji', 'child', parentReplyEmojiUrl],
                ],
                created_at: 1_699_999_500,
                sig: 'a'.repeat(128),
            },
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (eventId: string) =>
            eventId === parentEventId ? [parentReply] : [],
        );
        contextFetchServiceMock.fetchEventById.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                event: params.eventId === parentEventId
                    ? parentEvent
                    : params.eventId === grandParentEventId
                        ? grandParentEvent
                        : null,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        const parentCard = (await screen.findByText('直接の親'))
            .closest('.post-history-related-card') as HTMLElement;
        expect(parentCard).toBeTruthy();

        await fireEvent.click(within(parentCard).getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '関連イベントを確認' }));
        await waitFor(() => {
            expect(screen.getByText('親側の返信')).toBeTruthy();
        });

        await fireEvent.click(within(parentCard).getByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('親の親')).toBeTruthy();
        });

        await waitFor(() => {
            expect(customEmojiMock.preloadCustomEmojiImageWithMeta).toHaveBeenCalledWith(
                grandParentEmojiUrl,
                { signal: expect.any(AbortSignal) },
            );
            expect(customEmojiMock.preloadCustomEmojiImageWithMeta).toHaveBeenCalledWith(
                parentReplyEmojiUrl,
                { signal: expect.any(AbortSignal) },
            );
            expect(screen.getByRole('img', { name: ':grand:' })).toBeTruthy();
            expect(screen.getByRole('img', { name: ':child:' })).toBeTruthy();
            expect(document.querySelectorAll('.post-history-custom-emoji-placeholder')).toHaveLength(0);
        });
    });

    it('[thread-graph-parent-scroll] 関連node内の返信先展開で起点nodeの表示位置を維持する', async () => {
        const parentEventId = '2'.repeat(64);
        const grandParentEventId = '5'.repeat(64);
        const post = createRecord({
            eventId: '1'.repeat(64),
            rawEvent: {
                id: '1'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の返信',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の返信',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            media: [],
        });
        const parentEvent = {
            id: parentEventId,
            pubkey: 'd'.repeat(64),
            kind: 1,
            content: '他人の返信先',
            tags: [['e', grandParentEventId, 'wss://grand.example.com/', 'reply']],
            created_at: 1_699_999_000,
            sig: 'e'.repeat(128),
        };
        const grandParentEvent = {
            id: grandParentEventId,
            pubkey: 'e'.repeat(64),
            kind: 1,
            content: '返信先のさらに返信先',
            tags: [],
            created_at: 1_699_998_000,
            sig: 'f'.repeat(128),
        };

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                event: params.eventId === parentEventId ? parentEvent : grandParentEvent,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('他人の返信先')).toBeTruthy();
        });

        const historyContainer = document.querySelector('.post-history-container') as HTMLDivElement;
        historyContainer.scrollTop = 100;
        const getBoundingClientRectSpy = vi
            .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
            .mockImplementation(function (this: HTMLElement) {
                if (this.classList.contains('post-history-container')) {
                    return createMockRect(0, 600);
                }

                if (
                    this.dataset.postHistoryThreadAnchorScopeId === post.eventId &&
                    this.dataset.postHistoryThreadAnchorEventId === parentEventId
                ) {
                    const hasGrandParent = screen.queryByText('返信先のさらに返信先') !== null;
                    const scrollOffset = historyContainer.scrollTop - 100;
                    return createMockRect((hasGrandParent ? 320 : 220) - scrollOffset, 80);
                }

                return createMockRect(0, 0);
            });

        await fireEvent.click(screen.getByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('返信先のさらに返信先')).toBeTruthy();
            expect(historyContainer.scrollTop).toBe(200);
        });

        getBoundingClientRectSpy.mockRestore();
    });

    it('[thread-graph-dedupe] 同じ関連eventに複数経路で到達しても一度だけ表示する', async () => {
        const parentEventId = '2'.repeat(64);
        const post = createRecord({
            eventId: '1'.repeat(64),
            rawEvent: {
                id: '1'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の返信',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の返信',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            media: [],
        });
        const parentEvent = {
            id: parentEventId,
            pubkey: 'd'.repeat(64),
            kind: 1,
            content: '循環する関連投稿B',
            tags: [['e', post.eventId, 'wss://anchor.example.com/', 'reply']],
            created_at: 1_699_999_000,
            sig: 'e'.repeat(128),
        };
        const parentReplyRecord = createDirectReplyEventRecord({
            eventId: parentEventId,
            parentEventId: post.eventId,
            content: '循環する関連投稿B',
            rawEvent: parentEvent,
        });
        const storedRepliesByParent = new Map<string, any[]>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockResolvedValue(null);
        contextFetchServiceMock.fetchEventById.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                event: params.eventId === parentEventId ? parentEvent : post.rawEvent,
                relayUrl: 'wss://relay.example.com/',
            }),
            cancel: vi.fn(),
        }));
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map(() => parentReplyRecord));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({
                events: [{ event: parentEvent, relayUrls: ['wss://relay.example.com/'] }],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        await waitFor(() => {
            expect(screen.getByText('循環する関連投稿B')).toBeTruthy();
        });

        const historyItem = document.querySelector(`[data-post-history-event-id="${post.eventId}"]`);
        expect(historyItem).toBeTruthy();
        const footer = (historyItem as HTMLElement).querySelector('.post-preview-footer');
        expect(footer).toBeTruthy();
        await clickPostRepliesMenuAction('関連イベントを確認', historyItem as HTMLElement);
        await waitFor(() => {
            expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalled();
        });
        expect(screen.getAllByText('循環する関連投稿B')).toHaveLength(1);
        expect(screen.getAllByText('自分の返信')).toHaveLength(1);
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[thread-graph-children] 関連返信イベントからさらにdirect repliesを確認できる', async () => {
        const parentEventId = '1'.repeat(64);
        const replyBEventId = '4'.repeat(64);
        const replyCEventId = '6'.repeat(64);
        const replyDEventId = '8'.repeat(64);
        const replyImageUrl = 'https://example.com/reply-related.jpg';
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const replyB = createDirectReplyEventRecord({
            eventId: replyBEventId,
            parentEventId,
            content: '他人からの返信B',
            rawEvent: {
                id: replyBEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '他人からの返信B',
                tags: [
                    ['e', parentEventId, 'wss://parent.example.com/', 'reply'],
                    ['imeta', `url ${replyImageUrl}`, 'm image/jpeg', 'alt 返信画像'],
                ],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const replyC = createDirectReplyEventRecord({
            eventId: replyCEventId,
            parentEventId: replyBEventId,
            authorPubkey: 'e'.repeat(64),
            content: '返信Bへの返信C',
            rawEvent: {
                id: replyCEventId,
                pubkey: 'e'.repeat(64),
                kind: 1,
                content: '返信Bへの返信C',
                tags: [['e', replyBEventId, 'wss://reply.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });
        const replyD = createDirectReplyEventRecord({
            eventId: replyDEventId,
            parentEventId,
            authorPubkey: 'f'.repeat(64),
            content: '子返信なしD',
            rawEvent: {
                id: replyDEventId,
                pubkey: 'f'.repeat(64),
                kind: 1,
                content: '子返信なしD',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_015,
                sig: 'd'.repeat(128),
            },
        });
        const storedRepliesByParent = new Map<string, any[]>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                item.event.id === replyBEventId
                    ? replyB
                    : item.event.id === replyDEventId
                        ? replyD
                        : replyC,
            ));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                events: params.eventId === parentEventId
                    ? [
                        { parentEventId, event: replyB.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                        { parentEventId, event: replyD.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                    ]
                    : params.eventId === replyBEventId
                        ? [{ parentEventId: replyBEventId, event: replyC.rawEvent, relayUrls: ['wss://relay.example.com/'] }]
                        : [],
                fetchedAt: Date.now(),
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        }));
        mockCachedImagePreviews({
            [replyImageUrl]: 'blob:reply-related-image',
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        await waitFor(() => {
            expect(screen.getByText('他人からの返信B')).toBeTruthy();
            expect(screen.getByText('子返信なしD')).toBeTruthy();
            expect(screen.getByAltText('返信画像')).toBeTruthy();
        });
        expect(screen.queryByText(replyImageUrl)).toBeNull();
        expect(screen.queryByRole('button', { name: '返信先を見る' })).toBeNull();
        const replyCard = screen.getByText('他人からの返信B').closest('.post-history-related-card') as HTMLElement;
        await clickPostRepliesMenuAction('関連イベントを確認', replyCard);
        await waitFor(() => expect(screen.getByText('返信Bへの返信C')).toBeTruthy());
        expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalledTimes(2);
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[related-events] 子nodeの明示確認で保存済みの孫返信を表示する', async () => {
        const parentEventId = '1'.repeat(64);
        const replyBEventId = '4'.repeat(64);
        const replyCEventId = '6'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const replyB = createDirectReplyEventRecord({
            eventId: replyBEventId,
            parentEventId,
            content: '他人からの返信B',
            rawEvent: {
                id: replyBEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '他人からの返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const cachedReplyC = createDirectReplyEventRecord({
            eventId: replyCEventId,
            parentEventId: replyBEventId,
            authorPubkey: 'e'.repeat(64),
            content: 'cache済み孫返信C',
            rawEvent: {
                id: replyCEventId,
                pubkey: 'e'.repeat(64),
                kind: 1,
                content: 'cache済み孫返信C',
                tags: [['e', replyBEventId, 'wss://reply.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });
        const storedRepliesByParent = new Map<string, any[]>([
            [replyBEventId, [cachedReplyC]],
        ]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                item.event.id === replyBEventId ? replyB : cachedReplyC,
            ));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                events: params.eventId === parentEventId
                    ? [{ event: replyB.rawEvent, relayUrls: ['wss://relay.example.com/'] }]
                    : [],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        const replyCard = (await screen.findByText('他人からの返信B')).closest('.post-history-related-card') as HTMLElement;
        expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalledTimes(1);
        await clickPostRepliesMenuAction('関連イベントを確認', replyCard);
        await waitFor(() => expect(screen.getByText('cache済み孫返信C')).toBeTruthy());
        expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalledTimes(2);

    });

    it('[inbound-realtime] open dialog reloads the visible post badge after a saved direct reply signal', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const realtimeReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            parentEventId,
            content: 'realtimeで保存された返信',
        });
        let storedReplies: any[] = [];

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            parentId === parentEventId ? storedReplies : [],
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        expect(await findPostRepliesMenuAction()).toBeTruthy();
        storedReplies = [realtimeReply];

        await view.rerender({
            show: true,
            onClose: vi.fn(),
            onReplyPost: vi.fn(),
            pubkeyHex: 'a'.repeat(64),
            inboundInteractionSave: {
                revision: 1,
                parentEventIds: [parentEventId],
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });
    });

    it('[reply-badge-preload] visible posts load cached direct reply badges without an explicit signal', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            parentEventId,
            content: '保存済み返信',
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            parentId === parentEventId ? [cachedReply] : [],
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });
        expect(replyFetchServiceMock.fetchDirectReplies).not.toHaveBeenCalled();
    });

    it('[reply-badge-preload] scrollでは確認済みvisible parentを再読込しない', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await findPostRepliesMenuAction();
        await wait(0);
        const replyReadsBeforeScroll =
            replyEventsRepositoryMock.getDirectReplies.mock.calls.length;

        const historyContainer = document.querySelector('.post-history-container') as HTMLDivElement;
        historyContainer.scrollTop = 160;
        await fireEvent.scroll(historyContainer);
        await wait(0);

        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(
            replyReadsBeforeScroll,
        );
    });

    it('[reply-badge-preload] visible posts追加時は新規visible parentだけを確認する', async () => {
        const firstParentEventId = '1'.repeat(64);
        const secondParentEventId = '2'.repeat(64);
        const firstPost = createRecord({
            eventId: firstParentEventId,
            content: '新しい投稿',
            createdAt: 1_700_000_100,
            postedAt: Date.UTC(2024, 0, 3, 3, 4, 0),
            rawEvent: {
                id: firstParentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '新しい投稿',
                tags: [],
                created_at: 1_700_000_100,
                sig: 'c'.repeat(128),
            },
        });
        const secondPost = createRecord({
            eventId: secondParentEventId,
            content: '古い投稿',
            createdAt: 1_700_000_000,
            postedAt: Date.UTC(2024, 0, 2, 3, 4, 0),
            rawEvent: {
                id: secondParentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '古い投稿',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'd'.repeat(128),
            },
        });

        repositoryMock.getPage.mockResolvedValue([firstPost]);
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getOlderVisibleChunk.mockImplementation(async ({ cursor }: Record<string, any>) => {
            if (cursor?.eventId === firstParentEventId) {
                return [secondPost];
            }

            return [];
        });
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await screen.findByText('新しい投稿');
        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(1);

        await fireEvent.click(await screen.findByRole('button', { name: 'さらに古い投稿を表示' }));

        await waitFor(() => {
            expect(screen.getByText('古い投稿')).toBeTruthy();
        });

        await waitFor(() => {
            expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(2);
        });
        expect(replyEventsRepositoryMock.getDirectReplies.mock.calls).toEqual([
            [firstParentEventId],
            [secondParentEventId],
        ]);
    });

    it('[reply-badge-preload] cached reply badge からの表示切り替えでは再読込しない', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'cacheから即表示される返信',
            fetchedAt: Date.now(),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([cachedReply]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });
        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(1);

        await fireEvent.click(screen.getByRole('button', { name: '返信 1件を表示' }));

        await waitFor(() => {
            expect(screen.getByText('cacheから即表示される返信')).toBeTruthy();
        });

        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(2);
    });

    it('[reply-badge-preload] cached reaction summary をfooterで表示して集約パネルを開ける', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const favoriteReaction = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            authorPubkey: 'e'.repeat(64),
            kind: 7,
            content: '+',
            discoveredAs: ['reaction'],
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 7,
                content: '+',
                tags: [
                    ['p', 'a'.repeat(64)],
                    ['e', parentEventId],
                ],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const thumbsUpReaction = createDirectReplyEventRecord({
            eventId: '5'.repeat(64),
            authorPubkey: 'f'.repeat(64),
            kind: 7,
            content: '👍',
            discoveredAs: ['reaction'],
            rawEvent: {
                id: '5'.repeat(64),
                pubkey: 'e'.repeat(64),
                kind: 7,
                content: '👍',
                tags: [
                    ['p', 'a'.repeat(64)],
                    ['e', parentEventId],
                ],
                created_at: 1_700_000_011,
                sig: 'f'.repeat(128),
            },
        });
        const secondFavoriteReaction = createDirectReplyEventRecord({
            eventId: '6'.repeat(64),
            authorPubkey: 'f'.repeat(64),
            kind: 7,
            content: '+',
            discoveredAs: ['reaction'],
            rawEvent: {
                id: '6'.repeat(64),
                pubkey: 'f'.repeat(64),
                kind: 7,
                content: '+',
                tags: [
                    ['p', 'a'.repeat(64)],
                    ['e', parentEventId],
                ],
                created_at: 1_700_000_012,
                sig: 'f'.repeat(128),
            },
        });

        profilesRepositoryMock.get.mockImplementation(async (pubkey: string) => {
            if (pubkey === 'e'.repeat(64)) {
                return createProfile({
                    displayName: 'Alice',
                    name: 'alice',
                    picture: 'https://example.com/alice.png',
                });
            }

            if (pubkey === 'f'.repeat(64)) {
                return createProfile({
                    displayName: 'Bob',
                    name: 'bob',
                    picture: 'https://example.com/bob.png',
                });
            }

            return null;
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getChildInteractions.mockResolvedValue([
            favoriteReaction,
            thumbsUpReaction,
            secondFavoriteReaction,
        ]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const reactionButton = await screen.findByRole('button', {
            name: 'リアクション 3件を表示',
        });
        expect(replyEventsRepositoryMock.getChildInteractions).toHaveBeenCalledWith(parentEventId);
        expect(screen.queryByText('👍')).toBeNull();

        await fireEvent.click(reactionButton);

        await waitFor(() => {
            expect(screen.getByText('👍')).toBeTruthy();
        });
        expect(screen.queryByText('+')).toBeNull();
        expect(document.body.querySelectorAll('.post-preview-reaction-chip')).toHaveLength(2);
        expect(Array.from(document.body.querySelectorAll('.post-preview-reaction-count')).map((node) =>
            node.textContent?.trim(),
        )).toEqual(['2']);
        await waitFor(() => {
            expect(Array.from(document.body.querySelectorAll('.post-preview-reaction-actor')).map((node) =>
                node.getAttribute('title'),
            )).toEqual(['Alice', 'Bob', 'Bob']);
        });
    });

    it('[reaction-custom-emoji-loading] 展開した reaction panel で custom emoji を preload して placeholder から画像へ切り替える', async () => {
        const parentEventId = '1'.repeat(64);
        const emojiUrl = 'https://example.com/blobcat.webp';
        const deferred = createDeferred<{
            ready: boolean;
            width?: number;
            height?: number;
            aspectRatio?: number;
        }>();
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const customEmojiReaction = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            kind: 7,
            content: ':blobcat:',
            discoveredAs: ['reaction'],
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 7,
                content: ':blobcat:',
                tags: [
                    ['p', 'a'.repeat(64)],
                    ['e', parentEventId],
                    ['emoji', 'blobcat', emojiUrl],
                ],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });

        customEmojiMock.preloadCustomEmojiImageWithMeta.mockReturnValueOnce(
            deferred.promise,
        );
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getChildInteractions.mockResolvedValue([
            customEmojiReaction,
        ]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        const reactionButton = await screen.findByRole('button', {
            name: 'リアクション 1件を表示',
        });

        await fireEvent.click(reactionButton);

        await waitFor(() => {
            expect(customEmojiMock.preloadCustomEmojiImageWithMeta).toHaveBeenCalledWith(
                emojiUrl,
                { signal: expect.any(AbortSignal) },
            );
            expect(document.querySelector('.post-preview-reaction-emoji-placeholder')).toBeTruthy();
            expect(screen.queryByRole('img', { name: ':blobcat:' })).toBeNull();
            expect(screen.queryByText(':blobcat:')).toBeNull();
        });

        deferred.resolve({
            ready: true,
            width: 120,
            height: 60,
            aspectRatio: 2,
        });

        await waitFor(() => {
            const slot = document.querySelector(
                '.post-preview-reaction-emoji-slot',
            ) as HTMLSpanElement | null;
            expect(screen.getByRole('img', { name: ':blobcat:' })).toBeTruthy();
            expect(document.querySelector('.post-preview-reaction-emoji-placeholder')).toBeNull();
            expect(slot?.getAttribute('style')).toContain('18px');
            expect(slot?.getAttribute('style')).toContain('height: 18px');
        });
    });

    it('[reaction-custom-emoji-fallback] custom emoji preload 失敗時は shortcode のまま表示する', async () => {
        const parentEventId = '1'.repeat(64);
        const emojiUrl = 'https://example.com/party.webp';
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const customEmojiReaction = createDirectReplyEventRecord({
            eventId: '5'.repeat(64),
            kind: 7,
            content: ':party:',
            discoveredAs: ['reaction'],
            rawEvent: {
                id: '5'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 7,
                content: ':party:',
                tags: [
                    ['p', 'a'.repeat(64)],
                    ['e', parentEventId],
                    ['emoji', 'party', emojiUrl],
                ],
                created_at: 1_700_000_011,
                sig: 'f'.repeat(128),
            },
        });

        customEmojiMock.preloadCustomEmojiImageWithMeta.mockResolvedValueOnce({
            ready: false,
        });
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getChildInteractions.mockResolvedValue([
            customEmojiReaction,
        ]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', {
            name: 'リアクション 1件を表示',
        }));

        await waitFor(() => {
            expect(customEmojiMock.preloadCustomEmojiImageWithMeta).toHaveBeenCalledWith(
                emojiUrl,
                { signal: expect.any(AbortSignal) },
            );
            expect(screen.getByRole('img', { name: ':party:' })).toBeTruthy();
            const failedEmoji = document.querySelector('.post-preview-reaction-emoji-failed');
            expect(failedEmoji?.getAttribute('style')).toContain('18px');
        });
    });

    it('[reply-badge-preload] dialog reopenではvisible parentを再確認する', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([]);

        const firstView = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await findPostRepliesMenuAction();
        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(1);

        firstView.unmount();

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await findPostRepliesMenuAction();
        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(2);
    });

    it('[inbound-realtime] dialog-open-refresh中の返信通知でも表示中投稿を維持してbadgeだけ更新する', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: 'open refresh中の親投稿',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: 'open refresh中の親投稿',
            tags: [],
            media: [],
        });
        const realtimeReply = createDirectReplyEventRecord({
            eventId: '5'.repeat(64),
            parentEventId,
            content: 'open refresh中に保存された返信',
        });
        const runtime = {} as any;
        let storedReplies: any[] = [];

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getNewerVisibleChunk.mockResolvedValue([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            parentId === parentEventId ? storedReplies : [],
        );
        relayFetchServiceMock.fetchLatest.mockReturnValue({
            promise: new Promise(() => undefined),
            cancel: vi.fn(),
        });

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: runtime,
            },
        });

        await waitFor(() => {
            expect(screen.getByText('open refresh中の親投稿')).toBeTruthy();
            expect(screen.getByText('リレーと同期中...')).toBeTruthy();
        });
        await openPostActionMenu();
        await waitFor(() => {
            expect(screen.getByRole('menuitem', { name: '関連イベントを確認' })).toBeTruthy();
        });

        storedReplies = [realtimeReply];
        await view.rerender({
            show: true,
            onClose: vi.fn(),
            onReplyPost: vi.fn(),
            pubkeyHex: 'a'.repeat(64),
            rxNostr: runtime,
            inboundInteractionSave: {
                revision: 1,
                parentEventIds: [parentEventId],
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });
        expect(screen.getAllByText('open refresh中の親投稿')).toHaveLength(1);
        expect(screen.queryByText('open refresh中に保存された返信')).toBeNull();
        expect(screen.getByText('リレーと同期中...')).toBeTruthy();
    });

    it('[inbound-realtime] closed dialog ignores saved reply and authored post UI signals', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([]);

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        expect(await findPostRepliesMenuAction()).toBeTruthy();
        const replyReadsBeforeCloseSignal = replyEventsRepositoryMock.getDirectReplies.mock.calls.length;
        const pageReadsBeforeCloseSignal = repositoryMock.getPage.mock.calls.length;

        await view.rerender({
            show: false,
            onClose: vi.fn(),
            onReplyPost: vi.fn(),
            pubkeyHex: 'a'.repeat(64),
            inboundInteractionSave: {
                revision: 1,
                parentEventIds: [parentEventId],
            },
            authoredSelfPostSave: {
                revision: 1,
                eventIds: [parentEventId],
            },
        });
        await Promise.resolve();

        expect(replyEventsRepositoryMock.getDirectReplies).toHaveBeenCalledTimes(replyReadsBeforeCloseSignal);
        expect(repositoryMock.getPage).toHaveBeenCalledTimes(pageReadsBeforeCloseSignal);
    });

    it('[related-events] 手動確認は表示した子nodeへ再帰REQしない', async () => {
        const parentEventId = '1'.repeat(64);
        const childIds = ['4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd'].map((value) => value.repeat(64));
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const childRecords = childIds.map((eventId, index) =>
            createDirectReplyEventRecord({
                eventId,
                parentEventId,
                authorPubkey: `${index + 2}`.repeat(64).slice(0, 64),
                content: `返信${index + 1}`,
                rawEvent: {
                    id: eventId,
                    pubkey: `${index + 2}`.repeat(64).slice(0, 64),
                    kind: 1,
                    content: `返信${index + 1}`,
                    tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                    created_at: 1_700_000_010 + index,
                    sig: 'f'.repeat(128),
                },
            }));
        const storedRepliesByParent = new Map<string, any[]>();
        const deferredByBatchKey = new Map<string, ReturnType<typeof createDeferred<any>>>();
        let activePrefetchCount = 0;
        let maxActivePrefetchCount = 0;
        const startedPrefetchBatches: string[][] = [];

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                childRecords.find((record) => record.eventId === item.event.id) ?? item,
            ));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => {
            if (params.eventId === parentEventId) {
                return {
                    promise: Promise.resolve({
                        events: childRecords.map((record) => ({
                            event: record.rawEvent,
                            relayUrls: ['wss://relay.example.com/'],
                        })),
                        fetchedAt: 1_700_000_030,
                        relayUrls: ['wss://relay.example.com/'],
                    }),
                    cancel: vi.fn(),
                };
            }

            const eventIds = params.eventIds ?? [params.eventId];
            activePrefetchCount += 1;
            maxActivePrefetchCount = Math.max(maxActivePrefetchCount, activePrefetchCount);
            startedPrefetchBatches.push(eventIds);
            const deferred = createDeferred<any>();
            deferredByBatchKey.set(eventIds.join(','), deferred);
            return {
                promise: deferred.promise.then(() => {
                    activePrefetchCount -= 1;
                    return {
                        events: [],
                        fetchedAt: 1_700_000_040,
                        relayUrls: ['wss://relay.example.com/'],
                    };
                }),
                cancel: vi.fn(),
            };
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        await screen.findByText('返信1');
        expect(startedPrefetchBatches).toEqual([]);
        expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalledTimes(1);

    });

    it('[thread-graph-children-prefetch] 既にloadedな親を開いた直後に子cardの孫返信badgeをcacheから反映する', async () => {
        const parentEventId = '1'.repeat(64);
        const childEventId = '4'.repeat(64);
        const grandchildEventId = '6'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const childReply = createDirectReplyEventRecord({
            eventId: childEventId,
            parentEventId,
            content: '子返信B',
            rawEvent: {
                id: childEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '子返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const grandchildReply = createDirectReplyEventRecord({
            eventId: grandchildEventId,
            parentEventId: childEventId,
            authorPubkey: 'e'.repeat(64),
            content: '孫返信C',
            rawEvent: {
                id: grandchildEventId,
                pubkey: 'e'.repeat(64),
                kind: 1,
                content: '孫返信C',
                tags: [['e', childEventId, 'wss://reply.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) => {
            if (parentId === parentEventId) {
                return [childReply];
            }

            if (parentId === childEventId) {
                return [grandchildReply];
            }

            return [];
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('子返信B')).toBeTruthy();
        });

        const childCard = screen.getByText('子返信B').closest('.post-history-related-card');
        expect(childCard).toBeTruthy();
        await waitFor(() => {
            expect(
                within(childCard as HTMLElement)
                    .getByRole('button', { name: '返信 1件を表示' }),
            ).toBeTruthy();
        });

        expect(replyFetchServiceMock.fetchDirectReplies).not.toHaveBeenCalled();
    });

    it('[thread-graph-children-prefetch] cache未登録の他人孫返信もrelayConfig付きprefetchでbadge表示する', async () => {
        const parentEventId = '1'.repeat(64);
        const childEventId = '4'.repeat(64);
        const grandchildEventId = '6'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const childReply = createDirectReplyEventRecord({
            eventId: childEventId,
            parentEventId,
            authorPubkey: 'd'.repeat(64),
            content: '子返信B',
            rawEvent: {
                id: childEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '子返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const grandchildReply = createDirectReplyEventRecord({
            eventId: grandchildEventId,
            parentEventId: childEventId,
            authorPubkey: 'f'.repeat(64),
            content: '未保存の他人孫返信C',
            rawEvent: {
                id: grandchildEventId,
                pubkey: 'f'.repeat(64),
                kind: 1,
                content: '未保存の他人孫返信C',
                tags: [['e', childEventId, 'wss://reply.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });
        const storedRepliesByParent = new Map<string, any[]>([
            [parentEventId, [childReply]],
        ]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                item.event.id === childEventId
                    ? childReply
                    : grandchildReply,
            ));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => {
            if (params.eventId === parentEventId) {
                return {
                    promise: Promise.resolve({
                        events: [{
                            parentEventId,
                            event: childReply.rawEvent,
                            relayUrls: ['wss://relay.example.com/'],
                        }],
                        fetchedAt: 1_700_000_030,
                        relayUrls: ['wss://relay.example.com/'],
                    }),
                    cancel: vi.fn(),
                };
            }

            const hasEventIds = Array.isArray(params.eventIds) && params.eventIds.includes(childEventId);
            if (hasEventIds && params.relayConfig) {
                return {
                    promise: Promise.resolve({
                        events: [{
                            parentEventId: childEventId,
                            event: grandchildReply.rawEvent,
                            relayUrls: ['wss://remote.example/'],
                        }],
                        fetchedAt: 1_700_000_040,
                        relayUrls: ['wss://remote.example/'],
                    }),
                    cancel: vi.fn(),
                };
            }

            return {
                promise: Promise.resolve({
                    events: [],
                    fetchedAt: 1_700_000_040,
                    relayUrls: [],
                }),
                cancel: vi.fn(),
            };
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
                relayConfig: {
                    'wss://remote.example/': { read: true, write: false },
                },
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('子返信B')).toBeTruthy();
        });

        const childCard = screen.getByText('子返信B').closest('.post-history-related-card');
        expect(childCard).toBeTruthy();
        await waitFor(() => {
            expect(
                within(childCard as HTMLElement)
                    .getByRole('button', { name: '返信 1件を表示' }),
            ).toBeTruthy();
        });
    });

    it('[thread-graph-children-prefetch] cache未登録の他人孫返信を短いprefetch条件で取りこぼさずbadge表示する', async () => {
        const parentEventId = '1'.repeat(64);
        const childEventId = '4'.repeat(64);
        const grandchildEventId = '6'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const childReply = createDirectReplyEventRecord({
            eventId: childEventId,
            parentEventId,
            authorPubkey: 'd'.repeat(64),
            content: '子返信B',
            rawEvent: {
                id: childEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '子返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const grandchildReply = createDirectReplyEventRecord({
            eventId: grandchildEventId,
            parentEventId: childEventId,
            authorPubkey: 'f'.repeat(64),
            content: '未保存の他人孫返信C',
            rawEvent: {
                id: grandchildEventId,
                pubkey: 'f'.repeat(64),
                kind: 1,
                content: '未保存の他人孫返信C',
                tags: [['e', childEventId, 'wss://reply.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });

        const storedRepliesByParent = new Map<string, any[]>([
            [parentEventId, [childReply]],
        ]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                item.event.id === childEventId
                    ? childReply
                    : grandchildReply,
            ));
            const hasGrandchild = events.some((item: any) => item.event.id === grandchildEventId);
            return {
                insertedCount: hasGrandchild ? 1 : events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => {
            if (Array.isArray(params.eventIds) && params.eventIds.includes(childEventId)) {
                const canDiscoverGrandchild = !params.timeoutMs && !params.relayLimit;
                return {
                    promise: Promise.resolve({
                        events: canDiscoverGrandchild
                            ? [{ parentEventId: childEventId, event: grandchildReply.rawEvent, relayUrls: ['wss://remote.example/'] }]
                            : [],
                        fetchedAt: 1_700_000_040,
                        relayUrls: ['wss://remote.example/'],
                    }),
                    cancel: vi.fn(),
                };
            }

            return {
                promise: Promise.resolve({
                    events: [],
                    fetchedAt: 1_700_000_040,
                    relayUrls: [],
                }),
                cancel: vi.fn(),
            };
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('子返信B')).toBeTruthy();
        });

        const childCard = screen.getByText('子返信B').closest('.post-history-related-card');
        expect(childCard).toBeTruthy();
        await waitFor(() => {
            expect(
                within(childCard as HTMLElement)
                    .getByRole('button', { name: '返信 1件を表示' }),
            ).toBeTruthy();
        });
    });

    it('[thread-graph-children-renderable] path内へ戻る子候補だけなら件数バッジとactive状態を出さない', async () => {
        const parentEventId = '1'.repeat(64);
        const replyBEventId = '4'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const replyB = createDirectReplyEventRecord({
            eventId: replyBEventId,
            parentEventId,
            content: '循環候補の返信B',
            rawEvent: {
                id: replyBEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '循環候補の返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const anchorAsReplyToB = createDirectReplyEventRecord({
            eventId: parentEventId,
            parentEventId: replyBEventId,
            authorPubkey: 'a'.repeat(64),
            content: '親投稿A',
            rawEvent: {
                ...post.rawEvent,
                tags: [['e', replyBEventId, 'wss://reply.example.com/', 'reply']],
            },
        });
        const storedRepliesByParent = new Map<string, any[]>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                item.event.id === replyBEventId ? replyB : anchorAsReplyToB,
            ));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                events: params.eventId === parentEventId
                    ? [{ parentEventId, event: replyB.rawEvent, relayUrls: ['wss://relay.example.com/'] }]
                    : [{ event: anchorAsReplyToB.rawEvent, relayUrls: ['wss://relay.example.com/'] }],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        await waitFor(() => {
            expect(screen.getByText('循環候補の返信B')).toBeTruthy();
        });
        expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalledTimes(1);
        const replyBCard = screen.getByText('循環候補の返信B').closest('.post-history-related-card');
        expect(replyBCard).toBeTruthy();
        expect((replyBCard as HTMLElement).querySelector('.post-preview-replies-badge-button')).toBeNull();

        await fireEvent.click(
            within(replyBCard as HTMLElement)
                .getByRole('button', { name: 'アクションを表示' }),
        );
        const replyBRepliesAction = await screen.findByRole('menuitem', {
            name: '関連イベントを確認',
        });
        expect(replyBRepliesAction.querySelector('.find_in_page-icon')).toBeTruthy();

        await fireEvent.click(replyBRepliesAction);
        await waitFor(() => {
            expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalledTimes(2);
        });
        expect(screen.getAllByText('親投稿A')).toHaveLength(1);
    });

    it('[thread-graph-children-renderable] path外の子候補だけを件数と表示対象にする', async () => {
        const parentEventId = '1'.repeat(64);
        const replyBEventId = '4'.repeat(64);
        const replyCEventId = '6'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const replyB = createDirectReplyEventRecord({
            eventId: replyBEventId,
            parentEventId,
            content: '子返信B',
            rawEvent: {
                id: replyBEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '子返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const anchorAsReplyToB = createDirectReplyEventRecord({
            eventId: parentEventId,
            parentEventId: replyBEventId,
            authorPubkey: 'a'.repeat(64),
            content: '親投稿A',
            rawEvent: {
                ...post.rawEvent,
                tags: [['e', replyBEventId, 'wss://reply.example.com/', 'reply']],
            },
        });
        const replyC = createDirectReplyEventRecord({
            eventId: replyCEventId,
            parentEventId: replyBEventId,
            authorPubkey: 'e'.repeat(64),
            content: '表示できる孫返信C',
            rawEvent: {
                id: replyCEventId,
                pubkey: 'e'.repeat(64),
                kind: 1,
                content: '表示できる孫返信C',
                tags: [['e', replyBEventId, 'wss://reply.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });
        const storedRepliesByParent = new Map<string, any[]>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (parentId: string) =>
            storedRepliesByParent.get(parentId) ?? [],
        );
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ parentEventId, events }: any) => {
            storedRepliesByParent.set(parentEventId, events.map((item: any) =>
                item.event.id === replyBEventId
                    ? replyB
                    : item.event.id === replyCEventId
                        ? replyC
                        : anchorAsReplyToB,
            ));
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => ({
            promise: Promise.resolve({
                events: params.eventId === parentEventId
                    ? [{ event: replyB.rawEvent, relayUrls: ['wss://relay.example.com/'] }]
                    : [
                        { parentEventId: replyBEventId, event: anchorAsReplyToB.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                        { parentEventId: replyBEventId, event: replyC.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                    ],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        await waitFor(() => {
            expect(screen.getByText('子返信B')).toBeTruthy();
        });
        const replyBCard = screen.getByText('子返信B').closest('.post-history-related-card') as HTMLElement;
        await clickPostRepliesMenuAction('関連イベントを確認', replyBCard);
        await waitFor(() => expect(screen.getByText('表示できる孫返信C')).toBeTruthy());
        expect(screen.getAllByText('親投稿A')).toHaveLength(1);
    });

    it('[direct-replies] 投稿に付いた直接リプライを本文とアクション行の下に表示し、履歴本体には混ぜない', async () => {
        const post = createRecord({
            eventId: '1'.repeat(64),
            rawEvent: {
                id: '1'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の投稿',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の投稿',
            tags: [],
            media: [],
        });
        const otherReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            content: '他人からの返信',
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '他人からの返信',
                tags: [['e', '1'.repeat(64), 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const ownReply = createDirectReplyEventRecord({
            eventId: '5'.repeat(64),
            authorPubkey: 'a'.repeat(64),
            content: '自分の返信本文',
            rawEvent: {
                id: '5'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の返信本文',
                tags: [['e', '1'.repeat(64), 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'e'.repeat(128),
            },
        });
        let storedReplies: any[] = [];

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => storedReplies);
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async () => {
            storedReplies = [otherReply, ownReply];
            return {
                insertedCount: 2,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({
                events: [
                    { event: otherReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                    { event: ownReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                ],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        expect(screen.queryByRole('button', { name: '返信を表示' })).toBeNull();
        const checkRepliesAction = await findPostRepliesMenuAction();
        expect(screen.queryByRole('button', { name: '関連イベントを確認' })).toBeNull();
        expect(checkRepliesAction.querySelector('.find_in_page-icon')).toBeTruthy();
        expect(document.body.querySelector('.forum-icon')).toBeNull();
        expect(document.body.querySelector('.question-answer-icon')).toBeNull();

        await fireEvent.click(checkRepliesAction);

        await waitFor(() => {
            expect(screen.getByText('他人からの返信')).toBeTruthy();
            expect(screen.getByText('自分の返信本文')).toBeTruthy();
        });

        expect(screen.queryByText('返信')).toBeNull();
        expect(screen.queryByText('自分の返信')).toBeNull();
        await expectPostHistoryCountLabel('1件');
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
        expect(replyEventsRepositoryMock.upsertDirectReplies).toHaveBeenCalledWith(expect.objectContaining({
            parentEventId: '1'.repeat(64),
        }));

        const currentContent = screen.getByText('自分の投稿');
        const firstReply = screen.getByText('他人からの返信');
        expect(
            currentContent.compareDocumentPosition(firstReply) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();

        await fireEvent.click(await screen.findByRole('button', { name: '返信を隠す' }));
        await waitFor(() => {
            expect(screen.queryByText('他人からの返信')).toBeNull();
        });
        expect(screen.getByRole('button', { name: '返信 2件を表示' })).toBeTruthy();
    });

    it.each(['post', 'thread'] as const)('[related-events-toast] %s shows neutral feedback outside the post and dismisses it', async (target) => {
        const post = createRecord({ eventId: '1'.repeat(64), content: 'トースト確認の投稿', tags: [], media: [] });
        const reply = createDirectReplyEventRecord({ content: 'トースト確認の返信', fetchedAt: Date.now() });
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (eventId: string) =>
            target === 'thread' && eventId === post.eventId ? [reply] : [],
        );
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({ status: 'partial', events: [], fetchedAt: Date.now(), relayUrls: [] }),
            cancel: vi.fn(),
        });
        render(PostHistoryDialog, { props: { show: true, onClose: vi.fn(), onReplyPost: vi.fn(), pubkeyHex: post.pubkeyHex, rxNostr: {} as any } });
        let card: HTMLElement | undefined;
        if (target === 'thread') {
            await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));
            card = (await screen.findByText('トースト確認の返信')).closest('.post-history-related-card') as HTMLElement;
        }
        await clickPostRepliesMenuAction('関連イベントを確認', card);
        const message = await screen.findByText('完了');
        expect(message.closest('.floating-message.parent-top')).toBeTruthy();
        expect(message.closest('.post-history-tab-content')).toBeTruthy();
        expect(message.closest('.post-history-item')).toBeNull();
        expect(message.closest('.post-history-related-card')).toBeNull();
        expect(screen.queryByText(/一部は未確認/)).toBeNull();
        await waitFor(() => expect(screen.queryByText('完了')).toBeNull(), { timeout: 3000 });
    });

    it.each(['post', 'thread'] as const)('[related-events] %s keeps the menu text unchanged while loading', async (target) => {
        const post = createRecord({
            eventId: '1'.repeat(64),
            rawEvent: {
                id: '1'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '自分の投稿',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '自分の投稿',
            tags: [],
            media: [],
        });
        const deferredFetch = createDeferred<any>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: deferredFetch.promise,
            cancel: vi.fn(),
        });

        if (target === 'thread') {
            const reply = createDirectReplyEventRecord({ content: '取得中メニューの返信', fetchedAt: Date.now() });
            replyEventsRepositoryMock.getDirectReplies.mockImplementation(async (eventId: string) =>
                eventId === post.eventId ? [reply] : [],
            );
        }

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        let card: HTMLElement | undefined;
        if (target === 'thread') {
            await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));
            card = (await screen.findByText('取得中メニューの返信')).closest('.post-history-related-card') as HTMLElement;
        }
        await clickPostRepliesMenuAction('関連イベントを確認', card);
        const progressToast = await screen.findByText('確認中');
        expect(progressToast.closest('.floating-message.parent-top')).toBeTruthy();
        expect(screen.queryByText('完了')).toBeNull();
        await openPostActionMenu(card);

        await waitFor(() => {
            const loadingAction = screen.getByRole('menuitem', { name: '関連イベントを確認' });
            expect(loadingAction.getAttribute('data-disabled')).not.toBeNull();
            expect(loadingAction.querySelector('.find_in_page-icon')).toBeTruthy();
        });
        expect(screen.queryByText('関連イベントを確認中')).toBeNull();
        expect(screen.queryByText('返信を取得中...')).toBeNull();

        deferredFetch.resolve({
            events: [],
            fetchedAt: 1_700_000_030,
            relayUrls: ['wss://relay.example.com/'],
        });

        await waitFor(() => {
            expect(screen.getByRole('menuitem', { name: '関連イベントを確認' }).getAttribute('data-disabled')).toBeNull();
        });
        expect(await screen.findByText('完了')).toBeTruthy();
        expect(screen.queryByText('確認中')).toBeNull();
        expect(screen.queryByText('この範囲では返信が見つかりませんでした')).toBeNull();
        expect(screen.queryByRole('button', { name: '再試行' })).toBeNull();
        expect(screen.queryByRole('button', { name: '関連イベントを確認' })).toBeNull();
    });

    it('[direct-replies] 投稿成功した自分のdirect replyをloaded済み一覧と件数バッジへ即時反映する', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const firstReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            content: '既存返信B',
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '既存返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const postedReplyEvent = {
            id: '6'.repeat(64),
            pubkey: 'a'.repeat(64),
            kind: 1,
            content: '新規返信C',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            created_at: 1_700_000_020,
            sig: 'e'.repeat(128),
        };
        let storedReplies: any[] = [];

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => storedReplies);
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ events }: any) => {
            for (const item of events) {
                const event = item.event;
                if (!storedReplies.some((reply) => reply.eventId === event.id)) {
                    storedReplies = [
                        ...storedReplies,
                        createDirectReplyEventRecord({
                            eventId: event.id,
                            authorPubkey: event.pubkey,
                            content: event.content,
                            rawEvent: event,
                            createdAt: event.created_at,
                        }),
                    ];
                }
            }
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({
                events: [{ event: firstReply.rawEvent, relayUrls: ['wss://relay.example.com/'] }],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        await waitFor(() => {
            expect(screen.getByText('既存返信B')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('1');
        });

        await view.rerender({
            show: true,
            onClose: vi.fn(),
            onReplyPost: vi.fn(),
            pubkeyHex: 'a'.repeat(64),
            rxNostr: {} as any,
            latestPostedEvent: postedReplyEvent,
        });

        await waitFor(() => {
            expect(screen.getByText('新規返信C')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('2');
        });
        expect(screen.getAllByText('既存返信B')).toHaveLength(1);
        expect(replyEventsRepositoryMock.upsertDirectReplies).toHaveBeenLastCalledWith(expect.objectContaining({
            parentEventId,
            events: [expect.objectContaining({ event: postedReplyEvent })],
        }));
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[direct-replies] loaded済み一覧の再確認で新規replyだけをmergeし、既存replyを重複させない', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const firstReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            content: '既存返信B',
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '既存返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const newReply = createDirectReplyEventRecord({
            eventId: '6'.repeat(64),
            authorPubkey: 'a'.repeat(64),
            content: '新規返信C',
            rawEvent: {
                id: '6'.repeat(64),
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '新規返信C',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'e'.repeat(128),
            },
        });
        let storedReplies: any[] = [];
        let fetchCount = 0;

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => storedReplies);
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ events }: any) => {
            for (const item of events) {
                const event = item.event;
                if (!storedReplies.some((reply) => reply.eventId === event.id)) {
                    storedReplies = [
                        ...storedReplies,
                        event.id === firstReply.eventId ? firstReply : newReply,
                    ];
                }
            }
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation(() => {
            fetchCount += 1;
            const events = fetchCount === 1
                ? [{ event: firstReply.rawEvent, relayUrls: ['wss://relay.example.com/'] }]
                : [
                    { event: firstReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                    { event: newReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                ];
            return {
                promise: Promise.resolve({
                    events,
                    fetchedAt: 1_700_000_030 + fetchCount,
                    relayUrls: ['wss://relay.example.com/'],
                }),
                cancel: vi.fn(),
            };
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();
        await waitFor(() => {
            expect(screen.getByText('既存返信B')).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '返信を隠す' }));
        await waitFor(() => {
            expect(screen.queryByText('既存返信B')).toBeNull();
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('既存返信B')).toBeTruthy();
            expect(screen.getByText('新規返信C')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('2');
        });
        expect(screen.getAllByText('既存返信B')).toHaveLength(1);
        expect(replyFetchServiceMock.fetchDirectReplies.mock.calls.filter(
            (call: any[]) => call[1]?.eventId === parentEventId,
        )).toHaveLength(2);
        expect(screen.queryByText('この範囲では返信が見つかりませんでした')).toBeNull();
        expect(screen.queryByRole('button', { name: '再試行' })).toBeNull();
        expect(screen.queryByText('0')).toBeNull();
    });

    it('[direct-replies-cache-first] cached repliesはdeletion fetch完了前に表示する', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'cacheから即表示される返信',
            fetchedAt: Date.now(),
        });
        const deferredDeletion = createDeferred<any>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([cachedReply]);
        deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
            promise: deferredDeletion.promise,
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));

        await waitFor(() => {
            expect(screen.getByText('cacheから即表示される返信')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('1');
        });
        expect(replyFetchServiceMock.fetchDirectReplies).not.toHaveBeenCalled();
    });

    it('[direct-replies-cache-first] profile fetch未解決でもcached reply本文を表示する', async () => {
        const parentEventId = '1'.repeat(64);
        const deferredProfile = createDeferred<any>();
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'profile待ちでも見える返信',
            fetchedAt: Date.now(),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([cachedReply]);
        profileFetchDataMock.mockReturnValue(deferredProfile.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));

        await waitFor(() => {
            expect(profileFetchDataMock).toHaveBeenCalled();
            expect(screen.getByText('profile待ちでも見える返信')).toBeTruthy();
        });
        expect(screen.queryByText('Profile Loaded User')).toBeNull();

        deferredProfile.resolve(createProfile({ displayName: 'Profile Loaded User' }));
        await waitFor(() => {
            expect(screen.getByText('Profile Loaded User')).toBeTruthy();
        });
        expect(replyFetchServiceMock.fetchDirectReplies).not.toHaveBeenCalled();
    });

    it('[direct-replies-cache-first] cached profile hitも追加操作なしで表示中cardへmergeする', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'cached profileの返信',
            fetchedAt: Date.now(),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([cachedReply]);
        profilesRepositoryMock.get.mockResolvedValue(createProfile({ displayName: 'Cached Profile User' }));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));

        await waitFor(() => {
            expect(screen.getByText('cached profileの返信')).toBeTruthy();
            expect(screen.getByText('Cached Profile User')).toBeTruthy();
        });
    });

    it('[direct-replies-cache-first] 同じpubkeyの複数nodeへprofileをmergeする', async () => {
        const parentEventId = '1'.repeat(64);
        const sharedPubkey = 'd'.repeat(64);
        const deferredProfile = createDeferred<any>();
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const firstReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            authorPubkey: sharedPubkey,
            content: '同じ作者の返信1',
            fetchedAt: Date.now(),
        });
        const secondReply = createDirectReplyEventRecord({
            eventId: '6'.repeat(64),
            authorPubkey: sharedPubkey,
            content: '同じ作者の返信2',
            rawEvent: {
                id: '6'.repeat(64),
                pubkey: sharedPubkey,
                kind: 1,
                content: '同じ作者の返信2',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'f'.repeat(128),
            },
            fetchedAt: Date.now(),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([firstReply, secondReply]);
        profileFetchDataMock.mockReturnValue(deferredProfile.promise);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 2件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('同じ作者の返信1')).toBeTruthy();
            expect(screen.getByText('同じ作者の返信2')).toBeTruthy();
        });

        deferredProfile.resolve(createProfile({ displayName: 'Shared Profile User' }));
        await waitFor(() => {
            expect(screen.getAllByText('Shared Profile User')).toHaveLength(2);
        });
        expect(
            profileFetchDataMock.mock.calls.filter(([pubkey]) => pubkey === sharedPubkey),
        ).toHaveLength(1);
    });

    it('[direct-replies-cache-first] dialog close後にprofile fetchが解決しても閉じたgraphへ反映しない', async () => {
        const parentEventId = '1'.repeat(64);
        const deferredProfile = createDeferred<any>();
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'close前の返信',
            fetchedAt: Date.now(),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([cachedReply]);
        profileFetchDataMock.mockReturnValue(deferredProfile.promise);

        const { rerender } = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('close前の返信')).toBeTruthy();
            expect(profileFetchDataMock).toHaveBeenCalled();
        });

        await rerender({
            show: false,
            onClose: vi.fn(),
            onReplyPost: vi.fn(),
            pubkeyHex: 'a'.repeat(64),
            rxNostr: {} as any,
        });
        deferredProfile.resolve(createProfile({ displayName: 'Closed Profile User' }));
        await wait(20);

        expect(screen.queryByText('Closed Profile User')).toBeNull();
    });

    it('[direct-replies-revalidate] TTL内の再表示では再取得しない', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'TTL内の返信',
            fetchedAt: Date.now(),
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([cachedReply]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(screen.getByText('TTL内の返信')).toBeTruthy();
        });
        await fireEvent.click(screen.getByRole('button', { name: '返信を隠す' }));
        await waitFor(() => {
            expect(screen.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });
        await fireEvent.click(screen.getByRole('button', { name: '返信 1件を表示' }));

        await waitFor(() => {
            expect(screen.getByText('TTL内の返信')).toBeTruthy();
        });
        expect(replyFetchServiceMock.fetchDirectReplies).not.toHaveBeenCalled();
    });

    it('[direct-replies-revalidate] TTL切れでは即表示しつつbackground revalidateで新規replyをmergeする', async () => {
        const parentEventId = '1'.repeat(64);
        const newReplyEventId = '6'.repeat(64);
        const deferredFetch = createDeferred<any>();
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const cachedReply = createDirectReplyEventRecord({
            content: 'TTL切れcached返信',
            fetchedAt: Date.now() - 6 * 60 * 1_000,
        });
        const newReply = createDirectReplyEventRecord({
            eventId: newReplyEventId,
            authorPubkey: 'e'.repeat(64),
            content: 'backgroundで増えた返信',
            rawEvent: {
                id: newReplyEventId,
                pubkey: 'e'.repeat(64),
                kind: 1,
                content: 'backgroundで増えた返信',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'f'.repeat(128),
            },
        });
        let storedReplies = [cachedReply];

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => storedReplies);
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ events }: any) => {
            for (const item of events) {
                if (item.event.id === newReplyEventId && !storedReplies.some((reply) => reply.eventId === newReplyEventId)) {
                    storedReplies = [...storedReplies, newReply];
                }
            }
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: deferredFetch.promise,
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信 1件を表示' }));

        await waitFor(() => {
            expect(screen.getByText('TTL切れcached返信')).toBeTruthy();
            expect(replyFetchServiceMock.fetchDirectReplies).toHaveBeenCalled();
        });
        expect(screen.queryByText('backgroundで増えた返信')).toBeNull();

        deferredFetch.resolve({
            events: [
                { event: cachedReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                { event: newReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
            ],
            fetchedAt: Date.now(),
            relayUrls: ['wss://relay.example.com/'],
        });

        await waitFor(() => {
            expect(screen.getByText('TTL切れcached返信')).toBeTruthy();
            expect(screen.getByText('backgroundで増えた返信')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('2');
        });
    });

    it('[direct-replies-nip09] validなkind:5がある返信を表示と件数から除外する', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const deletedReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            content: '削除済み返信B',
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '削除済み返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const remainingReply = createDirectReplyEventRecord({
            eventId: '6'.repeat(64),
            content: '残る返信C',
            rawEvent: {
                id: '6'.repeat(64),
                pubkey: 'e'.repeat(64),
                kind: 1,
                content: '残る返信C',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'b'.repeat(128),
            },
        });
        const deletedTargets = new Map<string, Set<string>>();

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        deletionRequestsRepositoryMock.getDeletedTargets.mockImplementation(async () => deletedTargets);
        deletionRequestsRepositoryMock.upsertValidDeletionRequests.mockImplementation(async ({ targetEvents, deletionEvents }: any) => {
            for (const item of deletionEvents) {
                for (const targetEvent of targetEvents) {
                    const hasTargetTag = item.event.tags.some((tag: string[]) =>
                        tag[0] === 'e' && tag[1] === targetEvent.id,
                    );
                    if (item.event.kind === 5 && item.event.pubkey === targetEvent.pubkey && hasTargetTag) {
                        const eventIds = deletedTargets.get(targetEvent.pubkey) ?? new Set<string>();
                        eventIds.add(targetEvent.id);
                        deletedTargets.set(targetEvent.pubkey, eventIds);
                    }
                }
            }
            return {
                insertedCount: 1,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        let storedReplies: any[] = [];
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => storedReplies);
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ events }: any) => {
            storedReplies = events.map((item: any) =>
                item.event.id === remainingReply.eventId ? remainingReply : deletedReply,
            );
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({
                events: [
                    { event: deletedReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                    { event: remainingReply.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                ],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });
        deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
            promise: Promise.resolve({
                events: [{
                    event: createDeletionEvent({
                        targetEventId: deletedReply.eventId,
                        pubkey: deletedReply.authorPubkey,
                    }),
                    relayUrls: ['wss://relay.example.com/'],
                }],
                fetchedAt: 1_700_000_050,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();

        await waitFor(() => {
            expect(screen.queryByText('削除済み返信B')).toBeNull();
            expect(screen.getByText('残る返信C')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('1');
        });
        expect(replyEventsRepositoryMock.deleteByEventId).toHaveBeenCalledWith(deletedReply.eventId);
        expect(replyEventsRepositoryMock.upsertDirectReplies).toHaveBeenCalledWith(expect.objectContaining({
            events: [expect.objectContaining({ event: remainingReply.rawEvent })],
        }));
    });

    it('[direct-replies-nip09] pubkey不一致のkind:5は削除済み扱いにしない', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const reply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            content: '表示される返信B',
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '表示される返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => [reply]);
        replyEventsRepositoryMock.upsertDirectReplies.mockResolvedValue({
            insertedCount: 1,
            updatedCount: 0,
            unchangedCount: 0,
            ignoredCount: 0,
        });
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({
                events: [{ event: reply.rawEvent, relayUrls: ['wss://relay.example.com/'] }],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });
        deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
            promise: Promise.resolve({
                events: [{
                    event: createDeletionEvent({
                        targetEventId: reply.eventId,
                        pubkey: '9'.repeat(64),
                    }),
                    relayUrls: ['wss://relay.example.com/'],
                }],
                fetchedAt: 1_700_000_050,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();

        await waitFor(() => {
            expect(screen.getByText('表示される返信B')).toBeTruthy();
            expect(screen.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('1');
        });
    });

    it('[direct-replies-nip09] DB cache上のtombstoneでcached replyを非表示にし0バッジを出さない', async () => {
        const parentEventId = '1'.repeat(64);
        const post = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const deletedReply = createDirectReplyEventRecord({
            eventId: '4'.repeat(64),
            content: 'cached削除済み返信B',
            rawEvent: {
                id: '4'.repeat(64),
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: 'cached削除済み返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'f'.repeat(128),
            },
        });
        const deletedTargets = new Map<string, Set<string>>([
            [deletedReply.authorPubkey, new Set([deletedReply.eventId])],
        ]);

        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        deletionRequestsRepositoryMock.getDeletedTargets.mockResolvedValue(deletedTargets);
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => [deletedReply]);
        replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
            promise: Promise.resolve({
                events: [{ event: deletedReply.rawEvent, relayUrls: ['wss://relay.example.com/'] }],
                fetchedAt: 1_700_000_030,
                relayUrls: ['wss://relay.example.com/'],
            }),
            cancel: vi.fn(),
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await clickPostRepliesMenuAction();

        await waitFor(() => {
            expect(screen.queryByText('cached削除済み返信B')).toBeNull();
        });
        expect(await findPostRepliesMenuAction('関連イベントを確認')).toBeTruthy();
        expect(screen.queryByRole('button', { name: '関連イベントを確認' })).toBeNull();
        expect(screen.queryByText('この範囲では返信が見つかりませんでした')).toBeNull();
        expect(screen.queryByRole('button', { name: '再試行' })).toBeNull();
        expect(replyEventsRepositoryMock.deleteByEventId).toHaveBeenCalledWith(deletedReply.eventId);
        expect(replyEventsRepositoryMock.upsertDirectReplies).not.toHaveBeenCalled();
    });

    it('[direct-replies-delete] 削除済みdirect replyをgraph stateと再取得mergeから除外する', async () => {
        const parentEventId = '1'.repeat(64);
        const replyBEventId = '4'.repeat(64);
        const replyCEventId = '6'.repeat(64);
        const parentPost = createRecord({
            eventId: parentEventId,
            rawEvent: {
                id: parentEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '親投稿A',
                tags: [],
                created_at: 1_700_000_000,
                sig: 'c'.repeat(128),
            },
            content: '親投稿A',
            tags: [],
            media: [],
        });
        const replyBRecord = createRecord({
            eventId: replyBEventId,
            id: replyBEventId,
            rawEvent: {
                id: replyBEventId,
                pubkey: 'a'.repeat(64),
                kind: 1,
                content: '削除対象返信B',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_010,
                sig: 'b'.repeat(128),
            },
            content: '削除対象返信B',
            tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
            createdAt: 1_700_000_010,
            postedAt: Date.UTC(2024, 0, 2, 3, 5, 0),
            media: [],
        });
        const replyB = createDirectReplyEventRecord({
            eventId: replyBEventId,
            authorPubkey: 'a'.repeat(64),
            content: '削除対象返信B',
            rawEvent: replyBRecord.rawEvent,
        });
        const replyC = createDirectReplyEventRecord({
            eventId: replyCEventId,
            content: '残る返信C',
            rawEvent: {
                id: replyCEventId,
                pubkey: 'd'.repeat(64),
                kind: 1,
                content: '残る返信C',
                tags: [['e', parentEventId, 'wss://parent.example.com/', 'reply']],
                created_at: 1_700_000_020,
                sig: 'f'.repeat(128),
            },
        });
        let storedReplies: any[] = [];
        let deletedReplyB = false;
        let fetchCount = 0;

        repositoryMock.getPage.mockResolvedValue([parentPost, replyBRecord]);
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) => {
            if (eventId === replyBEventId && deletedReplyB) {
                return { ...replyBRecord, deletedAt: 1_700_000_100 };
            }

            return eventId === replyBEventId ? replyBRecord : null;
        });
        replyEventsRepositoryMock.getDirectReplies.mockImplementation(async () => storedReplies);
        replyEventsRepositoryMock.deleteByEventId.mockImplementation(async (eventId: string) => {
            storedReplies = storedReplies.filter((reply) => reply.eventId !== eventId);
        });
        replyEventsRepositoryMock.upsertDirectReplies.mockImplementation(async ({ events }: any) => {
            for (const item of events) {
                const event = item.event;
                if (!storedReplies.some((reply) => reply.eventId === event.id)) {
                    storedReplies = [
                        ...storedReplies,
                        event.id === replyBEventId ? replyB : replyC,
                    ];
                }
            }
            return {
                insertedCount: events.length,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            };
        });
        replyFetchServiceMock.fetchDirectReplies.mockImplementation((_rxNostr: any, params: any) => {
            const isParentFetch = params.eventId === parentEventId;
            if (isParentFetch) {
                fetchCount += 1;
            }
            return {
                promise: Promise.resolve({
                    events: isParentFetch
                        ? [
                            { event: replyB.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                            { event: replyC.rawEvent, relayUrls: ['wss://relay.example.com/'] },
                        ]
                        : [],
                    fetchedAt: 1_700_000_030 + fetchCount,
                    relayUrls: ['wss://relay.example.com/'],
                }),
                cancel: vi.fn(),
            };
        });
        postDeletionServiceMock.requestDeletion.mockImplementation(async () => {
            deletedReplyB = true;
            return {
                success: true,
                eventId: 'delete-event-id',
                deletionEventId: 'delete-event-id',
                deletedAt: 1_700_000_100,
            };
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onReplyPost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
                rxNostr: {} as any,
            },
        });

        await screen.findByText('親投稿A');
        const parentHistoryItem = document.querySelector(`[data-post-history-event-id="${parentEventId}"]`);
        expect(parentHistoryItem).toBeTruthy();
        const parentQueries = within(parentHistoryItem as HTMLElement);

        await clickPostRepliesMenuAction('関連イベントを確認', parentHistoryItem as HTMLElement);
        await waitFor(() => {
            expect(screen.getAllByText('削除対象返信B')).toHaveLength(2);
            expect(screen.getByText('残る返信C')).toBeTruthy();
            expect(parentQueries.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('2');
        });

        const replyHistoryItem = document.querySelector(`[data-post-history-event-id="${replyBEventId}"]`);
        expect(replyHistoryItem).toBeTruthy();
        await fireEvent.click(within(replyHistoryItem as HTMLElement).getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '削除' }));
        await fireEvent.click(await screen.findByRole('button', { name: '送信' }));

        await waitFor(() => {
            expect(replyEventsRepositoryMock.deleteByEventId).toHaveBeenCalledWith(replyBEventId);
            expect(screen.getAllByText('削除対象返信B')).toHaveLength(1);
            expect(screen.getByText('残る返信C')).toBeTruthy();
            expect(parentQueries.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('1');
        });

        await fireEvent.click(parentQueries.getByRole('button', { name: '返信を隠す' }));
        await waitFor(() => {
            expect(parentQueries.getByRole('button', { name: '返信 1件を表示' })).toBeTruthy();
        });

        await fireEvent.click(parentQueries.getByRole('button', { name: '返信 1件を表示' }));
        await waitFor(() => {
            expect(fetchCount).toBe(2);
            expect(screen.getAllByText('削除対象返信B')).toHaveLength(1);
            expect(screen.getByText('残る返信C')).toBeTruthy();
            expect(parentQueries.getByRole('button', { name: '返信を隠す' }).querySelector('.post-preview-replies-badge')?.textContent).toBe('1');
        });
        expect(screen.queryByText('この範囲では返信が見つかりませんでした')).toBeNull();
        expect(screen.queryByRole('button', { name: '再試行' })).toBeNull();
        expect(screen.queryByText('0')).toBeNull();
        expect(repositoryMock.upsertFetchedEvents).not.toHaveBeenCalled();
    });

    it('[search-toggle] メニューの検索ボタンで検索バーを表示し、閉じると検索状態をクリアする', async () => {
        vi.useFakeTimers();
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [],
            total: 0,
            hasNext: false,
        });

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: '一致' } });
        await vi.advanceTimersByTimeAsync(250);

        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalledWith({
                pubkeyHex: 'a'.repeat(64),
                query: '一致',
                page: 1,
                pageSize: 50,
                onProgress: expect.any(Function),
            });
        });

        await toggleSearchFromMenu();

        await waitFor(() => {
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.queryByText('一致する投稿はありません')).toBeNull();
            expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
        });

        const reopenedSearchInput = await openSearchBar();
        await fireEvent.input(reopenedSearchInput, { target: { value: '一致' } });
        await vi.advanceTimersByTimeAsync(250);

        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: 'a'.repeat(64),
                query: '一致',
                page: 1,
                pageSize: 50,
                onProgress: expect.any(Function),
            });
        });

        await fireEvent.click(document.querySelector('.post-history-heading-search-button') as HTMLElement);

        await waitFor(() => {
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.queryByText('一致する投稿はありません')).toBeNull();
            expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
        });
    });

    it('[delete-local-history] 保存済み投稿履歴クリアは ConfirmDialog を経由し、同期進捗を維持して空状態へ戻す', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getPage.mockResolvedValue([
            createRecord({ eventId: 'local-history-post', content: '削除対象' }),
        ]);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(screen.getByText('削除対象')).toBeTruthy();
        });

        await openPostHistoryMenu();
        await fireEvent.click(await screen.findByRole('menuitem', { name: '保存済み投稿履歴をクリア' }));

        expect(repositoryMock.deleteLocalHistoryForPubkey).not.toHaveBeenCalled();
        expect(await screen.findByText('保存済み投稿履歴をクリア')).toBeTruthy();
        const descriptions = await screen.findAllByText(/Nostrリレー上の投稿は削除されません/);
        expect(descriptions).toHaveLength(2);
        expect(descriptions[0]?.textContent).toContain('後で同期や再取得によって再び表示される場合があります');
        expect(screen.queryByText(/同期記録/)).toBeNull();
        expect(screen.queryByText(/元に戻せません/)).toBeNull();

        repositoryMock.countForPubkey.mockResolvedValue(0);
        repositoryMock.getPage.mockResolvedValue([]);

        await fireEvent.click(screen.getByRole('button', { name: 'クリアする' }));

        await waitFor(() => {
            expect(repositoryMock.deleteLocalHistoryForPubkey).toHaveBeenCalledWith('a'.repeat(64));
            expect(replyEventsRepositoryMock.deleteForPostHistoryPubkey).not.toHaveBeenCalled();
            // Display metadata and relay coverage are cleared inside the same DB
            // transaction as history, rather than a separate component write.
            expect(visibleRangeRepositoryMock.clearForPubkey).not.toHaveBeenCalled();
            expect(authoredSyncStateRepositoryMock.clearForPubkey).not.toHaveBeenCalled();
            expect(inboundInteractionsSyncStateRepositoryMock.clearForPubkey).not.toHaveBeenCalled();
            expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
            expect(screen.queryByText('削除対象')).toBeNull();
        });
    });

    it('[delete-local-history-loading] 削除中は確認ボタンにspinnerを表示し、二重実行とcloseを防ぐ', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getPage.mockResolvedValue([
            createRecord({ eventId: 'local-history-post', content: '削除対象' }),
        ]);
        let resolveDelete: (() => void) | undefined;
        repositoryMock.deleteLocalHistoryForPubkey.mockImplementationOnce(
            () =>
                new Promise<void>((resolve) => {
                    resolveDelete = resolve;
                }),
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await waitFor(() => expect(screen.getByText('削除対象')).toBeTruthy());
        await openPostHistoryMenu();
        await fireEvent.click(await screen.findByRole('menuitem', { name: '保存済み投稿履歴をクリア' }));

        const confirmButton = screen.getByRole('button', { name: 'クリアする' }) as HTMLButtonElement;
        const cancelButton = screen.getByRole('button', { name: 'キャンセル' }) as HTMLButtonElement;
        const firstClick = fireEvent.click(confirmButton);

        await waitFor(() => {
            expect(repositoryMock.deleteLocalHistoryForPubkey).toHaveBeenCalledOnce();
            expect(confirmButton.disabled).toBe(true);
            expect(confirmButton.getAttribute('aria-busy')).toBe('true');
            expect(confirmButton.querySelector('.confirm-button-spinner')).not.toBeNull();
            expect(cancelButton.disabled).toBe(true);
        });
        await fireEvent.click(confirmButton);
        expect(repositoryMock.deleteLocalHistoryForPubkey).toHaveBeenCalledOnce();

        resolveDelete?.();
        await firstClick;
        await waitFor(() => {
            expect(screen.queryByRole('alertdialog')).toBeNull();
            expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
        });
    });

    it('[delete-local-history-failure] 早期失敗後も並列削除の完了を待ち、再試行可能に戻る', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getPage.mockResolvedValue([
            createRecord({ eventId: 'local-history-post', content: '削除対象' }),
        ]);
        let resolveVisibleRange: (() => void) | undefined;
        repositoryMock.deleteLocalHistoryForPubkey.mockRejectedValueOnce(new Error('delete failed'));
        visibleRangeRepositoryMock.clearForPubkey.mockImplementationOnce(
            () =>
                new Promise<void>((resolve) => {
                    resolveVisibleRange = resolve;
                }),
        );

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });
        await waitFor(() => expect(screen.getByText('削除対象')).toBeTruthy());
        await openPostHistoryMenu();
        await fireEvent.click(await screen.findByRole('menuitem', { name: '保存済み投稿履歴をクリア' }));

        const confirmButton = screen.getByRole('button', { name: 'クリアする' }) as HTMLButtonElement;
        const firstClick = fireEvent.click(confirmButton);
        await waitFor(() => expect(confirmButton.disabled).toBe(true));
        expect(screen.getByRole('alertdialog')).toBeTruthy();

        resolveVisibleRange?.();
        await firstClick;
        await waitFor(() => {
            expect(confirmButton.disabled).toBe(false);
            expect(confirmButton.getAttribute('aria-busy')).toBeNull();
            expect(screen.getByRole('alertdialog')).toBeTruthy();
            expect(screen.getByText('保存済み投稿履歴のクリアに失敗しました')).toBeTruthy();
        });
    });

    it('[delete-local-history-failure-count-state] 件数取得中の削除失敗は実体のない確認中状態を残さない', async () => {
        const countDeferred = createDeferred<number>();
        repositoryMock.countForPubkey.mockReturnValueOnce(countDeferred.promise);
        repositoryMock.getPage.mockResolvedValue([
            createRecord({ eventId: 'local-history-post', content: '削除対象' }),
        ]);
        repositoryMock.deleteLocalHistoryForPubkey.mockRejectedValueOnce(new Error('delete failed'));

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        await waitFor(() => {
            expect(screen.getByText('削除対象')).toBeTruthy();
        });
        await expectPostHistoryCountLabel('件数を確認中...');

        await openPostHistoryMenu();
        await fireEvent.click(await screen.findByRole('menuitem', { name: '保存済み投稿履歴をクリア' }));
        await fireEvent.click(screen.getByRole('button', { name: 'クリアする' }));

        await waitFor(async () => {
            expect(screen.getByText('保存済み投稿履歴のクリアに失敗しました')).toBeTruthy();
        });
        await expectPostHistoryCountLabel('件数を確認できません');

        countDeferred.resolve(1);
    });

    function expectDeleteSeparatorInOpenMenu(expected: boolean): void {
        const body = document.querySelector<HTMLElement>(
            '.post-history-menu-content .post-history-menu-body',
        );
        expect(body).toBeTruthy();

        const children = Array.from(body!.children);
        const broadcastIndex = children.findIndex((element) =>
            element.textContent?.includes('ブロードキャスト'),
        );
        const deleteIndex = children.findIndex((element) =>
            element.textContent?.includes('削除'),
        );
        expect(broadcastIndex).toBeGreaterThanOrEqual(0);
        expect(deleteIndex).toBeGreaterThan(broadcastIndex);
        expect(
            children
                .slice(broadcastIndex + 1, deleteIndex)
                .some((element) =>
                    element.classList.contains('post-history-menu-separator'),
                ),
        ).toBe(expected);
    }

    async function waitForOpenRecordActionMenu(): Promise<void> {
        await waitFor(() => {
            expect(
                document.querySelector(
                    '.post-history-menu-content .post-history-menu-body',
                ),
            ).toBeTruthy();
        });
    }

    function createBroadcastableRecord(overrides: Record<string, any> = {}) {
        const eventId = overrides.eventId ?? 'c'.repeat(64);
        const content = overrides.content ?? 'action separator target';
        return createRecord({
            ...overrides,
            eventId,
            content,
            rawEvent: {
                id: eventId,
                pubkey: overrides.pubkeyHex ?? 'a'.repeat(64),
                kind: overrides.kind ?? 1,
                content,
                tags: overrides.tags ?? [],
                created_at: 1_700_000_000,
                sig: 'd'.repeat(128),
            },
        });
    }

    it('[record-action-items-header-separator] header keeps broadcast and delete adjacent', async () => {
        const post = createBroadcastableRecord();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);

        render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64) },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const headerActions = historyItem.querySelector<HTMLElement>(
            '.post-preview-header-right',
        );
        expect(headerActions).toBeTruthy();
        await fireEvent.click(within(headerActions!).getByRole('button', {
            name: 'アクションを表示',
        }));
        await waitForOpenRecordActionMenu();
        expectDeleteSeparatorInOpenMenu(false);
    });

    it('[record-action-items-footer-separator] footer keeps the delete separator', async () => {
        const post = createBroadcastableRecord();
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);

        render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                onQuotePost: vi.fn(),
                pubkeyHex: 'a'.repeat(64),
            },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const footerActions = historyItem.querySelector<HTMLElement>(
            '.post-preview-footer-right',
        );
        expect(footerActions).toBeTruthy();
        await fireEvent.click(within(footerActions!).getByRole('button', {
            name: 'アクションを表示',
        }));
        await waitForOpenRecordActionMenu();
        expectDeleteSeparatorInOpenMenu(true);
    });

    it('[record-action-items-quote-separator] quote preview keeps the delete separator', async () => {
        const { quotedRecord, post, quoteId } = createQuoteContextRecords({
            quoteAuthorPubkey: 'a'.repeat(64),
        });
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === quoteId ? quotedRecord : null,
        );

        render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64) },
        });

        const historyItem = await findHistoryItem(post.eventId);
        const quoteCard = (await within(historyItem).findByText('引用元の投稿'))
            .closest('.post-history-related-card') as HTMLElement;
        await fireEvent.click(within(quoteCard).getByRole('button', {
            name: 'アクションを表示',
        }));
        await waitForOpenRecordActionMenu();
        expectDeleteSeparatorInOpenMenu(true);
    });

    it('[record-action-items-node-separator] thread node keeps the delete separator', async () => {
        const { parentRecord, post, replyId } = createReplyContextRecords();
        const ownParentRecord = {
            ...parentRecord,
            pubkeyHex: 'a'.repeat(64),
            rawEvent: {
                ...parentRecord.rawEvent,
                pubkey: 'a'.repeat(64),
            },
        };
        repositoryMock.getPage.mockResolvedValue([post]);
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getByEventId.mockImplementation(async (eventId: string) =>
            eventId === replyId ? ownParentRecord : null,
        );

        render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: 'a'.repeat(64) },
        });

        await fireEvent.click(await screen.findByRole('button', { name: '返信先を見る' }));
        const relatedNode = (await screen.findByText('返信先の投稿'))
            .closest('.post-history-thread-node-anchor') as HTMLElement;
        await fireEvent.click(within(relatedNode).getByRole('button', {
            name: 'アクションを表示',
        }));
        await waitForOpenRecordActionMenu();
        expectDeleteSeparatorInOpenMenu(true);
    });

});
