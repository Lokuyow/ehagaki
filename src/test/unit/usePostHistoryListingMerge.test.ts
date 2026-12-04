import { describe, expect, it } from 'vitest';
import {
    mergeOlderVisiblePosts,
    resolveNewlyVisibleOlderPosts,
} from '../../lib/hooks/usePostHistoryListing.svelte';

function createPost(index: number) {
    return {
        id: `event-${index}`,
        eventId: `event-${index}`,
        pubkeyHex: 'a'.repeat(64),
        kind: 1,
        content: `post-${index}`,
        tags: [],
        createdAt: 10_000 - index,
        postedAt: 10_000 - index,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: {},
        updatedAt: 10_000 - index,
        schemaVersion: 2,
    };
}

describe('mergeOlderVisiblePosts', () => {
    it('beforeLength が maxVisiblePosts 未満で olderPosts が収まる場合は trim せず末尾追加する', () => {
        const currentPosts = Array.from({ length: 128 }, (_, index) => createPost(index));
        const olderPosts = Array.from({ length: 10 }, (_, index) => createPost(200 + index));

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId: currentPosts[80].eventId,
            maxVisiblePosts: 150,
            keepAbove: 50,
        });

        expect(result.posts).toHaveLength(138);
        expect(result.posts.slice(0, 128).map((post) => post.eventId)).toEqual(
            currentPosts.map((post) => post.eventId),
        );
        expect(result.posts.slice(128).map((post) => post.eventId)).toEqual(
            olderPosts.map((post) => post.eventId),
        );
        expect(result.didTrimForOlderAppend).toBe(false);
        expect(result.didDeferOlderPosts).toBe(false);
    });

    it('beforeLength が maxVisiblePosts 未満で olderPosts が収まりきらない場合は空き分だけ追加して defer する', () => {
        const currentPosts = Array.from({ length: 128 }, (_, index) => createPost(index));
        const olderPosts = Array.from({ length: 30 }, (_, index) => createPost(200 + index));

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId: currentPosts[80].eventId,
            maxVisiblePosts: 150,
            keepAbove: 50,
        });

        expect(result.posts).toHaveLength(150);
        expect(result.posts.slice(0, 128).map((post) => post.eventId)).toEqual(
            currentPosts.map((post) => post.eventId),
        );
        expect(result.posts.slice(128).map((post) => post.eventId)).toEqual(
            olderPosts.slice(0, 22).map((post) => post.eventId),
        );
        expect(result.didTrimForOlderAppend).toBe(false);
        expect(result.didDeferOlderPosts).toBe(true);
    });

    it('maxVisiblePosts を超える場合だけ anchor 保護 trim を行う', () => {
        const currentPosts = Array.from({ length: 150 }, (_, index) => createPost(index));
        const olderPosts = Array.from({ length: 20 }, (_, index) => createPost(300 + index));
        const anchor = currentPosts[120];

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId: anchor.eventId,
            maxVisiblePosts: 150,
            keepAbove: 50,
        });
        const anchorIndexAfterTrim = result.posts.findIndex(
            (post) => post.eventId === anchor.eventId,
        );

        expect(result.posts).toHaveLength(150);
        expect(anchorIndexAfterTrim).toBeGreaterThan(0);
        expect(anchorIndexAfterTrim).toBeLessThan(result.posts.length - 1);
        expect(result.posts[anchorIndexAfterTrim - 1]?.eventId).toBe(currentPosts[119].eventId);
        expect(result.posts[anchorIndexAfterTrim + 1]?.eventId).toBe(currentPosts[121].eventId);
        expect(result.posts.some((post) => post.eventId === olderPosts[0].eventId)).toBe(true);
        expect(result.didTrimForOlderAppend).toBe(true);
    });

    it('currentPosts が maxVisiblePosts 未満の場合は合計が上限を超えても既存投稿を trim しない', () => {
        const currentPosts = Array.from({ length: 149 }, (_, index) => createPost(index));
        const olderPosts = Array.from({ length: 5 }, (_, index) => createPost(400 + index));

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId: currentPosts[100].eventId,
            maxVisiblePosts: 150,
            keepAbove: 50,
        });

        expect(result.posts).toHaveLength(150);
        expect(result.posts.slice(0, 149).map((post) => post.eventId)).toEqual(
            currentPosts.map((post) => post.eventId),
        );
        expect(result.posts[149]?.eventId).toBe(olderPosts[0].eventId);
        expect(result.didTrimForOlderAppend).toBe(false);
        expect(result.didDeferOlderPosts).toBe(true);
    });

    it('anchor 保護 trim でも末尾の olderPosts を落とした場合は defer 扱いにする', () => {
        const currentPosts = Array.from({ length: 150 }, (_, index) => createPost(index));
        const olderPosts = Array.from({ length: 40 }, (_, index) => createPost(500 + index));

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId: currentPosts[20].eventId,
            maxVisiblePosts: 150,
            keepAbove: 50,
        });

        expect(result.posts.some((post) => post.eventId === currentPosts[20].eventId)).toBe(true);
        expect(result.didTrimForOlderAppend).toBe(true);
        expect(result.didDeferOlderPosts).toBe(true);
    });

    it('merge 前後の visible eventId 差分から newly visible older posts を取る', () => {
        const currentPosts = [createPost(1), createPost(2), createPost(3)];
        const olderPosts = [createPost(10), createPost(11)];

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            maxVisiblePosts: 5,
            keepAbove: 2,
        });

        expect(resolveNewlyVisibleOlderPosts(currentPosts, result.posts).map((post) => post.eventId)).toEqual(
            olderPosts.map((post) => post.eventId),
        );
    });

    it('olderPosts が空なら既存投稿をそのまま返す', () => {
        const currentPosts = Array.from({ length: 5 }, (_, index) => createPost(index));

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts: [],
            maxVisiblePosts: 5,
            keepAbove: 2,
        });

        expect(result.posts.map((post) => post.eventId)).toEqual(currentPosts.map((post) => post.eventId));
        expect(result.didTrimForOlderAppend).toBe(false);
        expect(result.didDeferOlderPosts).toBe(false);
    });

    it('合計がちょうど上限なら trim も defer もしない', () => {
        const currentPosts = Array.from({ length: 3 }, (_, index) => createPost(index));
        const olderPosts = [createPost(10), createPost(11)];

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            maxVisiblePosts: 5,
            keepAbove: 2,
        });

        expect(result.posts).toHaveLength(5);
        expect(result.didTrimForOlderAppend).toBe(false);
        expect(result.didDeferOlderPosts).toBe(false);
    });

    it('anchor が無い・見つからない場合は新しい側を捨てて古い投稿をすべて入れる', () => {
        const currentPosts = Array.from({ length: 5 }, (_, index) => createPost(index));
        const olderPosts = [createPost(10), createPost(11)];

        for (const anchorEventId of [null, 'missing-anchor']) {
            const result = mergeOlderVisiblePosts({
                currentPosts,
                olderPosts,
                anchorEventId,
                maxVisiblePosts: 5,
                keepAbove: 2,
            });

            expect(result.posts.map((post) => post.eventId)).toEqual([
                'event-2', 'event-3', 'event-4', 'event-10', 'event-11',
            ]);
            expect(result.didTrimForOlderAppend).toBe(true);
            expect(result.didDeferOlderPosts).toBe(false);
        }
    });

    it('anchor が先頭近くなら新しい側を残し、入りきらない古い投稿は defer する', () => {
        const currentPosts = Array.from({ length: 5 }, (_, index) => createPost(index));
        const olderPosts = [createPost(10), createPost(11), createPost(12)];

        const result = mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId: 'event-0',
            maxVisiblePosts: 5,
            keepAbove: 2,
        });

        expect(result.posts.map((post) => post.eventId)).toEqual([
            'event-0', 'event-1', 'event-2', 'event-3', 'event-4',
        ]);
        expect(result.didTrimForOlderAppend).toBe(true);
        expect(result.didDeferOlderPosts).toBe(true);
    });

    it('既に表示中の投稿は newly visible に含めない', () => {
        const currentPosts = [createPost(1), createPost(2)];

        expect(resolveNewlyVisibleOlderPosts(currentPosts, [createPost(2), createPost(3)]).map((post) => post.eventId))
            .toEqual(['event-3']);
        expect(resolveNewlyVisibleOlderPosts(currentPosts, currentPosts)).toEqual([]);
        expect(resolveNewlyVisibleOlderPosts([], [])).toEqual([]);
    });
});
