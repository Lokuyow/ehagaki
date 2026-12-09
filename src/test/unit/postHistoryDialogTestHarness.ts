import { buildPostHistoryDirectReplyParentContext } from "../../lib/postHistoryDirectReplyRelationUtils";
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { readable } from 'svelte/store';
import { tick } from 'svelte';
import { vi } from 'vitest';
import { clearPersistedPostHistoryListingSnapshots } from '../../lib/hooks/usePostHistoryListing.svelte';
import { postHistoryLightweightSyncCoordinator } from '../../lib/postHistoryLightweightSyncCoordinator';
import { clearPersistedPostHistoryViewState } from '../../lib/postHistoryDialogViewState';
import { clearPostHistoryDialogScrollStates } from '../../lib/postHistoryDialogScrollState';
import { clearPostHistoryShouldReturnToLatestAfterLocalPost } from '../../lib/postHistoryLatestRequest';
import { resolvePostHistoryAuthoredRelayUrls } from '../../lib/postHistoryRelayResolver';
import { type PostHistoryRelayCoverage } from '../../lib/postHistoryRelayCoverage';
import { ehagakiDb } from '../../lib/storage/ehagakiDb';

const originalDbTransaction = ehagakiDb.transaction.bind(ehagakiDb);

const hoisted = vi.hoisted(() => {
    const translationOverrides: Record<string, string> = {};
    const mockTranslate = (key: string, options?: { values?: Record<string, unknown> }) => {
        const translations: Record<string, string> = {
            'postHistory.title': '投稿履歴',
            'postHistory.description': 'eHagakiで投稿に成功した履歴です。',
            'postHistory.search': '検索',
            'postHistory.openMenu': '投稿履歴メニューを開く',
            'postHistory.showSearch': '検索',
            'postHistory.hideSearch': '検索を閉じる',
            'postHistory.clearSearch': '検索をクリア',
            'postHistory.searchPlaceholder': '投稿履歴を検索',
            'postHistory.searchNoResults': '一致する投稿はありません',
            'postHistory.searchResults': '検索結果',
            'postHistory.import': 'インポート',
            'postHistory.export': 'エクスポート',
            'postHistory.exportLoading': 'JSONLを読み込み中...',
            'postHistory.exportVerifying': `未検証データを検証中... ${options?.values?.processed ?? 0}/${options?.values?.total ?? 0}`,
            'postHistory.exportCreating': 'JSONLファイルを作成中...',
            'postHistory.exportComplete': `${options?.values?.exported ?? 0}件をエクスポートしました`,
            'postHistory.exportPartial': `${options?.values?.exported ?? 0}件をエクスポートしました。一部${options?.values?.skipped ?? 0}件は復元できません`,
            'postHistory.exportFailed': 'エクスポートに失敗しました',
            'postHistory.importTitle': '投稿履歴をインポート',
            'postHistory.importDescription': 'JSONLを読み込みます',
            'postHistory.importChooseFile': 'JSONLファイルを選択',
            'postHistory.visibleRange': `表示中: ${options?.values?.from}〜${options?.values?.to}`,
            'postHistory.visibleCountSummary': `${options?.values?.total}件`,
            'postHistory.searchCountSummary': `${options?.values?.total}件`,
            'postHistory.loadOlder': 'さらに古い投稿を表示',
            'postHistory.loadNewer': '新しい投稿を表示',
            'postHistory.loadOlderSearchResults': 'さらに古い検索結果を表示',
            'postHistory.loadNewerSearchResults': '新しい検索結果を表示',
            'postHistory.returnToLatest': '最新へ戻る',
            'postHistory.jumpToOldest': '最古へ移動',
            'postHistory.jumpToDate': '日付へ移動',
            'postHistory.showSurroundingPosts': '前後の投稿を表示',
            'postHistory.jumpToDateLabel': '日付',
            'postHistory.jumpToDateSubmit': 'この日付付近を表示',
            'postHistory.fetchOlderFromRelays': 'リレーから続きを取得',
            'postHistory.fetchUnfetchedFromRelays': '未取得の投稿を取得',
            'postHistory.fetchOlderFromRelaysLoading': 'リレーから取得中...',
            'postHistory.showSavedOlderPosts': '保存済みの古い投稿を表示',
            'postHistory.savedOlderPostsShowing': '保存済みの古い投稿を表示中です。',
            'postHistory.savedOlderPostsGapNotice': '最近の投稿との間に未取得の期間がある可能性があります。',
            'postHistory.repair': '表示中の投稿付近を再取得',
            'postHistory.empty': '投稿履歴はありません',
            'postHistory.syncing': 'リレーと同期中...',
            'postHistory.synced': 'リレーとの同期が完了しました',
            'postHistory.syncFailed': 'リレーから取得できませんでした',
            'postHistory.noMorePosts': 'これ以上古い投稿はありません',
            'postHistory.repairAdded': `${options?.values?.count ?? 0}件追加`,
            'postHistory.repairChildInteractionsAdded': `返信を${options?.values?.count ?? 0}件補完`,
            'postHistory.repairNoChanges': '追加なし',
            'postHistory.repairFetchFailed': '取得失敗',
            'postHistory.copyNevent': 'neventをコピー',
            'postHistory.openInExternalClient': String(options?.values?.client ?? '') + 'で開く',
            'postHistory.openInExternalClientFallback': '外部クライアントで開く',
            'postHistory.copied': 'コピーしました',
            'postHistory.copyFailed': 'コピーに失敗しました',
            'postHistory.expand': 'もっと見る',
            'postHistory.collapse': '折りたたむ',
            'postHistory.delete': '削除',
            'postHistory.deleteRequest': '削除リクエスト',
            'postHistory.deleteRequestTitle': '削除リクエストを送信',
            'postHistory.deleteRequestDescription': 'この投稿の削除リクエストをリレーへ送信します。',
            'postHistory.deleteRequestWarning': '削除はリレーへのリクエストであり、完全な削除は保証されません。',
            'postHistory.deleteConfirm': '送信',
            'postHistory.deleteCancel': 'キャンセル',
            'postHistory.deleteSending': '送信中',
            'postHistory.deleteFailed': '削除リクエストの送信に失敗しました',
            'postHistory.deleteLocalHistory': '保存済み投稿履歴をクリア',
            'postHistory.deleteLocalHistoryTitle': '保存済み投稿履歴をクリア',
            'postHistory.deleteLocalHistoryDescription': 'このアカウントについて、この端末に保存された投稿履歴、関連キャッシュ、表示位置の記録をクリアします。Nostrリレー上の投稿は削除されません。投稿履歴は、後で同期や再取得によって再び表示される場合があります。',
            'postHistory.deleteLocalHistoryConfirm': 'クリアする',
            'postHistory.deleteLocalHistoryCancel': 'キャンセル',
            'postHistory.deleteLocalHistorySuccess': '保存済み投稿履歴をクリアしました',
            'postHistory.deleteLocalHistoryFailed': '保存済み投稿履歴のクリアに失敗しました',
            'postHistory.deletedBadge': '削除リクエスト済み',
            'postHistory.eventId': 'event id',
            'postHistory.media': 'メディア',
            'postHistory.mediaOpen': '開く',
            'postHistory.deleted': '削除済み',
            'postHistory.firstPage': '最初のページ',
            'postHistory.previousPage': '前へ',
            'postHistory.nextPage': '次へ',
            'postHistory.lastPage': '最後のページ',
            'postHistory.channel': 'チャンネル',
            'postHistory.channelLoading': '読み込み中...',
            'postHistory.channelUnknown': '不明',
            'postHistory.rawJson': 'イベントJSONを表示',
            'postHistory.rawJsonTitle': 'イベントJSON',
            'postHistory.rawJsonDescription': '投稿イベントのイベントJSONを表示します。',
            'postHistory.broadcast': 'ブロードキャスト',
            'postHistory.broadcastSent': 'ブロードキャストしました',
            'postHistory.broadcastFailed': 'ブロードキャストに失敗しました',
            'postHistory.contextLoading': '関連投稿を読み込み中...',
            'postHistory.contextNotFound': '返信先が見つかりませんでした',
            'postHistory.contextFetchFailed': '関連投稿を取得できませんでした',
            'postHistory.contextRetry': '再試行',
            'postHistory.quoteLoading': '引用投稿を読み込み中...',
            'postHistory.quoteNotFound': '引用投稿が見つかりませんでした',
            'postHistory.quoteFetchFailed': '引用投稿を取得できませんでした',
            'postHistory.quoteDeleted': '引用元削除済み',
            'postHistory.replyTargetDeleted': '返信先削除済み',
            'postHistory.showReplyTarget': '返信先を見る',
            'postHistory.hideReplyTarget': '返信先を隠す',
            'postHistory.checkRelatedEvents': '関連イベントを確認',
            'postHistory.relatedEventsChecking': '確認中',
            'postHistory.relatedEventsApplied': '完了',
            'postHistory.relatedEventsFailed': '関連イベントを取得できませんでした',
            'postHistory.checkReplies': '返信を確認',
            'postHistory.recheckReplies': '返信を再確認',
            'postHistory.checkingReplies': '返信を確認中',
            'postHistory.showReplies': '返信を表示',
            'postHistory.showRepliesWithCount': `返信 ${options?.values?.count}件を表示`,
            'postHistory.hideReplies': '返信を隠す',
            'postHistory.showReactionsWithCount': `リアクション ${options?.values?.count}件を表示`,
            'postHistory.hideReactions': 'リアクションを隠す',
            'postHistory.repliesLoading': '返信を取得中...',
            'postHistory.repliesNotFound': 'この範囲では返信が見つかりませんでした',
            'postHistory.repliesFetchFailed': '返信を取得できませんでした',
            'postHistory.directReply': '返信',
            'postHistory.ownReply': '自分の返信',
            'postHistory.countLoading': '件数を確認中...',
            'postHistory.countUnavailable': '件数を確認できません',
            'replyQuote.reply_label': 'リプライ',
            'replyQuote.quote_label': '引用',
            'common.showActions': 'アクションを表示',
            'common.cancel': 'キャンセル',
            'global.close': '閉じる',
        };

        return translationOverrides[key] ?? translations[key] ?? key;
    };

    return {
        mockTranslate,
        translationOverrides,
        repositoryMock: {
            markDeleted: vi.fn(),
            getByEventId: vi.fn(),
            getPage: vi.fn(),
            getLatestVisibleChunk: vi.fn(),
            getOlderVisibleChunk: vi.fn(),
            hasOlderVisiblePosts: vi.fn(),
            getNewerVisibleChunk: vi.fn(),
            getOldestVisibleChunk: vi.fn(),
            getVisibleChunkFromCreatedAt: vi.fn(),
            getVisibleChunkAroundEventId: vi.fn(),
            hasPostsBeforeCreatedAt: vi.fn(),
            getSparseChunk: vi.fn(),
            countForPubkey: vi.fn(),
            countVisibleForPubkey: vi.fn(),
            getExistingEventIdsForPubkey: vi.fn(),
            getOldestCreatedAt: vi.fn(),
            upsertFetchedEvents: vi.fn(),
            deleteForPubkey: vi.fn(),
            deleteLocalHistoryForPubkey: vi.fn(),
        },
        replyEventsRepositoryMock: (() => {
            const getChildInteractions = vi.fn();
            const getDirectReplyInteractions = vi.fn();
            const getReactionInteractions = vi.fn();
            const upsertChildInteractions = vi.fn();
            const deleteChildInteractionByEventId = vi.fn();
            const deleteChildInteractionsForPostHistoryPubkey = vi.fn();
            return {
                getChildInteractions,
                getDirectReplyInteractions,
                getReactionInteractions,
                upsertChildInteractions,
                deleteChildInteractionByEventId,
                deleteChildInteractionsForPostHistoryPubkey,
                getRelatedEvents: getChildInteractions,
                getDirectReplies: getDirectReplyInteractions,
                upsertDirectReplies: upsertChildInteractions,
                deleteByEventId: deleteChildInteractionByEventId,
                deleteForPostHistoryPubkey: deleteChildInteractionsForPostHistoryPubkey,
            };
        })(),
        deletionRequestsRepositoryMock: {
            getDeletedTargets: vi.fn(),
            upsertValidDeletionRequests: vi.fn(),
        },
        directReplyFetchMetadataRepositoryMock: { get: vi.fn(), save: vi.fn() },
        inboundInteractionsSyncStateRepositoryMock: { get: vi.fn(), save: vi.fn(), clearForPubkey: vi.fn() },
        authoredSyncStateRepositoryMock: { get: vi.fn(), save: vi.fn(), saveLatestObservedCreatedAt: vi.fn(), clearForPubkey: vi.fn() },
        profilesRepositoryMock: { get: vi.fn() },
        profileFetchDataMock: vi.fn(),
        replyFetchServiceMock: { fetchDirectReplies: vi.fn() },
        contextFetchServiceMock: { fetchEventById: vi.fn() },
        deletionFetchServiceMock: { fetchDeletionRequests: vi.fn() },
        visibleRangeRepositoryMock: {
            get: vi.fn(),
            save: vi.fn(),
            clear: vi.fn(),
            clearForPubkey: vi.fn(),
        },
        relayCoverageRepositoryMock: { get: vi.fn(), getLocalRevision: vi.fn() },
        importedRangesRepositoryMock: { get: vi.fn() },
        completeAuthoredQueryFixture: vi.fn(),
        jumpCacheAnchorRepositoryMock: {
            getForPubkey: vi.fn(),
            addForPubkey: vi.fn(),
            hasNearbyAnchorForPubkey: vi.fn(),
            reconcileWithFrontier: vi.fn(),
            clearForPubkey: vi.fn(),
        },
        repairCursorRepositoryMock: {
            clearForPubkey: vi.fn(),
        },
        syncCoverageRepositoryMock: {
            saveAttempt: vi.fn(),
            deleteForPubkey: vi.fn(),
        },
        relayFetchServiceMock: {
            fetchLatest: vi.fn(),
        },
        repairServiceMock: {
            refetchAroundCurrentView: vi.fn(),
        },
        replyRepairServiceMock: {
            repairVisibleRangeChildInteractions: vi.fn(),
            repairVisibleRangeRelations: vi.fn(),
        },
        localSearchServiceMock: {
            searchLocalPosts: vi.fn(),
            clearCache: vi.fn(),
        },
        postHistoryJsonlImportServiceMock: {
            importFile: vi.fn(),
        },
        postHistoryJsonlExportServiceMock: {
            exportForPubkeyInWorker: vi.fn(),
        },
        postMediaCacheServiceMock: {
            canUsePersistentCache: vi.fn(() => false),
            prefetchCachedMediaDescriptors: vi.fn().mockResolvedValue(undefined),
            getCachedMediaDescriptorSnapshot: vi.fn().mockReturnValue(undefined),
            getCachedMediaObjectUrlSnapshot: vi.fn().mockReturnValue(null),
            getCachedMediaDescriptor: vi.fn().mockResolvedValue(null),
            createCachedMediaObjectUrl: vi.fn().mockResolvedValue(null),
            fetchAndCacheMedia: vi.fn().mockResolvedValue(null),
            revokeObjectUrl: vi.fn(),
        },
        clipboardMock: {
            tryCopyToClipboard: vi.fn().mockResolvedValue(true),
        },
        postDeletionServiceMock: {
            requestDeletion: vi.fn(),
        },
        channelMetadataRepositoryMock: {
            get: vi.fn(),
            getMany: vi.fn().mockResolvedValue([]),
            upsertResolvedChannel: vi.fn(),
            shouldRefresh: vi.fn().mockReturnValue(false),
            markFetchFailed: vi.fn(),
        },
        customEmojiImageMetaRepositoryMock: {
            get: vi.fn().mockResolvedValue(null),
            getMany: vi.fn().mockResolvedValue({}),
            upsert: vi.fn(),
            touchMany: vi.fn(),
            prune: vi.fn(),
        },
        customEmojiMock: {
            preloadCustomEmojiImage: vi.fn().mockResolvedValue(true),
            preloadCustomEmojiImageWithMeta: vi.fn().mockResolvedValue({
                ready: true,
                width: 120,
                height: 60,
                aspectRatio: 2,
            }),
        },
        nostrUtilsMock: { toNevent: vi.fn(() => 'nevent1mock') },
        channelContextServiceMock: {
            resolveChannelContext: vi.fn(),
            resolveChannelMetadata: vi.fn(),
            resolveChannelMetadataWithInternalHints: vi.fn(),
        },
    };
});

