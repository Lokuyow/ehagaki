import type { RxNostr } from 'rx-nostr';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const repositoryMocks = vi.hoisted(() => ({
    getVisibleChunkFromCreatedAt: vi.fn(),
    getVisibleChunkAroundEventId: vi.fn(),
}));
const jumpCacheAnchorMocks = vi.hoisted(() => ({
    hasNearbyAnchorForPubkey: vi.fn(),
    addForPubkey: vi.fn(),
}));
const relayFetchMocks = vi.hoisted(() => ({
    fetchLatest: vi.fn(),
}));
const persistenceMocks = vi.hoisted(() => ({
    persistPostHistoryAuthoredFetch: vi.fn(),
}));

vi.mock('../../lib/storage/postHistoryRepository', () => ({
    postHistoryRepository: repositoryMocks,
}));
vi.mock('../../lib/storage/postHistoryJumpCacheAnchorRepository', () => ({
    postHistoryJumpCacheAnchorRepository: jumpCacheAnchorMocks,
}));
vi.mock('../../lib/postHistoryRelayFetchService', () => ({
    postHistoryRelayFetchService: relayFetchMocks,
}));
vi.mock('../../lib/postHistoryAuthoredFetchPersistence', () => persistenceMocks);

import {
    createPostHistoryListingJumpController,
    didDateChunkMissTarget,
    type PostHistoryListingJumpControllerDeps,
    type PostHistoryListingJumpState,
} from '../../lib/postHistoryListingJumpController';
import type { PostHistoryRecord } from '../../lib/storage/ehagakiDb';

const OWNER = 'a'.repeat(64);

function post(eventId: string, createdAt: number): PostHistoryRecord {
    return { eventId, createdAt } as PostHistoryRecord;
}

function createState(): PostHistoryListingJumpState {
    return {
        listingMode: 'contiguous',
        sparseSource: null,
        loadedPosts: [],
        hasOlderLocal: true,
        hasNewerLocal: true,
        hasJumpCacheAnchors: false,
        syncStatus: 'idle',
    };
}

const RX_NOSTR = {} as RxNostr;
const JUMP_RADIUS_SECONDS = 3 * 24 * 60 * 60;

function relayResult(
    overrides: Partial<{ status: string; events: unknown[]; relayFetchCoverage: unknown[]; fetchedAt: number }> = {},
) {
    return {
        status: 'success',
        events: [],
        relayFetchCoverage: [],
        fetchedAt: 2000,
        ...overrides,
    };
}

function mockRelayFetch(result: ReturnType<typeof relayResult>) {
    const task = { promise: Promise.resolve(result), cancel: vi.fn() };
    relayFetchMocks.fetchLatest.mockReturnValue(task);
    return task;
}

/** Deps whose fetch slot and request generations behave like the listing hook. */
function createRelayDeps(overrides: Partial<PostHistoryListingJumpControllerDeps> = {}) {
    let fetchRequestId = 0;
    let currentFetchTask: unknown = null;
    return createDeps({
        getRxNostr: () => RX_NOSTR,
        beginFetchRequest: vi.fn(() => ++fetchRequestId),
        isCurrentFetchRequest: (requestId) => requestId === fetchRequestId,
        getCurrentFetchTask: () => currentFetchTask as never,
        setCurrentFetchTask: vi.fn((task) => {
            currentFetchTask = task;
        }),
        createAuthoredScope: vi.fn(async () => ({ expectedRevision: 7, isActive: () => true })) as never,
        ...overrides,
    });
}

