import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import {
    PUBKEY_HEX,
    PostHistoryDialog,
    cleanupPostHistoryDialogHarness,
    createDeferred,
    createRecord,
    getHistoryContainer,
    localSearchServiceMock,
    openSearchBar,
    expectPostHistoryCountLabel,
    readPostHistoryCountLabel,
    postMediaCacheServiceMock,
    postHistoryJsonlImportServiceMock,
    relayFetchServiceMock,
    repositoryMock,
    replyRepairServiceMock,
    resetPostHistoryDialogHarness,
    usePostHistoryDialogFakeTimers,
    visibleRangeRepositoryMock,
    waitForSearchDebounce,
} from './postHistoryDialogTestHarness';
import { readPersistedPostHistoryViewState } from '../../lib/postHistoryDialogViewState';
import type { SearchLocalPostsOptions, SearchLocalPostsResult } from '../../lib/postHistoryLocalSearchService';
import { readPersistedPostHistoryListingSnapshotForPubkey } from '../../lib/hooks/usePostHistoryListing.svelte';
import {
    readPostHistoryDialogScrollState,
    writePostHistoryDialogScrollState,
} from '../../lib/postHistoryDialogScrollState';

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

async function persistSearchSnapshot(
    query: string,
    post: ReturnType<typeof createRecord>,
): Promise<void> {
    localSearchServiceMock.searchLocalPosts.mockResolvedValue({
        items: [post],
        total: 1,
        hasNext: false,
    });
    const view = render(PostHistoryDialog, {
        props: {
            show: true,
            onClose: vi.fn(),
            pubkeyHex: PUBKEY_HEX,
        },
    });
    const searchInput = await openSearchBar();
    await fireEvent.input(searchInput, { target: { value: query } });
    await waitForSearchDebounce();
    await waitFor(() => {
        expect(screen.getByText(String(post.content))).toBeTruthy();
    });
    view.unmount();
}

