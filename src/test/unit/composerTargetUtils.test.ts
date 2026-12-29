import { describe, expect, it } from "vitest";
import { nip19 } from "nostr-tools";
import {
    COMPOSER_TARGET_COLLAPSED_CONTENT_RENDER_LIMIT,
    COMPOSER_TARGET_INPUT_MAX_LENGTH,
    getComposerTargetActions,
    limitComposerTargetCollapsedContent,
    parseComposerTargetInput,
    truncateComposerTargetPreview,
} from "../../lib/composerTargetUtils";

describe("composerTargetUtils", () => {
    const eventId = "1".repeat(64);
    const author = "2".repeat(64);

    it.each([
        nip19.noteEncode(eventId),
        `nostr:${nip19.noteEncode(eventId)}`,
    ])("note入力を解析する: %s", (input) => {
        expect(parseComposerTargetInput(` \n${input}\n `)).toEqual({
            status: "supported",
            pointer: {
                format: "note",
                eventId,
                relayHints: [],
                authorHint: null,
                kindHint: null,
            },
        });
    });

    it("neventの作者・kind・sanitize済みrelayヒントを解析する", () => {
        const nevent = nip19.neventEncode({
            id: eventId,
            author,
            kind: 42,
            relays: [
                "wss://relay.one/",
                "https://invalid.example/",
                "wss://relay.two/",
                "wss://relay.three/",
                "wss://relay.four/",
            ],
        });

        expect(parseComposerTargetInput(`nostr:${nevent}`)).toEqual({
            status: "supported",
            pointer: {
                format: "nevent",
                eventId,
                relayHints: [
                    "wss://relay.one/",
                    "wss://relay.two/",
                    "wss://relay.three/",
                ],
                overflowRelayHints: ["wss://relay.four/"],
                authorHint: author,
                kindHint: 42,
            },
        });
    });

    it("npub と nprofile をメンション先として解析する", () => {
        expect(parseComposerTargetInput(nip19.npubEncode(author))).toEqual({
            status: "profile", profile: { pubkey: author, relayHints: [] },
        });
        const pointer = nip19.nprofileEncode({
            pubkey: author,
            relays: ["wss://hint.example", "https://invalid.example"],
        });
        expect(parseComposerTargetInput(`nostr:${pointer}`)).toEqual({
            status: "profile", profile: { pubkey: author, relayHints: ["wss://hint.example/"] },
        });
    });

    it("naddr を未対応として判定する", () => {
        const value = nip19.naddrEncode({ kind: 30023, pubkey: author, identifier: "article" });
        expect(parseComposerTargetInput(value)).toEqual({ status: "unsupported", format: "naddr" });
    });

    it("nsecを値を返さず拒否する", () => {
        const nsec = nip19.nsecEncode(new Uint8Array(32).fill(7));
        expect(parseComposerTargetInput(nsec)).toEqual({
            status: "secret-key",
        });
    });

    it("無効なbech32を拒否する", () => {
        expect(parseComposerTargetInput("note1invalid")).toEqual({
            status: "invalid",
            reason: "invalid-format",
        });
    });

    it("5000文字は正規化後に解析し、5000文字超過はデコード前に拒否する", () => {
        const note = nip19.noteEncode(eventId);
        const exact = `${note}${" ".repeat(
            COMPOSER_TARGET_INPUT_MAX_LENGTH - note.length,
        )}`;
        expect(parseComposerTargetInput(exact).status).toBe("supported");
        expect(parseComposerTargetInput(`${exact} `)).toEqual({
            status: "invalid",
            reason: "too-long",
        });
    });

    it("kindごとの操作候補を返す", () => {
        expect(getComposerTargetActions(1, false)).toEqual(["reply", "quote", "reaction"]);
        expect(getComposerTargetActions(40, true)).toEqual(["channel", "quote", "reaction"]);
        expect(getComposerTargetActions(40, false)).toEqual(["quote", "reaction"]);
        expect(getComposerTargetActions(0, false)).toEqual(["quote", "reaction"]);
        expect(getComposerTargetActions(42, true)).toEqual(["reply", "quote", "reaction"]);
        expect(getComposerTargetActions(42, false)).toEqual(["reaction"]);
        expect(getComposerTargetActions(7, false)).toEqual(["reply", "quote", "reaction"]);
        expect(getComposerTargetActions(6, false)).toEqual(["reply", "quote", "reaction"]);
        expect(getComposerTargetActions(16, false)).toEqual(["reply", "quote", "reaction"]);
        expect(getComposerTargetActions(1068, false)).toEqual(["reply", "quote", "reaction"]);
        expect(getComposerTargetActions(1018, false)).toEqual(["quote"]);
        expect(getComposerTargetActions(30023, false)).toEqual(["quote"]);
        // センシティブ投稿の payload は宛先にしない
        expect(getComposerTargetActions(36, false)).toEqual([]);
    });

    it("Unicode文字単位でプレビューを省略する", () => {
        expect(truncateComposerTargetPreview("😀abc", 2)).toBe("😀a…");
        expect(truncateComposerTargetPreview("abc", 3)).toBe("abc");
    });

    it("折りたたみ用contentだけを描画上限で切り出す", () => {
        const exact = "a".repeat(
            COMPOSER_TARGET_COLLAPSED_CONTENT_RENDER_LIMIT,
        );
        expect(limitComposerTargetCollapsedContent(exact)).toEqual({
            content: exact,
            exceedsRenderLimit: false,
        });

        const oversized = `${exact}😀rest`;
        const limited = limitComposerTargetCollapsedContent(
            oversized,
            exact.length + 1,
        );
        expect(limited).toEqual({
            content: exact,
            exceedsRenderLimit: true,
        });
        expect(limited.content).not.toContain("\ud83d");
    });
});
