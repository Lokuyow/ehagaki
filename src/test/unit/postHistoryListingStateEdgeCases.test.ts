import { afterEach, describe, expect, it } from 'vitest';
import {
    sameTimelineCursor,
    toTimelineCursor,
} from '../../lib/postHistoryTimelineCursor';
import {
    clearPostHistoryShouldReturnToLatestAfterLocalPost,
    consumePostHistoryShouldReturnToLatestAfterLocalPost,
    markPostHistoryShouldReturnToLatestAfterLocalPost,
} from '../../lib/postHistoryLatestRequest';
import {
    clearPersistedPostHistoryViewState,
    clearPersistedPostHistoryViewStateForPubkey,
    readPersistedPostHistoryViewState,
    writePersistedPostHistoryViewState,
} from '../../lib/postHistoryDialogViewState';
import {
    DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
    clearPersistedPostHistoryListingSnapshotForPubkey,
    clearPersistedPostHistoryListingSnapshots,
    readPersistedListingSnapshot,
    writePersistedListingSnapshot,
} from '../../lib/postHistoryListingSnapshot';
import {
    clearPostHistoryDialogScrollState,
    clearPostHistoryDialogScrollStates,
    readPostHistoryDialogScrollState,
    writePostHistoryDialogScrollState,
} from '../../lib/postHistoryDialogScrollState';
import {
    applyDeletedStateToPostHistoryRecords,
    clearPersistedPostHistoryListingStateAfterLocalDelete,
    writeEmptyPersistedPostHistoryListingStateAfterLocalDelete,
} from '../../lib/postHistoryListingDeletion';
import type { PostHistoryRecord } from '../../lib/storage/ehagakiDb';

const PUBKEY_A = 'a'.repeat(64);
const PUBKEY_B = 'b'.repeat(64);

function createPost(eventId: string, createdAt = 1_000): PostHistoryRecord {
    return {
        id: eventId,
        eventId,
        pubkeyHex: PUBKEY_A,
        kind: 1,
        content: eventId,
        tags: [],
        createdAt,
        postedAt: createdAt * 1000,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: {},
        updatedAt: createdAt * 1000,
        schemaVersion: 2,
    } as unknown as PostHistoryRecord;
}

afterEach(() => {
    clearPostHistoryShouldReturnToLatestAfterLocalPost();
    clearPersistedPostHistoryViewState();
    clearPersistedPostHistoryListingSnapshots();
    clearPostHistoryDialogScrollStates();
});

describe('postHistoryTimelineCursor', () => {
    it('投稿が無ければ cursor を作らない', () => {
        expect(toTimelineCursor(null)).toBeNull();
        expect(toTimelineCursor(undefined)).toBeNull();
    });

    it('並び順に必要な 3 項目だけを cursor に写す', () => {
        expect(toTimelineCursor(createPost('event-1', 42))).toEqual({
            eventId: 'event-1',
            postedAt: 42_000,
            createdAt: 42,
        });
    });

    it('どちらかが欠けていれば同一とみなさない', () => {
        const cursor = toTimelineCursor(createPost('event-1'));
        expect(sameTimelineCursor(cursor, null)).toBe(false);
        expect(sameTimelineCursor(null, cursor)).toBe(false);
        expect(sameTimelineCursor(null, null)).toBe(false);
        expect(sameTimelineCursor(undefined, undefined)).toBe(false);
    });

    it('postedAt・createdAt・eventId のどれかが違えば別の cursor', () => {
        const base = { eventId: 'event-1', postedAt: 1_000, createdAt: 1 };
        expect(sameTimelineCursor(base, { ...base })).toBe(true);
        expect(sameTimelineCursor(base, { ...base, eventId: 'event-2' })).toBe(false);
        expect(sameTimelineCursor(base, { ...base, postedAt: 1_001 })).toBe(false);
        expect(sameTimelineCursor(base, { ...base, createdAt: 2 })).toBe(false);
    });
});

