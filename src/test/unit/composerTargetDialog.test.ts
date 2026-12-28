import {
    fireEvent,
    render,
    screen,
    within,
    waitFor,
} from "@testing-library/svelte";
import { finalizeEvent, generateSecretKey, nip19 } from "nostr-tools";
import { createPostHistoryRelatedTargetResolver } from "../../lib/postHistoryRelatedTargetResolver.svelte";
import type { NostrEvent } from "../../lib/types";
import { SvelteMap } from "svelte/reactivity";
import { profileMetadataCache } from "../../lib/profileMetadataCache.svelte";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";
import { readable } from "svelte/store";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ComposerTargetDialog from "../../components/ComposerTargetDialog.svelte";
import type {
    ComposerResolvedTarget,
    ComposerTargetResolveResult,
} from "../../lib/composerTargetResolver";

const relatedReactionMock = vi.hoisted(() => ({
    records: [] as any[],
}));

vi.mock("../../lib/channelContextCoordinator", () => ({
    channelContextCoordinator: { resolveInternal: vi.fn((query) => {
        const snapshot = { context: { eventId: query.eventId, name: "Related channel" },
            cache: { resolutionQuality: "verified-metadata", name: "Related channel" } };
        return { cacheReady: Promise.resolve(snapshot), refresh: Promise.resolve({ snapshot }), release: vi.fn() };
    }) },
}));

vi.mock("../../lib/postHistoryChildInteractionsAdapter", () => ({
    postHistoryReactionRecordsAdapter: {
        getReactionRecordsForParents: vi.fn(async (eventIds: string[]) =>
            relatedReactionMock.records.filter((record) => eventIds.includes(record.parentEventId)),
        ),
        getReactionRecords: vi.fn(async (eventId: string) =>
            relatedReactionMock.records.filter((record) => record.parentEventId === eventId),
        ),
    },
}));

vi.mock("../../lib/postHistoryVisibleRangeChildInteractionRepairService", () => ({
    postHistoryVisibleRangeChildInteractionRepairService: {
        repairRelatedCardReactions: vi.fn(() => ({
            promise: Promise.resolve({ status: "partial", targetEventIds: [] }),
            cancel: vi.fn(),
        })),
    },
}));

vi.mock("../../lib/postHistoryReactionLifecycleTrigger", () => ({
    triggerPostHistoryReactionLifecycle: vi.fn(async () => ({
        status: "completed",
        deletedReactionEventIds: [],
    })),
}));

vi.mock("../../lib/postHistoryProfileSync", () => ({
    createPostHistoryProfileSyncCoordinator: () => ({
        subscribe: () => () => undefined,
        ensureProfile: () => null,
        reset: vi.fn(),
        dispose: vi.fn(),
    }),
}));

const translations: Record<string, string> = {
    "common.showActions": "アクションを表示",
    "composerTarget.title": "宛先を指定",
    "composerTarget.description": "Nostrイベントを指定します。",
    "composerTarget.inputLabel": "Nostrイベント",
    "composerTarget.placeholder": "note1... または nevent1...",
    "composerTarget.parsing": "入力を確認中...",
    "composerTarget.checking": "イベントを取得中...",
    "composerTarget.channelLoading": "チャンネルを確認中...",
    "composerTarget.profileLoading": "プロフィールを取得中...",
    "composerTarget.fetchFailed": "取得できませんでした。",
    "composerTarget.notFound": "見つかりませんでした。",
    "composerTarget.timeout": "タイムアウトしました。",
    "composerTarget.reply": "返信する",
    "composerTarget.quote": "引用する",
    "composerTarget.post": "投稿する",
    "composerTarget.unsupportedKind": "このkindには対応していません。",
    "composerTarget.unsupportedFormat": "この形式にはまだ対応していません。",
    "composerTarget.invalidFormat": "有効なnoteまたはneventを入力してください。",
    "composerTarget.secretKey": "秘密鍵は入力できません。",
    "composerTarget.mismatch": "ヒントとイベントが一致しません。",
    "composerTarget.clearInput": "入力内容を消去",
    "composerTarget.openMenu": "宛先指定メニューを開く",
    "composerTarget.copyLink": "リンクをコピー",
    "composerTarget.shareLink": "リンクを共有",
    "composerTarget.shareFailed": "共有に失敗しました",
    "common.copySuccess": "コピーしました",
    "postHistory.copyFailed": "コピーに失敗しました",
    "composerTarget.deleted": "このイベントは削除済みです。",
    "composerTarget.channelUnavailable": "チャンネルを確認できませんでした。",
    "composerTarget.preview": "イベントのプレビュー",
    "composerTarget.creator": "作成者",
    "replyQuote.reply_label": "リプライ",
    "replyQuote.quote_label": "引用",
    "postHistory.expand": "もっと見る",
    "postHistory.collapse": "折りたたむ",
    "postHistory.contextRetry": "再試行",
    "postHistory.rawJson": "イベントJSONを表示",
    "postHistory.rawJsonTitle": "イベントJSON",
    "postHistory.rawJsonDescription": "投稿イベントのイベントJSONを表示します。",
    "postHistory.showReactionsWithCount": "リアクション 2件を表示",
    "postHistory.hideReactions": "リアクションを隠す",
    "postHistory.broadcast": "ブロードキャスト",
    "postHistory.broadcastSent": "ブロードキャストしました",
    "postHistory.broadcastPartial": "一部のリレーへブロードキャストしました",
    "postHistory.broadcastFailed": "ブロードキャストに失敗しました",
    "postHistory.delete": "削除",
    "postHistory.deleteRequestTitle": "削除リクエストを送信",
    "postHistory.deleteRequestDescription": "この投稿の削除リクエストをリレーへ送信します。",
    "postHistory.deleteRequestWarning": "削除はリレーへのリクエストであり、完全な削除は保証されません。",
    "postHistory.deleteConfirm": "送信",
    "postHistory.deleteCancel": "キャンセル",
    "postHistory.deleteSending": "送信中",
    "postHistory.deleteFailed": "削除リクエストの送信に失敗しました",
    "global.close": "閉じる",
};

const customEmojiMock = vi.hoisted(() => ({
    preloadCustomEmojiImageWithMeta: vi.fn(),
}));

vi.mock("svelte-i18n", () => ({
    _: readable((key: string) => translations[key] ?? key),
    locale: readable("ja-JP"),
}));

const postActionMocks = vi.hoisted(() => ({
    broadcast: vi.fn(),
    requestDeletion: vi.fn(),
}));

vi.mock("../../lib/postBroadcastService", async () => {
    const actual = await vi.importActual<
        typeof import("../../lib/postBroadcastService")
    >("../../lib/postBroadcastService");
    return {
        ...actual,
        postBroadcastService: { broadcast: postActionMocks.broadcast },
    };
});

vi.mock("../../lib/postDeletionService", async () => {
    const actual = await vi.importActual<
        typeof import("../../lib/postDeletionService")
    >("../../lib/postDeletionService");
    return {
        ...actual,
        postDeletionService: {
            requestDeletion: postActionMocks.requestDeletion,
        },
    };
});

const deletionCheckMock = vi.hoisted(() => ({ check: vi.fn() }));

vi.mock("../../lib/composerTargetDeletionCheck", () => ({
    isLocallyDeletedEvent: vi.fn(async () => false),
    createComposerTargetDeletionChecker: () => ({
        check: (params: unknown) => deletionCheckMock.check(params)
            ?? { promise: Promise.resolve(false), cancel: () => undefined },
    }),
}));

vi.mock("../../lib/customEmoji", async () => {
    const actual = await vi.importActual<typeof import("../../lib/customEmoji")>(
        "../../lib/customEmoji",
    );
    return {
        ...actual,
        preloadCustomEmojiImageWithMeta:
            customEmojiMock.preloadCustomEmojiImageWithMeta,
    };
});

function createMediaOnlyPrefix(length = 2_000): string[] {
    const mediaUrls = Array.from(
        { length: 10 },
        (_, index) => `https://example.com/leading-${index}-${"media".repeat(4)}.jpg`,
    );
    const finalPrefix = "https://example.com/final-";
    const finalSuffix = ".jpg";
    const usedLength = mediaUrls.join("\n").length + 1;
    const fillLength = length - usedLength - finalPrefix.length - finalSuffix.length;
    mediaUrls.push(`${finalPrefix}${"x".repeat(fillLength)}${finalSuffix}`);
    return mediaUrls;
}

function resolvedTarget(
    kind: number,
    channelName: string | null = "General",
    content = "Preview body",
    tags: string[][] = [],
): ComposerResolvedTarget {
    const channel = kind === 40 || kind === 42;
    return {
        event: {
            id: "1".repeat(64),
            pubkey: "2".repeat(64),
            created_at: 1,
            kind,
            tags,
            content: kind === 40
                ? JSON.stringify({ name: "General", about: "Channel" })
                : content,
            sig: "3".repeat(128),
        },
        relayHints: ["wss://read.example.com/"],
        authorProfile: null,
        channelContext: channel
            ? {
                eventId: "4".repeat(64),
                relayHints: ["wss://verified.example.com/"],
                channelRelays: ["wss://verified.example.com/"],
                name: channelName,
                about: "Channel",
                picture: null,
            }
            : null,
        channelCreatorPubkey: channel ? "7".repeat(64) : null,
        channelCreatorProfile: null,
        channelPictureCacheEligible: channel,
        channelQuery: channel
            ? {
                eventId: "4".repeat(64),
                relayHints: ["wss://verified.example.com/"],
            }
            : null,
    };
}

function createResolver(result: ComposerTargetResolveResult) {
    return {
        resolve: vi.fn(() => ({
            promise: Promise.resolve(result),
            cancel: vi.fn(),
        })),
    };
}

function signInteraction(kind: number, content: string, tags: string[][] = []): NostrEvent {
    return finalizeEvent({ kind, content, tags, created_at: 100 }, generateSecretKey());
}

