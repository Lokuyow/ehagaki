import { describe, expect, it } from "vitest";
import { getEventReadableText, parseEventMetadata } from "../../lib/eventMetadataPreview";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";

describe("eventMetadataPreview", () => {
    it("プロフィールの表示名・画像・リンクを取り出す", () => {
        expect(parseEventMetadata({ kind: 0, content: JSON.stringify({
            name: "alice", display_name: " Alice\nA ", about: "Hi", picture: "https://example.com/a.png",
            banner: "https://example.com/b.png", nip05: "alice@example.com", website: "alice.example",
        }) })).toMatchObject({ type: "profile", name: "Alice A", handle: "alice", about: "Hi", picture: "https://example.com/a.png",
            banner: "https://example.com/b.png", nip05: "alice@example.com", website: "https://alice.example/" });
    });

    it("危険なURLと文字列以外の値を捨てる", () => {
        expect(parseEventMetadata({ kind: 0, content: JSON.stringify({
            name: 1, about: {}, picture: "javascript:alert(1)", banner: "http://127.0.0.1/b.png", nip05: "bad", website: "javascript:alert(1)",
        }) })).toMatchObject({ name: null, about: "", picture: null, banner: null, nip05: null, website: null });
    });

    it("チャンネルのリレーを取り出し、対象外のkindと壊れた内容はnullにする", () => {
        expect(parseEventMetadata({ kind: 40, content: JSON.stringify({ name: "Room", relays: ["wss://relay.example.com", 1, "javascript:alert(1)"] }) }))
            .toMatchObject({ type: "channel", name: "Room", relays: ["wss://relay.example.com/"] });
        for (const [kind, content] of [[1, "{}"], [0, "broken"], [40, "[]"], [0, "null"]] as const) {
            expect(parseEventMetadata({ kind, content })).toBeNull();
        }
        expect(getEventReadableText({ kind: 40, content: "broken" })).toBe("broken");
    });

    it("本文にはaboutだけを使い、JSON内の画像を添付として扱わない", () => {
        const model = buildPostContentRenderModel({ kind: 0, eventId: "a".repeat(64), tags: [],
            sourceContent: JSON.stringify({ name: "alice", about: "Hi", picture: "https://example.com/a.png" }) });
        expect(model.previewContent.segments).toMatchObject([{ type: "text", text: "Hi" }]);
        expect(model.hasRenderableMedia).toBe(false);
        expect(model.metadata?.eventId).toBe("a".repeat(64));
    });
});
