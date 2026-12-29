import { cleanup, fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { nip19 } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PostContentPreview from "../../components/PostContentPreview.svelte";
import PostContentPreviewGatedSlotHarness from "./fixtures/PostContentPreviewGatedSlotHarness.svelte";
import { buildPostContentRenderModel, type SensitiveBodyLoader, type SensitiveBodyCacheStatus } from "../../lib/postContentPreview";
import { stripPostHistoryInlineQuoteUrisForDisplay } from "../../lib/postHistoryQuoteUtils";
import { createDeferred } from "../deferredTestUtils";
import { setPollVoterProfileSource, setPollVotesFetcher, setPollVoting } from "../../lib/pollResults";

describe("PostContentPreview Content Warning", () => {
    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
    });

    afterEach(() => cleanup());

    it("renders the footer even while gated and renders body -> footer -> afterContentAndMedia after reveal", async () => {
        const view = render(PostContentPreviewGatedSlotHarness);

        const footer = view.getByTestId("preview-footer");
        expect(footer).toBeTruthy();
        expect(view.queryByTestId("quoted-card")).toBeNull();
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        const body = screen.getByText("parent body");
        const quote = view.getByTestId("quoted-card");
        expect(body.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(footer.compareDocumentPosition(quote) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("renders body -> footer -> afterContentAndMedia without Content Warning", () => {
        const view = render(PostContentPreviewGatedSlotHarness, { contentWarning: false });
        const body = screen.getByText("parent body");
        const footer = view.getByTestId("preview-footer");
        const quote = view.getByTestId("quoted-card");
        expect(body.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(footer.compareDocumentPosition(quote) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("applies an optional display-only resolver to revealed payload text", async () => {
        const quoteId = "1".repeat(64);
        const unrelatedId = "2".repeat(64);
        const matchingUri = `nostr:${nip19.neventEncode({ id: quoteId })}`;
        const unrelatedUri = `nostr:${nip19.noteEncode(unrelatedId)}`;
        const rawBody = `before ${matchingUri} after ${unrelatedUri}`;
        const model = buildPostContentRenderModel({
            sourceContent: "",
            tags: [["content-warning", "spoiler"], ["q", quoteId]],
        });
        const view = render(PostContentPreview, {
            props: {
                model,
                contentWarningEventId: "quote-payload-event",
                loadSensitiveBody: async () => rawBody,
                resolveSensitiveDisplayContent: (body) =>
                    stripPostHistoryInlineQuoteUrisForDisplay({
                        content: body,
                        tags: model.sourceTags,
                    }),
            },
        });

        expect(view.container.textContent).not.toContain(matchingUri);
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        expect(view.container.textContent).not.toContain(matchingUri);
        expect(view.container.textContent).toContain("before after");
        expect(view.container.textContent).toContain(unrelatedUri);
    });

    it.each(["account", "runtime"])("cancels obsolete same-ID loaders when %s changes", async (changedScope) => {
        const pending = createDeferred<string | null>();
        let signal: AbortSignal | undefined;
        const first: SensitiveBodyLoader = vi.fn((input) => { signal = input; return pending.promise; });
        const runtime = {};
        first.scope = { runtime, ownerPubkey: "first" };
        const second: SensitiveBodyLoader = vi.fn(async () => "current body");
        second.scope = {
            runtime: changedScope === "runtime" ? {} : runtime,
            ownerPubkey: changedScope === "account" ? "second" : "first",
        };
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"]] });
        const view = render(PostContentPreview, { model, contentWarningEventId: "same-id", loadSensitiveBody: first });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        await view.rerender({ model, contentWarningEventId: "same-id", loadSensitiveBody: second });
        expect(signal?.aborted).toBe(true);
        pending.resolve("obsolete body");
        await tick();
        expect(screen.queryByText("obsolete body")).toBeNull();
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        expect(screen.getByText("current body")).toBeTruthy();
        view.unmount();
    });

    it("aborts a pending reveal and releases cache observation when unmounted", async () => {
        const pending = createDeferred<string | null>();
        let signal: AbortSignal | undefined;
        const unsubscribe = vi.fn();
        const loader: SensitiveBodyLoader = vi.fn((input) => { signal = input; return pending.promise; });
        loader.observe = () => unsubscribe;
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"]] });
        const view = render(PostContentPreview, { model, contentWarningEventId: "unmounted", loadSensitiveBody: loader });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        view.unmount();
        expect(signal?.aborted).toBe(true);
        expect(unsubscribe).toHaveBeenCalledOnce();
        pending.resolve("obsolete body");
        await tick();
        expect(screen.queryByText("obsolete body")).toBeNull();
    });

    it("observes deletion/import changes and hides a revealed payload without remounting", async () => {
        let changed: ((status: SensitiveBodyCacheStatus) => void) | undefined;
        const unsubscribe = vi.fn();
        const loader: SensitiveBodyLoader = vi.fn(async () => "cached body");
        loader.observe = (callback) => { changed = callback; return unsubscribe; };
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"]] });
        const view = render(PostContentPreview, { model, contentWarningEventId: "same-id", loadSensitiveBody: loader });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        expect(screen.getByText("cached body")).toBeTruthy();
        changed?.("deleted");
        await tick();
        expect(screen.queryByText("cached body")).toBeNull();
        expect(screen.getByRole("button", { name: "再試行" })).toBeTruthy();
        view.unmount();
        expect(unsubscribe).toHaveBeenCalledOnce();
    });

    it("loads custom emoji from the revealed payload model, not the empty Structure", async () => {
        const emoji = createDeferred<{ ready: boolean; aspectRatio: number }>();
        const loader: SensitiveBodyLoader = vi.fn(async () => "reward :party:");
        loader.loadEmoji = vi.fn(() => emoji.promise);
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"], ["emoji", "party", "https://example.com/party.webp"]] });
        const view = render(PostContentPreview, { model, contentWarningEventId: "emoji-id", loadSensitiveBody: loader });
        expect(loader.loadEmoji).not.toHaveBeenCalled();
        expect(view.container.querySelector("img")).toBeNull();
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        expect(loader.loadEmoji).toHaveBeenCalledWith("https://example.com/party.webp");
        emoji.resolve({ ready: true, aspectRatio: 1 });
        await tick();
        await tick();
        expect(view.container.querySelector('img[src="https://example.com/party.webp"]')).toBeTruthy();
    });

    it("sizes a revealed payload emoji from the aspect ratio its loader resolves later", async () => {
        const emoji = createDeferred<{ ready: boolean; aspectRatio: number }>();
        const loader: SensitiveBodyLoader = vi.fn(async () => "wide :banner:");
        loader.loadEmoji = vi.fn(() => emoji.promise);
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"], ["emoji", "banner", "https://example.com/banner.webp"]] });
        const view = render(PostContentPreview, { model, contentWarningEventId: "wide-emoji-id", loadSensitiveBody: loader });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        const slot = () => view.container.querySelector(".post-history-custom-emoji-slot");
        expect(slot()?.getAttribute("style")).toContain("width: 30px");

        emoji.resolve({ ready: true, aspectRatio: 3 });
        await tick();
        await tick();

        expect(view.container.querySelector('img[src="https://example.com/banner.webp"]')).toBeTruthy();
        expect(slot()?.getAttribute("style")).toContain("width: 90px");
    });

    it("does not reload a payload emoji the parent already loaded and keeps the parent metadata", async () => {
        const url = "https://example.com/party.webp";
        const loader: SensitiveBodyLoader = vi.fn(async () => "reward :party:");
        loader.loadEmoji = vi.fn(async () => ({ ready: true, aspectRatio: 1 }));
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"], ["emoji", "party", url]] });
        const view = render(PostContentPreview, {
            model,
            contentWarningEventId: "parent-ready-id",
            loadSensitiveBody: loader,
            emojiLoadStateByUrl: { [url]: "ready" },
            emojiImageMetaByUrl: { [url]: { aspectRatio: 2 } },
        });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        await tick();

        expect(loader.loadEmoji).not.toHaveBeenCalled();
        expect(view.container.querySelector(`img[src="${url}"]`)).toBeTruthy();
        expect(view.container.querySelector(".post-history-custom-emoji-slot")?.getAttribute("style"))
            .toContain("width: 60px");
    });

    it("lets a successful payload emoji load override a failed parent state", async () => {
        const url = "https://example.com/party.webp";
        const loader: SensitiveBodyLoader = vi.fn(async () => "reward :party:");
        loader.loadEmoji = vi.fn(async () => ({ ready: true, aspectRatio: 1 }));
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"], ["emoji", "party", url]] });
        const view = render(PostContentPreview, {
            model,
            contentWarningEventId: "parent-failed-id",
            loadSensitiveBody: loader,
            emojiLoadStateByUrl: { [url]: "failed" },
        });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        await tick();
        await tick();

        expect(loader.loadEmoji).toHaveBeenCalledOnce();
        expect(view.container.querySelector(".post-history-custom-emoji-failed")).toBeNull();
        expect(view.container.querySelector(`img[src="${url}"]`)).toBeTruthy();
    });

    it("shows the shortcode fallback when the payload emoji loader rejects", async () => {
        const loader: SensitiveBodyLoader = vi.fn(async () => "reward :party:");
        loader.loadEmoji = vi.fn(async () => { throw new Error("network"); });
        const model = buildPostContentRenderModel({ sourceContent: "", tags: [["content-warning"], ["emoji", "party", "https://example.com/party.webp"]] });
        const view = render(PostContentPreview, { model, contentWarningEventId: "reject-id", loadSensitiveBody: loader });
        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        await tick();
        await tick();

        const failed = view.container.querySelector(".post-history-custom-emoji-failed");
        expect(failed?.getAttribute("aria-label")).toBe(":party:");
        expect(view.container.querySelector("img")).toBeNull();
    });

    it("hides body and media until revealed, then resets when the preview event changes", async () => {
        const firstModel = buildPostContentRenderModel({
            sourceContent: "",
            tags: [[
                "content-warning",
                "Spoiler reason",
                "protected first body https://example.com/first.jpg",
            ]],
        });
        const secondModel = buildPostContentRenderModel({
            sourceContent: "",
            tags: [["content-warning", "Second reason", "protected second body"]],
        });
        const view = render(PostContentPreview, {
            props: {
                model: firstModel,
                contentWarningEventId: "event-1",
            },
        });

        expect(screen.getByText("Spoiler reason")).toBeTruthy();
        expect(screen.queryByText(/protected first body/)).toBeNull();
        expect(view.container.querySelector(".post-preview-media")).toBeNull();

        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));
        expect(screen.getByText(/protected first body/)).toBeTruthy();
        expect(view.container.querySelector(".post-preview-media")).toBeTruthy();

        await view.rerender({
            model: secondModel,
            contentWarningEventId: "event-2",
        });
        await tick();

        expect(screen.getByText("Second reason")).toBeTruthy();
        expect(screen.queryByText("protected second body")).toBeNull();
        expect(screen.getByRole("button", { name: "本文を表示" })).toBeTruthy();
    });

    it("renders fail-closed CW body as literal text only after explicit reveal", async () => {
        const literalBody = "<script>window.pwned = true</script> <b>エ゛ッ</b>";
        const model = buildPostContentRenderModel({
            sourceContent: "",
            tags: [["content-warning", "実験", literalBody]],
        });
        const view = render(PostContentPreview, {
            props: { model, contentWarningEventId: "literal-cw-event" },
        });

        expect(screen.queryByText(literalBody)).toBeNull();
        expect(view.container.querySelector("script, b")).toBeNull();

        await fireEvent.click(screen.getByRole("button", { name: "本文を表示" }));

        expect(screen.getByText(literalBody)).toBeTruthy();
        expect(view.container.querySelector("script, b")).toBeNull();
        expect((window as Window & { pwned?: boolean }).pwned).toBeUndefined();
    });

    function createTrackedMap<T extends Record<string, unknown>>(target: T) {
        let ownKeysCount = 0;
        let stringGetCount = 0;
        const proxy = new Proxy(target, {
            ownKeys(obj) {
                ownKeysCount += 1;
                return Reflect.ownKeys(obj);
            },
            get(obj, prop, receiver) {
                if (typeof prop === "string") {
                    stringGetCount += 1;
                }
                return Reflect.get(obj, prop, receiver);
            },
        });
        return {
            proxy,
            get ownKeysCount() {
                return ownKeysCount;
            },
            get stringGetCount() {
                return stringGetCount;
            },
        };
    }

    it("does not read or spread emoji props when a preview has no emoji", async () => {
        const model = buildPostContentRenderModel({
            sourceContent: "plain post without custom emoji",
            tags: [],
        });
        const initialStates = createTrackedMap({ "https://example.com/a.webp": "loading" as const });
        const initialMeta = createTrackedMap({});
        const view = render(PostContentPreview, {
            props: {
                model,
                emojiLoadStateByUrl: initialStates.proxy,
                emojiImageMetaByUrl: initialMeta.proxy,
            },
        });
        await tick();

        expect(initialStates.ownKeysCount).toBe(0);
        expect(initialStates.stringGetCount).toBe(0);
        expect(initialMeta.ownKeysCount).toBe(0);
        expect(initialMeta.stringGetCount).toBe(0);

        const updatedStates = createTrackedMap({ "https://example.com/a.webp": "ready" as const });
        const updatedMeta = createTrackedMap({ "https://example.com/a.webp": { aspectRatio: 2 } });
        await view.rerender({
            model,
            emojiLoadStateByUrl: updatedStates.proxy,
            emojiImageMetaByUrl: updatedMeta.proxy,
        });
        await tick();

        expect(updatedStates.ownKeysCount).toBe(0);
        expect(updatedStates.stringGetCount).toBe(0);
        expect(updatedMeta.ownKeysCount).toBe(0);
        expect(updatedMeta.stringGetCount).toBe(0);
    });

    it("does not spread parent emoji props when CW payload emoji maps are empty and updates non-square width", async () => {
        const url = "https://example.com/banner.webp";
        const model = buildPostContentRenderModel({
            sourceContent: "wide :banner:",
            tags: [["emoji", "banner", url]],
        });
        const initialStates = createTrackedMap({ [url]: "loading" as const });
        const initialMeta = createTrackedMap({});
        const view = render(PostContentPreview, {
            props: {
                model,
                emojiLoadStateByUrl: initialStates.proxy,
                emojiImageMetaByUrl: initialMeta.proxy,
            },
        });
        await tick();

        expect(initialStates.ownKeysCount).toBe(0);
        expect(initialMeta.ownKeysCount).toBe(0);
        expect(
            view.container.querySelector(".post-history-custom-emoji-slot")?.getAttribute("style"),
        ).toContain("width: 30px");

        const updatedStates = createTrackedMap({ [url]: "ready" as const });
        const updatedMeta = createTrackedMap({ [url]: { aspectRatio: 2.5 } });
        await view.rerender({
            model,
            emojiLoadStateByUrl: updatedStates.proxy,
            emojiImageMetaByUrl: updatedMeta.proxy,
        });
        await tick();

        expect(updatedStates.ownKeysCount).toBe(0);
        expect(updatedMeta.ownKeysCount).toBe(0);
        expect(view.container.querySelector(`img[src="${url}"]`)).toBeTruthy();
        expect(
            view.container.querySelector(".post-history-custom-emoji-slot")?.getAttribute("style"),
        ).toContain("width: 75px");
    });
});

describe("PostContentPreview poll", () => {
    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
    });

    afterEach(() => cleanup());

    it("shows NIP-88 poll options and meta below the question", () => {
        const model = buildPostContentRenderModel({
            kind: 1068,
            sourceContent: "好きな色は？",
            tags: [["option", "a1", "赤"], ["option", "b2", "青"], ["polltype", "multiplechoice"]],
        });
        const view = render(PostContentPreview, { model });
        expect(view.getByText("好きな色は？")).toBeTruthy();
        const items = view.getAllByRole("listitem").map((item) => item.textContent?.trim());
        expect(items).toEqual(["赤", "青"]);
        expect(view.container.querySelector(".post-preview-poll .poll-summary-marker.multiple")).toBeTruthy();
    });

    it("shows interim vote counts for a poll with an event id", async () => {
        const pollId = "a".repeat(64);
        const vote = (pubkey: string, response: string) => ({ id: pubkey.repeat(64), pubkey: pubkey.repeat(64), kind: 1018,
            created_at: 1, content: "", tags: [["e", pollId], ["response", response]], sig: "f".repeat(128) });
        setPollVotesFetcher(async () => [vote("1", "a1"), vote("2", "a1"), vote("3", "b2"), vote("4", "a1")]);
        const load = vi.fn();
        setPollVoterProfileSource({
            read: (pubkey) => pubkey === "1".repeat(64)
                ? { name: "nanashi", displayName: "ナナシ", picture: "", npub: "", pubkeyHex: pubkey } as never : undefined,
            load,
        });
        try {
            const model = buildPostContentRenderModel({
                kind: 1068,
                eventId: pollId,
                sourceContent: "好きな色は？",
                tags: [["option", "a1", "赤"], ["option", "b2", "青"]],
            });
            const view = render(PostContentPreview, { model });
            expect(await view.findByText("3票 (75%)")).toBeTruthy();
            expect(view.getByText("1票 (25%)")).toBeTruthy();
            expect(view.getByText("途中経過 4人")).toBeTruthy();
            expect(view.queryByRole("list", { name: "「赤」の投票者" })).toBeNull();
            await fireEvent.click(view.getByRole("button", { name: "投票者" }));
            const voters = view.getByRole("list", { name: "「赤」の投票者" });
            expect([...voters.querySelectorAll(".poll-summary-voter-name")].map((el) => el.textContent)).toHaveLength(3);
            expect(view.getByText("ナナシ")).toBeTruthy();
            expect(load).toHaveBeenCalledWith(expect.arrayContaining([{ pubkey: "1".repeat(64), relayHints: [] }]));
            await fireEvent.click(view.getByRole("button", { name: "投票者を隠す" }));
            expect(view.queryByRole("list", { name: "「赤」の投票者" })).toBeNull();
        } finally {
            setPollVotesFetcher(null);
            setPollVoterProfileSource(null);
        }
    });

    it("loads results once the vote fetcher is registered after the preview appears", async () => {
        const pollId = "b".repeat(64);
        const model = buildPostContentRenderModel({
            kind: 1068,
            eventId: pollId,
            sourceContent: "どれ？",
            tags: [["option", "a1", "赤"], ["option", "b2", "青"], ["polltype", "multiplechoice"]],
        });
        const view = render(PostContentPreview, { model });
        expect(view.queryByText("途中経過 2人")).toBeNull();
        try {
            setPollVotesFetcher(async () => [
                { id: "1".repeat(64), pubkey: "1".repeat(64), kind: 1018, created_at: 1, content: "",
                    tags: [["e", pollId], ["response", "a1"], ["response", "b2"]], sig: "f".repeat(128) },
                { id: "2".repeat(64), pubkey: "2".repeat(64), kind: 1018, created_at: 1, content: "",
                    tags: [["e", pollId], ["response", "a1"]], sig: "f".repeat(128) },
            ]);
            expect(await view.findByText("途中経過 2人")).toBeTruthy();
            // 複数選択の割合は投票した人に対する割合
            expect(view.getByText("2票 (100%)")).toBeTruthy();
            expect(view.getByText("1票 (50%)")).toBeTruthy();
        } finally {
            setPollVotesFetcher(null);
        }
    });

    it("lets a signed-in user pick options and vote from the preview", async () => {
        const pollId = "c".repeat(64);
        const me = "9".repeat(64);
        setPollVotesFetcher(async () => []);
        const submit = vi.fn(async (request: { responses: string[] }) => ({ success: true, event: {
            id: "8".repeat(64), pubkey: me, kind: 1018, created_at: 1, content: "", sig: "f".repeat(128),
            tags: [["e", pollId], ...request.responses.map((id) => ["response", id])] } }));
        setPollVoting({ pubkey: me, submit });
        try {
            const model = buildPostContentRenderModel({
                kind: 1068, eventId: pollId, sourceContent: "どれ？",
                tags: [["option", "a1", "赤"], ["option", "b2", "青"], ["polltype", "multiplechoice"], ["relay", "wss://poll.example"]],
            });
            const view = render(PostContentPreview, { model });
            const voteButton = await view.findByRole("button", { name: "投票する" });
            expect((voteButton as HTMLButtonElement).disabled).toBe(true);
            await fireEvent.click(view.getByRole("button", { name: /赤/ }));
            await fireEvent.click(view.getByRole("button", { name: /青/ }));
            expect(view.getByRole("button", { name: /赤/ }).getAttribute("aria-pressed")).toBe("true");
            await fireEvent.click(voteButton);
            expect(submit).toHaveBeenCalledWith({ pollId, pollType: "multiplechoice", optionIds: ["a1", "b2"],
                responses: ["a1", "b2"], endsAt: null, relays: ["wss://poll.example"] });
            expect(await view.findByText("投票しました")).toBeTruthy();
            expect(await view.findByText("途中経過 1人")).toBeTruthy();
            expect(view.getByRole("button", { name: "投票を変更" })).toBeTruthy();
        } finally {
            setPollVotesFetcher(null);
            setPollVoting(null);
        }
    });

    it("explains a missing write relay and drops the selection when the account changes", async () => {
        const pollId = "e".repeat(64);
        setPollVotesFetcher(async () => []);
        setPollVoting({ pubkey: "9".repeat(64), submit: vi.fn(async () => ({ success: false, error: "no_write_relays" })) });
        try {
            const model = buildPostContentRenderModel({ kind: 1068, eventId: pollId, sourceContent: "どれ？",
                tags: [["option", "a1", "赤"], ["option", "b2", "青"]] });
            const view = render(PostContentPreview, { model });
            await fireEvent.click(await view.findByRole("button", { name: /赤/ }));
            await fireEvent.click(view.getByRole("button", { name: "投票する" }));
            expect(await view.findByText("書き込みリレーが設定されていないため投票できません")).toBeTruthy();
            setPollVoting({ pubkey: "7".repeat(64), submit: vi.fn() });
            await tick();
            await tick();
            expect(view.queryByText("書き込みリレーが設定されていないため投票できません")).toBeNull();
            expect(view.getByRole("button", { name: /赤/ }).getAttribute("aria-pressed")).toBe("false");
        } finally {
            setPollVotesFetcher(null);
            setPollVoting(null);
        }
    });

    it("does not offer voting for an ended poll or without a signer", async () => {
        const pollId = "d".repeat(64);
        setPollVotesFetcher(async () => []);
        setPollVoting({ pubkey: "9".repeat(64), submit: vi.fn() });
        try {
            const ended = buildPostContentRenderModel({ kind: 1068, eventId: pollId, sourceContent: "終わった",
                tags: [["option", "a1", "赤"], ["option", "b2", "青"], ["endsAt", "1000"]] });
            const view = render(PostContentPreview, { model: ended });
            expect(await view.findByText("結果 0人")).toBeTruthy();
            expect(view.queryByRole("button", { name: "投票する" })).toBeNull();
            cleanup();
            setPollVoting(null);
            const open = buildPostContentRenderModel({ kind: 1068, eventId: pollId, sourceContent: "まだ",
                tags: [["option", "a1", "赤"], ["option", "b2", "青"]] });
            const second = render(PostContentPreview, { model: open });
            expect(await second.findByText("途中経過 0人")).toBeTruthy();
            expect(second.queryByRole("button", { name: "投票する" })).toBeNull();
        } finally {
            setPollVotesFetcher(null);
            setPollVoting(null);
        }
    });

    it("does not show poll details for other kinds", () => {
        const model = buildPostContentRenderModel({ kind: 1, sourceContent: "本文", tags: [["option", "a1", "赤"]] });
        const view = render(PostContentPreview, { model });
        expect(view.container.querySelector(".post-preview-poll")).toBeNull();
    });
});
