import { fireEvent, render, screen } from "@testing-library/svelte";
import { readable } from "svelte/store";
import { describe, expect, it, vi } from "vitest";
import { createRawSnippet } from "svelte";

vi.mock("svelte-i18n", () => ({
    _: readable((key: string) => key),
}));

const zapMocks = vi.hoisted(() => ({
    auth: { type: "nsec", pubkey: "f".repeat(64) } as { type: string; pubkey: string },
    metadataRawByPubkey: new Map<string, string>(),
}));
vi.mock("../../stores/authStore.svelte", () => ({
    authState: { get value() { return zapMocks.auth; } },
}));
vi.mock("../../lib/profileMetadataCache.svelte", () => ({
    profileMetadataCache: {
        getReactiveEntry: (pubkey: string) => {
            const metadataRaw = zapMocks.metadataRawByPubkey.get(pubkey);
            return metadataRaw === undefined ? null : { metadataRaw };
        },
    },
}));

import PostHistoryPostActions from "../../components/PostHistoryPostActions.svelte";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";

function createPost(eventId: string): PostHistoryRecord {
    return {
        id: eventId,
        eventId,
        pubkeyHex: "a".repeat(64),
        kind: 1,
        content: "post",
        tags: [],
        createdAt: 1_700_000_000_000,
        postedAt: 1_700_000_000_000,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: null,
        updatedAt: 1_700_000_000_000,
        schemaVersion: 1,
    };
}