function renderRelatedTarget(outer: NostrEvent, related: NostrEvent | null, props: Record<string, unknown> = {}) {
    const target = { ...resolvedTarget(outer.kind), event: outer,
        authorProfile: { name: "Outer author", displayName: "", picture: "", npub: "", nprofile: "" } };
    const fetchEventById = vi.fn(() => ({ promise: Promise.resolve({ event: related, relayUrl: "wss://related.example/" }), cancel: vi.fn() }));
    const runtime = {} as never;
    const relatedResolver = createPostHistoryRelatedTargetResolver({ requireFullVerification: true,
        getShow: () => true, getRxNostr: () => runtime, getRelayConfig: () => null,
        postHistoryRepositoryImpl: { getByEventId: vi.fn(async () => null) },
        contextFetchService: { fetchEventById },
        deletionRequestsRepositoryImpl: { getDeletedTargets: vi.fn(async () => new Map()), upsertValidDeletionRequests: vi.fn() },
        deletionFetchService: { fetchDeletionRequests: vi.fn(() => ({ promise: Promise.resolve({ status: "success" as const,
            events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() })) },
        profileSyncCoordinator: { ensureProfile: () => ({ name: "Related author", displayName: "", picture: "", npub: "", nprofile: "" }),
            subscribe: () => () => undefined, reset: vi.fn(), dispose: vi.fn() },
    });
    const onApply = vi.fn(() => true);
    const onClose = vi.fn();
    const rendered = render(ComposerTargetDialog, { show: true, onClose, onApply,
        rxNostr: {} as never, resolver: createResolver({ status: "resolved", target }), relatedResolver, ...props });
    return { ...rendered, fetchEventById, onApply, onClose, relatedResolver };
}

async function enterNote(): Promise<void> {
    await fireEvent.input(
        screen.getByLabelText("Nostrイベント"),
        { target: { value: nip19.noteEncode("1".repeat(64)) } },
    );
    await vi.advanceTimersByTimeAsync(250);
    await vi.runAllTicks();
}

async function enterNoteFor(eventId: string): Promise<void> {
    await fireEvent.input(
        screen.getByLabelText("Nostrイベント"),
        { target: { value: nip19.noteEncode(eventId) } },
    );
    await vi.advanceTimersByTimeAsync(250);
    await vi.runAllTicks();
}

function makeReactionRecord(
    targetEventId: string,
    eventId: string,
    pubkey: string,
    content: string,
    tags: string[][] = [],
) {
    return {
        id: eventId,
        eventId,
        parentEventId: targetEventId,
        authorPubkey: pubkey,
        kind: 7,
        content,
        tags: [["e", targetEventId], ...tags],
        createdAt: 2,
        relayUrls: [],
        discoveredAs: ["reaction"],
        rawEvent: null,
        fetchedAt: 2,
        updatedAt: 2,
        schemaVersion: 1,
    };
}

/** Opens the dialog target's own menu: its outer footer sits before related cards. */
async function openActionMenu(): Promise<void> {
    const outerTrigger =
        document.querySelector<HTMLElement>(
            ".composer-target-reaction-preview > .post-preview-footer-container .post-preview-footer-right .post-history-menu-trigger",
        )
        ?? document.querySelector<HTMLElement>(
            ".post-history-repost > .post-preview-footer-container .post-preview-footer-right .post-history-menu-trigger",
        )
        ?? screen.getAllByRole("button", { name: "アクションを表示" })[0];
    await fireEvent.click(outerTrigger);
    await vi.runAllTicks();
}

describe("ComposerTargetDialog", () => {
    it.each(['resolved', 'missing', 'invalid'] as const)('applies actions to kind 7 itself with a %s related target', async status => {
        const related = signInteraction(1, 'Original post');
        const outer = signInteraction(7, '+', status === 'invalid' ? [['e', 'invalid']]
            : [['e', related.id], ['p', related.pubkey], ['k', '1']]);
        const { onApply, onClose } = renderRelatedTarget(outer, status === 'resolved' ? related : null);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const outerFooter = document.querySelector('.composer-target-reaction-preview > .post-preview-footer-container') as HTMLElement;
        for (const [action, label] of [['reply', 'リプライ'], ['quote', '引用'], ['reaction', 'reaction.action']] as const) {
            onApply.mockReturnValueOnce(false);
            await fireEvent.click(within(outerFooter).getByRole('button', { name: label }));
            expect(onApply).toHaveBeenLastCalledWith(action, expect.objectContaining({
                kind: 7, eventId: outer.id, authorPubkey: outer.pubkey, event: outer, channelQuery: null,
            }));
            expect(onClose).not.toHaveBeenCalled();
        }
        await fireEvent.click(within(outerFooter).getByRole('button', { name: 'リプライ' }));
        expect(onClose).toHaveBeenCalledOnce();
    });

    it('offers the common action bar on a kind 6 Repost and the post it reposts', async () => {
        const related = signInteraction(1, 'Reposted note');
        const outer = signInteraction(6, '', [['e', related.id, 'wss://related.example/'], ['p', related.pubkey]]);
        const { onApply, rerender } = renderRelatedTarget(outer, related);
        const onRepostPost = vi.fn(async () => ({ success: true }));
        await rerender({ onRepostPost });
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const preview = document.querySelector('.post-history-repost') as HTMLElement;
        const card = preview.querySelector('.post-history-related-card') as HTMLElement;
        const outerFooter = preview.querySelector(':scope > .post-preview-footer-container') as HTMLElement;
        expect(
            outerFooter.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        for (const [action, label] of [['reply', 'リプライ'], ['quote', '引用'], ['reaction', 'reaction.action']] as const) {
            onApply.mockReturnValueOnce(false);
            await fireEvent.click(within(outerFooter).getByRole('button', { name: label }));
            expect(onApply).toHaveBeenLastCalledWith(action, expect.objectContaining({ kind: 6, eventId: outer.id, event: outer }));
            onApply.mockReturnValueOnce(false);
            await fireEvent.click(within(card).getByRole('button', { name: label }));
            expect(onApply).toHaveBeenLastCalledWith(action, expect.objectContaining({ kind: 1, eventId: related.id }));
        }
        await fireEvent.click(within(card).getByRole('button', { name: 'アクションを表示' }));
        expect(screen.getByRole('menuitem', { name: 'ブロードキャスト' })).toBeTruthy();
        await fireEvent.click(screen.getByRole('menuitem', { name: 'repost.action' }));
        expect(onRepostPost).toHaveBeenLastCalledWith(expect.objectContaining({ eventId: related.id, kind: 1 }), expect.any(Function));
        await vi.advanceTimersByTimeAsync(500);
        expect(screen.queryByRole('menuitem', { name: 'repost.action' })).toBeNull();
        await openActionMenu();
        await fireEvent.click(screen.getByRole('menuitem', { name: 'repost.action' }));
        expect(onRepostPost).toHaveBeenLastCalledWith(expect.objectContaining({ eventId: outer.id, kind: 6, rawEvent: outer }), expect.any(Function));
    });

    it.each([true, false])('reposts kind 7 and only offers deletion to its author (owner: %s)', async owner => {
        const outer = signInteraction(7, '+', [['e', 'invalid']]);
        const { rerender, onClose } = renderRelatedTarget(outer, null);
        const onRepostPost = vi.fn(async () => ({ success: true }));
        await rerender({ pubkeyHex: owner ? outer.pubkey : 'a'.repeat(64), onRepostPost });
        await enterNoteFor(outer.id);
        await openActionMenu();
        expect(!!screen.queryByRole('menuitem', { name: '削除' })).toBe(owner);
        await fireEvent.click(screen.getByRole('menuitem', { name: 'repost.action' }));
        expect(onRepostPost).toHaveBeenCalledWith(expect.objectContaining({
            eventId: outer.id, kind: 7, pubkeyHex: outer.pubkey, rawEvent: outer,
        }), expect.any(Function));
        if (owner) {
            await openActionMenu();
            await fireEvent.click(screen.getByRole('menuitem', { name: '削除' }));
            postActionMocks.requestDeletion.mockResolvedValueOnce({ success: true });
            await fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: '送信' }));
            expect(postActionMocks.requestDeletion).toHaveBeenCalledWith(expect.objectContaining({
                post: expect.objectContaining({ kind: 7, eventId: outer.id, rawEvent: outer }),
            }));
            expect(onClose).toHaveBeenCalledOnce();
        }
    });

    it.each(["", "+", "👍 extra text", "通常のリアクション"])("renders Reaction %s in a compact label above the channel target", async content => {
        const related = signInteraction(42, "Related reaction channel body", [["e", "a".repeat(64), "", "root"]]);
        const outer = signInteraction(7, content, [["e", related.id, "", related.pubkey], ["p", related.pubkey]]);
        const { onApply } = renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const preview = document.querySelector(".composer-target-reaction-preview") as HTMLElement;
        const label = preview.querySelector(".composer-target-reaction-label") as HTMLElement;
        const card = preview.querySelector(".post-history-related-card")!;
        expect(preview.getAttribute("data-reaction-event-id")).toBe(outer.id);
        if (content === "" || content === "+") {
            expect(label.querySelector(".favorite-icon.svg-icon")?.getAttribute("aria-label")).toBe("composerTarget.reaction");
        } else {
            expect(label.querySelector(".favorite-icon")).toBeNull();
            expect(label.querySelector(".composer-target-reaction-content")?.textContent).toBe(content === "通常のリアクション" ? "通" : "👍");
        }
        const outerFooter = preview.querySelector(":scope > .post-preview-footer-container") as HTMLElement;
        expect(
            outerFooter.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(preview.querySelector(".composer-target-reaction-label")?.closest(".post-preview-footer-container")).toBe(outerFooter);
        expect(within(outerFooter.querySelector(".post-preview-footer .post-preview-footer-right") as HTMLElement)
            .getByRole("button", { name: "アクションを表示" })).toBeTruthy();
        expect(preview.querySelector(".related-channel-row")?.textContent).toContain("Related channel");
        expect(card.textContent).toContain("Related author");
        expect(card.textContent).toContain("Related reaction channel body");
        expect(card.querySelector(".post-preview-date")?.textContent).toBeTruthy();
        expect(document.querySelector(".target-preview, .composer-target-related-preview, .related-kind")).toBeNull();
        expect(preview.querySelector("h3")).toBeNull();
        expect(preview.querySelector(".composer-target-reaction-title")?.firstElementChild?.textContent).toContain("Outer author");
        expect(preview.querySelector(".interaction-author .composer-target-avatar")).toBeTruthy();
        expect(preview.textContent).not.toContain("kind 7");
        expect(preview.textContent).not.toContain("kind 42");
        expect(within(preview).getAllByRole('button', { name: 'reaction.action' })).toHaveLength(2);
        expect(onApply).not.toHaveBeenCalled();
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "イベントJSONを表示" }));
        const raw = screen.getByRole("dialog", { name: "イベントJSON" });
        expect(raw.textContent).toContain(outer.id);
        expect(raw.textContent).toContain(outer.pubkey);
    });
    it("renders Reposts with the shared history label, channel row and source card", async () => {
        const related = signInteraction(42, "Related channel body", [["e", "a".repeat(64), "", "root"]]);
        const outer = signInteraction(16, JSON.stringify(related), [["e", related.id], ["p", related.pubkey], ["k", "42"]]);
        const { onApply } = renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const preview = document.querySelector(".post-history-repost") as HTMLElement;
        expect(preview.getAttribute("data-repost-event-id")).toBe(outer.id);
        const repostLabel = preview.querySelector(".post-history-repost-label") as HTMLElement;
        expect(repostLabel.querySelector(".post-history-repost-icon")?.getAttribute("aria-label")).toBe("repost.entry");
        expect(repostLabel.textContent?.trim()).toBe("Outer author");
        const outerFooter = preview.querySelector(":scope > .post-preview-footer-container") as HTMLElement;
        expect(repostLabel.closest(".post-preview-footer-container")).toBe(outerFooter);
        expect(within(outerFooter.querySelector(".post-preview-footer .post-preview-footer-right") as HTMLElement)
            .getByRole("button", { name: "アクションを表示" })).toBeTruthy();
        expect(preview.querySelector(".repost-channel-row")?.textContent).toContain("Related channel");
        const card = preview.querySelector(".post-history-related-card")!;
        expect(
            outerFooter.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(card.textContent).toContain("Related author");
        expect(card.textContent).toContain("Related channel body");
        expect(card.querySelector(".post-preview-date")?.textContent).toBeTruthy();
        expect(document.querySelector(".target-preview, .composer-target-related-preview, .related-kind")).toBeNull();
        expect(preview.querySelector(".post-history-repost-title")?.firstElementChild?.textContent).toContain("Outer author");
        expect(preview.querySelector(".interaction-author .composer-target-avatar")).toBeTruthy();
        expect(preview.textContent).not.toContain("kind 16");
        expect(preview.textContent).not.toContain("kind 42");
        expect(within(preview).getAllByRole('button', { name: 'reaction.action' })).toHaveLength(2);
        expect(onApply).not.toHaveBeenCalled();
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "ブロードキャスト" }));
        expect(postActionMocks.broadcast).toHaveBeenCalledWith(expect.objectContaining({ post: expect.objectContaining({ eventId: outer.id }) }));
    });
    it("shows a retryable related error when cached resolution rejects", async () => {
        const related = signInteraction(1, "Recovered cached target");
        const outer = signInteraction(6, "", [["e", related.id]]);
        const { relatedResolver } = renderRelatedTarget(outer, related);
        const originalEnsure = relatedResolver.ensureTarget;
        relatedResolver.ensureTarget = vi.fn(async () => { throw new Error("fixture cache failure"); });
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.getByText("repost.targetMissing")).toBeTruthy();
        expect(screen.getByRole("button", { name: "アクションを表示" })).toBeTruthy();
        relatedResolver.ensureTarget = originalEnsure;
        await fireEvent.click(screen.getByRole("button", { name: "再試行" }));
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.getByText("Recovered cached target")).toBeTruthy();
    });
    it.each(["clear", "close", "destroy"])("cancels related loading on %s and ignores its late result", async operation => {
        const related = signInteraction(1, "Stale related body");
        const outer = signInteraction(7, "👍", [["e", related.id]]);
        const { fetchEventById, rerender, unmount, relatedResolver } = renderRelatedTarget(outer, null);
        let finish!: (value: { event: NostrEvent | null; relayUrl: string }) => void;
        const cancel = vi.fn();
        fetchEventById.mockReturnValue({ promise: new Promise(resolve => { finish = resolve; }), cancel });
        await enterNoteFor(outer.id);
        expect(screen.getByText("composerTarget.relatedLoading")).toBeTruthy();
        if (operation === "clear") await fireEvent.input(screen.getByLabelText("Nostrイベント"), { target: { value: "" } });
        else if (operation === "close") await rerender({ show: false });
        else unmount();
        await vi.advanceTimersByTimeAsync(0);
        expect(cancel).toHaveBeenCalledOnce();
        finish({ event: related, relayUrl: "wss://related.example/" });
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText("Stale related body")).toBeNull();
        expect(relatedResolver.getTargetSnapshot(related.id)?.status).not.toBe("resolved");
    });

    it("keeps the shortcode fallback when a main Reaction emoji fails to load", async () => {
        customEmojiMock.preloadCustomEmojiImageWithMeta.mockResolvedValue({ ready: false });
        const related = signInteraction(1, "Related body");
        const outer = signInteraction(7, ":party:", [["e", related.id], ["emoji", "party", "https://example.com/failing-party.png"]]);
        renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        await vi.advanceTimersByTimeAsync(1);
        expect(document.querySelector(".composer-target-reaction-label .favorite-icon")).toBeNull();
        expect(document.querySelector(".composer-target-reaction-label .composer-target-reaction-content")?.textContent).toBe(":party:");
        expect(document.querySelector('.composer-target-reaction-label img[src="https://example.com/failing-party.png"]')).toBeNull();
        expect(screen.getByText("Related body")).toBeTruthy();
    });

    it("shows a main Reaction's custom emoji instead of the heart label", async () => {
        customEmojiMock.preloadCustomEmojiImageWithMeta.mockResolvedValue({ ready: true, aspectRatio: 2 });
        const related = signInteraction(1, "Related body");
        const outer = signInteraction(7, ":party:", [["e", related.id], ["emoji", "party", "https://example.com/party.png"]]);
        renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        await vi.advanceTimersByTimeAsync(1);
        const slot = document.querySelector(".composer-target-reaction-label .composer-target-reaction-emoji-slot") as HTMLElement;
        expect(slot.getAttribute("aria-label")).toBe(":party:");
        expect(slot.querySelector('img[src="https://example.com/party.png"]')).toBeTruthy();
        expect(document.querySelector(".composer-target-reaction-label .favorite-icon")).toBeNull();
    });
    it("preserves the related post's CW gate and shared media/emoji rendering", async () => {
        const observe = vi.fn();
        let onIntersection: IntersectionObserverCallback | undefined;
        vi.stubGlobal("IntersectionObserver", class {
            constructor(callback: IntersectionObserverCallback) {
                onIntersection = callback;
            }
            observe = observe;
            disconnect = vi.fn();
        });
        const related = signInteraction(1, "CW related body https://example.com/related.jpg :party:",
            [["content-warning", "Related warning"], ["emoji", "party", "https://example.com/related-party.png"]]);
        const outer = signInteraction(6, "", [["e", related.id], ["p", related.pubkey]]);
        renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const card = document.querySelector(".post-history-repost .post-history-related-card")!;
        expect(card.textContent).toContain("Related warning");
        expect(card.textContent).not.toContain("CW related body");
        expect(card.querySelector('img[src="https://example.com/related.jpg"]')).toBeNull();
        expect(observe).not.toHaveBeenCalled();
        await fireEvent.click(within(card as HTMLElement).getByRole("button", { name: "postContent.showContentWarningBody" }));
        await vi.advanceTimersByTimeAsync(0);
        expect(card.textContent).toContain("CW related body");
        expect(observe).toHaveBeenCalledWith(card.querySelector(".post-history-image-cell"));
        expect(card.querySelector('img[src="https://example.com/related.jpg"]')).toBeNull();
        onIntersection?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
        await vi.advanceTimersByTimeAsync(0);
        // Emoji load results are applied together in a following task;
        // a zero-delay timer set during a fake-timer tick runs 1ms later.
        await vi.advanceTimersByTimeAsync(1);
        expect(card.querySelector('img[src="https://example.com/related.jpg"]')).toBeTruthy();
        expect(card.querySelector('img[src="https://example.com/related-party.png"]')).toBeTruthy();
    });
    it.each([[16, 6], [16, 16], [7, 6], [7, 16]])("%s -> %s hides nonempty embedded JSON and never fetches the next reference", async (outerKind, kind) => {
        const hidden = signInteraction(1, "hidden-json-body https://example.com/hidden.jpg :hidden:");
        const related = signInteraction(kind, JSON.stringify(hidden), [["e", hidden.id],
            ["emoji", "hidden", "https://example.com/hidden-emoji.png"]]);
        const outer = signInteraction(outerKind, outerKind === 7 ? "👍" : JSON.stringify(related),
            [["e", related.id], ["p", related.pubkey], ["k", String(kind)]]);
        const { fetchEventById, onApply } = renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const card = document.querySelector(outerKind === 7 ? ".composer-target-reaction-preview .post-history-related-card"
            : ".post-history-repost .post-history-related-card")!;
        expect(card.textContent).toContain(kind === 6 ? "repost.entry" : "composerTarget.genericRepost");
        expect(card.textContent).toContain("Related author");
        expect(outerKind === 7
            ? document.querySelector(".composer-target-reaction-preview")?.getAttribute("data-reaction-event-id")
            : document.querySelector(".post-history-repost")?.getAttribute("data-repost-event-id")).toBe(outer.id);
        expect(document.querySelector(".target-preview")).toBeNull();
        expect(card.textContent).not.toContain("hidden-json-body");
        expect(card.textContent).not.toContain(hidden.id);
        expect(card.querySelectorAll("a, .post-content-media, .post-history-related-content").length).toBe(0);
        expect(customEmojiMock.preloadCustomEmojiImageWithMeta).not.toHaveBeenCalled();
        expect(fetchEventById).toHaveBeenCalledOnce();
        expect(fetchEventById).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ eventId: related.id }));
        // The outer target and the related interaction share the common action bar.
        expect(screen.getAllByRole("button", { name: "リプライ" })).toHaveLength(2);
        expect(screen.getAllByRole("button", { name: "引用" })).toHaveLength(2);
        expect(onApply).not.toHaveBeenCalled();
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "イベントJSONを表示" }));
        const raw = screen.getByRole("dialog", { name: "イベントJSON" });
        expect(raw.textContent).toContain(outer.id);
        expect(raw.textContent).toContain(outer.pubkey);
    });

    it("7 -> 7 displays both reactions and only loads the directly referenced event", async () => {
        const next = signInteraction(1, "next-level-hidden");
        const related = signInteraction(7, "👀", [["e", next.id]]);
        const outer = signInteraction(7, "👍", [["e", related.id, "wss://target.example/", related.pubkey],
            ["p", related.pubkey], ["k", "7"]]);
        const { fetchEventById } = renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector(".composer-target-reaction-label .composer-target-reaction-content")?.textContent).toBe("👍");
        expect(document.querySelector(".composer-target-reaction-preview .post-history-related-card")!.textContent).toContain("👀");
        expect(fetchEventById).toHaveBeenCalledOnce();
        expect(screen.queryByText("next-level-hidden")).toBeNull();
    });

    it.each([7, 16, 9735])("kind %s の宛先がアンケートを指すとき、元のアンケートを表示して操作できる", async kind => {
        const poll = signInteraction(1068, "好きな色は？", [["option", "red", "赤"], ["option", "blue", "青"],
            ["polltype", "singlechoice"]]);
        const outer = kind === 9735
            ? signedZapReceipt({ recipient: poll.pubkey, targetEventId: poll.id, targetKind: 1068 })
            : signInteraction(kind, kind === 7 ? "+" : "", [["e", poll.id, "wss://related.example/"],
                ["p", poll.pubkey], ["k", "1068"]]);
        const { onApply } = renderRelatedTarget(outer, poll);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText("composerTarget.relatedUnsupported")).toBeNull();
        const card = document.querySelector(".post-history-related-card") as HTMLElement;
        expect(card.textContent).toContain("好きな色は？");
        expect(card.querySelector(".post-preview-poll")).toBeTruthy();
        for (const [action, label] of [["reply", "リプライ"], ["quote", "引用"], ["reaction", "reaction.action"]] as const) {
            onApply.mockReturnValueOnce(false);
            await fireEvent.click(within(card).getByRole("button", { name: label }));
            expect(onApply).toHaveBeenLastCalledWith(action, expect.objectContaining({ kind: 1068, eventId: poll.id }));
        }
    });

    it("アンケート（kind 1068）の宛先から Zap できる", async () => {
        const poll = signInteraction(1068, "好きな色は？", [["option", "red", "赤"], ["option", "blue", "青"]]);
        const { rerender } = renderRelatedTarget(poll, null);
        const onZapPost = vi.fn();
        await rerender({ onZapPost });
        await enterNoteFor(poll.id);
        await fireEvent.click(screen.getByRole("button", { name: "zap.action" }));
        expect(onZapPost).toHaveBeenCalledWith(expect.objectContaining({ eventId: poll.id, kind: 1068, rawEvent: poll }));
    });

    it("アンケート（kind 1068）の宛先からリポストできる", async () => {
        const poll = signInteraction(1068, "好きな色は？", [["option", "red", "赤"], ["option", "blue", "青"]]);
        const { rerender } = renderRelatedTarget(poll, null);
        const onRepostPost = vi.fn(async () => ({ success: true }));
        await rerender({ onRepostPost });
        await enterNoteFor(poll.id);
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "repost.action" }));
        expect(onRepostPost).toHaveBeenCalledWith(expect.objectContaining({
            eventId: poll.id, kind: 1068, rawEvent: poll,
        }), expect.any(Function));
    });

    it("Zap レシート（kind 9735）の宛先からリポストできる", async () => {
        const receipt = signedZapReceipt({ recipient: "a".repeat(64) });
        const { rerender } = renderRelatedTarget(receipt, null);
        const onRepostPost = vi.fn(async () => ({ success: true }));
        await rerender({ onRepostPost });
        await enterNoteFor(receipt.id);
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "repost.action" }));
        expect(onRepostPost).toHaveBeenCalledWith(expect.objectContaining({
            eventId: receipt.id, kind: 9735, rawEvent: receipt,
        }), expect.any(Function));
    });

    it("Zap レシートのリポストを宛先にすると、元の Zap レシートを表示する", async () => {
        const receipt = signedZapReceipt({ recipient: "a".repeat(64) });
        const outer = signInteraction(16, "", [["e", receipt.id, "wss://related.example/"], ["p", receipt.pubkey], ["k", "9735"]]);
        renderRelatedTarget(outer, receipt);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText("repost.targetUnsupported")).toBeNull();
        expect(document.querySelector(".post-history-repost .post-history-related-card")).toBeTruthy();
    });

    it("メニューから nevent のコピーと外部クライアントでの表示ができる", async () => {
        const writeText = vi.fn(async () => undefined);
        vi.stubGlobal("navigator", Object.assign(Object.create(navigator), { clipboard: { writeText } }));
        const open = vi.spyOn(window, "open").mockReturnValue(null);
        const post = signInteraction(1, "Menu target");
        renderRelatedTarget(post, null);
        await enterNoteFor(post.id);
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "postHistory.copyNevent" }));
        await vi.advanceTimersByTimeAsync(0);
        const copied = (writeText.mock.calls as unknown as string[][])[0]![0]!.replace(/^nostr:/, "");
        expect(nip19.decode(copied)).toMatchObject({ type: "nevent", data: { id: post.id } });
        expect(screen.getByText("postHistory.copied")).toBeTruthy();
        await vi.advanceTimersByTimeAsync(500);
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: /postHistory\.openInExternalClient/ }));
        expect(open).toHaveBeenCalledWith(expect.stringContaining("nevent1"), "_blank", "noopener,noreferrer");
        open.mockRestore();
    });

    it("リポスト元のメニューからブロードキャストと削除ができ、削除してもダイアログは閉じない", async () => {
        const related = signInteraction(1, "Own reposted note");
        const outer = signInteraction(6, "", [["e", related.id, "wss://related.example/"], ["p", related.pubkey]]);
        const { rerender, onClose, relatedResolver } = renderRelatedTarget(outer, related);
        const retryTarget = vi.spyOn(relatedResolver, "retryTarget");
        await rerender({ pubkeyHex: related.pubkey });
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const openRelatedMenu = async () => {
            const card = document.querySelector(".post-history-related-card") as HTMLElement;
            await fireEvent.click(within(card).getByRole("button", { name: "アクションを表示" }));
        };
        postActionMocks.broadcast.mockResolvedValueOnce({ success: true });
        await openRelatedMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "ブロードキャスト" }));
        await vi.advanceTimersByTimeAsync(500);
        expect(postActionMocks.broadcast).toHaveBeenLastCalledWith(expect.objectContaining({ post: expect.objectContaining({ eventId: related.id }) }));
        expect(screen.getByText("ブロードキャストしました")).toBeTruthy();

        await openRelatedMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "削除" }));
        postActionMocks.requestDeletion.mockResolvedValueOnce({ success: true });
        await fireEvent.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "送信" }));
        await vi.advanceTimersByTimeAsync(0);
        expect(postActionMocks.requestDeletion).toHaveBeenLastCalledWith(expect.objectContaining({ post: expect.objectContaining({ eventId: related.id }) }));
        expect(onClose).not.toHaveBeenCalled();
        expect(retryTarget).toHaveBeenCalledWith(expect.objectContaining({ targetEventId: related.id }));
    });

    it("送信中にリポスト元が削除済みになっても、リポスト自身のブロードキャストと削除を続けられる", async () => {
        const secretKey = generateSecretKey();
        const related = finalizeEvent({ kind: 1, content: "Own note", tags: [], created_at: 100 }, secretKey);
        const outer = finalizeEvent({ kind: 6, content: "", tags: [["e", related.id], ["p", related.pubkey]], created_at: 101 }, secretKey);
        const { rerender, relatedResolver } = renderRelatedTarget(outer, related);
        const ensureTarget = vi.spyOn(relatedResolver, "ensureTarget");
        await rerender({ pubkeyHex: related.pubkey });
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        const relatedMenuButton = () => within(document.querySelector(".post-history-related-card") as HTMLElement)
            .getByRole("button", { name: "アクションを表示" });
        let finishBroadcast!: (result: { success: boolean }) => void;
        let finishDeletion!: (result: { success: boolean }) => void;
        postActionMocks.broadcast.mockReturnValueOnce(new Promise(resolve => { finishBroadcast = resolve; }));
        postActionMocks.requestDeletion.mockReturnValueOnce(new Promise(resolve => { finishDeletion = resolve; }));
        await fireEvent.click(relatedMenuButton());
        await fireEvent.click(screen.getByRole("menuitem", { name: "ブロードキャスト" }));
        await vi.advanceTimersByTimeAsync(500);
        await fireEvent.click(relatedMenuButton());
        await fireEvent.click(screen.getByRole("menuitem", { name: "削除" }));
        await fireEvent.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "送信" }));

        // The related event's own deletion check finishes first and takes its card away.
        vi.spyOn(relatedResolver, "getTargetSnapshot").mockReturnValue({ status: "deleted", event: null, profile: null, relayHints: [] } as never);
        await relatedResolver.retryTarget(ensureTarget.mock.calls[0]![0]);
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector(".post-history-related-card")).toBeNull();
        finishBroadcast({ success: true });
        finishDeletion({ success: true });
        await vi.advanceTimersByTimeAsync(500);

        expect(screen.queryByRole("alertdialog")).toBeNull();
        await openActionMenu();
        expect(screen.getByRole("menuitem", { name: "ブロードキャスト" }).hasAttribute("data-disabled")).toBe(false);
        expect(screen.getByRole("menuitem", { name: "削除" }).hasAttribute("data-disabled")).toBe(false);
    });

    it.each(["not-found", "network"])("keeps the main reaction and menu on %s, and retries only the related fetch", async failure => {
        const related = signInteraction(1, "Recovered related body");
        const outer = signInteraction(7, "+", [["e", related.id]]);
        const { fetchEventById } = renderRelatedTarget(outer, null);
        if (failure === "network") fetchEventById.mockImplementation(() => ({
            promise: Promise.reject(new Error("fixture network failure")), cancel: vi.fn(),
        }));
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector(".composer-target-reaction-label .favorite-icon")).toBeTruthy();
        expect(screen.getByRole("button", { name: "アクションを表示" })).toBeTruthy();
        expect(screen.getByText("composerTarget.relatedMissing")).toBeTruthy();
        fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: related, relayUrl: "wss://related.example/" }), cancel: vi.fn() });
        await fireEvent.click(screen.getByRole("button", { name: "再試行" }));
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.getByText("Recovered related body")).toBeTruthy();
        expect(fetchEventById).toHaveBeenCalledTimes(2);
    });

    it("selects the last e despite an earlier reply marker", async () => {
        const related = signInteraction(1, "NIP-25 trailing target");
        const outer = signInteraction(7, "👍", [["e", "a".repeat(64), "", "reply"], ["e", related.id]]);
        const { fetchEventById } = renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.getByText("NIP-25 trailing target")).toBeTruthy();
        expect(fetchEventById).toHaveBeenCalledOnce();
        expect(fetchEventById).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ eventId: related.id }));
    });

    it.each([
        [["e", "a".repeat(64), "", "reply"], ["e", "invalid"]],
        [["e", "a".repeat(64), "", "b".repeat(64)], ["p", "c".repeat(64)]],
    ].map(tags => ({ tags })))("rejects invalid Reaction references without fetching or losing main content", async ({ tags }) => {
        const outer = signInteraction(7, "👍", tags);
        const { fetchEventById } = renderRelatedTarget(outer, null);
        await enterNoteFor(outer.id);
        expect(screen.getByText("composerTarget.relatedInvalid")).toBeTruthy();
        expect(document.querySelector(".composer-target-reaction-label .composer-target-reaction-content")?.textContent).toBe("👍");
        expect(fetchEventById).not.toHaveBeenCalled();
    });

    it("loads custom emoji through the existing renderer for both main and related Reaction", async () => {
        const related = signInteraction(7, ":party:", [["e", "a".repeat(64)], ["emoji", "party", "https://example.com/related-emoji.png"]]);
        const outer = signInteraction(7, ":party:", [["e", related.id], ["emoji", "party", "https://example.com/main-emoji.png"]]);
        renderRelatedTarget(outer, related);
        await enterNoteFor(outer.id);
        await vi.advanceTimersByTimeAsync(0);
        // Emoji load results are applied together in a following task;
        // a zero-delay timer set during a fake-timer tick runs 1ms later.
        await vi.advanceTimersByTimeAsync(1);
        expect(document.querySelector('.composer-target-reaction-label img[src="https://example.com/main-emoji.png"]')).toBeTruthy();
        expect(document.querySelector('.composer-target-reaction-preview .post-history-related-card img[src="https://example.com/related-emoji.png"]')).toBeTruthy();
    });
    it("verified channel pictureを共通proxy componentで表示する", async () => {
        const original = navigator.serviceWorker;
        Object.defineProperty(navigator, "serviceWorker", {
            configurable: true,
            value: { controller: {} },
        });
        try {
            const target = resolvedTarget(40);
            target.channelContext!.picture = "https://images.example.com/channel.png";
            target.channelPictureCacheEligible = true;
            render(ComposerTargetDialog, {
                show: true,
                onClose: vi.fn(),
                onApply: vi.fn(() => true),
                rxNostr: {} as never,
                resolver: createResolver({ status: "resolved", target }),
            });

            await enterNote();
            const source = new URL(document.querySelector(".channel-picture")!.getAttribute("src")!);
            expect(source.pathname).toContain("/__ehagaki-image/channel");
            expect(source.searchParams.get("eventId")).toBe("4".repeat(64));
        } finally {
            Object.defineProperty(navigator, "serviceWorker", {
                configurable: true,
                value: original,
            });
        }
    });

    beforeEach(() => {
        vi.useFakeTimers();
        relatedReactionMock.records = [];
        customEmojiMock.preloadCustomEmojiImageWithMeta.mockClear();
        postActionMocks.broadcast.mockReset();
        postActionMocks.requestDeletion.mockReset();
        postActionMocks.broadcast.mockResolvedValue({ success: true });
        postActionMocks.requestDeletion.mockResolvedValue({
            success: true,
            deletedAt: 1,
            deletionEventId: "9".repeat(64),
        });
        customEmojiMock.preloadCustomEmojiImageWithMeta.mockResolvedValue({
            ready: true,
            width: 60,
            height: 30,
            aspectRatio: 2,
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("入力値が空のときクリアボタンを表示しない", () => {
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target: resolvedTarget(1) }),
        });

        expect(screen.queryByRole("button", { name: "入力内容を消去" })).toBeNull();
    });

    it("入力するとクリアボタンが表示され、押すと入力値が空になってフォーカスが戻る", async () => {
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target: resolvedTarget(1) }),
        });

        const input = screen.getByLabelText("Nostrイベント");
        await fireEvent.input(input, { target: { value: "note" } });

        const clearButton = screen.getByRole("button", { name: "入力内容を消去" });
        expect(clearButton).not.toBeNull();
        expect(clearButton.getAttribute("type")).toBe("button");
        expect(clearButton.querySelector(".clear-input-icon")).not.toBeNull();

        await fireEvent.click(clearButton);

        expect((input as HTMLInputElement).value).toBe("");
        expect(document.activeElement).toBe(input);
        expect(screen.queryByRole("button", { name: "入力内容を消去" })).toBeNull();
    });

    it("クリアするとプレビューとエラー表示が消え、ダイアログは閉じない", async () => {
        const onClose = vi.fn();
        render(ComposerTargetDialog, {
            show: true,
            onClose,
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target: resolvedTarget(1) }),
        });

        const input = screen.getByLabelText("Nostrイベント");
        await fireEvent.input(input, { target: { value: nip19.noteEncode("1".repeat(64)) } });
        await vi.advanceTimersByTimeAsync(250);
        await vi.runAllTicks();

        expect(screen.getByRole("region", { name: "イベントのプレビュー" })).not.toBeNull();

        await fireEvent.input(input, { target: { value: "invalid" } });
        const clearButton = screen.getByRole("button", { name: "入力内容を消去" });
        await fireEvent.click(clearButton);

        expect(screen.queryByRole("region", { name: "イベントのプレビュー" })).toBeNull();
        expect(screen.queryByText("入力形式が正しくありません")).toBeNull();
        expect(onClose).not.toHaveBeenCalled();
    });

    describe("宛先のリンク", () => {
        const nevent = nip19.neventEncode({ id: "1".repeat(64), kind: 1068 });
        const targetUrl = new URL(`?target=${nevent}`, new URL(".", window.location.href)).href;

        function stubNavigator(overrides: Record<string, unknown>) {
            vi.stubGlobal("navigator", Object.assign(Object.create(window.navigator), {
                share: undefined, canShare: undefined, ...overrides,
            }));
        }

        async function renderWithInput(value: string, props: Record<string, unknown> = {}) {
            render(ComposerTargetDialog, {
                show: true,
                onClose: vi.fn(),
                onApply: vi.fn(() => true),
                onApplyMention: vi.fn(() => true),
                rxNostr: {} as never,
                resolver: createResolver({ status: "resolved", target: resolvedTarget(1) }),
                ...props,
            });
            await fireEvent.input(screen.getByLabelText("Nostrイベント"), { target: { value } });
        }

        const menuButton = () => screen.getByRole("button", { name: "宛先指定メニューを開く" });
        // jsdom has no layout, so bits-ui hides a positioned menu as if its button were gone,
        // and a hidden item has no accessible name.
        const menu = () => screen.queryByRole("menu", { hidden: true });
        const menuItem = (text: string) =>
            screen.queryByText(text)?.closest<HTMLElement>("[role='menuitem']") ?? null;
        const copyItem = () => menuItem("リンクをコピー");
        const shareItem = () => menuItem("リンクを共有");

        async function openTargetMenu() {
            await fireEvent.click(menuButton());
            // The menu takes the focus on the next frame.
            await vi.advanceTimersByTimeAsync(50);
        }

        it("IDを入れた状態で開くリンクをコピーし、メニューを閉じてから知らせる", async () => {
            const writeText = vi.fn(async () => undefined);
            stubNavigator({ clipboard: { writeText } });
            await renderWithInput(`nostr:${nevent}`);

            await openTargetMenu();
            await fireEvent.click(copyItem()!);
            await vi.advanceTimersByTimeAsync(100);

            expect(writeText).toHaveBeenCalledWith(targetUrl);
            expect(menu()).toBeNull();
            expect(screen.getByText("コピーしました")).toBeTruthy();

            await vi.advanceTimersByTimeAsync(1800);
            expect(screen.queryByText("コピーしました")).toBeNull();
        });

        it("コピーできなければ失敗を伝える", async () => {
            vi.spyOn(console, "warn").mockImplementation(() => undefined);
            vi.spyOn(console, "error").mockImplementation(() => undefined);
            stubNavigator({ clipboard: { writeText: vi.fn(async () => { throw new Error("denied"); }) } });
            await renderWithInput(nevent);

            await openTargetMenu();
            await fireEvent.click(copyItem()!);
            await vi.advanceTimersByTimeAsync(0);

            expect(screen.getByText("コピーに失敗しました")).toBeTruthy();
            expect(screen.queryByText("コピーしました")).toBeNull();
        });

        it("共有は選んだその場で開き、閉じても失敗とは表示しない", async () => {
            const share = vi.fn(async () => { throw new DOMException("closed", "AbortError"); });
            stubNavigator({ share, canShare: () => true });
            await renderWithInput(nevent);

            await openTargetMenu();
            expect(share).not.toHaveBeenCalled();
            // Browsers open the share sheet only during the press itself.
            shareItem()!.click();
            expect(share).toHaveBeenCalledWith({ url: targetUrl });

            await vi.advanceTimersByTimeAsync(0);
            expect(screen.queryByText("共有に失敗しました")).toBeNull();
        });

        it("共有できなければ失敗を伝える", async () => {
            vi.spyOn(console, "warn").mockImplementation(() => undefined);
            stubNavigator({ share: vi.fn(async () => { throw new DOMException("denied", "NotAllowedError"); }) });
            await renderWithInput(nevent);

            await openTargetMenu();
            await fireEvent.click(shareItem()!);
            await vi.advanceTimersByTimeAsync(0);

            expect(screen.getByText("共有に失敗しました")).toBeTruthy();
        });

        it.each([
            ["共有に対応していない", {}],
            ["埋め込み先が共有を許可していない", { share: vi.fn(), canShare: () => false }],
        ])("%sときはコピーだけを表示する", async (_label, overrides) => {
            stubNavigator(overrides);
            await renderWithInput(nevent);
            await openTargetMenu();

            expect(copyItem()).not.toBeNull();
            expect(shareItem()).toBeNull();
        });

        it("公開鍵でも、閲覧だけのログインでも使える", async () => {
            stubNavigator({ share: vi.fn() });
            await renderWithInput(nip19.npubEncode("2".repeat(64)), { readOnly: true });
            await openTargetMenu();

            expect(copyItem()!.hasAttribute("data-disabled")).toBe(false);
            expect(shareItem()!.hasAttribute("data-disabled")).toBe(false);
        });

        it.each([
            ["空", ""],
            ["不正な値", "invalid"],
            ["秘密鍵", nip19.nsecEncode(new Uint8Array(32).fill(1))],
            ["未対応のnaddr", nip19.naddrEncode({ kind: 30023, pubkey: "2".repeat(64), identifier: "a" })],
        ])("%sでは選べない", async (_label, value) => {
            const share = vi.fn();
            const writeText = vi.fn();
            stubNavigator({ share, clipboard: { writeText } });
            await renderWithInput(value);
            await openTargetMenu();

            expect(copyItem()!.hasAttribute("data-disabled")).toBe(true);
            expect(shareItem()!.hasAttribute("data-disabled")).toBe(true);
            await fireEvent.click(copyItem()!);
            await fireEvent.click(shareItem()!);
            expect(writeText).not.toHaveBeenCalled();
            expect(share).not.toHaveBeenCalled();
        });

        it("メニューを閉じるとボタンへフォーカスが戻り、ほかへ移したフォーカスは奪わない", async () => {
            await renderWithInput(nevent);
            await openTargetMenu();
            await fireEvent.keyDown(menu()!, { key: "Escape" });
            await vi.advanceTimersByTimeAsync(100);
            expect(menu()).toBeNull();
            expect(document.activeElement).toBe(menuButton());

            await openTargetMenu();
            const input = screen.getByLabelText("Nostrイベント");
            input.focus();
            await fireEvent.keyDown(menu()!, { key: "Escape" });
            await vi.advanceTimersByTimeAsync(100);
            expect(document.activeElement).toBe(input);
        });
    });

    it("開いた時に入力へフォーカスし、操作前はcomposer callbackを呼ばない", async () => {
        const onApply = vi.fn(() => true);
        const resolver = createResolver({
            status: "resolved",
            target: resolvedTarget(1),
        });
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply,
            rxNostr: {} as never,
            resolver,
        });

        await vi.runAllTicks();
        expect(document.activeElement).toBe(screen.getByLabelText("Nostrイベント"));
        await enterNote();
        expect(screen.getByRole("button", { name: "リプライ" })).not.toBeNull();
        expect(screen.getByRole("button", { name: "引用" })).not.toBeNull();
        expect(onApply).not.toHaveBeenCalled();
    });

    it.each([
        [1, ["リプライ", "引用"]],
        [0, ["引用"]],
        [40, ["投稿する", "引用"]],
        [42, ["リプライ", "引用"]],
    ] as const)("kind %iに対応する操作だけを表示する", async (kind, labels) => {
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(kind),
            }),
        });

        await enterNote();
        for (const label of labels) {
            expect(screen.getByRole("button", { name: label })).not.toBeNull();
        }
        expect(screen.queryAllByRole("button", {
            name: /^(リプライ|引用|投稿する)$/,
        })).toHaveLength(labels.length);
    });

    it("kind 40はチャンネル情報をカードで表示し、JSON・絵文字・imetaメディアを表示しない", async () => {
        const mediaUrl = "https://example.com/channel-post-media.jpg";
        const emojiUrl = "https://example.com/channel-emoji.webp";
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(40, "General", "ignored", [
                    ["imeta", `url ${mediaUrl}`, "m image/jpeg"],
                    ["emoji", "party", emojiUrl],
                ]),
            }),
        });

        await enterNote();

        const card = document.querySelector(".event-metadata-card")!;
        expect(card.querySelector(".channel-name")?.textContent).toBe("General");
        expect(card.querySelector(".event-content")?.textContent?.trim()).toBe("Channel");
        expect(card.querySelector(".metadata-relays")?.textContent?.trim()).toBe("verified.example.com");
        expect(document.querySelector(".target-preview")?.textContent).not.toContain("{");
        expect(document.querySelector(".post-history-media-section")).toBeNull();
        expect(document.querySelector(".post-history-custom-emoji-slot")).toBeNull();
        expect(screen.queryByText(mediaUrl)).toBeNull();
        expect(screen.queryByText(":party:")).toBeNull();
        expect(screen.queryByRole("button", { name: "もっと見る" })).toBeNull();
        expect(document.querySelector("[aria-controls]")).toBeNull();
    });

    it("kind 0はプロフィールカードで表示し、リポストできる", async () => {
        const profile = signInteraction(0, JSON.stringify({ name: "alice", display_name: "Alice", about: "Hello from Alice",
            nip05: "alice@example.com", website: "https://alice.example/" }));
        const onRepostPost = vi.fn(async () => ({ success: true }));
        const { rerender } = renderRelatedTarget(profile, null);
        await rerender({ onRepostPost });
        await enterNoteFor(profile.id);
        const card = document.querySelector("[data-metadata-type=profile]")!;
        expect(card.querySelector(".metadata-name")?.textContent).toBe("Alice");
        expect(card.textContent).toContain("@alice");
        expect(card.textContent).toContain("alice@example.com");
        expect(card.querySelector(".event-content")?.textContent?.trim()).toBe("Hello from Alice");
        expect(card.querySelector(".metadata-link")?.getAttribute("href")).toBe("https://alice.example/");
        expect(document.querySelector(".event-author")).toBeNull();
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "repost.action" }));
        expect(onRepostPost).toHaveBeenCalledWith(expect.objectContaining({ eventId: profile.id, kind: 0 }), expect.any(Function));
    });

    it("入力変更で古いtaskをcancelし、古い結果を表示しない", async () => {
        let settleFirst!: (result: ComposerTargetResolveResult) => void;
        const firstPromise = new Promise<ComposerTargetResolveResult>((resolve) => {
            settleFirst = resolve;
        });
        const firstCancel = vi.fn();
        const resolver = {
            resolve: vi.fn()
                .mockReturnValueOnce({ promise: firstPromise, cancel: firstCancel })
                .mockReturnValueOnce({
                    promise: Promise.resolve({
                        status: "resolved",
                        target: resolvedTarget(40),
                    }),
                    cancel: vi.fn(),
                }),
        };
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver,
        });

        await enterNote();
        await fireEvent.input(
            screen.getByLabelText("Nostrイベント"),
            { target: { value: nip19.noteEncode("5".repeat(64)) } },
        );
        expect(firstCancel).toHaveBeenCalledTimes(1);
        await vi.advanceTimersByTimeAsync(250);
        await vi.runAllTicks();
        expect(screen.getByRole("button", { name: "投稿する" })).not.toBeNull();

        settleFirst({
            status: "resolved",
            target: resolvedTarget(1),
        });
        await vi.runAllTicks();
        expect(screen.queryByRole("button", { name: "リプライ" }))
            .toBeNull();
    });

    it("公開鍵はプロフィールカードで表示し、自己紹介を取得する", async () => {
        const pubkey = "6".repeat(64);
        const entries = new SvelteMap<string, unknown>([[pubkey, { metadataRaw: null, staleAtMs: Number.MAX_SAFE_INTEGER,
            profile: { name: "alice", displayName: "Alice", picture: "", nip05: null } }]]);
        const reactive = vi.spyOn(profileMetadataCache, "getReactiveEntry").mockImplementation((key) => (entries.get(key) ?? null) as never);
        const cached = vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        let finish!: () => void;
        const fetchProfile = vi.fn((_pubkey: string, _force?: boolean, _signal?: AbortSignal, _relays?: string[]) =>
            new Promise<null>((resolve) => { finish = () => resolve(null); }));
        const onApplyMention = vi.fn(() => true);
        const { onClose } = renderRelatedTarget(signInteraction(1, "unused"), null, { onApplyMention,
            profileService: { fetchProfileRealtime: vi.fn(async () => null), fetchProfile } });
        await fireEvent.input(screen.getByLabelText("Nostrイベント"),
            { target: { value: nip19.nprofileEncode({ pubkey, relays: ["wss://hint.example/"] }) } });
        await vi.advanceTimersByTimeAsync(0);
        // The stored profile shows while its description is fetched.
        const card = () => document.querySelector("[data-metadata-type=profile]")!;
        expect(card().querySelector(".metadata-name")?.textContent).toBe("Alice");
        expect(document.querySelector(".profile-loading")).toBeTruthy();
        expect(fetchProfile).toHaveBeenCalledWith(pubkey, true, expect.any(AbortSignal), ["wss://hint.example/"]);

        entries.set(pubkey, { ...(entries.get(pubkey) as object),
            metadataRaw: JSON.stringify({ name: "alice", display_name: "Alice", about: "Hello from Alice" }) });
        finish();
        await vi.advanceTimersByTimeAsync(0);
        expect(card().querySelector(".event-content")?.textContent?.trim()).toBe("Hello from Alice");
        expect(document.querySelector(".profile-loading")).toBeNull();
        expect(fetchProfile).toHaveBeenCalledOnce();

        await fireEvent.click(document.querySelector(".composer-target-mention-button")!);
        expect(onApplyMention).toHaveBeenCalledWith(expect.objectContaining({ pubkey, label: "Alice" }));
        expect(onClose).toHaveBeenCalled();
        reactive.mockRestore(); cached.mockRestore();
    });

    it("プロフィールが見つからない公開鍵は短縮したnpubで表示し、入力を変えると取得を中止する", async () => {
        const reactive = vi.spyOn(profileMetadataCache, "getReactiveEntry").mockReturnValue(null);
        const cached = vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        const signals: AbortSignal[] = [];
        const fetchProfile = vi.fn((_pubkey: string, _force?: boolean, signal?: AbortSignal) => {
            signals.push(signal!);
            return signals.length === 1 ? Promise.resolve(null) : new Promise<null>(() => undefined);
        });
        renderRelatedTarget(signInteraction(1, "unused"), null, { onApplyMention: vi.fn(() => true),
            profileService: { fetchProfileRealtime: vi.fn(async () => null), fetchProfile } });
        const input = screen.getByLabelText("Nostrイベント");
        await fireEvent.input(input, { target: { value: nip19.npubEncode("6".repeat(64)) } });
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector(".metadata-name")?.textContent).toMatch(/^npub1/);
        expect(document.querySelector(".profile-loading")).toBeNull();
        await fireEvent.input(input, { target: { value: nip19.npubEncode("7".repeat(64)) } });
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector(".profile-loading")).toBeTruthy();
        await fireEvent.input(input, { target: { value: "" } });
        await vi.advanceTimersByTimeAsync(0);
        expect(signals[1]!.aborted).toBe(true);
        expect(document.querySelector(".event-metadata-card")).toBeNull();
        reactive.mockRestore(); cached.mockRestore();
    });

    it("公開鍵のkind 0が見つかれば、Zapなどの操作とメンションを両方使える", async () => {
        const metadataRaw = JSON.stringify({ name: "alice", display_name: "Alice", about: "Hello", lud16: "alice@pay.example" });
        const profile = signInteraction(0, metadataRaw);
        const reactive = vi.spyOn(profileMetadataCache, "getReactiveEntry").mockImplementation((key) => (key === profile.pubkey
            ? { metadataRaw, staleAtMs: Number.MAX_SAFE_INTEGER, sourceEventId: profile.id, sourceRelay: "wss://source.example/",
                profile: { name: "alice", displayName: "Alice", picture: "", nip05: null } } : null) as never);
        const cached = vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        const resolver = createResolver({ status: "resolved", target: { ...resolvedTarget(0), event: profile } });
        const onApplyMention = vi.fn(() => true);
        const onZapPost = vi.fn();
        const { onApply } = renderRelatedTarget(profile, null, { resolver, onApplyMention, onZapPost,
            onRepostPost: vi.fn(async () => ({ success: true })) });
        await fireEvent.input(screen.getByLabelText("Nostrイベント"), { target: { value: nip19.npubEncode(profile.pubkey) } });
        await vi.advanceTimersByTimeAsync(0);
        expect(resolver.resolve).toHaveBeenCalledOnce();
        expect(resolver.resolve).toHaveBeenCalledWith(expect.objectContaining({ pointer: expect.objectContaining({
            eventId: profile.id, authorHint: profile.pubkey, kindHint: 0, relayHints: ["wss://source.example/"] }) }));
        expect(document.querySelectorAll("[data-metadata-type=profile]")).toHaveLength(1);
        await fireEvent.click(document.querySelector(".zap-action-button")!);
        expect(onZapPost).toHaveBeenCalledWith(expect.objectContaining({ eventId: profile.id, kind: 0 }));
        expect(onApply).not.toHaveBeenCalled();
        expect(document.querySelectorAll(".composer-target-mention-button")).toHaveLength(1);
        expect(document.querySelector(".post-preview-reply-button-slot .composer-target-mention-button")).toBeTruthy();
        await openActionMenu();
        expect(screen.getByRole("menuitem", { name: "repost.action" })).toBeTruthy();
        await fireEvent.click(document.querySelector(".composer-target-mention-button")!);
        expect(onApplyMention).toHaveBeenCalledWith(expect.objectContaining({ pubkey: profile.pubkey, label: "Alice" }));
        reactive.mockRestore(); cached.mockRestore();
    });

    it("古いkind 0のnoteを入れても、最新のプロフィールに切り替える", async () => {
        const old = signInteraction(0, JSON.stringify({ name: "old" }));
        const latest = { ...old, id: "9".repeat(64), created_at: old.created_at + 10, content: JSON.stringify({ name: "new" }) };
        const reactive = vi.spyOn(profileMetadataCache, "getReactiveEntry").mockReturnValue({ metadataRaw: latest.content,
            staleAtMs: Number.MAX_SAFE_INTEGER, sourceEventId: latest.id, sourceRelay: null,
            profile: { name: "new", displayName: "", picture: "", nip05: null } } as never);
        const cached = vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        const resolver = { resolve: vi.fn(({ pointer }: { pointer: { eventId: string } }) => ({ cancel: vi.fn(), promise: Promise.resolve({
            status: "resolved" as const, target: { ...resolvedTarget(0), event: pointer.eventId === latest.id ? latest : old } }) })) };
        const { onApply } = renderRelatedTarget(old, null, { resolver, onApplyMention: vi.fn(() => true) });
        await enterNoteFor(old.id);
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector(".metadata-name")?.textContent).toBe("new");
        await fireEvent.click(screen.getByRole("button", { name: "引用" }));
        expect(onApply).toHaveBeenCalledWith("quote", expect.objectContaining({ eventId: latest.id }));
        expect(resolver.resolve).toHaveBeenCalledTimes(2);
        reactive.mockRestore(); cached.mockRestore();
    });

    it.each(["repost", "broadcast"])("操作の途中で最新のプロフィールに切り替わっても、%sの結果を表示する", async (action) => {
        const old = signInteraction(0, JSON.stringify({ name: "old" }));
        const latest = { ...old, id: "9".repeat(64), created_at: old.created_at + 10, content: JSON.stringify({ name: "new" }) };
        const reactive = vi.spyOn(profileMetadataCache, "getReactiveEntry").mockReturnValue({ metadataRaw: latest.content,
            staleAtMs: Number.MAX_SAFE_INTEGER, sourceEventId: latest.id, sourceRelay: null,
            profile: { name: "new", displayName: "", picture: "", nip05: null } } as never);
        const cached = vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        const resolved = (event: NostrEvent) => ({ status: "resolved" as const, target: { ...resolvedTarget(0), event } });
        let finishLatest!: (result: ReturnType<typeof resolved>) => void;
        const resolver = { resolve: vi.fn(({ pointer }: { pointer: { eventId: string } }) => ({ cancel: vi.fn(),
            promise: pointer.eventId === latest.id
                ? new Promise<ReturnType<typeof resolved>>(resolve => { finishLatest = resolve; })
                : Promise.resolve(resolved(old)) })) };
        let finishAction!: (result: { success: boolean }) => void;
        const pending = new Promise<{ success: boolean }>(resolve => { finishAction = resolve; });
        const onRepostPost = vi.fn(() => pending);
        if (action === "broadcast") postActionMocks.broadcast.mockReturnValueOnce(pending);
        renderRelatedTarget(old, null, { resolver, onRepostPost });
        await enterNoteFor(old.id);
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: action === "repost" ? "repost.action" : "ブロードキャスト" }));
        const started = action === "repost" ? onRepostPost.mock.calls.length : postActionMocks.broadcast.mock.calls.length;
        expect(started).toBe(1);
        finishLatest(resolved(latest));
        await vi.advanceTimersByTimeAsync(0);
        // The menu now belongs to the latest version.
        expect(resolver.resolve).toHaveBeenCalledTimes(2);
        finishAction({ success: true });
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.getByText(action === "repost" ? "repost.sent" : "ブロードキャストしました")).toBeTruthy();
        reactive.mockRestore(); cached.mockRestore();
    });

    it("kind 0のイベントが取得できなくても、カードとメンションは残る", async () => {
        const reactive = vi.spyOn(profileMetadataCache, "getReactiveEntry").mockReturnValue({ metadataRaw: "{}",
            staleAtMs: Number.MAX_SAFE_INTEGER, sourceEventId: "8".repeat(64), sourceRelay: null,
            profile: { name: "alice", displayName: "Alice", picture: "", nip05: null } } as never);
        const cached = vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        renderRelatedTarget(signInteraction(1, "unused"), null, { onApplyMention: vi.fn(() => true),
            resolver: createResolver({ status: "error", reason: "not-found" }) });
        await fireEvent.input(screen.getByLabelText("Nostrイベント"), { target: { value: nip19.npubEncode("6".repeat(64)) } });
        await vi.advanceTimersByTimeAsync(0);
        expect(document.querySelector("[data-metadata-type=profile]")).toBeTruthy();
        expect(document.querySelector(".composer-target-mention-button")).toBeTruthy();
        expect(document.querySelector(".profile-loading")).toBeNull();
        expect(document.querySelector(".target-status")).toBeNull();
        reactive.mockRestore(); cached.mockRestore();
    });

    it("未対応形式とnsecを取得せず安全に拒否する", async () => {
        const resolver = createResolver({
            status: "resolved",
            target: resolvedTarget(1),
        });
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver,
        });
        const input = screen.getByLabelText("Nostrイベント");

        await fireEvent.input(input, {
            target: { value: nip19.npubEncode("6".repeat(64)) },
        });
        expect(screen.getByText("この形式にはまだ対応していません。"))
            .not.toBeNull();
        await fireEvent.input(input, {
            target: { value: nip19.nsecEncode(Uint8Array.from({ length: 32 }, () => 7)) },
        });
        expect(screen.getByText("秘密鍵は入力できません。"))
            .not.toBeNull();
        expect(resolver.resolve).not.toHaveBeenCalled();
    });

    it("名前のないチャンネルは64桁IDを短縮して表示する", async () => {
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(40, null),
            }),
        });

        await enterNote();
        const channelName = document.querySelector(".channel-name");
        expect(channelName?.textContent?.trim()).toBe(
            "ID: 444444444444...44444444",
        );
        expect(channelName?.textContent).not.toContain("4".repeat(64));
    });

    it("非常に長い空白なしのチャンネル名を専用の折返し要素に表示する", async () => {
        const longName = "VeryLongChannelName".repeat(20);
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(40, longName),
            }),
        });

        await enterNote();
        const channelName = document.querySelector(".channel-name");
        expect(channelName?.textContent?.trim()).toBe(longName);
        expect(channelName?.classList.contains("channel-name")).toBe(true);
    });

    it("投稿履歴と同じ5行制限で折りたたみ、もっと見るボタンで展開する", async () => {
        const content = Array.from(
            { length: 6 },
            (_, index) => `line ${index + 1}`,
        ).join("\n");
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1, "General", content),
            }),
        });

        await enterNote();
        const previewContent = document.querySelector(".event-content");
        const expandButton = screen.getByRole("button", {
            name: "もっと見る",
        });
        expect(previewContent?.classList).toContain("event-content-collapsed");
        expect(expandButton.getAttribute("aria-expanded")).toBe("false");

        await fireEvent.click(expandButton);
        expect(previewContent?.classList).not.toContain(
            "event-content-collapsed",
        );
        expect(
            screen.getByRole("button", { name: "折りたたむ" }).getAttribute(
                "aria-expanded",
            ),
        ).toBe("true");
    });

    it("CW本文のmarkup風文字列をtarget previewでテキストとして表示する", async () => {
        const literalBody = "<b>nostr</b> <script>alert(1)</script>";
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1, "General", "", [
                    ["content-warning", "Spoiler", literalBody],
                ]),
            }),
        });

        await enterNote();
        expect(screen.getByText("postContent.showContentWarningBody")).toBeTruthy();
        expect(screen.queryByText(literalBody)).toBeNull();
        expect(document.querySelector("b, script")).toBeNull();

        await fireEvent.click(screen.getByRole("button", {
            name: "postContent.showContentWarningBody",
        }));

        expect(screen.getByText(literalBody)).toBeTruthy();
        expect(document.querySelector("b, script")).toBeNull();
    });

    it("折りたたみ前後で本文URLをnative linkとして保ち、リンク操作でダイアログを閉じない", async () => {
        const onClose = vi.fn();
        const content = [
            "https://example.com/パス?q=値#場所）。",
            "line 2",
            "line 3",
            "line 4",
            "line 5",
            "https://second.example/path",
        ].join("\n");
        render(ComposerTargetDialog, {
            show: true,
            onClose,
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1, "General", content),
            }),
        });

        await enterNote();
        const firstLink = screen.getByRole("link", {
            name: "https://example.com/パス?q=値#場所",
        });
        expect(firstLink.getAttribute("href")).toBe(
            "https://example.com/%E3%83%91%E3%82%B9?q=%E5%80%A4#%E5%A0%B4%E6%89%80",
        );
        expect(firstLink.getAttribute("target")).toBe("_blank");
        expect(firstLink.getAttribute("rel")).toBe("noopener noreferrer");
        expect(document.querySelector(".event-content")?.classList).toContain(
            "event-content-collapsed",
        );

        await fireEvent.click(firstLink);
        expect(onClose).not.toHaveBeenCalled();
        expect(screen.getByLabelText("Nostrイベント")).toBeTruthy();

        await fireEvent.click(
            screen.getByRole("button", { name: "もっと見る" }),
        );
        expect(screen.getByRole("link", {
            name: "https://second.example/path",
        })).toBeTruthy();
        expect(document.querySelector(".event-content")?.classList).not
            .toContain("event-content-collapsed");
    });

    it("描画上限を超える投稿は折りたたみ中に一部だけ描画し、展開時だけ全文を表示する", async () => {
        const content = "large-content-".repeat(1_000);
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1, "General", content),
            }),
        });

        await enterNote();
        const previewContent = document.querySelector(".event-content");
        const expandButton = screen.getByRole("button", {
            name: "もっと見る",
        });
        expect(previewContent?.textContent?.length).toBeLessThan(
            content.length,
        );
        expect(expandButton.getAttribute("aria-controls")).toBe(
            previewContent?.id,
        );

        await fireEvent.click(expandButton);
        expect(previewContent?.textContent).toBe(content);
        const collapseButton = screen.getByRole("button", {
            name: "折りたたむ",
        });
        expect(collapseButton.getAttribute("aria-expanded")).toBe("true");

        await fireEvent.click(collapseButton);
        expect(previewContent?.textContent?.length).toBeLessThan(
            content.length,
        );
        expect(
            screen
                .getByRole("button", { name: "もっと見る" })
                .getAttribute("aria-expanded"),
        ).toBe("false");
    });

    it("未展開本文を2000文字以内に保ちつつ元イベント全文末尾のメディアを表示する", async () => {
        const lateImageUrl = "https://example.com/late-image.jpg";
        const content = `${"x".repeat(2_100)} ${lateImageUrl}`;
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1, "General", content),
            }),
        });

        await enterNote();

        expect(document.querySelector(".event-content")?.textContent?.length)
            .toBeLessThanOrEqual(2_000);
        expect(document.querySelectorAll(".post-history-image-cell"))
            .toHaveLength(1);
        expect(document.querySelector(".media-gallery-preview"))
            .toBeTruthy();
    });

    it("2000文字を超えるメディアURLだけの投稿は全メディアを表示し、展開操作を表示しない", async () => {
        const mediaUrls = Array.from(
            { length: 36 },
            (_, index) =>
                `https://example.com/${String(index).padStart(2, "0")}-${"media".repeat(8)}.jpg`,
        );
        const content = mediaUrls.join("\n");
        expect(content.length).toBeGreaterThan(2_000);

        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1, "General", content),
            }),
        });

        await enterNote();

        expect(document.querySelectorAll(".post-history-image-cell")).toHaveLength(
            mediaUrls.length,
        );
        expect(document.querySelector(".event-content")).toBeNull();
        expect(screen.queryByRole("button", { name: "もっと見る" })).toBeNull();
        expect(screen.queryByRole("button", { name: "折りたたむ" })).toBeNull();
        expect(document.querySelector("[aria-controls]")).toBeNull();
        expect(document.querySelector(".post-content-preview:empty")).toBeNull();
    });

    it("先頭2000文字が空白だけでも同じトグルDOMで後半本文を展開・再折りたたみできる", async () => {
        const whitespacePrefix = " \n".repeat(1_000);
        const hiddenText = "空白より後の本文";
        expect(whitespacePrefix).toHaveLength(2_000);
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(
                    1,
                    "General",
                    `${whitespacePrefix}${hiddenText}`,
                ),
            }),
        });

        await enterNote();

        expect(screen.queryByText(hiddenText)).toBeNull();
        const toggleButton = screen.getByRole("button", { name: "もっと見る" });
        const controlledId = toggleButton.getAttribute("aria-controls");
        expect(controlledId).toBeTruthy();
        const collapsedControlTarget = document.getElementById(controlledId!);
        expect(collapsedControlTarget?.hidden).toBe(true);
        expect(collapsedControlTarget?.getBoundingClientRect().height).toBe(0);

        toggleButton.focus();
        await fireEvent.click(toggleButton);

        const collapseButton = screen.getByRole("button", { name: "折りたたむ" });
        expect(collapseButton).toBe(toggleButton);
        expect(document.activeElement).toBe(toggleButton);
        expect(screen.getByText(hiddenText)).toBeTruthy();
        expect(document.querySelectorAll(`#${controlledId}`)).toHaveLength(1);

        await fireEvent.click(toggleButton);

        expect(screen.getByRole("button", { name: "もっと見る" })).toBe(
            toggleButton,
        );
        expect(document.activeElement).toBe(toggleButton);
        expect(screen.queryByText(hiddenText)).toBeNull();
        expect(document.getElementById(controlledId!)?.hidden).toBe(true);
    });

    it("先頭2000文字が画像URLだけでも後半に通常テキストがあれば展開できる", async () => {
        const mediaUrls = createMediaOnlyPrefix();
        const mediaPrefix = mediaUrls.join("\n");
        const hiddenText = "2000文字より後の本文";
        expect(mediaPrefix).toHaveLength(2_000);

        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(
                    1,
                    "General",
                    `${mediaPrefix}\n${hiddenText}`,
                ),
            }),
        });

        await enterNote();

        expect(document.querySelectorAll(".post-history-image-cell")).toHaveLength(
            mediaUrls.length,
        );
        expect(screen.queryByText(hiddenText)).toBeNull();
        const expandButton = screen.getByRole("button", { name: "もっと見る" });
        const controlledId = expandButton.getAttribute("aria-controls");
        expect(controlledId).toBeTruthy();
        const collapsedControlTarget = document.getElementById(controlledId!);
        expect(collapsedControlTarget).toBeTruthy();
        expect(collapsedControlTarget?.hidden).toBe(true);
        expect(collapsedControlTarget?.getBoundingClientRect().height).toBe(0);

        expandButton.focus();
        await fireEvent.click(expandButton);

        expect(screen.getByText(hiddenText)).toBeTruthy();
        expect(screen.getByRole("button", { name: "折りたたむ" })).toBe(
            expandButton,
        );
        expect(document.activeElement).toBe(expandButton);
        const expandedControlTargets = document.querySelectorAll(
            `#${controlledId}`,
        );
        expect(expandedControlTargets).toHaveLength(1);
        expect(expandedControlTargets[0].classList).toContain("event-content");
    });

    it("先頭2000文字が画像URLだけでも後半のカスタム絵文字を展開して表示する", async () => {
        const mediaUrls = createMediaOnlyPrefix();
        const mediaPrefix = mediaUrls.join("\n");
        const emojiUrl = "https://example.com/late-party.webp";
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(
                    1,
                    "General",
                    `${mediaPrefix}\n:party:`,
                    [["emoji", "party", emojiUrl]],
                ),
            }),
        });

        await enterNote();
        expect(screen.queryByRole("img", { name: ":party:" })).toBeNull();

        await fireEvent.click(
            screen.getByRole("button", { name: "もっと見る" }),
        );
        await vi.runAllTicks();
        // Emoji load results are applied together in a following task;
        // a zero-delay timer set during a fake-timer tick runs 1ms later.
        await vi.advanceTimersByTimeAsync(1);

        expect(customEmojiMock.preloadCustomEmojiImageWithMeta).toHaveBeenCalledWith(
            emojiUrl,
            { signal: expect.any(AbortSignal) },
        );
        expect(screen.getByRole("img", { name: ":party:" })).toBeTruthy();
    });

    it("投稿履歴形式のフッターに日時・返信・引用・リアクション・限定メニューを表示する", async () => {
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1),
            }),
        });

        await enterNote();

        expect(document.querySelector(".target-actions")).toBeNull();
        expect(document.querySelector(".target-preview-body")).toBeTruthy();
        expect(document.querySelector(".post-preview-footer")).toBeTruthy();
        expect(document.querySelector(".post-preview-date")?.textContent).toBeTruthy();
        const replyButton = screen.getByRole("button", { name: "リプライ" });
        const quoteButton = screen.getByRole("button", { name: "引用" });
        const reactionButton = screen.getByRole("button", { name: "reaction.action" });
        const footerActions = document.querySelector(
            ".post-preview-footer-actions",
        );
        const replyGroup = footerActions?.querySelector(
            ":scope > .post-preview-action-buttons-group",
        );
        const actionCells = replyGroup?.querySelectorAll(
            ":scope > .post-preview-action-cell",
        );
        const repliesSlot = replyGroup?.querySelector(
            ".post-preview-footer-replies-slot",
        );
        const reactionSlot = replyGroup?.querySelector(
            ".post-preview-reaction-action-cell > .post-preview-footer-reaction-slot",
        );

        expect(replyGroup?.contains(replyButton)).toBe(true);
        expect(replyGroup?.contains(quoteButton)).toBe(true);
        expect(replyGroup?.contains(reactionButton)).toBe(true);
        expect(actionCells).toHaveLength(3);
        expect(actionCells?.[0].classList.contains("post-preview-reply-action-cell"))
            .toBe(true);
        expect(actionCells?.[1].classList.contains("post-preview-quote-action-cell"))
            .toBe(true);
        expect(actionCells?.[2].classList.contains("post-preview-reaction-action-cell"))
            .toBe(true);
        expect(actionCells?.[2].contains(reactionButton)).toBe(true);
        expect(repliesSlot?.childElementCount).toBe(0);
        expect(reactionSlot?.parentElement).toBe(actionCells?.[2]);
        expect(reactionSlot?.childElementCount).toBe(0);

        await openActionMenu();
        expect(document.querySelector(".post-history-menu-timestamp")?.textContent)
            .toBeTruthy();
        expect(screen.getByRole("menuitem", { name: "イベントJSONを表示" }))
            .toBeTruthy();
        expect(screen.getByRole("menuitem", { name: "ブロードキャスト" }))
            .toBeTruthy();
        expect(screen.queryByText(/コピー/)).toBeNull();
        expect(screen.queryByText(/返信を確認|返信を表示|返信を隠す/)).toBeNull();

        await fireEvent.click(
            screen.getByRole("menuitem", { name: "イベントJSONを表示" }),
        );
        await vi.runAllTicks();
        const rawJsonDialog = screen.getByRole("dialog", {
            name: "イベントJSON",
        });
        expect(rawJsonDialog.textContent).toContain('"content": "Preview body"');
        expect(screen.getByRole("dialog", { name: "宛先を指定" })).toBeTruthy();
    });

    it("NIP-88 アンケート（kind 1068）を表示し、返信・引用・リアクションを適用できる", async () => {
        const onApply = vi.fn(() => false);
        const target = resolvedTarget(1068, null, "好きな色は？", [
            ["option", "red", "赤"], ["option", "blue", "青"], ["polltype", "singlechoice"],
        ]);
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply,
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target }),
        });

        await enterNote();

        expect(screen.queryByText("このkindには対応していません。")).toBeNull();
        expect(document.querySelector(".target-preview-body")?.textContent).toContain("好きな色は？");
        expect(document.querySelector(".post-preview-poll")).toBeTruthy();
        for (const [action, label] of [["reply", "リプライ"], ["quote", "引用"], ["reaction", "reaction.action"]] as const) {
            await fireEvent.click(screen.getByRole("button", { name: label }));
            expect(onApply).toHaveBeenLastCalledWith(action, expect.objectContaining({
                kind: 1068, eventId: target.event.id, authorPubkey: target.event.pubkey,
                event: target.event, channelQuery: null,
            }));
        }
    });

    it("kind 42も投稿履歴と同じ返信・引用・空スロット構造を使用する", async () => {
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(42),
            }),
        });

        await enterNote();

        const channelPreview = document.querySelector(".channel-preview");
        const author = document.querySelector(".event-author");
        const content = document.querySelector(".event-content");
        expect(channelPreview).toBeTruthy();
        expect(author).toBeTruthy();
        expect(content).toBeTruthy();
        expect(
            channelPreview!.compareDocumentPosition(author!) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(
            author!.compareDocumentPosition(content!) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        const footer = document.querySelector(".post-preview-footer");
        expect(footer).toBeTruthy();
        expect(
            content!.compareDocumentPosition(footer!) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(document.querySelector(".post-preview-date")?.textContent).toBeTruthy();

        const footerActions = document.querySelector(
            ".post-preview-footer-actions",
        );
        const replyGroup = footerActions?.querySelector(
            ":scope > .post-preview-action-buttons-group",
        );
        expect(replyGroup?.contains(
            screen.getByRole("button", { name: "リプライ" }),
        )).toBe(true);
        expect(replyGroup?.contains(
            screen.getByRole("button", { name: "引用" }),
        )).toBe(true);
        expect(replyGroup?.querySelectorAll(":scope > .post-preview-action-cell"))
            .toHaveLength(3);
        expect(replyGroup?.querySelector(
            ".post-preview-footer-replies-slot",
        )).toBeTruthy();
        expect(replyGroup?.querySelector(
            ".post-preview-reaction-action-cell > .post-preview-footer-reaction-slot",
        )).toBeTruthy();
    });

    it("kind 1/42の解決済みtargetごとにreaction詳細を表示し、target変更で展開を解除する", async () => {
        const targetIds = ["a".repeat(64), "b".repeat(64), "c".repeat(64)];
        const emojiUrl = "https://example.com/reaction-party.png";
        for (const [index, targetEventId] of targetIds.slice(0, 2).entries()) {
            const prefix = index === 0 ? "d" : "e";
            relatedReactionMock.records.push(
                makeReactionRecord(targetEventId, prefix.repeat(64), "5".repeat(64), "+"),
                makeReactionRecord(
                    targetEventId,
                    (prefix === "d" ? "f" : "9").repeat(64),
                    "6".repeat(64),
                    ":party:",
                    [["emoji", "party", emojiUrl]],
                ),
            );
        }

        const targetA = resolvedTarget(1);
        targetA.event.id = targetIds[0];
        const targetB = resolvedTarget(42);
        targetB.event.id = targetIds[1];
        const emptyTarget = resolvedTarget(1);
        emptyTarget.event.id = targetIds[2];
        const resolver = {
            resolve: vi.fn((params: { pointer: { eventId: string } }) => ({
                promise: Promise.resolve({
                    status: "resolved" as const,
                    target: params.pointer.eventId === targetIds[1]
                        ? targetB
                        : params.pointer.eventId === targetIds[2]
                            ? emptyTarget
                            : targetA,
                }),
                cancel: vi.fn(),
            })),
        };
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver,
        });

        await enterNoteFor(targetIds[0]);
        const showButton = () => screen.getByRole("button", {
            name: "リアクション 2件を表示",
        });
        await waitFor(() => expect(showButton()).toBeTruthy());
        await fireEvent.click(showButton());
        await waitFor(() => expect(
            document.querySelectorAll(".post-preview-reaction-chip"),
        ).toHaveLength(2));
        expect(document.querySelectorAll(".post-preview-reaction-actor")).toHaveLength(2);
        // Emoji load results are applied together in a following task;
        // a zero-delay timer set during a fake-timer tick runs 1ms later.
        await vi.advanceTimersByTimeAsync(1);
        expect(screen.getByRole("img", { name: ":party:" })).toBeTruthy();
        expect(customEmojiMock.preloadCustomEmojiImageWithMeta).toHaveBeenCalledWith(emojiUrl, { signal: expect.any(AbortSignal) });
        expect(screen.getByRole("button", { name: "リプライ" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "引用" })).toBeTruthy();

        await enterNoteFor(targetIds[1]);
        await waitFor(() => expect(showButton()).toBeTruthy());
        expect(screen.queryByRole("button", { name: "リアクションを隠す" })).toBeNull();
        expect(document.querySelector(".post-preview-reactions-panel")).toBeNull();
        await fireEvent.click(showButton());
        await waitFor(() => expect(
            document.querySelectorAll(".post-preview-reaction-chip"),
        ).toHaveLength(2));
        expect(document.querySelectorAll(".post-preview-reaction-actor")).toHaveLength(2);
        await vi.advanceTimersByTimeAsync(1);
        expect(screen.getByRole("img", { name: ":party:" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "リプライ" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "引用" })).toBeTruthy();

        await enterNoteFor(targetIds[2]);
        await waitFor(() => expect(
            document.querySelector(
                ".post-preview-reaction-action-cell > .post-preview-footer-reaction-slot",
            ),
        ).toBeTruthy());
        expect(screen.queryByRole("button", { name: /リアクション/ })).toBeNull();

    });

    it("一時レコードはrelay由来を推測せずブロードキャストへ渡す", async () => {
        const resolved = resolvedTarget(42);
        resolved.relayHints = ["wss://input-and-fetch.example.com/"];
        resolved.channelContext!.relayHints = ["wss://read-only.example.com/"];
        resolved.channelContext!.channelRelays = ["wss://channel-write.example.com/"];
        resolved.channelQuery!.relayHints = ["wss://query.example.com/"];
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target: resolved }),
        });

        await enterNote();
        await openActionMenu();
        await fireEvent.click(
            screen.getByRole("menuitem", { name: "ブロードキャスト" }),
        );
        await vi.runAllTicks();

        const post = postActionMocks.broadcast.mock.calls[0][0].post;
        expect(post.createdAt).toBe(1);
        expect(post.postedAt).toBe(1_000);
        expect(post.relayHints).toEqual([
            "wss://input-and-fetch.example.com/",
        ]);
        expect(post.acceptedRelays).toEqual([]);
        expect("fetchedRelays" in post).toBe(false);
        expect(post.channelRelayHints).toEqual([
            "wss://channel-write.example.com/",
        ]);
        expect(post.rawEvent).toStrictEqual(resolved.event);
    });

    it("部分解決では日時だけを表示し、その他のkindでは引用とメニューだけを表示する", async () => {
        const partial = resolvedTarget(1).event;
        const { unmount } = render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "error",
                reason: "network",
                event: partial,
                authorProfile: null,
            }),
        });

        await enterNote();
        expect(document.querySelector(".post-preview-date")?.textContent).toBeTruthy();
        expect(screen.queryByRole("button", { name: "リプライ" })).toBeNull();
        expect(screen.queryByRole("button", { name: "引用" })).toBeNull();
        expect(screen.queryByRole("button", { name: "アクションを表示" }))
            .toBeNull();

        unmount();
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(30023),
            }),
        });
        await enterNote();
        expect(screen.queryByRole("button", { name: /リプライ|投稿する|reaction.action/ }))
            .toBeNull();
        expect(screen.getByRole("button", { name: "引用" })).toBeTruthy();
        expect(screen.queryByText("このkindには対応していません。")).toBeNull();
        expect(screen.getByRole("button", { name: "アクションを表示" }))
            .toBeTruthy();
    });

    it("チャンネルを確認できないkind 42はエラーと再試行を出したままリアクションとメニューを使える", async () => {
        const target = { ...resolvedTarget(42), channelContext: null, channelQuery: null,
            channelCreatorPubkey: null, channelPictureCacheEligible: false };
        const onApply = vi.fn(() => true);
        render(ComposerTargetDialog, { show: true, onClose: vi.fn(), onApply, rxNostr: {} as never,
            resolver: createResolver({ status: "error", reason: "channel-unavailable", event: target.event, target }) });
        await enterNote();
        expect(screen.getByText("チャンネルを確認できませんでした。")).toBeTruthy();
        expect(screen.getByRole("button", { name: "再試行" })).toBeTruthy();
        expect(screen.queryByRole("button", { name: /リプライ|引用/ })).toBeNull();
        expect(screen.getByRole("button", { name: "アクションを表示" })).toBeTruthy();
        await fireEvent.click(screen.getByRole("button", { name: "reaction.action" }));
        expect(onApply).toHaveBeenCalledWith("reaction", expect.objectContaining({ kind: 42, channelQuery: null }));
    });

    it("表示後にリレーで削除要求が見つかったら、操作を消して削除済みと表示する", async () => {
        let finish!: (deleted: boolean) => void;
        deletionCheckMock.check.mockReturnValueOnce({
            promise: new Promise<boolean>(resolve => { finish = resolve; }), cancel: vi.fn(),
        });
        render(ComposerTargetDialog, { show: true, onClose: vi.fn(), onApply: vi.fn(() => true),
            rxNostr: {} as never, resolver: createResolver({ status: "resolved", target: resolvedTarget(1) }) });
        await enterNote();
        expect(screen.getByRole("button", { name: "リプライ" })).toBeTruthy();
        finish(true);
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.getByText("このイベントは削除済みです。")).toBeTruthy();
        expect(screen.queryByRole("button", { name: /リプライ|引用|アクションを表示|再試行/ })).toBeNull();
    });

    it("入力を変えたら古い削除確認を中止し、遅れて届いた結果を反映しない", async () => {
        let finish!: (deleted: boolean) => void;
        const cancel = vi.fn();
        deletionCheckMock.check.mockReturnValueOnce({
            promise: new Promise<boolean>(resolve => { finish = resolve; }), cancel,
        });
        render(ComposerTargetDialog, { show: true, onClose: vi.fn(), onApply: vi.fn(() => true),
            rxNostr: {} as never, resolver: createResolver({ status: "resolved", target: resolvedTarget(1) }) });
        await enterNote();
        await enterNoteFor("9".repeat(64));
        expect(cancel).toHaveBeenCalled();
        finish(true);
        await vi.advanceTimersByTimeAsync(0);
        expect(screen.queryByText("このイベントは削除済みです。")).toBeNull();
        expect(screen.getByRole("button", { name: "リプライ" })).toBeTruthy();
    });

    it.each([1, 7])("kind %sの削除は自己投稿だけに表示し、キャンセル・送信中・失敗・再試行を扱う", async kind => {
        const target = resolvedTarget(kind);
        let resolveDeletion: ((value: { success: boolean }) => void) | undefined;
        postActionMocks.requestDeletion.mockReturnValueOnce(
            new Promise((resolve) => {
                resolveDeletion = resolve;
            }),
        );
        const onClose = vi.fn();
        render(ComposerTargetDialog, {
            show: true,
            onClose,
            onApply: vi.fn(() => true),
            pubkeyHex: target.event.pubkey,
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target }),
        });

        await enterNote();
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "削除" }));
        let confirmDialog = screen.getByRole("alertdialog");
        await fireEvent.click(within(confirmDialog).getByRole("button", {
            name: "キャンセル",
        }));
        expect(postActionMocks.requestDeletion).not.toHaveBeenCalled();

        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "削除" }));
        confirmDialog = screen.getByRole("alertdialog");
        const confirmButton = within(confirmDialog).getByRole("button", {
            name: "送信",
        });
        const confirmClick = fireEvent.click(confirmButton);
        void fireEvent.click(confirmButton);
        await vi.runAllTicks();
        expect(postActionMocks.requestDeletion).toHaveBeenCalledTimes(1);
        expect(
            (within(confirmDialog).getByRole("button", {
                name: "送信中",
            }) as HTMLButtonElement).disabled,
        ).toBe(true);

        resolveDeletion?.({ success: false });
        await confirmClick;
        await vi.runAllTicks();
        expect(onClose).not.toHaveBeenCalled();
        expect(screen.getByRole("alertdialog").getAttribute("data-state"))
            .toBe("closed");
        expect(screen.getByText("削除リクエストの送信に失敗しました"))
            .toBeTruthy();

        postActionMocks.requestDeletion.mockResolvedValueOnce({
            success: true,
            deletedAt: 2,
            deletionEventId: "8".repeat(64),
        });
        await openActionMenu();
        expect(
            screen.getByRole("menuitem", { name: "削除" }).hasAttribute(
                "data-disabled",
            ),
        ).toBe(false);
        await fireEvent.click(screen.getByRole("menuitem", { name: "削除" }));
        await fireEvent.click(
            within(screen.getByRole("alertdialog")).getByRole("button", {
                name: "送信",
            }),
        );
        await vi.runAllTicks();
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("他人の投稿では削除を表示せず、入力変更後の古い送信結果を反映しない", async () => {
        let resolveBroadcast: ((value: { success: boolean }) => void) | undefined;
        postActionMocks.broadcast.mockReturnValueOnce(
            new Promise((resolve) => {
                resolveBroadcast = resolve;
            }),
        );
        render(ComposerTargetDialog, {
            show: true,
            onClose: vi.fn(),
            onApply: vi.fn(() => true),
            pubkeyHex: "f".repeat(64),
            rxNostr: {} as never,
            resolver: createResolver({
                status: "resolved",
                target: resolvedTarget(1),
            }),
        });

        await enterNote();
        await openActionMenu();
        expect(screen.queryByRole("menuitem", { name: "削除" })).toBeNull();
        void fireEvent.click(
            screen.getByRole("menuitem", { name: "ブロードキャスト" }),
        );
        await fireEvent.input(screen.getByLabelText("Nostrイベント"), {
            target: { value: nip19.noteEncode("5".repeat(64)) },
        });
        await vi.advanceTimersByTimeAsync(250);
        resolveBroadcast?.({ success: false });
        await vi.runAllTicks();

        expect(screen.queryByText("ブロードキャストに失敗しました")).toBeNull();
        expect(screen.getByRole("button", { name: "リプライ" })).toBeTruthy();
    });

    it.each([1, 7])("kind %sの入力変更後に完了した古い削除結果では親ダイアログを閉じない", async kind => {
        const target = resolvedTarget(kind);
        let resolveDeletion:
            | ((value: {
                  success: boolean;
                  deletedAt: number;
                  deletionEventId: string;
              }) => void)
            | undefined;
        postActionMocks.requestDeletion.mockReturnValueOnce(
            new Promise((resolve) => {
                resolveDeletion = resolve;
            }),
        );
        const onClose = vi.fn();
        render(ComposerTargetDialog, {
            show: true,
            onClose,
            onApply: vi.fn(() => true),
            pubkeyHex: target.event.pubkey,
            rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target }),
        });

        await enterNote();
        await openActionMenu();
        await fireEvent.click(screen.getByRole("menuitem", { name: "削除" }));
        const confirmClick = fireEvent.click(
            within(screen.getByRole("alertdialog")).getByRole("button", {
                name: "送信",
            }),
        );
        await fireEvent.input(screen.getByLabelText("Nostrイベント"), {
            target: { value: nip19.noteEncode("6".repeat(64)) },
        });
        await vi.advanceTimersByTimeAsync(250);
        resolveDeletion?.({
            success: true,
            deletedAt: 2,
            deletionEventId: "8".repeat(64),
        });
        await confirmClick;
        await vi.runAllTicks();

        expect(onClose).not.toHaveBeenCalled();
        expect(screen.queryByText("削除リクエストの送信に失敗しました"))
            .toBeNull();
        expect(screen.getByRole("button", { name: "リプライ" })).toBeTruthy();
    });

    it("通信失敗は再試行でき、閉じる時に進行中taskと入力を破棄する", async () => {
        const cancel = vi.fn();
        const resolver = {
            resolve: vi.fn()
                .mockReturnValueOnce({
                    promise: Promise.resolve({
                        status: "error",
                        reason: "timeout",
                    }),
                    cancel,
                })
                .mockReturnValueOnce({
                    promise: new Promise<ComposerTargetResolveResult>(() => undefined),
                    cancel,
                }),
        };
        const onClose = vi.fn();
        const { rerender } = render(ComposerTargetDialog, {
            show: true,
            onClose,
            onApply: vi.fn(() => true),
            rxNostr: {} as never,
            resolver,
        });

        await enterNote();
        await fireEvent.click(screen.getByRole("button", { name: "再試行" }));
        await vi.advanceTimersByTimeAsync(250);
        expect(resolver.resolve).toHaveBeenCalledTimes(2);

        await fireEvent.click(screen.getByRole("button", { name: "閉じる" }));
        expect(cancel).toHaveBeenCalled();
        expect(onClose).toHaveBeenCalledTimes(1);
        // The parent owns `show` and applies the close callback to that prop.
        await rerender({ show: false });
        vi.advanceTimersToNextFrame();
        await waitFor(() => expect(screen.queryByLabelText("Nostrイベント")).toBeNull());
        await rerender({ show: true });
        expect((screen.getByLabelText("Nostrイベント") as HTMLInputElement).value).toBe("");
        expect(screen.queryByRole("button", { name: "再試行" })).toBeNull();
    });
});