export function setPostHistoryDialogTranslationOverrides(overrides: Record<string, string>): void {
    Object.assign(hoisted.translationOverrides, overrides);
}
export const repositoryMock = hoisted.repositoryMock;
export const replyEventsRepositoryMock = hoisted.replyEventsRepositoryMock;
export const deletionRequestsRepositoryMock = hoisted.deletionRequestsRepositoryMock;
const directReplyFetchMetadataRepositoryMock = hoisted.directReplyFetchMetadataRepositoryMock;
export const inboundInteractionsSyncStateRepositoryMock = hoisted.inboundInteractionsSyncStateRepositoryMock;
export const authoredSyncStateRepositoryMock = hoisted.authoredSyncStateRepositoryMock;
export const profilesRepositoryMock = hoisted.profilesRepositoryMock;
export const profileFetchDataMock = hoisted.profileFetchDataMock;
export const replyFetchServiceMock = hoisted.replyFetchServiceMock;
export const contextFetchServiceMock = hoisted.contextFetchServiceMock;
export const deletionFetchServiceMock = hoisted.deletionFetchServiceMock;
export const visibleRangeRepositoryMock = hoisted.visibleRangeRepositoryMock;
export const relayCoverageRepositoryMock = hoisted.relayCoverageRepositoryMock;
const importedRangesRepositoryMock = hoisted.importedRangesRepositoryMock;
let fixtureRestoredRanges: { since: number; until: number }[] = [];
export function seedPostHistoryRestoredRange(since: number, until: number): void {
    fixtureRestoredRanges.push({ since, until });
}
let fixtureCoverageRanges: { since: number; until: number }[] = [];
export function seedPostHistoryCoverage(since: number, until = 2_000_000_000): void {
    fixtureCoverageRanges.push({ since, until });
}
export function completedRelayCoverage(since: number, until = 2_000_000_000): PostHistoryRelayCoverage[] {
    return resolvePostHistoryAuthoredRelayUrls(undefined).map((relayUrl) => ({ relayUrl, ranges: [{ since, until }] }));
}
export const jumpCacheAnchorRepositoryMock = hoisted.jumpCacheAnchorRepositoryMock;
const repairCursorRepositoryMock = hoisted.repairCursorRepositoryMock;
const syncCoverageRepositoryMock = hoisted.syncCoverageRepositoryMock;
export const relayFetchServiceMock = hoisted.relayFetchServiceMock;
export const repairServiceMock = hoisted.repairServiceMock;
export const replyRepairServiceMock = hoisted.replyRepairServiceMock;
export const localSearchServiceMock = hoisted.localSearchServiceMock;
export const postHistoryJsonlImportServiceMock = hoisted.postHistoryJsonlImportServiceMock;
export const postHistoryJsonlExportServiceMock = hoisted.postHistoryJsonlExportServiceMock;
export const postMediaCacheServiceMock = hoisted.postMediaCacheServiceMock;
export const clipboardMock = hoisted.clipboardMock;
export const postDeletionServiceMock = hoisted.postDeletionServiceMock;
export const channelMetadataRepositoryMock = hoisted.channelMetadataRepositoryMock;
export const customEmojiImageMetaRepositoryMock = hoisted.customEmojiImageMetaRepositoryMock;
export const customEmojiMock = hoisted.customEmojiMock;
export const nostrUtilsMock = hoisted.nostrUtilsMock;
export const channelContextServiceMock = hoisted.channelContextServiceMock;