describe('PostHistoryDialog timeline search', () => {
    beforeEach(() => {
        resetPostHistoryDialogHarness();
        usePostHistoryDialogFakeTimers();
    });

    it('renders and permits actions on partial results while keeping the count and paging pending', async () => {
        const completion = createDeferred<SearchLocalPostsResult>();
        const post = createRecord({ eventId: 'partial-search', content: 'partial search result' });
        let searchOptions!: SearchLocalPostsOptions;
        localSearchServiceMock.searchLocalPosts.mockImplementation((options: SearchLocalPostsOptions) => {
            searchOptions = options;
            return completion.promise;
        });
        render(PostHistoryDialog, { props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX } });
        const input = await openSearchBar();
        await fireEvent.input(input, { target: { value: 'alpha' } });
        await vi.advanceTimersByTimeAsync(249);
        expect(localSearchServiceMock.searchLocalPosts).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);
        expect(searchOptions?.onProgress).toBeTypeOf('function');
        await searchOptions.onProgress?.({ phase: 'partial', items: [post] });
        expect(screen.getByText(post.content)).toBeTruthy();
        expect(await readPostHistoryCountLabel()).toBe('件数を確認中...');
        expect(input.getAttribute('aria-busy')).toBe('true');
        expect(screen.queryByText('一致する投稿はありません')).toBeNull();
        expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
        const action = screen.getByRole('button', { name: 'アクションを表示' }) as HTMLButtonElement;
        expect(action.disabled).toBe(false);
        await fireEvent.click(action);
        expect(await screen.findByRole('menuitem', { name: '前後の投稿を表示' })).toBeTruthy();
        completion.resolve({ items: [post], total: 51, hasNext: true });
        await waitFor(() => expect(input.getAttribute('aria-busy')).toBe('false'));
        await expectPostHistoryCountLabel('51件');
        expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy();
    });

    it('retains partial results and reports an unavailable count after failure', async () => {
        const completion = createDeferred<SearchLocalPostsResult>();
        const post = createRecord({ content: 'retained partial result' });
        let searchOptions!: SearchLocalPostsOptions;
        localSearchServiceMock.searchLocalPosts.mockImplementation((options: SearchLocalPostsOptions) => {
            searchOptions = options;
            return completion.promise;
        });
        render(PostHistoryDialog, { props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX } });
        const input = await openSearchBar();
        await fireEvent.input(input, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(searchOptions?.onProgress).toBeTypeOf('function'));
        await searchOptions.onProgress?.({ phase: 'partial', items: [post] });
        completion.reject(new Error('scan failed'));
        await expectPostHistoryCountLabel('件数を確認できません');
        expect(screen.getByText(post.content)).toBeTruthy();
        expect(input.getAttribute('aria-busy')).toBe('false');
    });

    it('ignores old progress after a new query, reset, close, or unmount', async () => {
        const completion = createDeferred<SearchLocalPostsResult>();
        const captured: SearchLocalPostsOptions[] = [];
        localSearchServiceMock.searchLocalPosts.mockImplementation((options: SearchLocalPostsOptions) => {
            captured.push(options);
            return completion.promise;
        });
        const view = render(PostHistoryDialog, { props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX } });
        const input = await openSearchBar();
        await fireEvent.input(input, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(captured).toHaveLength(1));
        await fireEvent.input(input, { target: { value: 'beta' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(captured).toHaveLength(2));
        await captured[0].onProgress?.({ phase: 'partial', items: [createRecord({ content: 'obsolete progress' })] });
        expect(screen.queryByText('obsolete progress')).toBeNull();
        await fireEvent.input(input, { target: { value: '' } });
        await waitForSearchDebounce();
        await captured[1].onProgress?.({ phase: 'partial', items: [createRecord({ content: 'obsolete progress' })] });
        expect(screen.queryByText('obsolete progress')).toBeNull();
        await view.rerender({ show: false, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX });
        await captured[1].onProgress?.({ phase: 'reset', items: [] });
        view.unmount();
        await captured[1].onProgress?.({ phase: 'partial', items: [createRecord({ content: 'obsolete progress' })] });
        completion.resolve({ items: [], total: 0, hasNext: false });
        expect(screen.queryByText('obsolete progress')).toBeNull();
    });

    it.each(['close', 'account', 'unmount'])('rejects progress from an active search after %s', async (reason) => {
        const completion = createDeferred<SearchLocalPostsResult>();
        let options!: SearchLocalPostsOptions;
        localSearchServiceMock.searchLocalPosts.mockImplementation((input: SearchLocalPostsOptions) => {
            options = input;
            return completion.promise;
        });
        const onClose = vi.fn();
        const view = render(PostHistoryDialog, { props: { show: true, onClose, pubkeyHex: PUBKEY_HEX } });
        const input = await openSearchBar();
        await fireEvent.input(input, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(options?.onProgress).toBeTypeOf('function'));
        localSearchServiceMock.clearCache.mockClear();
        if (reason === 'unmount') view.unmount();
        else await view.rerender({ show: reason !== 'close', onClose, pubkeyHex: reason === 'account' ? 'b'.repeat(64) : PUBKEY_HEX });
        await options.onProgress?.({ phase: 'partial', items: [createRecord({ content: 'obsolete owner result' })] });
        completion.resolve({ items: [], total: 0, hasNext: false });
        expect(screen.queryByText('obsolete owner result')).toBeNull();
        expect(localSearchServiceMock.clearCache).toHaveBeenCalled();
    });

    it('検索結果の古いページ追加後も既存投稿のコンテナ内位置を維持する', async () => {
        let layoutShift = 0;
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-scroll-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => {
                if (page === 2) {
                    layoutShift = 40;
                }

                return {
                    items: [createRecord({
                        eventId: `search-scroll-page-${page}`,
                        content: `search-scroll-page-${page}`,
                    })],
                    total: 100,
                    hasNext: page === 1,
                };
            },
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => {
            expect(screen.getByText('search-scroll-page-1')).toBeTruthy();
        });

        const container = getHistoryContainer();
        container.scrollTop = 20;
        Object.defineProperty(container, 'getBoundingClientRect', {
            configurable: true,
            value: () => ({ top: 0, bottom: 320 }),
        });
        const firstItem = container.querySelector<HTMLElement>('[data-post-history-event-id="search-scroll-page-1"]');
        expect(firstItem).not.toBeNull();
        Object.defineProperty(firstItem, 'getBoundingClientRect', {
            configurable: true,
            value: () => ({
                top: 40 + layoutShift - container.scrollTop,
                bottom: 100 + layoutShift - container.scrollTop,
            }),
        });

        const beforeOffset = firstItem!.getBoundingClientRect().top - container.getBoundingClientRect().top;
        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));

        await waitFor(() => {
            expect(screen.getByText('search-scroll-page-2')).toBeTruthy();
        });

        const afterOffset = firstItem!.getBoundingClientRect().top - container.getBoundingClientRect().top;
        expect(afterOffset).toBe(beforeOffset);
        view.unmount();
    });

    it('存在しない検索ページの結果では表示・ページ状態を維持し、loadingを解除する', async () => {
        vi.useFakeTimers();
        const secondPage = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            ({ page }: { page: number }) => page === 1
                ? Promise.resolve({
                    items: [createRecord({ eventId: 'missing-page-1', content: '検索1ページ目' })],
                    total: 51,
                    hasNext: true,
                })
                : secondPage.promise,
        );

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await vi.advanceTimersByTimeAsync(300);
        await vi.advanceTimersByTimeAsync(0);
        await waitFor(() => {
            expect(screen.getByText('検索1ページ目')).toBeTruthy();
            expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));
        expect(getHistoryContainer().getAttribute('aria-busy')).toBe('true');

        secondPage.resolve({
            items: [createRecord({ eventId: 'missing-page-2', content: '存在しないページの結果' })],
            total: 1,
            hasNext: false,
        });
        await vi.advanceTimersByTimeAsync(0);
        await waitFor(() => {
            expect(screen.getByText('検索1ページ目')).toBeTruthy();
            expect(screen.queryByText('存在しないページの結果')).toBeNull();
            expect(getHistoryContainer().getAttribute('aria-busy')).toBe('false');
        });

        await vi.advanceTimersByTimeAsync(200);
        expect(document.querySelector('.post-history-list-loading')).toBeNull();
        expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy();
        // 範囲外ページで状態を維持するなら、件数表示も「確認中」に取り残さず確定済みの件数へ戻す。
        await expectPostHistoryCountLabel('51件');
        view.unmount();
    });

    it('200ms超の初回ローカル読込は共通の待機表示を使い、完了後に解除する', async () => {
        vi.useFakeTimers();
        const deferredPosts = createDeferred<ReturnType<typeof createRecord>[]>();
        repositoryMock.getLatestVisibleChunk.mockReturnValue(deferredPosts.promise);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });

        await vi.advanceTimersByTimeAsync(200);
        expect(document.querySelector('.history-opening-placeholder')).not.toBeNull();
        expect(document.querySelector('.post-history-list-loading')).toBeNull();
        expect(getHistoryContainer().getAttribute('aria-busy')).toBe('true');

        deferredPosts.resolve([]);
        await vi.advanceTimersByTimeAsync(0);
        await vi.runAllTicks();
        expect(screen.getByText('投稿履歴はありません')).toBeTruthy();
        expect(document.querySelector('.history-opening-placeholder')).toBeNull();
        expect(document.querySelector('.post-history-list-loading')).toBeNull();
        expect(getHistoryContainer().getAttribute('aria-busy')).toBe('false');

        view.unmount();
        vi.clearAllTimers();
    });

    it('インポート後は読み込み済み検索範囲を先頭から再構築する', async () => {
        const existingPosts = Array.from({ length: 51 }, (_, index) =>
            createRecord({
                eventId: `import-search-${index + 1}`,
                content: `import-search-${index + 1}`,
            }),
        );
        const importedPost = createRecord({
            eventId: 'import-search-newest',
            content: 'import-search-newest',
        });
        let searchablePosts = [...existingPosts];

        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'import-search-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => ({
                items: searchablePosts.slice((page - 1) * 50, page * 50),
                total: searchablePosts.length,
                hasNext: page * 50 < searchablePosts.length,
            }),
        );
        postHistoryJsonlImportServiceMock.importFile.mockImplementation(async () => {
            searchablePosts = [importedPost, ...existingPosts];
            return {
                status: 'completed',
                insertedPostCount: 1,
                updatedPostCount: 0,
                appliedDeletionPostCount: 0,
            };
        });

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await fireEvent.click(await screen.findByRole('button', { name: 'さらに古い検索結果を表示' }));
        await waitFor(() => {
            expect(screen.getByText('import-search-51')).toBeTruthy();
        });

        await fireEvent.click(await screen.findByRole('button', { name: '投稿履歴メニューを開く' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: 'インポート' }));
        await screen.findAllByRole('heading', { name: '投稿履歴をインポート' });
        const input = document.querySelector('.import-file-input');
        expect(input).toBeInstanceOf(HTMLInputElement);
        await fireEvent.change(input as HTMLInputElement, {
            target: {
                files: [new File(['{}'], 'history.jsonl', { type: 'application/json' })],
            },
        });

        await waitFor(() => {
            expect(screen.getByText('import-search-newest')).toBeTruthy();
            expect(document.querySelectorAll('.post-history-item')).toHaveLength(52);
        });

        expect(Array.from(document.querySelectorAll<HTMLElement>('.post-history-item'))
            .map((item) => item.dataset.postHistoryEventId))
            .toEqual(searchablePosts.map((post) => post.eventId));
        expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
            pubkeyHex: PUBKEY_HEX,
            query: 'alpha',
            page: 2,
            pageSize: 50,
        });
        view.unmount();
    });

    it('遅延した検索ページの取得中は次ページを開始せず、staleな結果を適用しない', async () => {
        const secondPage = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page, query }: { page: number; query: string }) => {
                if (query === 'beta') {
                    return {
                        items: [createRecord({ eventId: 'beta-search', content: 'beta-search' })],
                        total: 1,
                        hasNext: false,
                    };
                }
                if (page === 2) {
                    return secondPage.promise;
                }
                return {
                    items: [createRecord({ eventId: 'alpha-search-1', content: 'alpha-search-1' })],
                    total: 101,
                    hasNext: true,
                };
            },
        );

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        const loadOlderButton = await screen.findByRole('button', { name: 'さらに古い検索結果を表示' });
        await fireEvent.click(loadOlderButton);
        await fireEvent.click(loadOlderButton);

        expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalledTimes(2);
        expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
            pubkeyHex: PUBKEY_HEX,
            query: 'alpha',
            page: 2,
            pageSize: 50,
        });

        await fireEvent.input(searchInput, { target: { value: 'beta' } });
        await waitForSearchDebounce();
        secondPage.resolve({
            items: [createRecord({ eventId: 'alpha-search-2', content: 'alpha-search-2' })],
            total: 101,
            hasNext: true,
        });

        await waitFor(() => {
            expect(screen.getByText('beta-search')).toBeTruthy();
            expect(screen.queryByText('alpha-search-2')).toBeNull();
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
        });
        view.unmount();
    });

    it('検索開始時は一覧を維持し、最新検索だけがloadingを終了する', async () => {
        const alphaSearch = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        const betaSearch = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-loading-normal', content: '検索前の一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ query }: { query: string }) =>
                query === 'alpha' ? alphaSearch.promise : betaSearch.promise,
        );

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();

        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        expect(searchInput.getAttribute('aria-busy')).toBe('true');
        expect(searchInput.hasAttribute('disabled')).toBe(false);
        expect(screen.getByText('検索前の一覧')).toBeTruthy();
        const inputWrapper = searchInput.closest('.post-history-search-input-wrapper');
        const leadingIcon = inputWrapper?.querySelector('.post-history-search-leading');
        expect(inputWrapper).not.toBeNull();
        expect(leadingIcon?.querySelector('.post-history-search-spinner')).not.toBeNull();
        expect(leadingIcon?.querySelector('.search-icon')).toBeNull();

        await fireEvent.input(searchInput, { target: { value: 'beta' } });
        await waitForSearchDebounce();
        alphaSearch.resolve({
            items: [createRecord({ eventId: 'alpha-result', content: 'alpha-result' })],
            total: 1,
            hasNext: false,
        });
        await vi.advanceTimersByTimeAsync(0);

        expect(searchInput.getAttribute('aria-busy')).toBe('true');
        expect(screen.queryByText('alpha-result')).toBeNull();

        betaSearch.resolve({
            items: [createRecord({ eventId: 'beta-result', content: 'beta-result' })],
            total: 1,
            hasNext: false,
        });
        await waitFor(() => {
            expect(screen.getByText('beta-result')).toBeTruthy();
            expect(searchInput.getAttribute('aria-busy')).toBe('false');
            expect(inputWrapper?.contains(searchInput)).toBe(true);
            expect(leadingIcon?.querySelector('.post-history-search-spinner')).toBeNull();
            expect(leadingIcon?.querySelector('.search-icon')).not.toBeNull();
        });

        view.unmount();
    });

    it('debounce中は虫眼鏡を維持し、検索終了時にloadingを解除する', async () => {
        const search = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-debounce-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockReturnValue(search.promise);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });

        expect(searchInput.getAttribute('aria-busy')).toBe('false');
        const inputWrapper = searchInput.closest('.post-history-search-input-wrapper');
        const leadingIcon = inputWrapper?.querySelector('.post-history-search-leading');
        expect(inputWrapper).not.toBeNull();
        expect(leadingIcon?.querySelector('.search-icon')).not.toBeNull();
        expect(leadingIcon?.querySelector('.post-history-search-spinner')).toBeNull();

        await waitForSearchDebounce();
        expect(searchInput.getAttribute('aria-busy')).toBe('true');

        search.resolve({
            items: [],
            total: 0,
            hasNext: false,
        });
        await waitFor(() => {
            expect(searchInput.getAttribute('aria-busy')).toBe('false');
            expect(inputWrapper?.contains(searchInput)).toBe(true);
            expect(leadingIcon?.querySelector('.search-icon')).not.toBeNull();
        });

        view.unmount();
    });

    afterEach(() => {
        cleanupPostHistoryDialogHarness();
    });

    it('ヘッダーの検索ボタンから検索バーを開くと検索入力欄へフォーカスする', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-focus-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();

        await waitFor(() => {
            expect(document.activeElement).toBe(searchInput);
        });

        view.unmount();
    });

    it('検索結果は古い側へ順番に追加し、新しい検索結果ボタンを表示しない', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => ({
                items: [createRecord({ eventId: `search-page-${page}`, content: `search-page-${page}` })],
                total: 101,
                hasNext: page < 3,
            }),
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        expect(getHistoryContainer().querySelector('.post-history-search-bottom-spacer')).toBeNull();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();

        await waitFor(() => {
            expect(screen.getByText('search-page-1')).toBeTruthy();
            expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy();
            expect(getHistoryContainer().querySelector('.post-history-search-bottom-spacer')).toBeNull();
        });

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));

        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'alpha',
                page: 2,
                pageSize: 50,
            });
            expect(screen.getByText('search-page-1')).toBeTruthy();
            expect(screen.getByText('search-page-2')).toBeTruthy();
            expect(screen.queryByRole('button', { name: '新しい検索結果を表示' })).toBeNull();
        });

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));

        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'alpha',
                page: 3,
                pageSize: 50,
            });
            expect(screen.getByText('search-page-1')).toBeTruthy();
            expect(screen.getByText('search-page-2')).toBeTruthy();
            expect(screen.getByText('search-page-3')).toBeTruthy();
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
            expect(getHistoryContainer().querySelector('.post-history-search-bottom-spacer')).not.toBeNull();
        });

        await fireEvent.input(searchInput, { target: { value: '' } });
        await waitForSearchDebounce();
        await waitFor(() => {
            expect(getHistoryContainer().querySelector('.post-history-search-bottom-spacer')).toBeNull();
        });

        view.unmount();
    });

    it.each([0, 1])('初回検索の末尾にボタンがなく、結果が%d件の場合は投稿がある時だけ余白を表示する', async (resultCount) => {
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: resultCount ? [createRecord({ eventId: 'search-terminal', content: '検索結果の末尾' })] : [],
            total: resultCount,
            hasNext: false,
        });
        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();

        await waitFor(() => {
            expect(getHistoryContainer().querySelectorAll('.post-history-item')).toHaveLength(resultCount);
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
            expect(getHistoryContainer().querySelectorAll('.post-history-search-bottom-spacer')).toHaveLength(resultCount);
        });
        view.unmount();
    });

    it('検索結果の media prefetch を更新し、検索語変更時は 1 ページ目へ戻す', async () => {
        postMediaCacheServiceMock.canUsePersistentCache.mockReturnValue(true);

        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-prefetch-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page, query }: { page: number; query: string }) => {
                if (query === 'beta') {
                    return {
                        items: [createRecord({ eventId: 'beta-1', content: 'beta-1' })],
                        total: 1,
                        hasNext: false,
                    };
                }

                return {
                    items: [createRecord({
                        eventId: `${query}-${page}`,
                        content: `${query}-${page}`,
                        media: [
                            {
                                url: `https://example.com/${query}-${page}.jpg`,
                                mimeType: 'image/jpeg',
                            },
                        ],
                    })],
                    total: 51,
                    hasNext: page === 1,
                };
            },
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'media' } });
        await waitForSearchDebounce();

        await waitFor(() => {
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                .toHaveBeenLastCalledWith(['https://example.com/media-1.jpg']);
            expect(screen.getByText('media-1')).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));

        await waitFor(() => {
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                .toHaveBeenLastCalledWith([
                    'https://example.com/media-1.jpg',
                    'https://example.com/media-2.jpg',
                ]);
            expect(screen.getByText('media-2')).toBeTruthy();
        });

        await fireEvent.input(searchInput, { target: { value: 'beta' } });
        await waitForSearchDebounce();

        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'beta',
                page: 1,
                pageSize: 50,
                onProgress: expect.any(Function),
            });
            expect(screen.getByText('beta-1')).toBeTruthy();
        });

        view.unmount();
    });

    it('保存済み検索結果を再表示した場合も double RAF 後に media prefetch を一度だけ実行する', async () => {
        postMediaCacheServiceMock.canUsePersistentCache.mockReturnValue(true);
        const mediaUrl = 'https://example.com/restored-search.jpg';
        const savedSearchPost = createRecord({
            eventId: 'restored-search-media',
            content: '保存済み検索結果',
            media: [{ url: mediaUrl, mimeType: 'image/jpeg' }],
        });
        const searchResult = {
            items: [savedSearchPost],
            total: 1,
            hasNext: false,
        };
        repositoryMock.getLatestVisibleChunk.mockResolvedValue([]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue(searchResult);

        const firstView = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'restored' } });
        await waitForSearchDebounce();
        await waitFor(() => {
            expect(screen.getByText('保存済み検索結果')).toBeTruthy();
        });
        firstView.unmount();

        postMediaCacheServiceMock.prefetchCachedMediaDescriptors.mockClear();
        const animationFrames = controlAnimationFrames();
        try {
            const restoredSearchRequest = createDeferred<typeof searchResult>();
            localSearchServiceMock.searchLocalPosts.mockReturnValue(restoredSearchRequest.promise);
            const secondView = render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: PUBKEY_HEX,
                },
            });

            await waitFor(() => {
                expect(screen.getByText('保存済み検索結果')).toBeTruthy();
            });
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await waitFor(() => {
                expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalled();
            });
            await Promise.resolve();
            await Promise.resolve();
            await Promise.resolve();

            await animationFrames.flushFrame();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await animationFrames.flushFrame();
            await waitFor(() => {
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                    .toHaveBeenCalledTimes(1);
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                    .toHaveBeenCalledWith([mediaUrl]);
            });

            restoredSearchRequest.resolve(searchResult);
            await waitFor(() => {
                expect(screen.getByText('保存済み検索結果')).toBeTruthy();
            });
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                .toHaveBeenCalledTimes(1);
            secondView.unmount();
        } finally {
            animationFrames.restore();
        }
    });

    it('保存済み検索snapshotのdouble RAF中にquery変更・closeを行うと古いprefetchを開始しない', async () => {
        postMediaCacheServiceMock.canUsePersistentCache.mockReturnValue(true);
        const alphaUrl = 'https://example.com/snapshot-alpha.jpg';
        const alphaPost = createRecord({
            eventId: 'snapshot-alpha',
            content: 'snapshot alpha',
            media: [{ url: alphaUrl, mimeType: 'image/jpeg' }],
        });
        await persistSearchSnapshot('alpha', alphaPost);

        const alphaRequest = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        localSearchServiceMock.searchLocalPosts.mockReturnValue(alphaRequest.promise);
        postMediaCacheServiceMock.prefetchCachedMediaDescriptors.mockClear();
        const animationFrames = controlAnimationFrames();
        try {
            const view = render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: PUBKEY_HEX,
                },
            });
            await waitFor(() => expect(screen.getByText('snapshot alpha')).toBeTruthy());
            await waitFor(() => {
                expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalled();
            });
            await Promise.resolve();
            await Promise.resolve();
            await Promise.resolve();
            await animationFrames.flushFrame();

            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'beta' } });
            await waitForSearchDebounce();
            await animationFrames.flushFrame();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();

            await view.rerender({
                show: false,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            });
            await animationFrames.flushFrame();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();
            alphaRequest.resolve({ items: [alphaPost], total: 1, hasNext: false });
            view.unmount();
        } finally {
            animationFrames.restore();
        }
    });

    it('保存済み検索snapshotのdouble RAF中にpubkeyを変更すると旧pubkeyのprefetchを開始しない', async () => {
        postMediaCacheServiceMock.canUsePersistentCache.mockReturnValue(true);
        const alphaPost = createRecord({
            eventId: 'snapshot-pubkey-alpha',
            content: 'snapshot pubkey alpha',
            media: [{ url: 'https://example.com/snapshot-pubkey-alpha.jpg', mimeType: 'image/jpeg' }],
        });
        await persistSearchSnapshot('alpha', alphaPost);

        const alphaRequest = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        localSearchServiceMock.searchLocalPosts.mockReturnValue(alphaRequest.promise);
        postMediaCacheServiceMock.prefetchCachedMediaDescriptors.mockClear();
        const animationFrames = controlAnimationFrames();
        try {
            const view = render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: PUBKEY_HEX,
                },
            });
            await waitFor(() => expect(screen.getByText('snapshot pubkey alpha')).toBeTruthy());
            await waitFor(() => {
                expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalled();
            });
            await Promise.resolve();
            await Promise.resolve();
            await Promise.resolve();
            await animationFrames.flushFrame();

            await view.rerender({
                show: true,
                onClose: vi.fn(),
                pubkeyHex: 'b'.repeat(64),
            });
            await animationFrames.flushFrame();
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors).not.toHaveBeenCalled();
            alphaRequest.resolve({ items: [alphaPost], total: 1, hasNext: false });
            view.unmount();
        } finally {
            animationFrames.restore();
        }
    });

    it('保存済み検索snapshotの再構築結果が異なるmedia URLなら現在結果だけを追加prefetchする', async () => {
        postMediaCacheServiceMock.canUsePersistentCache.mockReturnValue(true);
        const oldUrl = 'https://example.com/snapshot-old.jpg';
        const newUrl = 'https://example.com/snapshot-new.jpg';
        const oldPost = createRecord({
            eventId: 'snapshot-old',
            content: 'snapshot old',
            media: [{ url: oldUrl, mimeType: 'image/jpeg' }],
        });
        const newPost = createRecord({
            eventId: 'snapshot-new',
            content: 'snapshot new',
            media: [{ url: newUrl, mimeType: 'image/jpeg' }],
        });
        await persistSearchSnapshot('alpha', oldPost);

        const rebuiltRequest = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        localSearchServiceMock.searchLocalPosts.mockReturnValue(rebuiltRequest.promise);
        postMediaCacheServiceMock.prefetchCachedMediaDescriptors.mockClear();
        const animationFrames = controlAnimationFrames();
        try {
            const view = render(PostHistoryDialog, {
                props: {
                    show: true,
                    onClose: vi.fn(),
                    pubkeyHex: PUBKEY_HEX,
                },
            });
            await waitFor(() => expect(screen.getByText('snapshot old')).toBeTruthy());
            await waitFor(() => {
                expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalled();
            });
            await Promise.resolve();
            await Promise.resolve();
            await Promise.resolve();
            await animationFrames.flushFrame();
            await animationFrames.flushFrame();
            await waitFor(() => {
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                    .toHaveBeenCalledWith([oldUrl]);
            });

            rebuiltRequest.resolve({ items: [newPost], total: 1, hasNext: false });
            await waitFor(() => {
                expect(screen.getByText('snapshot new')).toBeTruthy();
                expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                    .toHaveBeenCalledWith([newUrl]);
            });
            expect(postMediaCacheServiceMock.prefetchCachedMediaDescriptors)
                .toHaveBeenCalledTimes(2);
            view.unmount();
        } finally {
            animationFrames.restore();
        }
    });

    it('検索中の古い側移動は relay older fetch を呼ばずローカル検索ページだけ進める', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-relay-normal', content: '通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => ({
                items: [createRecord({
                    eventId: `search-page-${page}`,
                    content: `search-page-${page}`,
                })],
                total: 60,
                hasNext: page === 1,
            }),
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));

        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'alpha',
                page: 2,
                pageSize: 50,
            });
            expect(screen.getByText('search-page-2')).toBeTruthy();
            expect(relayFetchServiceMock.fetchLatest).not.toHaveBeenCalled();
            expect(replyRepairServiceMock.repairVisibleRangeChildInteractions).not.toHaveBeenCalled();
        });

        view.unmount();
    });

    it('検索結果投稿のメニューから前後の投稿を表示すると対象eventIdの履歴へ移動する', async () => {
        const jumpCreatedAt = 1_690_100_000;

        visibleRangeRepositoryMock.get.mockResolvedValue({
            pubkeyHex: PUBKEY_HEX,
            kindsKey: '1,42,1111',
            visibleUntil: 1_690_000_000,
            updatedAt: 1,
        });
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'normal-timeline', content: '通常履歴' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [
                createRecord({
                    eventId: 'search-hit',
                    content: '検索ヒット',
                    createdAt: jumpCreatedAt,
                }),
            ],
            total: 1,
            hasNext: false,
        });
        repositoryMock.getVisibleChunkAroundEventId.mockResolvedValueOnce([
            createRecord({
                eventId: 'jumped-timeline-newer',
                content: '対象より新しい投稿',
                createdAt: jumpCreatedAt,
            }),
            createRecord({
                eventId: 'search-hit',
                content: '検索ヒット',
                createdAt: jumpCreatedAt,
            }),
            createRecord({
                eventId: 'jumped-timeline-older',
                content: '対象より古い投稿',
                createdAt: jumpCreatedAt - 1,
            }),
        ]);

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'hit' } });
        await waitForSearchDebounce();

        await waitFor(() => {
            expect(screen.getByText('検索ヒット')).toBeTruthy();
        });

        const actionTrigger = screen.getAllByRole('button', { name: 'アクションを表示' })[0];
        await fireEvent.click(actionTrigger);
        await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

        await waitFor(() => {
            expect(repositoryMock.getVisibleChunkAroundEventId).toHaveBeenCalledWith({
                pubkeyHex: PUBKEY_HEX,
                visibleUntil: 1_690_000_000,
                eventId: 'search-hit',
                limit: 150,
                keepAbove: 50,
            });
            expect(repositoryMock.getVisibleChunkAroundEventId).toHaveBeenCalledTimes(1);
            expect(repositoryMock.getVisibleChunkFromCreatedAt).not.toHaveBeenCalled();
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.getByText('対象より新しい投稿')).toBeTruthy();
            expect(screen.getByText('対象より古い投稿')).toBeTruthy();
        });

        view.unmount();
    });

    it('前後の投稿を表示はavailability確認の完了を待たずに検索結果を切り替える', async () => {
        const target = createRecord({
            eventId: 'availability-target',
            content: 'availability 対象投稿',
        });
        const newer = createRecord({
            eventId: 'availability-newer',
            content: 'availability 新しい投稿',
        });
        const older = createRecord({
            eventId: 'availability-older',
            content: 'availability 古い投稿',
        });
        const newerAvailability = createDeferred<ReturnType<typeof createRecord>[]>();
        const olderAvailability = createDeferred<ReturnType<typeof createRecord>[]>();

        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'availability-normal', content: '通常履歴' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'availability-initial-newer' }),
        ]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'availability-initial-older' }),
        ]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [target],
            total: 1,
            hasNext: false,
        });
        repositoryMock.getVisibleChunkAroundEventId.mockResolvedValueOnce([
            newer,
            target,
            older,
        ]);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        await waitFor(() => expect(screen.getByText('通常履歴')).toBeTruthy());
        await waitFor(() => {
            expect(repositoryMock.getNewerVisibleChunk).toHaveBeenCalledTimes(1);
            expect(repositoryMock.getOlderVisibleChunk).toHaveBeenCalledTimes(1);
        });
        repositoryMock.getNewerVisibleChunk.mockReturnValueOnce(newerAvailability.promise);
        repositoryMock.getOlderVisibleChunk.mockReturnValueOnce(olderAvailability.promise);

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'availability' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(screen.getByText(target.content)).toBeTruthy());

        await fireEvent.click(screen.getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

        await waitFor(() => {
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.getByText(newer.content)).toBeTruthy();
            expect(screen.getByText(target.content)).toBeTruthy();
            expect(screen.getByText(older.content)).toBeTruthy();
            expect(screen.queryByRole('button', { name: '新しい投稿を表示' })).toBeNull();
        });

        newerAvailability.resolve([newer]);
        olderAvailability.resolve([older]);
        await waitFor(() => {
            expect(screen.getByRole('button', { name: '新しい投稿を表示' })).toBeTruthy();
        });

        view.unmount();
    });

    it('後続jumpの後に完了した古いjumpはexplicit navigationを上書きしない', async () => {
        class TestIntersectionObserver {
            constructor(..._args: unknown[]) {}
            observe(): void {}
            disconnect(): void {}
            unobserve(): void {}
            takeRecords(): IntersectionObserverEntry[] { return []; }
        }

        vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
        const firstTarget = createRecord({
            eventId: 'stale-jump-first-target',
            content: '古いjumpの検索対象',
        });
        const secondTarget = createRecord({
            eventId: 'stale-jump-second-target',
            content: '後続jumpの検索対象',
        });
        const firstTargetWindow = createDeferred<ReturnType<typeof createRecord>[]>();
        const secondNewer = createRecord({
            eventId: 'stale-jump-second-newer',
            content: '後続jumpの新しい投稿',
        });
        const secondOlder = createRecord({
            eventId: 'stale-jump-second-older',
            content: '後続jumpの古い投稿',
        });
        const secondTargetWindow = [secondNewer, secondTarget, secondOlder];
        let view: ReturnType<typeof render> | undefined;

        try {
            repositoryMock.countForPubkey.mockResolvedValue(3);
            repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
                createRecord({ eventId: 'stale-jump-normal', content: '通常履歴' }),
            ]);
            localSearchServiceMock.searchLocalPosts.mockResolvedValue({
                items: [firstTarget, secondTarget],
                total: 2,
                hasNext: false,
            });
            repositoryMock.getVisibleChunkAroundEventId.mockImplementation(
                async ({ eventId }: { eventId: string }) => eventId === firstTarget.eventId
                    ? await firstTargetWindow.promise
                    : secondTargetWindow,
            );

            view = render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
            });
            await waitFor(() => expect(screen.getByText('通常履歴')).toBeTruthy());
            await waitFor(() => {
                expect(repositoryMock.getNewerVisibleChunk).toHaveBeenCalledTimes(1);
                expect(repositoryMock.getOlderVisibleChunk).toHaveBeenCalledTimes(1);
            });
            repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([secondNewer]);
            repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);

            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'jump' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(screen.getByText(firstTarget.content)).toBeTruthy());

            const firstActionButton = screen.getByText(firstTarget.content)
                .closest('[data-post-history-event-id]')
                ?.querySelector<HTMLButtonElement>('[aria-label="アクションを表示"]');
            expect(firstActionButton).not.toBeNull();
            await fireEvent.click(firstActionButton!);
            await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

            const secondActionButton = screen.getByText(secondTarget.content)
                .closest('[data-post-history-event-id]')
                ?.querySelector<HTMLButtonElement>('[aria-label="アクションを表示"]');
            expect(secondActionButton).not.toBeNull();
            await fireEvent.click(secondActionButton!);
            await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

            await waitFor(() => {
                expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
                expect(screen.getByText(secondTarget.content)).toBeTruthy();
                expect(screen.getByRole('button', { name: '新しい投稿を表示' })).toBeTruthy();
            });

            firstTargetWindow.resolve([firstTarget]);
            await waitFor(() => {
                expect(screen.getByText(secondTarget.content)).toBeTruthy();
                expect(screen.getByRole('button', { name: '新しい投稿を表示' })).toBeTruthy();
            });
        } finally {
            view?.unmount();
            vi.unstubAllGlobals();
        }
    });

    it('close後に完了した前後の投稿jumpは次回表示を上書きしない', async () => {
        const target = createRecord({
            eventId: 'closed-jump-target',
            content: 'close前の検索対象',
        });
        const targetWindow = createDeferred<ReturnType<typeof createRecord>[]>();
        const normal = createRecord({
            eventId: 'closed-jump-normal',
            content: '再表示後の通常履歴',
        });
        const onClose = vi.fn();

        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValue([normal]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [target],
            total: 1,
            hasNext: false,
        });
        repositoryMock.getVisibleChunkAroundEventId.mockReturnValue(targetWindow.promise);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose, pubkeyHex: PUBKEY_HEX },
        });
        await vi.waitFor(() => expect(screen.getByText(normal.content)).toBeTruthy());

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'close' } });
        await waitForSearchDebounce();
        await vi.waitFor(() => expect(screen.getByText(target.content)).toBeTruthy());
        await fireEvent.click(screen.getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));
        await vi.waitFor(() => {
            expect(repositoryMock.getVisibleChunkAroundEventId).toHaveBeenCalledTimes(1);
        });

        await fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
        await vi.waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
        targetWindow.resolve([target]);
        await Promise.resolve();
        await Promise.resolve();

        await view.rerender({ show: false, onClose, pubkeyHex: PUBKEY_HEX });
        await view.rerender({ show: true, onClose, pubkeyHex: PUBKEY_HEX });
        await waitForSearchDebounce();
        await vi.waitFor(() => {
            expect(screen.getByText(normal.content)).toBeTruthy();
            expect(screen.queryByText(target.content)).toBeNull();
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
        });

        view.unmount();
    });

    it('検索結果が現在のvisible range外でもeventId周辺のsparse jumpへ移動する', async () => {
        const target = createRecord({
            eventId: 'saved-outside-range-target',
            content: '表示範囲外の検索対象',
            createdAt: 1_690_100_000,
        });
        visibleRangeRepositoryMock.get.mockResolvedValue({
            pubkeyHex: PUBKEY_HEX,
            kindsKey: '1,42,1111',
            visibleUntil: target.createdAt + 1,
            updatedAt: 1,
        });
        repositoryMock.countForPubkey.mockResolvedValue(3);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'range-newest', content: '現在の履歴' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValue([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [target],
            total: 1,
            hasNext: false,
        });
        repositoryMock.getVisibleChunkAroundEventId
            .mockResolvedValueOnce([])
            .mockResolvedValueOnce([
                createRecord({ eventId: 'outside-newer', content: '周辺の新しい投稿' }),
                target,
                createRecord({ eventId: 'outside-older', content: '周辺の古い投稿' }),
            ]);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'target' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(screen.getByText(target.content)).toBeTruthy());

        await fireEvent.click(screen.getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

        await waitFor(() => {
            expect(repositoryMock.getVisibleChunkAroundEventId).toHaveBeenNthCalledWith(1, {
                pubkeyHex: PUBKEY_HEX,
                visibleUntil: target.createdAt + 1,
                eventId: target.eventId,
                limit: 150,
                keepAbove: 50,
            });
            expect(repositoryMock.getVisibleChunkAroundEventId).toHaveBeenNthCalledWith(2, {
                pubkeyHex: PUBKEY_HEX,
                visibleUntil: null,
                eventId: target.eventId,
                limit: 150,
                keepAbove: 50,
            });
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.getByText(target.content)).toBeTruthy();
        });

        view.unmount();
    });

    it('sparse jumpもavailability確認の完了を待たずに対象投稿を表示する', async () => {
        const target = createRecord({
            eventId: 'sparse-availability-target',
            content: 'sparse availability 対象投稿',
            createdAt: 1_690_100_000,
        });
        const newer = createRecord({
            eventId: 'sparse-availability-newer',
            content: 'sparse availability 新しい投稿',
        });
        const older = createRecord({
            eventId: 'sparse-availability-older',
            content: 'sparse availability 古い投稿',
        });
        const newerAvailability = createDeferred<ReturnType<typeof createRecord>[]>();
        const olderAvailability = createDeferred<ReturnType<typeof createRecord>[]>();

        visibleRangeRepositoryMock.get.mockResolvedValue({
            pubkeyHex: PUBKEY_HEX,
            kindsKey: '1,42,1111',
            visibleUntil: target.createdAt + 1,
            updatedAt: 1,
        });
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'sparse-availability-normal', content: '通常履歴' }),
        ]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [target],
            total: 1,
            hasNext: false,
        });
        repositoryMock.getVisibleChunkAroundEventId
            .mockResolvedValueOnce([])
            .mockResolvedValueOnce([newer, target, older]);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        await waitFor(() => expect(screen.getByText('通常履歴')).toBeTruthy());
        await waitFor(() => {
            expect(repositoryMock.getNewerVisibleChunk).toHaveBeenCalledTimes(1);
            expect(repositoryMock.getOlderVisibleChunk).toHaveBeenCalledTimes(1);
        });
        repositoryMock.getNewerVisibleChunk.mockReturnValueOnce(newerAvailability.promise);
        repositoryMock.getOlderVisibleChunk.mockReturnValueOnce(olderAvailability.promise);

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'sparse availability' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(screen.getByText(target.content)).toBeTruthy());

        await fireEvent.click(screen.getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

        await waitFor(() => {
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
            expect(screen.getByText(target.content)).toBeTruthy();
            expect(screen.getByRole('button', { name: '最新へ戻る' })).toBeTruthy();
        });

        newerAvailability.resolve([newer]);
        olderAvailability.resolve([older]);
        await waitFor(() => {
            expect(screen.getByRole('button', { name: '新しい投稿を表示' })).toBeTruthy();
        });

        view.unmount();
    });

    it('検索対象eventIdを取得できない場合は検索状態を維持して日付fallbackしない', async () => {
        const target = createRecord({
            eventId: 'missing-search-target',
            content: '取得不能な検索対象',
            createdAt: 1_690_100_000,
        });
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'failure-normal', content: '通常履歴' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValue([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [target],
            total: 1,
            hasNext: false,
        });
        repositoryMock.getVisibleChunkAroundEventId.mockResolvedValue([]);

        const view = render(PostHistoryDialog, {
            props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'missing' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(screen.getByText(target.content)).toBeTruthy());

        await fireEvent.click(screen.getByRole('button', { name: 'アクションを表示' }));
        await fireEvent.click(await screen.findByRole('menuitem', { name: '前後の投稿を表示' }));

        await waitFor(() => {
            expect(screen.getByRole('searchbox', { name: '検索' })).toBeTruthy();
            expect(screen.getByText(target.content)).toBeTruthy();
        });
        expect(repositoryMock.getVisibleChunkFromCreatedAt).not.toHaveBeenCalled();
        expect(screen.queryByText('通常履歴')).toBeNull();

        view.unmount();
    });

    it('ダイアログを閉じて reopen した場合は検索を解除して通常履歴を表示する', async () => {
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-reopen-normal', content: '検索復元前の通常一覧' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => ({
                items: [createRecord({
                    eventId: `search-reopen-hit-${page}`,
                    content: `reopen 検索結果 ${page}`,
                })],
                total: 100,
                hasNext: page === 1,
            }),
        );

        const onClose = vi.fn();
        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose,
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();

        await waitFor(() => {
            expect(screen.getByText('reopen 検索結果 1')).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));
        await waitFor(() => {
            expect(screen.getByText('reopen 検索結果 2')).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: '閉じる' }));
        await waitFor(() => {
            expect(onClose).toHaveBeenCalledTimes(1);
        });
        await waitFor(() => {
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
        });
        expect(readPersistedPostHistoryViewState(PUBKEY_HEX)).toEqual({
            currentPage: 1,
            searchPage: 1,
            searchInput: '',
            searchQuery: '',
        });
        expect(readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX)).toMatchObject({
            loadedPosts: [expect.objectContaining({ eventId: 'search-reopen-normal' })],
            searchPosts: [],
            searchQuery: '',
            searchTotalCount: 0,
            searchHasNext: false,
        });

        view.unmount();
        const reopenedView = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose,
                pubkeyHex: PUBKEY_HEX,
            },
        });

        await waitFor(() => {
            expect(screen.getByText('検索復元前の通常一覧')).toBeTruthy();
            expect(screen.queryByText('reopen 検索結果 1')).toBeNull();
            expect(screen.queryByText('reopen 検索結果 2')).toBeNull();
            expect(screen.queryByRole('searchbox', { name: '検索' })).toBeNull();
        });

        reopenedView.unmount();
    });

    it('検索中に閉じても検索結果の scroll anchor を通常履歴へ保存しない', async () => {
        const normalPost = createRecord({
            eventId: 'search-close-normal-anchor',
            content: '通常履歴 anchor',
        });
        const searchPost = createRecord({
            eventId: 'search-close-search-anchor',
            content: '検索結果 anchor',
        });
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([normalPost]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([]);
        localSearchServiceMock.searchLocalPosts.mockResolvedValue({
            items: [searchPost],
            total: 1,
            hasNext: false,
        });

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        await waitFor(() => {
            expect(screen.getByText('通常履歴 anchor')).toBeTruthy();
        });
        writePostHistoryDialogScrollState({
            pubkeyHex: PUBKEY_HEX,
            mode: 'normal',
            anchor: { eventId: normalPost.eventId, offsetTop: 64 },
            savedAt: 100,
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => {
            expect(screen.getByText('検索結果 anchor')).toBeTruthy();
        });
        writePostHistoryDialogScrollState({
            pubkeyHex: PUBKEY_HEX,
            mode: 'search',
            searchQuery: 'alpha',
            anchor: { eventId: searchPost.eventId, offsetTop: 24 },
            savedAt: 101,
        });

        await fireEvent.click(screen.getByRole('button', { name: '閉じる' }));

        expect(readPostHistoryDialogScrollState({
            pubkeyHex: PUBKEY_HEX,
            mode: 'normal',
        })).toMatchObject({
            anchor: { eventId: normalPost.eventId, offsetTop: 64 },
        });
        expect(readPostHistoryDialogScrollState({
            pubkeyHex: PUBKEY_HEX,
            mode: 'search',
            searchQuery: 'alpha',
        })).toBeNull();

        view.unmount();
    });

    it('検索終了時に検索読み込みを無効化し、通常履歴の古い投稿表示を制限しない', async () => {
        const delayedPage = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-close-newest', content: '通常の最新投稿' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-close-older', content: '通常の古い投稿' }),
        ]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => page === 1
                ? {
                    items: [createRecord({ eventId: 'search-close-page-1', content: '検索結果1' })],
                    total: 100,
                    hasNext: true,
                }
                : delayedPage.promise,
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });

        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => {
            expect(screen.getByText('検索結果1')).toBeTruthy();
        });

        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));
        await waitFor(() => {
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'alpha',
                page: 2,
                pageSize: 50,
            });
        });

        await fireEvent.click(document.querySelector('.post-history-search-close') as HTMLElement);
        const loadOlderButton = await screen.findByRole('button', { name: 'さらに古い投稿を表示' });
        expect(loadOlderButton.hasAttribute('disabled')).toBe(false);
        expect(screen.getByText('通常の最新投稿')).toBeTruthy();

        delayedPage.resolve({
            items: [createRecord({ eventId: 'search-close-page-2', content: '遅延検索結果2' })],
            total: 100,
            hasNext: false,
        });
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText('遅延検索結果2')).toBeNull();
        expect(screen.getByText('通常の最新投稿')).toBeTruthy();

        view.unmount();
    });

    it('検索入力を空にした時も遅延検索結果を通常履歴へ適用しない', async () => {
        const delayedPage = createDeferred<{
            items: ReturnType<typeof createRecord>[];
            total: number;
            hasNext: boolean;
        }>();
        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-clear-newest', content: '空検索の通常最新投稿' }),
        ]);
        repositoryMock.getNewerVisibleChunk.mockResolvedValueOnce([]);
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([
            createRecord({ eventId: 'search-clear-older', content: '空検索の通常古い投稿' }),
        ]);
        localSearchServiceMock.searchLocalPosts.mockImplementation(
            async ({ page }: { page: number }) => page === 1
                ? {
                    items: [createRecord({ eventId: 'search-clear-page-1', content: '空検索前の結果' })],
                    total: 100,
                    hasNext: true,
                }
                : delayedPage.promise,
        );

        const view = render(PostHistoryDialog, {
            props: {
                show: true,
                onClose: vi.fn(),
                pubkeyHex: PUBKEY_HEX,
            },
        });
        const searchInput = await openSearchBar();
        await fireEvent.input(searchInput, { target: { value: 'alpha' } });
        await waitForSearchDebounce();
        await waitFor(() => expect(screen.getByText('空検索前の結果')).toBeTruthy());
        await fireEvent.click(screen.getByRole('button', { name: 'さらに古い検索結果を表示' }));
        await waitFor(() => expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2 })));

        await fireEvent.input(searchInput, { target: { value: '' } });
        await waitForSearchDebounce();
        const loadOlderButton = await screen.findByRole('button', { name: 'さらに古い投稿を表示' });
        expect(loadOlderButton.hasAttribute('disabled')).toBe(false);
        expect(screen.getByText('空検索の通常最新投稿')).toBeTruthy();

        delayedPage.resolve({
            items: [createRecord({ eventId: 'search-clear-page-2', content: '適用されない遅延結果' })],
            total: 100,
            hasNext: false,
        });
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText('適用されない遅延結果')).toBeNull();
        expect(screen.getByText('空検索の通常最新投稿')).toBeTruthy();

        view.unmount();
    });

    describe('検索結果の自動読み込み', () => {
        const sentinelObservers: Array<{
            callback: IntersectionObserverCallback;
            targets: Set<Element>;
            observer: IntersectionObserver;
        }> = [];

        beforeEach(() => {
            sentinelObservers.length = 0;
            class TestIntersectionObserver {
                private readonly entry: (typeof sentinelObservers)[number];
                constructor(callback: IntersectionObserverCallback) {
                    this.entry = { callback, targets: new Set(), observer: this as unknown as IntersectionObserver };
                    sentinelObservers.push(this.entry);
                }
                observe(target: Element): void { this.entry.targets.add(target); }
                unobserve(target: Element): void { this.entry.targets.delete(target); }
                disconnect(): void { this.entry.targets.clear(); }
                takeRecords(): IntersectionObserverEntry[] { return []; }
            }
            vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
        });

        afterEach(() => {
            vi.unstubAllGlobals();
        });

        function getSearchSentinel(): HTMLElement | null {
            return getHistoryContainer().querySelector<HTMLElement>('.post-history-auto-load-sentinel');
        }

        function intersectSentinel(sentinel: HTMLElement): void {
            for (const { callback, targets, observer } of sentinelObservers) {
                if (!targets.has(sentinel)) continue;
                callback([{ target: sentinel, isIntersecting: true } as unknown as IntersectionObserverEntry], observer);
            }
        }

        it('下端のsentinelに近づくと次の検索ページをボタンなしで読み込み、最後のページで止まる', async () => {
            const secondPage = createDeferred<SearchLocalPostsResult>();
            localSearchServiceMock.searchLocalPosts.mockImplementation(
                async ({ page }: SearchLocalPostsOptions) => page === 2
                    ? secondPage.promise
                    : {
                        items: [createRecord({ eventId: 'auto-search-1', content: 'auto-search-1' })],
                        total: 51,
                        hasNext: true,
                    },
            );

            const view = render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
            });
            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'auto' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(screen.getByText('auto-search-1')).toBeTruthy());
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();

            const firstSentinel = getSearchSentinel();
            expect(firstSentinel).not.toBeNull();
            intersectSentinel(firstSentinel!);
            intersectSentinel(firstSentinel!);
            await waitFor(() => expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalledTimes(2));
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'auto',
                page: 2,
                pageSize: 50,
            });

            secondPage.resolve({
                items: [createRecord({ eventId: 'auto-search-2', content: 'auto-search-2' })],
                total: 51,
                hasNext: false,
            });
            await waitFor(() => {
                expect(screen.getByText('auto-search-1')).toBeTruthy();
                expect(screen.getByText('auto-search-2')).toBeTruthy();
                expect(getSearchSentinel()).toBeNull();
            });
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenCalledTimes(2);
            view.unmount();
        });

        it('検索の読み込み中はsentinelを外し、完了後の新しいsentinelから次ページを読み込む', async () => {
            const betaFirstPage = createDeferred<SearchLocalPostsResult>();
            localSearchServiceMock.searchLocalPosts.mockImplementation(
                async ({ page, query }: SearchLocalPostsOptions) => {
                    if (query === 'beta' && page === 1) {
                        return betaFirstPage.promise;
                    }
                    return {
                        items: [createRecord({ eventId: `${query}-${page}`, content: `${query}-${page}` })],
                        total: 51,
                        hasNext: page === 1,
                    };
                },
            );

            const view = render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
            });
            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'alpha' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(getSearchSentinel()).not.toBeNull());

            await fireEvent.input(searchInput, { target: { value: 'beta' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(getSearchSentinel()).toBeNull());

            betaFirstPage.resolve({
                items: [createRecord({ eventId: 'beta-1', content: 'beta-1' })],
                total: 51,
                hasNext: true,
            });
            await waitFor(() => {
                expect(screen.getByText('beta-1')).toBeTruthy();
                expect(getSearchSentinel()).not.toBeNull();
            });
            intersectSentinel(getSearchSentinel()!);
            await waitFor(() => expect(screen.getByText('beta-2')).toBeTruthy());
            expect(localSearchServiceMock.searchLocalPosts).toHaveBeenLastCalledWith({
                pubkeyHex: PUBKEY_HEX,
                query: 'beta',
                page: 2,
                pageSize: 50,
            });
            view.unmount();
        });

        it('同じ検索語で再検索されて置き換わった自動読み込みはボタン表示に切り替えない', async () => {
            const staleSecondPage = createDeferred<SearchLocalPostsResult>();
            let secondPageCalls = 0;
            localSearchServiceMock.searchLocalPosts.mockImplementation(
                async ({ page }: SearchLocalPostsOptions) => {
                    if (page === 2 && ++secondPageCalls === 1) {
                        return staleSecondPage.promise;
                    }
                    return {
                        items: [createRecord({ eventId: `same-${page}`, content: `same-${page}` })],
                        total: 51,
                        hasNext: page === 1,
                    };
                },
            );

            const view = render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
            });
            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'same' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(getSearchSentinel()).not.toBeNull());
            intersectSentinel(getSearchSentinel()!);
            await waitFor(() => expect(secondPageCalls).toBe(1));

            await fireEvent.input(searchInput, { target: { value: 'other' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(screen.getByText('same-1')).toBeTruthy());
            await fireEvent.input(searchInput, { target: { value: 'same' } });
            await waitForSearchDebounce();
            staleSecondPage.resolve({
                items: [createRecord({ eventId: 'same-stale-2', content: 'same-stale-2' })],
                total: 51,
                hasNext: false,
            });
            // The stale load settles and a fresh sentinel (without the spinner) takes over.
            await waitFor(() => {
                expect(screen.getByText('same-1')).toBeTruthy();
                expect(getSearchSentinel()?.childElementCount).toBe(0);
            });
            expect(screen.queryByText('same-stale-2')).toBeNull();
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();

            intersectSentinel(getSearchSentinel()!);
            await waitFor(() => expect(screen.getByText('same-2')).toBeTruthy());
            view.unmount();
        });

        it('ページが進まなかった自動読み込みはボタンに切り替え、検索を閉じて開き直すと自動読み込みに戻る', async () => {
            localSearchServiceMock.searchLocalPosts.mockImplementation(
                async ({ page }: SearchLocalPostsOptions) => page === 2
                    // The total shrank, so page 2 no longer exists and the results stay as they are.
                    ? { items: [], total: 1, hasNext: false }
                    : {
                        items: [createRecord({ eventId: 'stall-1', content: 'stall-1' })],
                        total: 51,
                        hasNext: true,
                    },
            );

            const view = render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
            });
            let searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'stall' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(getSearchSentinel()).not.toBeNull());
            intersectSentinel(getSearchSentinel()!);
            await waitFor(() => {
                expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy();
                expect(getSearchSentinel()).toBeNull();
            });

            // Searching another term and then the same term again replaces the results and lifts the stall.
            await fireEvent.input(searchInput, { target: { value: 'other' } });
            await waitForSearchDebounce();
            await fireEvent.input(searchInput, { target: { value: 'stall' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(getSearchSentinel()).not.toBeNull());
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
            intersectSentinel(getSearchSentinel()!);
            await waitFor(() => expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy());

            await fireEvent.click(document.querySelector<HTMLButtonElement>('.post-history-search-close')!);
            searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'stall' } });
            await waitForSearchDebounce();
            await waitFor(() => {
                expect(screen.getByText('stall-1')).toBeTruthy();
                expect(getSearchSentinel()).not.toBeNull();
            });
            expect(screen.queryByRole('button', { name: 'さらに古い検索結果を表示' })).toBeNull();
            view.unmount();
        });

        it('次ページの読み込みに失敗したらボタンで再試行できる', async () => {
            localSearchServiceMock.searchLocalPosts.mockImplementation(
                async ({ page }: SearchLocalPostsOptions) => {
                    if (page === 2) {
                        throw new Error('search failed');
                    }
                    return {
                        items: [createRecord({ eventId: 'auto-search-fail-1', content: 'auto-search-fail-1' })],
                        total: 51,
                        hasNext: true,
                    };
                },
            );

            const view = render(PostHistoryDialog, {
                props: { show: true, onClose: vi.fn(), pubkeyHex: PUBKEY_HEX },
            });
            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'fail' } });
            await waitForSearchDebounce();
            await waitFor(() => expect(getSearchSentinel()).not.toBeNull());

            intersectSentinel(getSearchSentinel()!);
            await waitFor(() => {
                expect(screen.getByRole('button', { name: 'さらに古い検索結果を表示' })).toBeTruthy();
                expect(getSearchSentinel()).toBeNull();
            });
            view.unmount();
        });
    });
});