describe("ComposerTargetDialog quote cards", () => {
    beforeEach(() => { vi.useFakeTimers(); relatedReactionMock.records = []; });
    afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

    function quoteChain() {
        const level3 = signInteraction(1, "third level");
        const level2 = signInteraction(1, `quote of a quote nostr:${nip19.noteEncode(level3.id)}`,
            [["q", level3.id, "", level3.pubkey]]);
        const level1 = signInteraction(1, `first quote nostr:${nip19.noteEncode(level2.id)}`,
            [["q", level2.id, "", level2.pubkey]]);
        const events = new Map([level1, level2, level3].map((event) => [event.id, event]));
        const fetchEventById = vi.fn((_runtime: unknown, params: { eventId: string }) => ({
            promise: Promise.resolve({ event: events.get(params.eventId) ?? null, relayUrl: "wss://quote.example/" }),
            cancel: vi.fn(),
        }));
        const runtime = {} as never;
        const quoteResolver = createPostHistoryRelatedTargetResolver({ requireFullVerification: true,
            getShow: () => true, getRxNostr: () => runtime, getRelayConfig: () => null,
            postHistoryRepositoryImpl: { getByEventId: vi.fn(async () => null) },
            contextFetchService: { fetchEventById },
            deletionRequestsRepositoryImpl: { getDeletedTargets: vi.fn(async () => new Map()), upsertValidDeletionRequests: vi.fn() },
            deletionFetchService: { fetchDeletionRequests: vi.fn(() => ({ promise: Promise.resolve({ status: "success" as const,
                events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() })) },
            profileSyncCoordinator: { ensureProfile: () => null, subscribe: () => () => undefined, reset: vi.fn(), dispose: vi.fn() },
        });
        return { level1, level2, level3, fetchEventById, quoteResolver };
    }

    async function settle() {
        for (let index = 0; index < 10; index++) {
            await vi.advanceTimersByTimeAsync(10);
            await vi.runAllTicks();
        }
    }

    it("shows the target's quote and the quote of that quote, but nothing further", async () => {
        const { level1, level2, level3, fetchEventById, quoteResolver } = quoteChain();
        const quoteUri = `nostr:${nip19.noteEncode(level1.id)}`;
        const target = { ...resolvedTarget(1, null, `target body ${quoteUri}`, [["q", level1.id, "", level1.pubkey]]) };
        render(ComposerTargetDialog, { show: true, onClose: vi.fn(), onApply: vi.fn(() => true), rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target }), quoteResolver });
        await enterNote();
        await settle();

        const preview = screen.getByRole("region", { name: "イベントのプレビュー" });
        await waitFor(() => expect(preview.textContent).toContain("quote of a quote"));
        // The target and the first quote show their quotes as cards, so the URIs leave their text.
        expect(preview.textContent).not.toContain(quoteUri);
        expect(preview.textContent).not.toContain(`nostr:${nip19.noteEncode(level2.id)}`);
        // The last level keeps its own URI and draws no card for it.
        expect(preview.textContent).toContain(`nostr:${nip19.noteEncode(level3.id)}`);
        expect(preview.textContent).not.toContain("third level");
        const nestedCard = preview.querySelector(".post-history-related-card .post-history-related-card");
        expect(nestedCard?.textContent).toContain("quote of a quote");
        expect(fetchEventById.mock.calls.map(([, params]) => params.eventId)).not.toContain(level3.id);
    });

    it("shows quotes inside a repost target", async () => {
        const { level1, quoteResolver } = quoteChain();
        const reposted = signInteraction(1, "reposted post", [["q", level1.id, "", level1.pubkey]]);
        const outer = signInteraction(6, "", [["e", reposted.id, "wss://related.example/"], ["p", reposted.pubkey]]);
        const target = { ...resolvedTarget(6), event: outer };
        const fetchEventById = vi.fn(() => ({ promise: Promise.resolve({ event: reposted, relayUrl: "wss://related.example/" }), cancel: vi.fn() }));
        const runtime = {} as never;
        const relatedResolver = createPostHistoryRelatedTargetResolver({ requireFullVerification: true,
            getShow: () => true, getRxNostr: () => runtime, getRelayConfig: () => null,
            postHistoryRepositoryImpl: { getByEventId: vi.fn(async () => null) },
            contextFetchService: { fetchEventById },
            deletionRequestsRepositoryImpl: { getDeletedTargets: vi.fn(async () => new Map()), upsertValidDeletionRequests: vi.fn() },
            deletionFetchService: { fetchDeletionRequests: vi.fn(() => ({ promise: Promise.resolve({ status: "success" as const,
                events: [], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() })) },
            profileSyncCoordinator: { ensureProfile: () => null, subscribe: () => () => undefined, reset: vi.fn(), dispose: vi.fn() },
        });
        render(ComposerTargetDialog, { show: true, onClose: vi.fn(), onApply: vi.fn(() => true), rxNostr: {} as never,
            resolver: createResolver({ status: "resolved", target }), relatedResolver, quoteResolver });
        await enterNoteFor(outer.id);
        await settle();

        const preview = screen.getByRole("region", { name: "イベントのプレビュー" });
        await waitFor(() => {
            const repostCard = preview.querySelector(".post-history-repost .post-history-related-card");
            expect(repostCard?.textContent).toContain("reposted post");
            expect(repostCard?.querySelector(".post-history-related-card")?.textContent).toContain("first quote");
            expect(repostCard?.textContent).toContain("quote of a quote");
        });
    });
});