vi.mock('svelte-i18n', () => ({
    _: readable(hoisted.mockTranslate),
    locale: readable('ja'),
}));

vi.mock('photoswipe', () => ({
    default: class MockPhotoSwipe {
        currIndex: number;
        element: HTMLElement | null = null;
        template: HTMLElement | null = null;

        constructor(public options: Record<string, any>) {
            this.currIndex = options.index ?? 0;
        }

        on() { }

        init() {
            const root = document.createElement('div');
            root.className = `pswp ${this.options.mainClass ?? ''}`.trim();
            root.tabIndex = -1;
            document.body.appendChild(root);
            root.focus();
            this.element = root;
            this.template = root;
        }

        close() { }

        destroy() {
            this.element?.remove();
            this.element = null;
            this.template = null;
        }

        goTo(index: number) {
            this.currIndex = index;
        }
    },
}));

vi.mock('../../lib/utils/fullscreenViewerUtils', () => ({
    buildFullscreenViewerDataSource: vi.fn(async (items: Array<Record<string, unknown>>) => items),
    createFullscreenVideoSlideElement: vi.fn(() => document.createElement('div')),
    pauseFullscreenVideoContent: vi.fn(),
}));

vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn(),
}));

vi.mock('../../lib/storage/postHistoryRepository', () => ({
    postHistoryRepository: hoisted.repositoryMock,
}));