describe("PostHistoryPostActions", () => {
    it("uses the supplied post for both shared actions and keeps their labels", async () => {
        const post = createPost("1".repeat(64));
        const onReplyPost = vi.fn();
        const onQuotePost = vi.fn();

        render(PostHistoryPostActions, {
            props: { post, onReplyPost, onQuotePost },
        });

        const reply = screen.getByRole("button", {
            name: "replyQuote.reply_label",
        });
        const quote = screen.getByRole("button", {
            name: "replyQuote.quote_label",
        });
        expect(reply.querySelector(".reply-icon")).toBeTruthy();
        expect(quote.querySelector(".quote-icon")).toBeTruthy();

        await fireEvent.click(reply);
        await fireEvent.click(quote);

        expect(onReplyPost).toHaveBeenCalledWith(post);
        expect(onQuotePost).toHaveBeenCalledWith(post);
    });

    it("only renders actions whose existing callbacks are available", () => {
        render(PostHistoryPostActions, {
            props: {
                post: createPost("2".repeat(64)),
                onQuotePost: vi.fn(),
            },
        });

        expect(screen.queryByRole("button", {
            name: "replyQuote.reply_label",
        })).toBeNull();
        expect(screen.getByRole("button", {
            name: "replyQuote.quote_label",
        })).toBeTruthy();
    });

    it.each([
        { label: "with a channel root", tags: [["e", "c".repeat(64), "", "root"]], deletedAt: undefined, visible: true },
        { label: "without a channel root", tags: [], deletedAt: undefined, visible: false },
        { label: "when deleted", tags: [["e", "c".repeat(64), "", "root"]], deletedAt: 1, visible: false },
    ])("renders channel reply and quote buttons $label", ({ tags, deletedAt, visible }) => {
        const post = { ...createPost("3".repeat(64)), kind: 42, tags, deletedAt };
        render(PostHistoryPostActions, {
            props: { post, onReplyPost: vi.fn(), onQuotePost: vi.fn() },
        });

        for (const name of ["replyQuote.reply_label", "replyQuote.quote_label"]) {
            expect(screen.queryAllByRole("button", { name })).toHaveLength(visible ? 1 : 0);
        }
    });

    describe("Zap", () => {
        it("calls onZapPost with the post of another author", async () => {
            zapMocks.metadataRawByPubkey.clear();
            const post = createPost("4".repeat(64));
            const onZapPost = vi.fn();
            const { container } = render(PostHistoryPostActions, { props: { post, onZapPost } });

            const zap = screen.getByRole("button", { name: "zap.action" });
            expect(zap.querySelector(".zap-action-icon")).toBeTruthy();
            expect(container.querySelector(".post-preview-zap-action-cell")).toBeTruthy();
            await fireEvent.click(zap);
            expect(onZapPost).toHaveBeenCalledWith(post);
        });

        it("offers the Zap button on another author's NIP-88 poll", () => {
            zapMocks.metadataRawByPubkey.clear();
            const post = { ...createPost("7".repeat(64)), kind: 1068 };
            render(PostHistoryPostActions, { props: { post, onZapPost: vi.fn() } });
            expect(screen.getByRole("button", { name: "zap.action" })).toBeTruthy();
        });

        it.each([
            { label: "own posts", patch: { pubkeyHex: "f".repeat(64) } },
            { label: "deleted posts", patch: { deletedAt: 1 } },
            { label: "reposts", patch: { kind: 6 } },
            { label: "reactions", patch: { kind: 7 } },
        ])("keeps the column but shows no button for $label", ({ patch }) => {
            const post = { ...createPost("5".repeat(64)), ...patch };
            const { container } = render(PostHistoryPostActions, { props: { post, onZapPost: vi.fn() } });
            expect(container.querySelector(".post-preview-zap-action-cell")).toBeTruthy();
            expect(screen.queryByRole("button", { name: "zap.action" })).toBeNull();
        });

        it("renders no Zap column without a handler", () => {
            const { container } = render(PostHistoryPostActions, { props: { post: createPost("6".repeat(64)) } });
            expect(container.querySelector(".post-preview-zap-action-cell")).toBeNull();
        });

        it("shows the zap extras on own posts, and the Zap button instead on others' posts", () => {
            const extras = createRawSnippet((post: () => PostHistoryRecord) => ({
                render: () => `<span class="zap-extras">${post().eventId.slice(0, 4)}</span>`,
            }));
            const own = { ...createPost("8".repeat(64)), pubkeyHex: "f".repeat(64) };
            const ownView = render(PostHistoryPostActions, { props: { post: own, onZapPost: vi.fn(), zapExtras: extras } });
            expect(ownView.container.querySelector(".post-preview-zap-action-cell .zap-extras")?.textContent).toBe("8888");
            ownView.unmount();

            const readOnly = render(PostHistoryPostActions, { props: { post: own, zapExtras: extras } });
            expect(readOnly.container.querySelector(".post-preview-zap-action-cell .zap-extras")).toBeTruthy();
            readOnly.unmount();

            const others = render(PostHistoryPostActions, { props: { post: createPost("9".repeat(64)), onZapPost: vi.fn(), zapExtras: extras } });
            expect(others.container.querySelector(".zap-extras")).toBeNull();
            expect(screen.getByRole("button", { name: "zap.action" })).toBeTruthy();
        });

        it("disables the button when the cached profile has no Lightning address", () => {
            const post = createPost("7".repeat(64));
            zapMocks.metadataRawByPubkey.set(post.pubkeyHex, JSON.stringify({ name: "alice" }));
            render(PostHistoryPostActions, { props: { post, onZapPost: vi.fn() } });
            const zap = screen.getByRole("button", { name: "zap.noLightningAddress" }) as HTMLButtonElement;
            expect(zap.disabled).toBe(true);
            zapMocks.metadataRawByPubkey.clear();
        });
    });

    it.each([[0, "composerTarget.mention"], [40, "composerTarget.post"]])("kind %sではリプライの代わりの操作を出す", async (kind, name) => {
        const post = { ...createPost("1".repeat(64)), kind };
        const onReplyPost = vi.fn();
        const { rerender } = render(PostHistoryPostActions, { props: { post, onReplyPost } });
        expect(screen.queryByRole("button", { name: "replyQuote.reply_label" })).toBeNull();
        await fireEvent.click(screen.getByRole("button", { name }));
        expect(onReplyPost).toHaveBeenCalledWith(post);
        await rerender({ post: { ...post, deletedAt: 1 }, onReplyPost });
        expect(screen.queryByRole("button", { name })).toBeNull();
        await rerender({ post, onReplyPost: undefined });
        expect(screen.queryByRole("button", { name })).toBeNull();
    });
});
