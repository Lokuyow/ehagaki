import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { tick } from 'svelte';
import {
    PUBKEY_HEX,
    PostHistoryDialog,
    cleanupPostHistoryDialogHarness,
    createDeferred,
    createRecord,
    getJumpDateSubmitButton,
    localSearchServiceMock,
    openJumpDatePanel,
    openSearchBar,
    repositoryMock,
    resetPostHistoryDialogHarness,
    setJumpDateValue,
    waitForSearchDebounce,
} from './postHistoryDialogTestHarness';

type PostRecord = ReturnType<typeof createRecord>;

/**
 * Checks that createdAt is the last second of the selected local day by reading it back
 * through the local calendar getters, independent of how the component built the value.
 * Old local mean time offsets carry seconds that getTimezoneOffset cannot express, so an
 * offset-based expectation would disagree with the platform for early years.
 */
function expectLocalDayEnd(createdAt: number, date: string): void {
    const [year, month, day] = date.split('-').map(Number);
    expect(Number.isInteger(createdAt)).toBe(true);
    const last = new Date(createdAt * 1000);
    expect([
        last.getFullYear(), last.getMonth() + 1, last.getDate(),
        last.getHours(), last.getMinutes(), last.getSeconds(),
    ]).toEqual([year, month, day, 23, 59, 59]);
    const next = new Date((createdAt + 1) * 1000);
    expect([next.getDate() === day, next.getHours(), next.getMinutes(), next.getSeconds()])
        .toEqual([false, 0, 0, 0]);
}

function getRequestedCreatedAt(): number {
    const options = repositoryMock.getVisibleChunkFromCreatedAt.mock.calls[0]?.[0] as
        { createdAt?: number } | undefined;
    if (typeof options?.createdAt !== 'number') {
        throw new Error('日付チャンクの読み込みが呼ばれていません');
    }
    return options.createdAt;
}

/** Answers a date chunk request with a target post at the requested second. */
function answerDateChunkWithTarget(): void {
    repositoryMock.getVisibleChunkFromCreatedAt.mockImplementation(
        async ({ createdAt }: { createdAt: number }) => [createTarget(createdAt)],
    );
}

/**
 * Lets queued promise continuations, Svelte updates and zero-delay timers run.
 * The mocked jump flow has no real timers, so it settles within these turns.
 */
async function flushPendingWork(): Promise<void> {
    for (let turn = 0; turn < 10; turn += 1) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        await tick();
    }
}

function createNewest(): PostRecord {
    return createRecord({
        eventId: 'jump-date-newest',
        content: '日付移動テストの最新投稿',
        createdAt: 1_735_603_200,
        postedAt: 1_735_603_200_000,
    });
}

function createTarget(createdAt = 1_704_067_200): PostRecord {
    return createRecord({
        eventId: 'jump-date-target',
        content: '日付移動テストの移動先投稿',
        createdAt,
        postedAt: createdAt * 1000,
    });
}

function renderDialog() {
    const props = {
        show: true,
        onClose: vi.fn(),
        pubkeyHex: PUBKEY_HEX,
    };
    return { view: render(PostHistoryDialog, { props }), props };
}

async function renderWithNewest(newest = createNewest()) {
    repositoryMock.countForPubkey.mockResolvedValue(2);
    repositoryMock.getLatestVisibleChunk.mockResolvedValue([newest]);
    repositoryMock.getNewerVisibleChunk.mockResolvedValue([]);
    repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
    const rendered = renderDialog();
    await waitFor(() => {
        expect(screen.getByText(newest.content)).toBeTruthy();
    });
    return rendered;
}

function expectSubmitBusy(button: HTMLButtonElement, busy: boolean): void {
    expect(button.disabled).toBe(busy);
    expect(button.getAttribute('aria-busy')).toBe(String(busy));
}