vi.mock('../../lib/storage/postHistoryChildInteractionsRepository', () => ({
    postHistoryChildInteractionsRepository: {
        ...hoisted.replyEventsRepositoryMock,
        getRelatedEvents: hoisted.replyEventsRepositoryMock.getChildInteractions,
        getDirectReplies: hoisted.replyEventsRepositoryMock.getDirectReplyInteractions,
        upsertDirectReplies: hoisted.replyEventsRepositoryMock.upsertChildInteractions,
        deleteByEventId: hoisted.replyEventsRepositoryMock.deleteChildInteractionByEventId,
        deleteForPostHistoryPubkey: hoisted.replyEventsRepositoryMock.deleteChildInteractionsForPostHistoryPubkey,
        getZapInteractionsForParents: async () => [],
    },
}));

vi.mock('../../lib/storage/postHistoryDirectReplyFetchMetadataRepository', () => ({
    postHistoryDirectReplyFetchMetadataRepository: hoisted.directReplyFetchMetadataRepositoryMock,
}));

vi.mock('../../lib/storage/postHistoryInboundInteractionsSyncStateRepository', () => ({
    postHistoryInboundInteractionsSyncStateRepository: hoisted.inboundInteractionsSyncStateRepositoryMock,
}));

vi.mock('../../lib/storage/postHistoryAuthoredSyncStateRepository', () => ({
    postHistoryAuthoredSyncStateRepository: hoisted.authoredSyncStateRepositoryMock,
}));

vi.mock('../../lib/storage/postHistoryDeletionRequestsRepository', () => ({
    postHistoryDeletionRequestsRepository: hoisted.deletionRequestsRepositoryMock,
}));

vi.mock('../../lib/storage/profilesRepository', () => ({
    profilesRepository: hoisted.profilesRepositoryMock,
}));

vi.mock('../../lib/profileManager', () => ({
    ProfileManager: vi.fn(function () {
        return { fetchProfileData: hoisted.profileFetchDataMock };
    }),
}));

vi.mock('../../lib/profileMetadataCache.svelte', () => ({
    profileMetadataCache: {
        getProfile: hoisted.profileFetchDataMock,
        getProfiles: vi.fn(async (pubkeys: string[]) => Object.fromEntries(
            await Promise.all(pubkeys.map(async (pubkey) => [
                pubkey,
                await hoisted.profileFetchDataMock(pubkey, {}) ?? null,
            ])),
        )),
        subscribe: vi.fn(() => vi.fn()),
    },
}));

// Keep reply-focused fixtures on the network boundary while the menu uses the
// new combined operation. Transport budgeting is exercised by its own tests.
vi.mock('../../lib/postHistoryRelatedEventsFetchService', () => ({
    fetchPostHistoryRelatedEvents: (rx: unknown, params: any) => {
        const replyTask = hoisted.replyFetchServiceMock.fetchDirectReplies(rx, {
            eventId: params.event.id, createdAt: params.event.created_at,
            relayHints: params.relayHints, relayConfig: params.relayConfig,
            parents: [buildPostHistoryDirectReplyParentContext({ event: params.event })],
        });
        let deletionTask: any;
        const promise = (async () => {
            const result = await replyTask.promise;
            const events = result.events ?? [];
            const targets = [params.event, ...params.knownChildren.map((x: any) => x.event), ...events.map((x: any) => x.event)];
            deletionTask = hoisted.deletionFetchServiceMock.fetchDeletionRequests(rx, {
                targets: targets.map((event: any) => ({ event })), relayHints: params.relayHints,
            });
            const deletions = await deletionTask.promise;
            return { status: result.status ?? 'success', events, deletions: deletions.events ?? [], targets,
                fetchedAt: result.fetchedAt, repliesComplete: !result.status || result.status === 'success' };
        })();
        return { promise, cancel() { replyTask.cancel?.(); deletionTask?.cancel?.(); } };
    },
}));

vi.mock('../../lib/postHistoryReplyFetchService', () => ({
    POST_HISTORY_DIRECT_REPLY_FETCH_LIMIT: 100,
    POST_HISTORY_DIRECT_REPLY_FETCH_LOOKBACK_SECONDS: 86_400,
    postHistoryReplyFetchService: hoisted.replyFetchServiceMock,
}));

vi.mock('../../lib/postHistoryContextFetchService', () => ({
    postHistoryContextFetchService: hoisted.contextFetchServiceMock,
}));

vi.mock('../../lib/postHistoryDeletionFetchService', () => ({
    postHistoryDeletionFetchService: hoisted.deletionFetchServiceMock,
}));

vi.mock('../../lib/storage/postHistoryVisibleRangeRepository', async () => {
    const actual = await vi.importActual<typeof import('../../lib/storage/postHistoryVisibleRangeRepository')>('../../lib/storage/postHistoryVisibleRangeRepository');
    return {
        ...actual,
        postHistoryVisibleRangeRepository: hoisted.visibleRangeRepositoryMock,
    };
});

vi.mock('../../lib/storage/postHistoryRelayCoverageRepository', async () => ({
    ...await vi.importActual('../../lib/storage/postHistoryRelayCoverageRepository'),
    postHistoryRelayCoverageRepository: hoisted.relayCoverageRepositoryMock,
}));
vi.mock('../../lib/storage/postHistoryImportedRangesRepository', async () => ({
    ...await vi.importActual('../../lib/storage/postHistoryImportedRangesRepository'),
    postHistoryImportedRangesRepository: hoisted.importedRangesRepositoryMock,
}));
vi.mock('../../lib/storage/postHistoryLocalWriteScope', async () => ({
    ...await vi.importActual('../../lib/storage/postHistoryLocalWriteScope'),
    getPostHistoryLocalRevision: (_db: unknown, owner: string) => hoisted.relayCoverageRepositoryMock.getLocalRevision(owner),
    // Reply badges in this UI suite must not wait on the singleton IndexedDB queue.
    // Child-generation persistence is covered by postHistoryChildWriteGeneration.test.ts.
    getPostHistoryChildWriteGeneration: () => Promise.resolve(0),
}));

