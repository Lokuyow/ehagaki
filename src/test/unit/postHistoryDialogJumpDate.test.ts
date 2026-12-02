import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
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

/** End of the selected local day, in seconds: the next local midnight minus one second. */
function expectedLocalDayEnd(date: string): number {
    const [year, month, day] = date.split('-').map(Number);
    const nextMidnight = new Date(0);
    nextMidnight.setFullYear(year, month - 1, day + 1);
    nextMidnight.setHours(0, 0, 0, 0);
    return nextMidnight.getTime() / 1000 - 1;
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
            const expected = expectedLocalDayEnd(date);
            repositoryMock.getVisibleChunkFromCreatedAt.mockResolvedValue([createTarget(expected)]);
            const { view } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue(date);
            await fireEvent.click(getJumpDateSubmitButton());

            await waitFor(() => {
                expect(screen.getByText('日付移動テストの移動先投稿')).toBeTruthy();
            });
            expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalledWith(
                expect.objectContaining({ pubkeyHex: PUBKEY_HEX, createdAt: expected }),
            );

            view.unmount();
        });

        it('100 年未満の年 (0050-06-15) も 1900 年代に読み替えず、その年の日末を目標にする', async () => {
            const expected = expectedLocalDayEnd('0050-06-15');
            repositoryMock.getVisibleChunkFromCreatedAt.mockResolvedValue([createTarget(expected)]);
            const { view } = await renderWithNewest();

            await openJumpDatePanel();
            await setJumpDateValue('0050-06-15');
            await fireEvent.click(getJumpDateSubmitButton());

            await waitFor(() => {
                expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalled();
            });
            expect(repositoryMock.getVisibleChunkFromCreatedAt).toHaveBeenCalledWith(
                expect.objectContaining({ createdAt: expected }),
            );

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

        it('読み込み中にダイアログを閉じて開き直すと操作でき、遅れて届いた結果は反映しない', async () => {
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

            staleChunk.resolve([createTarget()]);
            await staleChunk.promise;
            await new Promise((resolve) => setTimeout(resolve, 0));

            expect(screen.queryByText('日付移動テストの移動先投稿')).toBeNull();
            expect(screen.getByText('日付移動テストの最新投稿')).toBeTruthy();
            expectSubmitBusy(getJumpDateSubmitButton(), false);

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