describe('postHistoryLatestRequest', () => {
    it('前後の空白を除いた公開鍵で記録し、1 回だけ取り出せる', () => {
        markPostHistoryShouldReturnToLatestAfterLocalPost({
            pubkeyHex: `  ${PUBKEY_A}  `,
            eventId: 'event-1',
            requestedAt: 123,
        });

        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_A)).toEqual({
            pubkeyHex: PUBKEY_A,
            eventId: 'event-1',
            requestedAt: 123,
        });
        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_A)).toBeNull();
    });

    it('公開鍵や eventId が空なら記録しない', () => {
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: '   ', eventId: 'event-1' });
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: null, eventId: 'event-1' });
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_A, eventId: '' });
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_A, eventId: null });

        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_A)).toBeNull();
        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost('   ')).toBeNull();
        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(undefined)).toBeNull();
    });

    it('続けて投稿したら最後の投稿だけを残す', () => {
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_A, eventId: 'event-1', requestedAt: 1 });
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_A, eventId: 'event-2', requestedAt: 2 });

        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_A)?.eventId).toBe('event-2');
    });

    it('公開鍵指定のクリアは他のアカウントに触れず、null 指定では何も消さない', () => {
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_A, eventId: 'event-a' });
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_B, eventId: 'event-b' });

        clearPostHistoryShouldReturnToLatestAfterLocalPost(null);
        clearPostHistoryShouldReturnToLatestAfterLocalPost(` ${PUBKEY_A} `);

        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_A)).toBeNull();
        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_B)?.eventId).toBe('event-b');
    });

    it('引数なしのクリアはすべてのアカウントを消す', () => {
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_A, eventId: 'event-a' });
        markPostHistoryShouldReturnToLatestAfterLocalPost({ pubkeyHex: PUBKEY_B, eventId: 'event-b' });

        clearPostHistoryShouldReturnToLatestAfterLocalPost();

        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_A)).toBeNull();
        expect(consumePostHistoryShouldReturnToLatestAfterLocalPost(PUBKEY_B)).toBeNull();
    });
});

describe('postHistoryDialogViewState', () => {
    it('未保存・空の公開鍵では既定値を返し、保存もしない', () => {
        expect(readPersistedPostHistoryViewState(PUBKEY_A)).toEqual({
            currentPage: 1,
            searchPage: 1,
            searchInput: '',
            searchQuery: '',
        });
        expect(writePersistedPostHistoryViewState('  ', { currentPage: 5 }).currentPage).toBe(1);
        expect(readPersistedPostHistoryViewState('  ').currentPage).toBe(1);
    });

    it('ページ番号は 1 以上の整数へ丸め、非有限値は 1 にする', () => {
        expect(writePersistedPostHistoryViewState(PUBKEY_A, { currentPage: 0 }).currentPage).toBe(1);
        expect(writePersistedPostHistoryViewState(PUBKEY_A, { currentPage: -3 }).currentPage).toBe(1);
        expect(writePersistedPostHistoryViewState(PUBKEY_A, { currentPage: 2.9 }).currentPage).toBe(2);
        expect(writePersistedPostHistoryViewState(PUBKEY_A, { currentPage: Number.NaN }).currentPage).toBe(1);
        expect(writePersistedPostHistoryViewState(PUBKEY_A, { searchPage: Number.POSITIVE_INFINITY }).searchPage).toBe(1);
    });

    it('部分更新は指定しない項目を前回値のまま残す', () => {
        writePersistedPostHistoryViewState(PUBKEY_A, {
            currentPage: 3,
            searchInput: 'foo',
            searchQuery: 'foo',
            searchPage: 2,
        });
        writePersistedPostHistoryViewState(PUBKEY_A, { searchInput: '' });

        expect(readPersistedPostHistoryViewState(` ${PUBKEY_A} `)).toEqual({
            currentPage: 3,
            searchPage: 2,
            searchInput: '',
            searchQuery: 'foo',
        });
    });

    it('返した値を書き換えても保存値は変わらず、公開鍵ごとに独立する', () => {
        const returned = writePersistedPostHistoryViewState(PUBKEY_A, { currentPage: 4 });
        returned.currentPage = 99;
        writePersistedPostHistoryViewState(PUBKEY_B, { currentPage: 7 });

        expect(readPersistedPostHistoryViewState(PUBKEY_A).currentPage).toBe(4);

        clearPersistedPostHistoryViewStateForPubkey(PUBKEY_A);
        expect(readPersistedPostHistoryViewState(PUBKEY_A).currentPage).toBe(1);
        expect(readPersistedPostHistoryViewState(PUBKEY_B).currentPage).toBe(7);
    });
});