vi.mock('../../lib/storage/postHistoryJumpCacheAnchorRepository', async () => {
    const actual = await vi.importActual<typeof import('../../lib/storage/postHistoryJumpCacheAnchorRepository')>('../../lib/storage/postHistoryJumpCacheAnchorRepository');
    return {
        ...actual,
        postHistoryJumpCacheAnchorRepository: hoisted.jumpCacheAnchorRepositoryMock,
    };
});

vi.mock('../../lib/postHistoryRelayFetchService', () => ({
    POST_HISTORY_FETCH_KINDS: [1, 42, 1111],
    POST_HISTORY_BOOTSTRAP_FETCH_LIMIT: 150,
    POST_HISTORY_BOOTSTRAP_FETCH_TIMEOUT_MS: 20_000,
    POST_HISTORY_DIALOG_OPEN_REFRESH_LIMIT: 30,
    POST_HISTORY_DIALOG_OPEN_REFRESH_TIMEOUT_MS: 6_000,
    POST_HISTORY_DIALOG_OPEN_REFRESH_TTL_MS: 60_000,
    POST_HISTORY_OLDER_FETCH_LIMIT: 150,
    POST_HISTORY_OLDER_FETCH_TIMEOUT_MS: 25_000,
    POST_HISTORY_PAGE_SIZE: 50,
    POST_HISTORY_REPAIR_FETCH_LIMIT: 250,
    POST_HISTORY_REPAIR_FETCH_TIMEOUT_MS: 35_000,
    postHistoryRelayFetchService: {
        fetchLatest: (rxNostr: unknown, input: Record<string, any>) => {
            const task = hoisted.relayFetchServiceMock.fetchLatest(rxNostr, input);
            return { ...task, promise: task.promise.then((result: Record<string, any>) =>
                hoisted.completeAuthoredQueryFixture(input, result)) };
        },
    },
}));

vi.mock('../../lib/postHistoryCurrentViewRefetchService', () => ({
    postHistoryCurrentViewRefetchService: hoisted.repairServiceMock,
}));

vi.mock('../../lib/postHistoryVisibleRangeChildInteractionRepairService', () => ({
    postHistoryVisibleRangeChildInteractionRepairService: hoisted.replyRepairServiceMock,
}));

vi.mock('../../lib/postHistoryLocalSearchService', () => ({
    postHistoryLocalSearchService: hoisted.localSearchServiceMock,
}));

vi.mock('../../lib/postHistoryJsonlImportService', () => ({
    postHistoryJsonlImportService: hoisted.postHistoryJsonlImportServiceMock,
}));

vi.mock('../../lib/postHistoryJsonlExportService', () => ({
    postHistoryJsonlExportService: hoisted.postHistoryJsonlExportServiceMock,
}));

vi.mock('../../lib/postDeletionService', () => ({
    canRequestPostDeletion: (post: { pubkeyHex: string; deletedAt?: number; kind: number }, currentPubkey?: string | null) =>
        !!currentPubkey
        && post.pubkeyHex === currentPubkey
        && typeof post.deletedAt !== 'number'
        && [1, 42, 1111].includes(post.kind),
    postDeletionService: hoisted.postDeletionServiceMock,
}));

vi.mock('../../lib/storage/channelMetadataRepository', () => ({
    channelMetadataRepository: hoisted.channelMetadataRepositoryMock,
}));

vi.mock('../../lib/storage/customEmojiImageMetaRepository', () => ({
    customEmojiImageMetaRepository: hoisted.customEmojiImageMetaRepositoryMock,
}));

vi.mock('../../lib/channelContextService', () => ({
    ChannelContextService: vi.fn(function () { return hoisted.channelContextServiceMock; }),
}));

vi.mock('../../lib/customEmoji', async () => {
    const actual = await vi.importActual<typeof import('../../lib/customEmoji')>('../../lib/customEmoji');
    return {
        ...actual,
        preloadCustomEmojiImage: hoisted.customEmojiMock.preloadCustomEmojiImage,
        preloadCustomEmojiImageWithMeta: hoisted.customEmojiMock.preloadCustomEmojiImageWithMeta,
    };
});

vi.mock('../../lib/utils/clipboardUtils', () => hoisted.clipboardMock);

vi.mock('../../lib/postMediaCacheService', () => ({
    postMediaCacheService: hoisted.postMediaCacheServiceMock,
}));

vi.mock('../../lib/utils/nostrUtils', async () => {
    const actual = await vi.importActual<typeof import('../../lib/utils/nostrUtils')>('../../lib/utils/nostrUtils');
    return { ...actual, toNevent: hoisted.nostrUtilsMock.toNevent };
});

import PostHistoryDialogComponent from '../../components/PostHistoryDialog.svelte';
import PostHistoryTabContentComponent from '../../components/PostHistoryTabContent.svelte';
// Transform the extracted content before timed component assertions; production still imports it lazily.
export const PostHistoryTabContent = PostHistoryTabContentComponent;

export const PostHistoryDialog = PostHistoryDialogComponent;

export const PUBKEY_HEX = 'a'.repeat(64);

export function createRecord(overrides: Record<string, unknown> = {}) {
    return {
        id: 'event-1',
        eventId: 'b'.repeat(64),
        pubkeyHex: PUBKEY_HEX,
        kind: 1,
        content: '投稿本文',
        tags: [],
        createdAt: 1_700_000_000,
        postedAt: Date.UTC(2024, 0, 2, 3, 4, 0),
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: {},
        updatedAt: Date.UTC(2024, 0, 2, 3, 4, 0),
        schemaVersion: 2,
        ...overrides,
    };
}

export function createDeferred<T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((nextResolve, nextReject) => {
        resolve = nextResolve;
        reject = nextReject;
    });

    return {
        promise,
        resolve,
        reject,
    };
}

export function createRelayFetchResult(overrides: Record<string, unknown> = {}) {
    return {
        status: 'success',
        events: [],
        fetchedAt: 0,
        nextUntil: null,
        hasMore: false,
        relayUrls: [],
        observedRelayUrls: [],
        rawCount: 0,
        uniqueCount: 0,
        duplicateCount: 0,
        perRelayCounts: [],
        oldestCreatedAt: null,
        newestCreatedAt: null,
        requestedRelayUrls: [],
        eventRelayUrls: [],
        eoseRelayUrls: [],
        closedRelayUrls: [],
        errorRelayUrls: [],
        downRelayUrls: [],
        completedByRxNostr: true,
        completedByLocalTimeout: false,
        hasAnyRelayResponse: true,
        allRelaysFailed: false,
        ...overrides,
    };
}

export async function openPostHistoryMenu(): Promise<void> {
    const trigger = await screen.findByRole('button', { name: '投稿履歴メニューを開く' });
    await fireEvent.click(trigger);
}