describe('PostHistoryDialog 日付指定移動のエッジケース', () => {
    beforeEach(() => {
        resetPostHistoryDialogHarness();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        cleanupPostHistoryDialogHarness();
    });

    describe('日付境界とタイムゾーン', () => {
        it.each([
            ['通常の日', '2024-01-15'],
            ['うるう日', '2024-02-29'],
            ['30 日で終わる月末', '2024-04-30'],
            ['年末', '2024-12-31'],
            // 夏時間のある TZ (例: America/New_York) では 1 日が 23 / 25 時間になる日
            ['米国の夏時間開始日', '2024-03-10'],
            ['米国の夏時間終了日', '2024-11-03'],
        ])('%s (%s) はローカル時刻の翌日 0:00 の 1 秒前を目標にする', async (_label, date) => {
            answerDateChunkWithTarget();
            const { view } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue(date);
            await fireEvent.click(getJumpDateSubmitButton());

            await waitFor(() => {
                expect(screen.getByText('日付移動テストの移動先投稿')).toBeTruthy();
            });
            expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalledWith(
                expect.objectContaining({ pubkeyHex: PUBKEY_HEX }),
            );
            expectLocalDayEnd(getRequestedCreatedAt(), date);

            view.unmount();
        });

        it('100 年未満の年 (0050-06-15) も 1900 年代に読み替えず、その年の日末を目標にする', async () => {
            answerDateChunkWithTarget();
            const { view } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue('0050-06-15');
            await fireEvent.click(getJumpDateSubmitButton());

            await waitFor(() => {
                expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalled();
            });
            expectLocalDayEnd(getRequestedCreatedAt(), '0050-06-15');

            view.unmount();
        });
    });

    describe('読み込み中の連打・競合', () => {
        it('送信ボタンを続けて押しても日付の読み込みは 1 回だけ', async () => {
            const chunk = createDeferred<PostRecord[]>();
            repositoryMock.getVisibleChunkFromCreatedAt.mockReturnValue(chunk.promise);
            const { view } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue('2024-01-01');
            const button = getJumpDateSubmitButton();
            const first = fireEvent.click(button);
            const second = fireEvent.click(button);
            await Promise.all([first, second]);
            await fireEvent.click(button);

            await waitFor(() => {
                expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalledTimes(1);
                expectSubmitBusy(button, true);
            });

            chunk.resolve([createTarget()]);
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの移動先投稿')).toBeTruthy();
            });
            expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalledTimes(1);

            view.unmount();
        });

        it('読み込み中にパネルを閉じて開き直してもローディングが続き、完了すると移動してパネルを閉じる', async () => {
            const chunk = createDeferred<PostRecord[]>();
            repositoryMock.getVisibleChunkFromCreatedAt.mockReturnValue(chunk.promise);
            const { view } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue('2024-01-01');
            await fireEvent.click(getJumpDateSubmitButton());
            await waitFor(() => expectSubmitBusy(getJumpDateSubmitButton(), true));

            const closeButton = document.querySelector<HTMLButtonElement>('.post-history-utility-close-button');
            expect(closeButton).toBeTruthy();
            await fireEvent.click(closeButton!);
            await waitFor(() => {
                expect(document.querySelector('.post-history-utility-submit-button')).toBeNull();
            });

            await openJumpDatePanel();
            await waitFor(() => expectSubmitBusy(getJumpDateSubmitButton(), true));

            chunk.resolve([createTarget()]);
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの移動先投稿')).toBeTruthy();
                expect(document.querySelector('.post-history-utility-submit-button')).toBeNull();
            });
            expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalledTimes(1);

            view.unmount();
        });

        // Closing the dialog destroys the tab content, so this covers the reopened session
        // rather than the stale-result guard; the next test covers the guard in one instance.
        it('読み込み中にダイアログを閉じて開き直すと操作でき、開き直した一覧は遅れて届いた結果の影響を受けない', async () => {
            const staleChunk = createDeferred<PostRecord[]>();
            repositoryMock.getVisibleChunkFromCreatedAt.mockReturnValueOnce(staleChunk.promise);
            const { view, props } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue('2024-01-01');
            await fireEvent.click(getJumpDateSubmitButton());
            await waitFor(() => expectSubmitBusy(getJumpDateSubmitButton(), true));

            await view.rerender({ ...props, show: false });
            await view.rerender({ ...props, show: true });
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの最新投稿')).toBeTruthy();
            });

            await openJumpDatePanel();
            await waitFor(() => expectSubmitBusy(getJumpDateSubmitButton(), false));

            const staleTarget = createTarget();
            // Let the reopened listing finish its own loads before taking the baseline.
            await flushPendingWork();
            const countCallsBeforeResolve = repositoryMock.countForPubkey.mock.calls.length;
            staleChunk.resolve([staleTarget]);
            await staleChunk.promise;
            await flushPendingWork();

            // Applying the result would list it, refresh the count, and page around it.
            expect(screen.queryByText('日付移動テストの移動先投稿')).toBeNull();
            expect(screen.getByText('日付移動テストの最新投稿')).toBeTruthy();
            expect(repositoryMock.countForPubkey).toHaveBeenCalledTimes(countCallsBeforeResolve);
            for (const pager of [repositoryMock.getNewerVisibleChunk, repositoryMock.getOlderVisibleChunk]) {
                expect(pager.mock.calls.some(([options]) =>
                    (options as { cursor?: { eventId?: string } }).cursor?.eventId === staleTarget.eventId,
                )).toBe(false);
            }
            expectSubmitBusy(getJumpDateSubmitButton(), false);

            view.unmount();
        });

        it('日付の読み込み中に自分の投稿が保存されて最新へ戻ったら、遅れて届いた日付の結果は反映しない', async () => {
            const staleChunk = createDeferred<PostRecord[]>();
            repositoryMock.getVisibleChunkFromCreatedAt.mockReturnValueOnce(staleChunk.promise);
            const newest = createNewest();
            const ownPost = createRecord({
                eventId: 'jump-date-own-new-post',
                content: '日付移動テストの自分の新しい投稿',
                createdAt: newest.createdAt + 60,
                postedAt: newest.postedAt + 60_000,
            });
            const { view, props } = await renderWithNewest(newest);

            await openJumpDatePanel();
            await setJumpDateValue('2024-01-01');
            await fireEvent.click(getJumpDateSubmitButton());
            await waitFor(() => expectSubmitBusy(getJumpDateSubmitButton(), true));

            repositoryMock.getLatestVisibleChunk.mockResolvedValue([ownPost, newest]);
            await view.rerender({
                ...props,
                authoredSelfPostSave: { revision: 1, eventIds: [ownPost.eventId] },
            });
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの自分の新しい投稿')).toBeTruthy();
            });

            staleChunk.resolve([createTarget()]);
            // The submit button frees up only once the superseded jump has returned.
            await waitFor(() => expectSubmitBusy(getJumpDateSubmitButton(), false));
            await flushPendingWork();

            expect(screen.queryByText('日付移動テストの移動先投稿')).toBeNull();
            expect(screen.getByText('日付移動テストの自分の新しい投稿')).toBeTruthy();
            expect(screen.getByText('日付移動テストの最新投稿')).toBeTruthy();

            view.unmount();
        });

        it.each([
            { name: '保存した投稿だけなら表示する', withOtherNewer: false },
            { name: 'ほかにも新しい投稿があれば表示位置を保つ', withOtherNewer: true },
        ])('保存の通知より先に新しい投稿の存在が分かったとき、$name', async ({ withOtherNewer }) => {
            const newest = createNewest();
            const createNewer = (eventId: string, content: string, offset: number) => createRecord({
                eventId,
                content,
                createdAt: newest.createdAt + offset,
                postedAt: newest.postedAt + offset * 1000,
            });
            const other = createNewer('newer-other', '別の新しい投稿', 30);
            const ownPost = createNewer('newer-own', '保存した自分の投稿', 60);
            const newer = withOtherNewer ? [other, ownPost] : [ownPost];
            repositoryMock.countForPubkey.mockResolvedValue(2);
            repositoryMock.getLatestVisibleChunk.mockResolvedValue([newest]);
            // The availability read sees the saved row before the save signal arrives.
            repositoryMock.getNewerVisibleChunk.mockResolvedValue(newer);
            repositoryMock.getOlderVisibleChunk.mockResolvedValue([]);
            const { view, props } = renderDialog();
            await screen.findByRole('button', { name: '最新へ戻る' });
            await flushPendingWork();

            repositoryMock.getLatestVisibleChunk.mockResolvedValue([...newer].reverse().concat(newest));
            await view.rerender({
                ...props,
                authoredSelfPostSave: { revision: 1, eventIds: [ownPost.eventId] },
            });
            await flushPendingWork();

            expect(screen.queryByText('保存した自分の投稿') !== null).toBe(!withOtherNewer);

            view.unmount();
        });

        it('検索中に日付パネルへ切り替えると検索を解除し、移動後は移動先の投稿を表示する', async () => {
            const searchHit = createRecord({
                eventId: 'jump-date-search-hit',
                content: '日付移動テストの検索結果',
                createdAt: 1_720_000_000,
                postedAt: 1_720_000_000_000,
            });
            localSearchServiceMock.searchLocalPosts.mockResolvedValue({
                items: [searchHit],
                total: 1,
                hasNext: false,
            });
            repositoryMock.getVisibleChunkFromCreatedAt.mockResolvedValue([createTarget()]);
            const { view } = await renderWithNewest();

            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'alpha' } });
            await waitForSearchDebounce();
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの検索結果')).toBeTruthy();
            });

            await openJumpDatePanel();
            await waitFor(() => {
                expect(screen.queryByRole('searchbox')).toBeNull();
                expect(screen.queryByText('日付移動テストの検索結果')).toBeNull();
                expect(screen.getByText('日付移動テストの最新投稿')).toBeTruthy();
            });

            await setJumpDateValue('2024-01-01');
            await fireEvent.click(getJumpDateSubmitButton());
            await waitFor(() => {
                expect(document.querySelector('.post-history-utility-submit-button')).toBeNull();
            });

            await waitFor(() => {
                expect(screen.getByText('日付移動テストの移動先投稿')).toBeTruthy();
                expect(screen.queryByText('日付移動テストの検索結果')).toBeNull();
            });

            view.unmount();
        });

        it('検索パネルを開かずに検索状態が復元されていても、日付パネルを開くと検索を解除して移動できる', async () => {
            const searchHit = createRecord({
                eventId: 'jump-date-restored-search-hit',
                content: '日付移動テストの復元された検索結果',
                createdAt: 1_720_000_000,
                postedAt: 1_720_000_000_000,
            });
            localSearchServiceMock.searchLocalPosts.mockResolvedValue({
                items: [searchHit],
                total: 1,
                hasNext: false,
            });
            repositoryMock.getVisibleChunkFromCreatedAt.mockResolvedValue([createTarget()]);
            const { view: firstView, props } = await renderWithNewest();

            const searchInput = await openSearchBar();
            await fireEvent.input(searchInput, { target: { value: 'alpha' } });
            await waitForSearchDebounce();
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの復元された検索結果')).toBeTruthy();
            });
            // Unmounting without closing keeps the persisted search, which the next mount restores.
            firstView.unmount();

            const secondView = render(PostHistoryDialog, { props });
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの復元された検索結果')).toBeTruthy();
            });
            expect(screen.queryByRole('searchbox')).toBeNull();

            await openJumpDatePanel();
            await waitFor(() => {
                expect(screen.queryByText('日付移動テストの復元された検索結果')).toBeNull();
                expect(screen.getByText('日付移動テストの最新投稿')).toBeTruthy();
            });

            await setJumpDateValue('2024-01-01');
            await fireEvent.click(getJumpDateSubmitButton());
            await waitFor(() => {
                expect(screen.getByText('日付移動テストの移動先投稿')).toBeTruthy();
                expect(screen.queryByText('日付移動テストの復元された検索結果')).toBeNull();
            });

            secondView.unmount();
        });
    });
});