function createDeps(overrides: Partial<PostHistoryListingJumpControllerDeps> = {}) {
    let loadRequestId = 0;
    const deps: PostHistoryListingJumpControllerDeps = {
        state: createState(),
        pageSize: 10,
        maxVisiblePosts: 30,
        getShow: () => true,
        getPubkeyHex: () => OWNER,
        getRxNostr: () => undefined,
        getRelayConfig: () => null,
        getLoadRequestId: () => loadRequestId,
        beginLoadRequest: () => ++loadRequestId,
        beginFetchRequest: vi.fn(() => 1),
        isCurrentFetchRequest: () => true,
        getCurrentFetchTask: () => null,
        setCurrentFetchTask: vi.fn(),
        cancelCurrentSync: vi.fn(),
        clearContiguousProgress: vi.fn(),
        refreshVisibleUntil: vi.fn(async () => 500),
        createAuthoredScope: vi.fn(),
        refreshTotalCount: vi.fn(),
        resetOlderBackfillSearchState: vi.fn(),
        refreshTimelineAvailability: vi.fn(async () => undefined),
        repairJump: vi.fn(async () => undefined),
        ...overrides,
    };
    return {
        deps,
        bumpLoadRequest: () => {
            loadRequestId += 1;
        },
    };
}

describe('didDateChunkMissTarget', () => {
    it('空のチャンクや、最も古い投稿が目標より新しいチャンクは目標を外している', () => {
        expect(didDateChunkMissTarget([], 100)).toBe(true);
        expect(didDateChunkMissTarget([post('b', 300), post('a', 150)], 100)).toBe(true);
        expect(didDateChunkMissTarget([post('b', 300), post('a', Number.NaN)], 100)).toBe(true);
    });

    it('最も古い投稿が目標以前なら目標を含んでいる', () => {
        expect(didDateChunkMissTarget([post('b', 300), post('a', 100)], 100)).toBe(false);
        expect(didDateChunkMissTarget([post('a', 50)], 100)).toBe(false);
    });
});

describe('createPostHistoryListingJumpController', () => {
    beforeEach(() => {
        repositoryMocks.getVisibleChunkFromCreatedAt.mockReset();
        repositoryMocks.getVisibleChunkAroundEventId.mockReset();
        jumpCacheAnchorMocks.hasNearbyAnchorForPubkey.mockReset().mockResolvedValue(false);
        jumpCacheAnchorMocks.addForPubkey.mockReset().mockResolvedValue([]);
        relayFetchMocks.fetchLatest.mockReset();
        persistenceMocks.persistPostHistoryAuthoredFetch.mockReset()
            .mockResolvedValue({ insertedCount: 1, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0 });
    });

    it('日付が表示範囲内にあれば連続表示のまま一覧を差し替える', async () => {
        const posts = [post('b', 300), post('a', 100)];
        repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue(posts);
        const { deps } = createDeps();
        const controller = createPostHistoryListingJumpController(deps);

        await expect(controller.jumpToCreatedAt(200)).resolves.toBe(true);

        expect(deps.state.listingMode).toBe('contiguous');
        expect(deps.state.sparseSource).toBeNull();
        expect(deps.state.loadedPosts).toBe(posts);
        expect(deps.clearContiguousProgress).toHaveBeenCalledOnce();
        expect(deps.resetOlderBackfillSearchState).toHaveBeenCalledOnce();
        expect(deps.refreshTimelineAvailability).toHaveBeenCalledWith(OWNER, posts, 1);
    });

    it('読み込み中に別の読み込みが始まったら、日付ジャンプの結果を反映しない', async () => {
        const { deps, bumpLoadRequest } = createDeps();
        repositoryMocks.getVisibleChunkFromCreatedAt.mockImplementation(async () => {
            bumpLoadRequest();
            return [post('a', 100)];
        });
        const controller = createPostHistoryListingJumpController(deps);

        await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

        expect(deps.state.loadedPosts).toEqual([]);
        expect(deps.refreshTotalCount).not.toHaveBeenCalled();
    });

    it('リレーが使えず日付が範囲外なら、取得した連続チャンクを表示する', async () => {
        const posts = [post('b', 300), post('a', 250)];
        repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue(posts);
        const { deps } = createDeps();
        const controller = createPostHistoryListingJumpController(deps);

        await expect(controller.jumpToCreatedAt(0)).resolves.toBe(true);

        expect(deps.state.listingMode).toBe('contiguous');
        expect(deps.state.loadedPosts).toBe(posts);
        expect(deps.beginFetchRequest).not.toHaveBeenCalled();
    });

    it('表示範囲外のイベントへは、範囲を外して探し直し sparse 表示にする', async () => {
        const target = post('target', 10);
        repositoryMocks.getVisibleChunkAroundEventId
            .mockResolvedValueOnce([post('other', 600)])
            .mockResolvedValueOnce([target]);
        const { deps } = createDeps();
        const controller = createPostHistoryListingJumpController(deps);

        await expect(controller.jumpToEventId('target')).resolves.toBe(true);

        expect(repositoryMocks.getVisibleChunkAroundEventId).toHaveBeenNthCalledWith(1, expect.objectContaining({
            visibleUntil: 500,
            eventId: 'target',
            limit: 30,
            keepAbove: 10,
        }));
        expect(repositoryMocks.getVisibleChunkAroundEventId).toHaveBeenNthCalledWith(2, expect.objectContaining({
            visibleUntil: null,
        }));
        expect(deps.refreshVisibleUntil).toHaveBeenCalledWith(OWNER, 1);
        expect(deps.state.listingMode).toBe('sparse');
        expect(deps.state.sparseSource).toBe('jump');
        expect(deps.state.loadedPosts).toEqual([target]);
        expect(deps.state.hasOlderLocal).toBe(false);
        expect(deps.state.hasNewerLocal).toBe(false);
    });

    it('イベントが見つからなければ一覧を変えない', async () => {
        repositoryMocks.getVisibleChunkAroundEventId.mockResolvedValue([]);
        const { deps } = createDeps({ refreshVisibleUntil: vi.fn(async () => null) });
        const controller = createPostHistoryListingJumpController(deps);

        await expect(controller.jumpToEventId('missing')).resolves.toBe(false);

        expect(repositoryMocks.getVisibleChunkAroundEventId).toHaveBeenCalledTimes(1);
        expect(deps.state.hasOlderLocal).toBe(true);
        expect(deps.refreshTotalCount).not.toHaveBeenCalled();
    });
});