export async function openSearchBar(): Promise<HTMLInputElement> {
    await fireEvent.click(await screen.findByRole('button', { name: '検索' }));
    return screen.findByRole('searchbox', { name: '検索' }) as Promise<HTMLInputElement>;
}

export async function openJumpDatePanel(): Promise<void> {
    const button = document.querySelector<HTMLButtonElement>(
        '.post-history-heading-calendar-button',
    );
    if (!button) {
        throw new Error('投稿履歴ヘッダーの日付移動ボタンが見つかりません');
    }
    await fireEvent.click(button);
}

export function getJumpDateSubmitButton(): HTMLButtonElement {
    const button = document.querySelector('.post-history-utility-submit-button');
    if (!(button instanceof HTMLButtonElement)) {
        throw new Error('日付ジャンプの送信ボタンが見つかりません');
    }

    return button;
}

export async function setJumpDateValue(date: string): Promise<void> {
    const [year, month, day] = date.split('-');
    const yearSegment = document.querySelector('.post-history-date-picker-segment[data-segment="year"]');
    const monthSegment = document.querySelector('.post-history-date-picker-segment[data-segment="month"]');
    const daySegment = document.querySelector('.post-history-date-picker-segment[data-segment="day"]');

    if (!(yearSegment instanceof HTMLElement)
        || !(monthSegment instanceof HTMLElement)
        || !(daySegment instanceof HTMLElement)) {
        throw new Error('日付ピッカーの入力セグメントが見つかりません');
    }

    await fireEvent.click(yearSegment);
    for (const digit of year) {
        await fireEvent.keyDown(yearSegment, { key: digit });
    }

    await fireEvent.click(monthSegment);
    for (const digit of String(Number(month))) {
        await fireEvent.keyDown(monthSegment, { key: digit });
    }

    await fireEvent.click(daySegment);
    for (const digit of String(Number(day))) {
        await fireEvent.keyDown(daySegment, { key: digit });
    }
}

export async function readPostHistoryCountLabel(): Promise<string> {
    const trigger = await screen.findByRole('button', { name: '投稿履歴メニューを開く' });
    const openedHere = trigger.getAttribute('aria-expanded') !== 'true';
    if (openedHere) {
        await fireEvent.click(trigger);
    }
    await tick();
    const summary = document.querySelector('.post-history-menu-summary');
    if (!(summary instanceof HTMLElement)) {
        throw new Error('投稿履歴メニューの件数表示が見つかりません');
    }
    const label = summary.textContent?.trim() ?? '';
    if (openedHere) {
        await fireEvent.click(trigger);
    }
    return label;
}

export async function expectPostHistoryCountLabel(expected: string): Promise<void> {
    const trigger = await screen.findByRole('button', { name: '投稿履歴メニューを開く' });
    const openedHere = trigger.getAttribute('aria-expanded') !== 'true';
    if (openedHere) {
        await fireEvent.click(trigger);
    }
    try {
        for (let attempt = 0; attempt < 12; attempt += 1) {
            await tick();
            const summary = document.querySelector('.post-history-menu-summary');
            if (summary instanceof HTMLElement && summary.textContent?.trim() === expected) {
                return;
            }
            await Promise.resolve();
        }
        throw new Error(`件数表示が ${expected} ではありません`);
    } finally {
        if (openedHere) {
            await fireEvent.click(trigger);
        }
    }
}

export async function clickMenuAction(name: string): Promise<void> {
    await openPostHistoryMenu();
    await fireEvent.click(await screen.findByRole('menuitem', { name }));
}

export function getHistoryContainer(): HTMLDivElement {
    const historyContainer = document.querySelector('.post-history-container');
    if (!(historyContainer instanceof HTMLDivElement)) {
        throw new Error('post-history-container が見つかりません');
    }

    return historyContainer;
}