describe('postHistoryListingSnapshot', () => {
    it('保存した配列を後から書き換えても snapshot は変わらない', () => {
        const loadedPosts = [createPost('event-1')];
        writePersistedListingSnapshot(PUBKEY_A, {
            ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
            loadedPosts,
            totalCount: 1,
            totalCountKnown: true,
        });
        loadedPosts.push(createPost('event-2'));

        const read = readPersistedListingSnapshot(PUBKEY_A);
        expect(read.loadedPosts.map((post) => post.eventId)).toEqual(['event-1']);
        read.loadedPosts.push(createPost('event-3'));
        expect(readPersistedListingSnapshot(PUBKEY_A).loadedPosts).toHaveLength(1);
    });

    it('件数確定フラグの無い旧 snapshot は 0 件を未確定、正の件数を確定として読む', () => {
        const legacy = {
            ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
            totalCountKnown: undefined,
            searchTotalCountKnown: undefined,
            hasJumpCacheAnchors: undefined,
            coverageAnchorCreatedAt: undefined,
        } as unknown as typeof DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT;

        writePersistedListingSnapshot(PUBKEY_A, { ...legacy, totalCount: 0, searchTotalCount: 0 });
        expect(readPersistedListingSnapshot(PUBKEY_A)).toMatchObject({
            totalCountKnown: false,
            searchTotalCountKnown: false,
            hasJumpCacheAnchors: false,
            coverageAnchorCreatedAt: null,
        });

        writePersistedListingSnapshot(PUBKEY_A, { ...legacy, totalCount: 5, searchTotalCount: 2 });
        expect(readPersistedListingSnapshot(PUBKEY_A)).toMatchObject({
            totalCountKnown: true,
            searchTotalCountKnown: true,
        });
    });

    it('0 件と確定した snapshot は確定のまま読む', () => {
        writePersistedListingSnapshot(PUBKEY_A, {
            ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
            totalCount: 0,
            totalCountKnown: true,
        });

        expect(readPersistedListingSnapshot(PUBKEY_A).totalCountKnown).toBe(true);
    });

    it('空の公開鍵には保存せず、公開鍵指定のクリアは他のアカウントを残す', () => {
        writePersistedListingSnapshot(' ', {
            ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
            totalCount: 9,
        });
        expect(readPersistedListingSnapshot(' ').totalCount).toBe(0);

        writePersistedListingSnapshot(PUBKEY_A, { ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT, totalCount: 1 });
        writePersistedListingSnapshot(PUBKEY_B, { ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT, totalCount: 2 });
        clearPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_A);

        expect(readPersistedListingSnapshot(PUBKEY_A).totalCount).toBe(0);
        expect(readPersistedListingSnapshot(PUBKEY_B).totalCount).toBe(2);
    });
});

describe('postHistoryDialogScrollState', () => {
    it('通常表示は検索語を無視し、検索表示は前後の空白を除いた検索語ごとに分ける', () => {
        writePostHistoryDialogScrollState({
            pubkeyHex: PUBKEY_A,
            mode: 'normal',
            searchQuery: 'ignored',
            anchor: { eventId: 'normal-anchor', offsetTop: 10 },
            savedAt: 1,
        });
        writePostHistoryDialogScrollState({
            pubkeyHex: PUBKEY_A,
            mode: 'search',
            searchQuery: '  foo ',
            anchor: { eventId: 'search-anchor', offsetTop: 20 },
            savedAt: 2,
        });

        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'normal', searchQuery: 'other' }))
            .toMatchObject({ searchQuery: '', anchor: { eventId: 'normal-anchor' } });
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'search', searchQuery: 'foo' }))
            .toMatchObject({ searchQuery: 'foo', anchor: { eventId: 'search-anchor' } });
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'search', searchQuery: 'bar' }))
            .toBeNull();
    });

    it('読み出した anchor を書き換えても保存値は変わらない', () => {
        const anchor = { eventId: 'anchor', offsetTop: 10 };
        writePostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'normal', anchor, savedAt: 1 });
        anchor.offsetTop = 999;

        const read = readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'normal' });
        expect(read?.anchor.offsetTop).toBe(10);
        read!.anchor.offsetTop = 500;
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'normal' })?.anchor.offsetTop).toBe(10);
    });

    it('空の公開鍵では保存も読み出しもしない', () => {
        writePostHistoryDialogScrollState({
            pubkeyHex: '  ',
            mode: 'normal',
            anchor: { eventId: 'anchor', offsetTop: 0 },
        });

        expect(readPostHistoryDialogScrollState({ pubkeyHex: '  ', mode: 'normal' })).toBeNull();
        expect(readPostHistoryDialogScrollState({ pubkeyHex: null, mode: 'normal' })).toBeNull();
    });

    it('mode 指定のクリアはその mode だけ、mode 省略はその公開鍵の全 mode を消し、他の公開鍵は残す', () => {
        const write = (pubkeyHex: string, mode: 'normal' | 'search', searchQuery = '') =>
            writePostHistoryDialogScrollState({
                pubkeyHex,
                mode,
                searchQuery,
                anchor: { eventId: `${pubkeyHex}-${mode}`, offsetTop: 0 },
                savedAt: 1,
            });
        write(PUBKEY_A, 'normal');
        write(PUBKEY_A, 'search', 'foo');
        write(PUBKEY_B, 'normal');

        clearPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'search', searchQuery: ' foo ' });
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'search', searchQuery: 'foo' })).toBeNull();
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'normal' })).not.toBeNull();

        write(PUBKEY_A, 'search', 'foo');
        clearPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A });
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'normal' })).toBeNull();
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_A, mode: 'search', searchQuery: 'foo' })).toBeNull();
        expect(readPostHistoryDialogScrollState({ pubkeyHex: PUBKEY_B, mode: 'normal' })).not.toBeNull();
    });
});