describe('jumpToCreatedAt の境界とリレー経路', () => {
    const CURRENT = [post('current-newest', 900), post('current-oldest', 800)];

    beforeEach(() => {
        repositoryMocks.getVisibleChunkFromCreatedAt.mockReset();
        jumpCacheAnchorMocks.hasNearbyAnchorForPubkey.mockReset().mockResolvedValue(false);
        jumpCacheAnchorMocks.addForPubkey.mockReset().mockResolvedValue([]);
        relayFetchMocks.fetchLatest.mockReset();
        persistenceMocks.persistPostHistoryAuthoredFetch.mockReset()
            .mockResolvedValue({ insertedCount: 1, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0 });
    });

    describe('日付境界', () => {
        it('未来の日付では最新投稿がアンカーになり、リレーを使わず連続表示する', async () => {
            const posts = [post('newest', 900), post('older', 800)];
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue(posts);
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(4_102_444_800)).resolves.toBe(true);

            expect(deps.state.listingMode).toBe('contiguous');
            expect(deps.state.loadedPosts).toBe(posts);
            expect(jumpCacheAnchorMocks.hasNearbyAnchorForPubkey).not.toHaveBeenCalled();
            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
        });

        it('目標秒ちょうどの投稿が最古なら目標を含むとみなす', async () => {
            const posts = [post('newest', 900), post('target', 500)];
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue(posts);
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(500)).resolves.toBe(true);

            expect(deps.state.listingMode).toBe('contiguous');
            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
        });

        it.each([
            ['UNIX 紀元ちょうど', 0],
            ['UTC+9 で 1969-12-31 を選んだ日末', -32_401],
        ])('%s (createdAt=%i) はリレーがあっても取得せず、ローカル最古の連続チャンクを表示する', async (_label, createdAt) => {
            const posts = [post('b', 300), post('a', 250)];
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue(posts);
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(createdAt)).resolves.toBe(true);

            expect(deps.state.listingMode).toBe('contiguous');
            expect(deps.state.loadedPosts).toBe(posts);
            expect(jumpCacheAnchorMocks.hasNearbyAnchorForPubkey).not.toHaveBeenCalled();
            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
        });

        it('1970 年初頭の小さな正の目標では since を 0 に切り詰めてリレー取得する', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue([post('a', 250_000)]);
            mockRelayFetch(relayResult());
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await controller.jumpToCreatedAt(53_999);

            expect(relayFetchMocks.fetchLatest).toHaveBeenCalledWith(RX_NOSTR, expect.objectContaining({
                pubkeyHex: OWNER,
                reason: 'repair-visible-range',
                since: 0,
                until: 53_999,
                limit: 100,
                timeoutMs: 6_000,
                quorumEarlyStop: true,
            }));
        });

        it('リレー取得範囲は目標から 3 日前までで、目標より新しい側は取得しない', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue([post('a', 2_000_000)]);
            mockRelayFetch(relayResult());
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await controller.jumpToCreatedAt(1_000_000);

            expect(relayFetchMocks.fetchLatest).toHaveBeenCalledWith(RX_NOSTR, expect.objectContaining({
                since: 1_000_000 - JUMP_RADIUS_SECONDS,
                until: 1_000_000,
            }));
        });
    });

    describe('jump cache の有無', () => {
        it('近傍の jump cache があり sparse で目標を含めば、リレーを使わず sparse 表示する', async () => {
            const sparse = [post('target', 150)];
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('b', 300), post('a', 250)])
                .mockResolvedValueOnce(sparse);
            jumpCacheAnchorMocks.hasNearbyAnchorForPubkey.mockResolvedValue(true);
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(true);

            expect(jumpCacheAnchorMocks.hasNearbyAnchorForPubkey).toHaveBeenCalledWith({
                pubkeyHex: OWNER,
                targetCreatedAt: 200,
            });
            expect(repositoryMocks.getVisibleChunkFromCreatedAt).toHaveBeenLastCalledWith(expect.objectContaining({
                createdAt: 200,
                query: { contiguous: false },
            }));
            expect(deps.state.listingMode).toBe('sparse');
            expect(deps.state.sparseSource).toBe('jump');
            expect(deps.state.loadedPosts).toBe(sparse);
            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
            expect(deps.state.syncStatus).toBe('idle');
        });

        it('近傍の jump cache があっても sparse で目標を外せばリレー取得へ進む', async () => {
            const fetched = [post('fetched-target', 120)];
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('b', 300), post('a', 250)])
                .mockResolvedValueOnce([post('sparse-newer', 260)])
                .mockResolvedValueOnce(fetched);
            jumpCacheAnchorMocks.hasNearbyAnchorForPubkey.mockResolvedValue(true);
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(true);

            expect(relayFetchMocks.fetchLatest).toHaveBeenCalledOnce();
            expect(deps.state.listingMode).toBe('sparse');
            expect(deps.state.loadedPosts).toBe(fetched);
            expect(deps.state.syncStatus).toBe('idle');
            expect(deps.refreshTotalCount).toHaveBeenLastCalledWith({ force: true });
            expect(deps.repairJump).toHaveBeenCalledWith(expect.objectContaining({
                ownerPubkeyHex: OWNER,
                visiblePosts: fetched,
            }));
        });

        it('リレー結果が 0 件でも取得範囲の記録があれば jump cache anchor を保存する', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockResolvedValueOnce([]);
            mockRelayFetch(relayResult({ relayFetchCoverage: [{ relayUrl: 'wss://relay.example.com/' }] }));
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(persistenceMocks.persistPostHistoryAuthoredFetch).toHaveBeenCalledOnce();
            expect(jumpCacheAnchorMocks.addForPubkey).toHaveBeenCalledWith(expect.objectContaining({
                pubkeyHex: OWNER,
                centerCreatedAt: 200,
                radiusSec: JUMP_RADIUS_SECONDS,
                fetchedAt: 2000,
            }));
            expect(deps.state.hasJumpCacheAnchors).toBe(true);
            expect(deps.state.syncStatus).toBe('idle');
        });

        it('リレー結果も取得範囲の記録も無ければ保存も jump cache anchor の追加もしない', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockResolvedValueOnce([]);
            mockRelayFetch(relayResult());
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(persistenceMocks.persistPostHistoryAuthoredFetch).not.toHaveBeenCalled();
            expect(jumpCacheAnchorMocks.addForPubkey).not.toHaveBeenCalled();
            expect(deps.state.hasJumpCacheAnchors).toBe(false);
            expect(deps.state.syncStatus).toBe('idle');
        });
    });

    describe('該当投稿ゼロ', () => {
        it('ローカルに表示できる投稿が無ければ false を返し、一覧と前後の有無を空にする', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue([]);
            const { deps } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.loadedPosts).toEqual([]);
            expect(deps.state.hasOlderLocal).toBe(false);
            expect(deps.state.hasNewerLocal).toBe(false);
            expect(deps.refreshTotalCount).toHaveBeenCalledOnce();
            expect(deps.state.syncStatus).toBe('idle');
        });

        it('リレー取得後も sparse で目標を外せば false を返し、表示中の一覧を変えない', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockResolvedValueOnce([post('still-newer', 260)]);
            mockRelayFetch(relayResult({ events: [{ id: 'unrelated' }] }));
            const { deps } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.loadedPosts).toBe(CURRENT);
            expect(deps.state.listingMode).toBe('contiguous');
            expect(deps.state.syncStatus).toBe('idle');
            expect(deps.refreshTimelineAvailability).not.toHaveBeenCalled();
            expect(deps.repairJump).not.toHaveBeenCalled();
        });
    });

    describe('読み込み中の競合', () => {
        it('近傍 jump cache の確認中に別の読み込みが始まったら、sparse 読み込みもリレー取得もしない', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            const { deps, bumpLoadRequest } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            jumpCacheAnchorMocks.hasNearbyAnchorForPubkey.mockImplementation(async () => {
                bumpLoadRequest();
                return true;
            });
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(repositoryMocks.getVisibleChunkFromCreatedAt).toHaveBeenCalledOnce();
            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
            expect(deps.state.loadedPosts).toBe(CURRENT);
        });

        it('jump cache の sparse 読み込み中に別の読み込みが始まったら、その結果を反映しない', async () => {
            const { deps, bumpLoadRequest } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockImplementationOnce(async () => {
                    bumpLoadRequest();
                    return [post('target', 150)];
                });
            jumpCacheAnchorMocks.hasNearbyAnchorForPubkey.mockResolvedValue(true);
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.loadedPosts).toBe(CURRENT);
            expect(deps.state.listingMode).toBe('contiguous');
            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
        });

        it('リレー結果の保存中に別の読み込みが始まったら、syncStatus を戻して一覧を変えない', async () => {
            const { deps, bumpLoadRequest } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            persistenceMocks.persistPostHistoryAuthoredFetch.mockImplementation(async () => {
                bumpLoadRequest();
                return { insertedCount: 1, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0 };
            });
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(repositoryMocks.getVisibleChunkFromCreatedAt).toHaveBeenCalledOnce();
            expect(deps.state.loadedPosts).toBe(CURRENT);
            expect(deps.state.syncStatus).toBe('idle');
        });

        it('リレー取得後の sparse 読み込み中に別の読み込みが始まったら、syncStatus を戻して一覧を変えない', async () => {
            const { deps, bumpLoadRequest } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockImplementationOnce(async () => {
                    bumpLoadRequest();
                    return [post('target', 150)];
                });
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.loadedPosts).toBe(CURRENT);
            expect(deps.state.syncStatus).toBe('idle');
            expect(deps.repairJump).not.toHaveBeenCalled();
        });

        it('リレー取得中に一覧が非表示になったら、保存後に syncStatus を戻して一覧を変えない', async () => {
            let show = true;
            const { deps } = createRelayDeps({ getShow: () => show });
            deps.state.loadedPosts = CURRENT;
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            relayFetchMocks.fetchLatest.mockImplementation(() => ({
                promise: Promise.resolve().then(() => {
                    show = false;
                    return relayResult({ events: [{ id: 'fetched' }] });
                }),
                cancel: vi.fn(),
            }));
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.loadedPosts).toBe(CURRENT);
            expect(deps.state.syncStatus).toBe('idle');
        });

        it('リレー取得がキャンセルされたら保存せず、syncStatus を戻して false を返す', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            mockRelayFetch(relayResult({ status: 'cancelled', events: [{ id: 'ignored' }] }));
            const { deps } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(persistenceMocks.persistPostHistoryAuthoredFetch).not.toHaveBeenCalled();
            expect(deps.setCurrentFetchTask).toHaveBeenLastCalledWith(null);
            expect(deps.state.syncStatus).toBe('idle');
        });

        it('リレー取得中に別のリレー取得が始まったら、結果を保存せず fetch slot も空にしない', async () => {
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            const { deps } = createRelayDeps();
            relayFetchMocks.fetchLatest.mockImplementation(() => ({
                promise: Promise.resolve().then(() => {
                    deps.beginFetchRequest();
                    return relayResult({ events: [{ id: 'fetched' }] });
                }),
                cancel: vi.fn(),
            }));
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(persistenceMocks.persistPostHistoryAuthoredFetch).not.toHaveBeenCalled();
            expect(deps.setCurrentFetchTask).not.toHaveBeenCalledWith(null);
        });

        it('ローカル更新と競合してリレー結果を保存できなければ、jump cache anchor を追加せず false を返す', async () => {
            const { deps } = createRelayDeps();
            deps.state.loadedPosts = CURRENT;
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            persistenceMocks.persistPostHistoryAuthoredFetch.mockResolvedValue({
                insertedCount: 0, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0, applied: false,
            });
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(jumpCacheAnchorMocks.addForPubkey).not.toHaveBeenCalled();
            expect(deps.state.loadedPosts).toBe(CURRENT);
        });

        it('ローカル更新と競合してリレー結果を保存できなくても、syncStatus は idle に戻る', async () => {
            const { deps } = createRelayDeps();
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            persistenceMocks.persistPostHistoryAuthoredFetch.mockResolvedValue({
                insertedCount: 0, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0, applied: false,
            });
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.syncStatus).toBe('idle');
        });

        it('保存の競合中に別のリレー取得が始まっていたら、syncStatus は新しい取得に任せて触らない', async () => {
            const { deps } = createRelayDeps();
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            persistenceMocks.persistPostHistoryAuthoredFetch.mockImplementation(async () => {
                deps.beginFetchRequest();
                deps.state.syncStatus = 'older-syncing';
                return { insertedCount: 0, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0, applied: false };
            });
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(deps.state.syncStatus).toBe('older-syncing');
        });

        it('取得スコープが作成直後に無効でも、まだ自分の取得なら syncStatus を idle に戻す', async () => {
            const { deps } = createRelayDeps({
                createAuthoredScope: vi.fn(async () => ({ isActive: () => false })) as never,
            });
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValueOnce([post('a', 250)]);
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(false);

            expect(relayFetchMocks.fetchLatest).not.toHaveBeenCalled();
            expect(deps.state.syncStatus).toBe('idle');
        });
    });

    describe('パフォーマンス最適化（並列化）と完了順序', () => {
        it('authoredScope.expectedRevision を anchor 保存に使い、anchor 保存と sparse 読み込みを並列開始する', async () => {
            let resolveAnchorWrite!: () => void;
            const anchorWrite = new Promise<never[]>((resolve) => {
                resolveAnchorWrite = () => resolve([]);
            });
            jumpCacheAnchorMocks.addForPubkey.mockReturnValueOnce(anchorWrite);

            const events: string[] = [];
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockImplementationOnce(async () => {
                    events.push('sparse-read-started');
                    expect(jumpCacheAnchorMocks.addForPubkey).toHaveBeenCalledOnce();
                    resolveAnchorWrite();
                    return [post('target', 150)];
                });
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));

            const { deps } = createRelayDeps({
                createAuthoredScope: vi.fn(async () => ({
                    expectedRevision: 42,
                    isActive: () => true,
                })) as never,
            });
            const controller = createPostHistoryListingJumpController(deps);

            await expect(controller.jumpToCreatedAt(200)).resolves.toBe(true);

            expect(jumpCacheAnchorMocks.addForPubkey).toHaveBeenCalledWith(expect.objectContaining({
                localWriteScope: expect.objectContaining({ expectedRevision: 42 }),
            }));
            expect(events).toEqual(['sparse-read-started']);
        });

        it('新しい投稿の前後可用性が確定してから jumpToCreatedAt を完了させ、直前の表示の値を残さない', async () => {
            const posts = [post('b', 300), post('a', 100)];
            repositoryMocks.getVisibleChunkFromCreatedAt.mockResolvedValue(posts);
            let resolveAvailability!: () => void;
            const { deps } = createDeps({
                refreshTimelineAvailability: vi.fn(() => new Promise<void>((resolve) => {
                    resolveAvailability = () => {
                        deps.state.hasNewerLocal = false;
                        resolve();
                    };
                })),
            });
            const controller = createPostHistoryListingJumpController(deps);

            let settled = false;
            const jumpPromise = controller.jumpToCreatedAt(200).finally(() => {
                settled = true;
            });
            await vi.waitFor(() => expect(deps.refreshTimelineAvailability).toHaveBeenCalledOnce());

            expect(deps.state.loadedPosts).toBe(posts);
            expect(settled).toBe(false);
            resolveAvailability();
            await expect(jumpPromise).resolves.toBe(true);
            expect(deps.state.hasNewerLocal).toBe(false);
        });

        it('anchor 保存中に別の読み込みへ置き換わっても、保存済み anchor のフラグは立て、古い sparse 結果は採用しない', async () => {
            let resolveAnchorWrite!: () => void;
            jumpCacheAnchorMocks.addForPubkey.mockReturnValueOnce(new Promise<never[]>((resolve) => {
                resolveAnchorWrite = () => resolve([]);
            }));
            repositoryMocks.getVisibleChunkFromCreatedAt
                .mockResolvedValueOnce([post('a', 250)])
                .mockResolvedValueOnce([post('target', 150)]);
            mockRelayFetch(relayResult({ events: [{ id: 'fetched' }] }));
            const { deps, bumpLoadRequest } = createRelayDeps();
            const controller = createPostHistoryListingJumpController(deps);

            const jumpPromise = controller.jumpToCreatedAt(200);
            await vi.waitFor(() => expect(jumpCacheAnchorMocks.addForPubkey).toHaveBeenCalledOnce());
            bumpLoadRequest();
            resolveAnchorWrite();

            await expect(jumpPromise).resolves.toBe(false);
            expect(deps.state.loadedPosts).toEqual([]);
            expect(deps.refreshTotalCount).not.toHaveBeenCalled();
            expect(deps.state.hasJumpCacheAnchors).toBe(true);
            expect(deps.state.syncStatus).toBe('idle');
        });
    });
});
