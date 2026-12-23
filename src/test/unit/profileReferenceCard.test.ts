import { render } from "@testing-library/svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readable } from "svelte/store";

vi.mock("svelte-i18n", () => ({ _: readable((key: string) => key), locale: readable("ja") }));

import PostHistoryRepostPreview from "../../components/PostHistoryRepostPreview.svelte";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import { profileMetadataCache } from "../../lib/profileMetadataCache.svelte";

const PUBKEY = "a".repeat(64);
const post = { eventId: "f".repeat(64), pubkeyHex: "b".repeat(64), kind: 16, content: "", postedAt: 1, relayHints: [], acceptedRelays: [],
    tags: [["e", "e".repeat(64), "wss://relay.example/"], ["p", PUBKEY], ["a", `0:${PUBKEY}:`], ["k", "0"]], media: [] } as any;
const preview = (status: string, event: unknown = null) => ({ status, event, profile: null, relayHints: [] }) as any;
const metadata = (name: string) => JSON.stringify({ name });

describe("reposted profile", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        vi.spyOn(profileMetadataCache, "getCachedProfile").mockResolvedValue(null);
        vi.spyOn(profileMetadataCache, "getReactiveEntry").mockImplementation((key) => (key === PUBKEY
            ? { metadataRaw: metadata("latest"), sourceEventCreatedAtSec: 200, staleAtMs: Number.MAX_SAFE_INTEGER } : null) as never);
    });
    const name = () => document.querySelector(".metadata-name")?.textContent;

    it.each(["not-found", "error", "unsupported-reference"])("リポストした版がなくても(%s)最新のプロフィールを表示する", (status) => {
        render(PostHistoryRepostPreview, { post, preview: preview(status), onRetry: vi.fn() });
        expect(name()).toBe("latest");
        expect(document.querySelector("[role=status]")).toBeNull();
    });

    it("削除済みは最新版で置き換えない", () => {
        render(PostHistoryRepostPreview, { post, preview: preview("deleted"), onRetry: vi.fn() });
        expect(name()).toBeUndefined();
    });

    it.each([[100, "latest"], [300, "event"]])("取得した版(%s)と比べて新しいほうを表示する", (createdAt, expected) => {
        const event = { id: "e".repeat(64), pubkey: PUBKEY, kind: 0, created_at: createdAt, tags: [], content: metadata("event"), sig: "" };
        render(PostHistoryRepostPreview, { post, preview: preview("resolved", event), onRetry: vi.fn(),
            model: buildPostContentRenderModel({ kind: 0, sourceContent: event.content, tags: [] }) });
        expect(name()).toBe(expected);
    });
});