describe('postHistoryListingDeletion', () => {
    it('対象の投稿だけに削除状態を付け、元の配列と投稿は書き換えない', () => {
        const posts = [createPost('event-1'), createPost('event-2')];

        const next = applyDeletedStateToPostHistoryRecords(posts, 'event-2', 50, 'deletion-1');

        expect(next).not.toBe(posts);
        expect(next[0]).toBe(posts[0]);
        expect(next[1]).toMatchObject({ eventId: 'event-2', deletedAt: 50, deletionEventId: 'deletion-1' });
        expect(posts[1]).not.toHaveProperty('deletedAt');
    });

    it('対象が一覧に無ければ内容を変えない', () => {
        const posts = [createPost('event-1')];

        const next = applyDeletedStateToPostHistoryRecords(posts, 'missing', 50, 'deletion-1');

        expect(next).toEqual(posts);
        expect(next[0]).toBe(posts[0]);
    });

    it('空の一覧には何もしない', () => {
        expect(applyDeletedStateToPostHistoryRecords([], 'event-1', 1, 'deletion-1')).toEqual([]);
    });

    it('ローカル履歴削除後は表示位置と snapshot を空の確定状態にする', () => {
        writePersistedPostHistoryViewState(PUBKEY_A, {
            currentPage: 3,
            searchPage: 2,
            searchInput: 'foo',
            searchQuery: 'foo',
        });
        writePersistedListingSnapshot(PUBKEY_A, {
            ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
            loadedPosts: [createPost('event-1')],
            totalCount: 1,
            totalCountKnown: true,
            hasOlderLocal: true,
        });

        writeEmptyPersistedPostHistoryListingStateAfterLocalDelete(PUBKEY_A);

        expect(readPersistedPostHistoryViewState(PUBKEY_A)).toEqual({
            currentPage: 1,
            searchPage: 1,
            searchInput: '',
            searchQuery: '',
        });
        expect(readPersistedListingSnapshot(PUBKEY_A)).toMatchObject({
            loadedPosts: [],
            totalCount: 0,
            totalCountKnown: true,
            totalCountFailed: false,
            hasOlderLocal: false,
        });
    });

    it('ローカル削除の後始末は対象アカウントの保存状態だけを消す', () => {
        writePersistedPostHistoryViewState(PUBKEY_A, { currentPage: 3 });
        writePersistedPostHistoryViewState(PUBKEY_B, { currentPage: 4 });
        writePersistedListingSnapshot(PUBKEY_A, { ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT, totalCount: 1 });
        writePersistedListingSnapshot(PUBKEY_B, { ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT, totalCount: 2 });

        clearPersistedPostHistoryListingStateAfterLocalDelete(PUBKEY_A);

        expect(readPersistedPostHistoryViewState(PUBKEY_A).currentPage).toBe(1);
        expect(readPersistedListingSnapshot(PUBKEY_A).totalCount).toBe(0);
        expect(readPersistedPostHistoryViewState(PUBKEY_B).currentPage).toBe(4);
        expect(readPersistedListingSnapshot(PUBKEY_B).totalCount).toBe(2);
    });
});
