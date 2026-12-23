import { render } from "@testing-library/svelte";
import { readable } from "svelte/store";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("svelte-i18n", () => ({ _: readable((key: string) => key), locale: readable("ja") }));
const mocks = vi.hoisted(() => ({ resolveChannel: vi.fn() }));
vi.mock("../../lib/profileMentionPreviewContext", () => ({
    getProfileMentionPreview: () => ({ read: () => null, load: () => undefined, resolveChannel: mocks.resolveChannel }),
}));

import PostHistoryRelatedEventCard from "../../components/PostHistoryRelatedEventCard.svelte";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import type { NostrEvent } from "../../lib/types";

const CREATOR = "a".repeat(64);
const event = { id: "e".repeat(64), pubkey: CREATOR, kind: 40, created_at: 1, tags: [], sig: "",
    content: JSON.stringify({ name: "old", about: "old text" }) } as NostrEvent;
function resolution(cache: object) {
    const snapshot = { source: "network", cache: { resolutionQuality: "verified-metadata", creatorPubkey: CREATOR, ...cache },
        context: { eventId: event.id, relayHints: [], name: "new", about: "new text", picture: null } };
    return { initial: snapshot, cacheReady: Promise.resolve(snapshot),
        refresh: Promise.resolve({ status: "updated", snapshot }), release: vi.fn() };
}
const name = () => document.querySelector(".metadata-name")?.textContent;
async function settle() { for (let i = 0; i < 5; i++) await tick(); }

describe("latest channel metadata in shared cards", () => {
    beforeEach(() => {
        mocks.resolveChannel.mockReset();
        vi.stubGlobal("IntersectionObserver", class {
            constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
            observe() { this.callback([{ isIntersecting: true }]); }
            disconnect() {}
        });
    });
    afterEach(() => vi.unstubAllGlobals());

    it("チャンネルは更新後の名前と説明を表示し、閉じると取得を解放する", async () => {
        const handle = resolution({});
        mocks.resolveChannel.mockReturnValue(handle);
        const { unmount } = render(PostHistoryRelatedEventCard, { event, relayHints: ["wss://relay.example/"] });
        await settle();
        expect(name()).toBe("new");
        expect(document.body.textContent).toContain("new text");
        expect(mocks.resolveChannel).toHaveBeenCalledExactlyOnceWith({ eventId: event.id, relayHints: ["wss://relay.example/"] });
        unmount();
        expect(handle.release).toHaveBeenCalled();
    });

    it.each([{ creatorPubkey: "b".repeat(64) }, { resolutionQuality: "verified-root-only" }])("作者と内容を確認できない結果は使わない", async (cache) => {
        mocks.resolveChannel.mockReturnValue(resolution(cache));
        render(PostHistoryRelatedEventCard, { event });
        await settle();
        expect(name()).toBe("old");
    });

    it("削除済みの表示と普通の投稿では取得しない", async () => {
        render(PostHistoryRelatedEventCard, { event, model: buildPostContentRenderModel({ kind: 40, sourceContent: "deleted", tags: [] }) });
        render(PostHistoryRelatedEventCard, { event: { ...event, kind: 1, content: "text" } });
        await settle();
        expect(mocks.resolveChannel).not.toHaveBeenCalled();
        expect(document.body.textContent).toContain("deleted");
    });
});