export function usePostHistoryDialogFakeTimers(): void {
    // Preserve the harness's immediate animation frames and asynchronous IO tasks.
    vi.useFakeTimers({
        toFake: ['Date', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'],
    });
}

export async function waitForSearchDebounce(): Promise<void> {
    if (vi.isFakeTimers()) {
        await vi.advanceTimersByTimeAsync(300);
        return;
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
}

export function resetPostHistoryDialogHarness(options: {
    listingMode?: 'chunk' | 'page-adapter'; coverageMode?: 'saved' | 'entry' | 'none';
} = {}): void {
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        callback(0);
        return 1;
    });
    postHistoryLightweightSyncCoordinator.cancelOwnerTasks(PUBKEY_HEX);
    clearPersistedPostHistoryListingSnapshots();
    clearPersistedPostHistoryViewState();
    clearPostHistoryDialogScrollStates();
    clearPostHistoryShouldReturnToLatestAfterLocalPost();
    vi.resetAllMocks();
    // Repository snapshots are mocked in component tests. Real transaction
    // atomicity and liveQuery notifications belong to the DB/browser tests.
    vi.spyOn(ehagakiDb, 'transaction').mockImplementation(((mode: string, ...args: unknown[]) => {
        if (mode === 'r' && Array.isArray(args[0]) && args[0].includes(ehagakiDb.postHistoryExternalCoverage)) {
            return Promise.resolve((args.at(-1) as () => unknown)());
        }
        return Reflect.apply(originalDbTransaction, ehagakiDb, [mode, ...args]);
    }) as typeof ehagakiDb.transaction);
    fixtureCoverageRanges = [];
    fixtureRestoredRanges = [];
    for (const key of Object.keys(hoisted.translationOverrides)) {
        delete hoisted.translationOverrides[key];
    }

    repositoryMock.getPage.mockResolvedValue([]);
    repositoryMock.getByEventId.mockResolvedValue(null);
    repositoryMock.getLatestVisibleChunk.mockImplementation(async ({ pubkeyHex, limit }: Record<string, unknown>) => {
        if (options.listingMode === 'page-adapter') {
            return repositoryMock.getPage({ pubkeyHex, page: 1, pageSize: limit });
        }

        return [];
    });
    repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
    repositoryMock.hasOlderVisiblePosts.mockImplementation(async (options) =>
        (await repositoryMock.getOlderVisibleChunk({ ...options, limit: 1 })).length > 0,
    );
    repositoryMock.getNewerVisibleChunk.mockResolvedValue([]);
    repositoryMock.getVisibleChunkFromCreatedAt.mockImplementation(async ({ pubkeyHex, visibleUntil, limit }: Record<string, unknown>) =>
        repositoryMock.getLatestVisibleChunk({ pubkeyHex, visibleUntil, limit }),
    );
    repositoryMock.getVisibleChunkAroundEventId.mockResolvedValue([]);
    repositoryMock.hasPostsBeforeCreatedAt.mockResolvedValue(false);
    repositoryMock.getSparseChunk.mockResolvedValue([]);
    repositoryMock.countForPubkey.mockResolvedValue(0);
    repositoryMock.countVisibleForPubkey.mockImplementation(async (owner: string) => {
        const lastCount = repositoryMock.countForPubkey.mock.results.at(-1);
        if (lastCount?.type === 'return') {
            return await lastCount.value;
        }
        return repositoryMock.countForPubkey.getMockImplementation()?.(owner) ?? 0;
    });
    repositoryMock.getExistingEventIdsForPubkey.mockResolvedValue([]);
    repositoryMock.getOldestCreatedAt.mockResolvedValue(null);
    repositoryMock.upsertFetchedEvents.mockResolvedValue({
        insertedCount: 0,
        updatedCount: 0,
        unchangedCount: 0,
    });
    repositoryMock.deleteForPubkey.mockResolvedValue(undefined);
    repositoryMock.deleteLocalHistoryForPubkey.mockResolvedValue(undefined);
    replyEventsRepositoryMock.getChildInteractions.mockResolvedValue([]);
    replyEventsRepositoryMock.getDirectReplies.mockResolvedValue([]);
    replyEventsRepositoryMock.getReactionInteractions.mockResolvedValue([]);
    replyEventsRepositoryMock.upsertDirectReplies.mockResolvedValue({
        insertedCount: 0,
        updatedCount: 0,
        unchangedCount: 0,
        ignoredCount: 0,
    });
    replyEventsRepositoryMock.deleteByEventId.mockResolvedValue(undefined);
    replyEventsRepositoryMock.deleteForPostHistoryPubkey.mockResolvedValue(undefined);
    directReplyFetchMetadataRepositoryMock.get.mockResolvedValue(null);
    directReplyFetchMetadataRepositoryMock.save.mockImplementation(async (input: unknown) => input);
    deletionRequestsRepositoryMock.getDeletedTargets.mockResolvedValue(new Map());
    deletionRequestsRepositoryMock.upsertValidDeletionRequests.mockResolvedValue({
        insertedCount: 0,
        updatedCount: 0,
        unchangedCount: 0,
        ignoredCount: 0,
    });
    profilesRepositoryMock.get.mockResolvedValue(null);
    profileFetchDataMock.mockImplementation(async (pubkeyHex: string) => profilesRepositoryMock.get(pubkeyHex));
    replyFetchServiceMock.fetchDirectReplies.mockReturnValue({
        promise: Promise.resolve({ events: [], fetchedAt: 0, relayUrls: [] }),
        cancel: vi.fn(),
    });
    contextFetchServiceMock.fetchEventById.mockReturnValue({
        promise: Promise.resolve({ event: null, relayUrl: null }),
        cancel: vi.fn(),
    });
    deletionFetchServiceMock.fetchDeletionRequests.mockReturnValue({
        promise: Promise.resolve({ events: [], fetchedAt: 0, relayUrls: [] }),
        cancel: vi.fn(),
    });

    visibleRangeRepositoryMock.get.mockResolvedValue(null);
    visibleRangeRepositoryMock.save.mockResolvedValue(null);
    visibleRangeRepositoryMock.clear.mockResolvedValue(undefined);
    visibleRangeRepositoryMock.clearForPubkey.mockResolvedValue(undefined);
    relayCoverageRepositoryMock.getLocalRevision.mockResolvedValue(0);
    importedRangesRepositoryMock.get.mockImplementation(async (ownerPubkeyHex: string, kindsKey: string) => ({
        schemaVersion: 1, source: 'citrine-backup', ownerPubkeyHex, kindsKey, localRevision: 0,
        ranges: ownerPubkeyHex === PUBKEY_HEX ? fixtureRestoredRanges : [],
    }));
    const canonical = resolvePostHistoryAuthoredRelayUrls(undefined);
    // These legacy component fixtures describe an already queried saved range.
    // Declare its relay evidence explicitly in the fixture adapter. Production
    // never converts the old display metadata to coverage.
    relayCoverageRepositoryMock.get.mockImplementation(async (ownerPubkeyHex: string, kindsKey: string) => {
        const declared = await visibleRangeRepositoryMock.get(ownerPubkeyHex, kindsKey);
        const floor = declared?.visibleUntil ?? (options.coverageMode === 'entry' || options.coverageMode === 'none' ? null : 0);
        const relays: PostHistoryRelayCoverage[] = floor === null ? [] : canonical.map((relayUrl) => ({
            relayUrl, ranges: [{ since: floor, until: 2_000_000_000 }],
        }));
        relays.push(...canonical.map((relayUrl) => ({ relayUrl, ranges: fixtureCoverageRanges })));
        for (let index = 0; index < repositoryMock.upsertFetchedEvents.mock.calls.length; index++) {
            const write = repositoryMock.upsertFetchedEvents.mock.calls[index][0]?.relayFetchCoverage;
            if (write?.ownerPubkeyHex !== ownerPubkeyHex || write.kindsKey !== kindsKey) continue;
            const saved = repositoryMock.upsertFetchedEvents.mock.results[index];
            if (saved?.type !== 'return') continue;
            try { if ((await saved.value)?.applied !== false) relays.push(...write.relays); } catch { /* rollback */ }
        }
        return { schemaVersion: 1, ownerPubkeyHex, kindsKey, relays };
    });
    hoisted.completeAuthoredQueryFixture.mockImplementation((input: Record<string, any>, result: Record<string, any>) => {
        if (result.relayFetchCoverage || result.status !== 'success') return result;
        let since = input.since ?? (result.events.length ? (result.hasMore ? result.nextUntil : result.oldestCreatedAt)
            ?? Math.min(...result.events.map((item: any) => item.event.created_at)) : null);
        if (since !== null && result.hasMore && result.events.length) {
            since = Math.max(since, Math.min(...result.events.map((item: any) => item.event.created_at)) + 1);
        }
        const until = input.until ?? Math.floor(Date.now() / 1000);
        return { ...result, relayFetchCoverage: since === null ? [] : canonical.map((relayUrl) => ({
            relayUrl, ranges: [{ since, until }],
        })) };
    });
    inboundInteractionsSyncStateRepositoryMock.get.mockResolvedValue(null);
    inboundInteractionsSyncStateRepositoryMock.save.mockResolvedValue({});
    inboundInteractionsSyncStateRepositoryMock.clearForPubkey.mockResolvedValue(undefined);
    authoredSyncStateRepositoryMock.clearForPubkey.mockResolvedValue(undefined);
    jumpCacheAnchorRepositoryMock.getForPubkey.mockResolvedValue([]);
    jumpCacheAnchorRepositoryMock.addForPubkey.mockResolvedValue([]);
    jumpCacheAnchorRepositoryMock.hasNearbyAnchorForPubkey.mockResolvedValue(false);
    jumpCacheAnchorRepositoryMock.reconcileWithFrontier.mockImplementation(async (input: {
        frontierVisibleUntil: number;
    }) => ({
        nextVisibleUntil: input.frontierVisibleUntil,
        removedCount: 0,
        anchors: [],
    }));
    jumpCacheAnchorRepositoryMock.clearForPubkey.mockResolvedValue(undefined);
    repairCursorRepositoryMock.clearForPubkey.mockResolvedValue(undefined);
    syncCoverageRepositoryMock.saveAttempt.mockResolvedValue(null);
    syncCoverageRepositoryMock.deleteForPubkey.mockResolvedValue(undefined);

    clipboardMock.tryCopyToClipboard.mockResolvedValue(true);
    postMediaCacheServiceMock.canUsePersistentCache.mockReturnValue(options.listingMode === 'page-adapter');
    postMediaCacheServiceMock.getCachedMediaDescriptorSnapshot.mockReturnValue(undefined);
    postMediaCacheServiceMock.getCachedMediaObjectUrlSnapshot.mockReturnValue(null);
    postMediaCacheServiceMock.prefetchCachedMediaDescriptors.mockResolvedValue(undefined);
    postMediaCacheServiceMock.getCachedMediaDescriptor.mockResolvedValue(null);
    postMediaCacheServiceMock.createCachedMediaObjectUrl.mockResolvedValue(null);
    postMediaCacheServiceMock.fetchAndCacheMedia.mockResolvedValue(null);
    localSearchServiceMock.searchLocalPosts.mockResolvedValue({ items: [], total: 0, hasNext: false });
    postDeletionServiceMock.requestDeletion.mockResolvedValue({
        success: true,
        eventId: 'delete-event-id',
        deletionEventId: 'delete-event-id',
        deletedAt: 1234,
    });
    channelMetadataRepositoryMock.get.mockResolvedValue(null);
    channelMetadataRepositoryMock.getMany.mockResolvedValue([]);
    channelMetadataRepositoryMock.upsertResolvedChannel.mockImplementation(async (input: Record<string, any>) => ({
        channelEventId: input.channelEventId,
        name: input.name ?? null,
        about: input.about ?? null,
        picture: input.picture ?? null,
        relays: input.relays ?? [],
        relayHints: input.verifiedSourceRelays ?? [],
        creatorPubkey: input.creatorPubkey,
        createEventCreatedAt: input.createEventCreatedAt,
        metadataEventId: input.metadataEventId,
        metadataCreatedAt: input.metadataCreatedAt,
        fetchedAt: 1000,
    }));
    channelMetadataRepositoryMock.shouldRefresh.mockReturnValue(true);
    channelMetadataRepositoryMock.markFetchFailed.mockResolvedValue(undefined);
    customEmojiImageMetaRepositoryMock.get.mockResolvedValue(null);
    customEmojiImageMetaRepositoryMock.getMany.mockResolvedValue({});
    customEmojiImageMetaRepositoryMock.upsert.mockResolvedValue(null);
    customEmojiImageMetaRepositoryMock.touchMany.mockResolvedValue(undefined);
    customEmojiImageMetaRepositoryMock.prune.mockResolvedValue(undefined);
    channelContextServiceMock.resolveChannelContext.mockResolvedValue({
        eventId: 'channel-id',
        relayHints: ['wss://channel.example.com/'],
        name: 'general',
        about: null,
        picture: null,
    });
    channelContextServiceMock.resolveChannelMetadata.mockResolvedValue(undefined);
    channelContextServiceMock.resolveChannelMetadataWithInternalHints.mockResolvedValue({
        status: 'resolved',
        quality: 'verified-metadata',
        metadataLookup: 'complete',
        metadata: {
            channelEventId: 'channel-id',
            relayHints: ['wss://channel.example.com/'],
            channelRelays: ['wss://channel-write.example.com/'],
            name: 'general',
            about: null,
            picture: null,
            creatorPubkey: 'c'.repeat(64),
            createEventCreatedAt: 100,
            metadataEventId: 'm'.repeat(64),
            metadataCreatedAt: 200,
            verifiedSourceRelays: ['wss://channel.example.com/'],
        },
    });
    nostrUtilsMock.toNevent.mockReturnValue('nevent1mock');
    customEmojiMock.preloadCustomEmojiImage.mockResolvedValue(true);
    customEmojiMock.preloadCustomEmojiImageWithMeta.mockResolvedValue({
        ready: true,
        width: 120,
        height: 60,
        aspectRatio: 2,
    });

    repairServiceMock.refetchAroundCurrentView.mockReturnValue({
        promise: Promise.resolve({
            status: 'success',
            addedCount: 0,
            updatedCount: 0,
            unchangedCount: 0,
            processedRangeCount: 0,
            processedRanges: [],
            attemptedRangeCount: 0,
            hadFailures: false,
            limitReached: false,
            hadFetchError: false,
            fetchFailed: false,
            hadTimeout: false,
            hadUnfinishedRanges: false,
            splitRetryCount: 0,
        }),
        cancel: vi.fn(),
    });
    const defaultRepairTask = {
        promise: Promise.resolve({
            status: 'success',
            targetParentEventIds: [],
            checkedParentEventIds: [],
            savedParentEventIds: [],
            savedDirectReplyCount: 0,
            attemptedChunkCount: 0,
            saturatedChunkCount: 0,
            incompleteParentEventIds: [],
            deletionConfirmationIncomplete: false,
            relationKinds: ['reply', 'reaction', 'quote'] as const,
            quoteRepairApplied: false,
        }),
        cancel: vi.fn(),
    };
    replyRepairServiceMock.repairVisibleRangeChildInteractions.mockReturnValue(defaultRepairTask);
    replyRepairServiceMock.repairVisibleRangeRelations.mockReturnValue(defaultRepairTask);

    relayFetchServiceMock.fetchLatest.mockReturnValue({
        promise: Promise.resolve(createRelayFetchResult({ status: 'cancelled' })),
        cancel: vi.fn(),
    });

    localSearchServiceMock.searchLocalPosts.mockResolvedValue({
        items: [],
        total: 0,
        hasNext: false,
    });
    postHistoryJsonlImportServiceMock.importFile.mockResolvedValue({
        status: 'completed',
        insertedPostCount: 0,
        updatedPostCount: 0,
        appliedDeletionPostCount: 0,
    });
    postHistoryJsonlExportServiceMock.exportForPubkeyInWorker.mockResolvedValue({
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
}

export function cleanupPostHistoryDialogHarness(): void {
    postHistoryLightweightSyncCoordinator.cancelOwnerTasks(PUBKEY_HEX);
    cleanup();
    clearPersistedPostHistoryListingSnapshots();
    clearPersistedPostHistoryViewState();
    clearPostHistoryDialogScrollStates();
    clearPostHistoryShouldReturnToLatestAfterLocalPost();
    vi.useRealTimers();
    vi.unstubAllGlobals();
}
