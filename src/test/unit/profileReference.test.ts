import { describe, expect, it } from "vitest";
import { nip19 } from "nostr-tools";
import { parseComposerTargetInput } from "../../lib/composerTargetUtils";
import { notificationType } from "../../lib/notification";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import { buildPostHistoryCopyPointer } from "../../lib/postHistoryNevent";
import { stripPostHistoryInlineQuoteUrisForDisplay } from "../../lib/postHistoryQuoteUtils";
import { parseProfileInteractionTarget, parseProfileNaddr, parseProfileQuotes, profileQuoteUri } from "../../lib/profileReference";
import { ReplyQuoteService } from "../../lib/replyQuoteService";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import type { NostrEvent, ReplyQuoteState } from "../../lib/types";

const PUBKEY = "a".repeat(64);
const ADDRESS = `0:${PUBKEY}:`;
const RELAY = "wss://relay.example/";
const uri = profileQuoteUri({ pubkey: PUBKEY, relayHints: [RELAY, "ws://user:pass@bad.example/"] });
const article = nip19.naddrEncode({ kind: 30023, pubkey: PUBKEY, identifier: "post" });

describe("profile references", () => {
    it("プロフィールのnaddrは公開鍵として扱い、ほかのnaddrは未対応のままにする", () => {
        expect(parseProfileNaddr(uri.slice(6))).toEqual({ pubkey: PUBKEY, relayHints: [RELAY] });
        expect(parseComposerTargetInput(uri)).toEqual({ status: "profile", profile: { pubkey: PUBKEY, relayHints: [RELAY] } });
        expect(parseComposerTargetInput(article)).toEqual({ status: "unsupported", format: "naddr" });
        expect(parseProfileNaddr(nip19.naddrEncode({ kind: 0, pubkey: PUBKEY, identifier: "x" }))).toBeNull();
    });

    it("作者の分かるkind 0のneventは公開鍵として扱う", () => {
        const id = "e".repeat(64);
        expect(parseComposerTargetInput(nip19.neventEncode({ id, kind: 0, author: PUBKEY, relays: [RELAY] })))
            .toEqual({ status: "profile", profile: { pubkey: PUBKEY, relayHints: [RELAY] } });
        expect(parseComposerTargetInput(nip19.neventEncode({ id, kind: 0 })).status).toBe("supported");
        expect(parseComposerTargetInput(nip19.neventEncode({ id, kind: 1, author: PUBKEY })).status).toBe("supported");
    });

    it("プロフィールの引用にはアドレスのqタグを付ける", () => {
        const service = new ReplyQuoteService();
        const quote = { mode: "quote", eventId: "e".repeat(64), relayHints: [RELAY], authorPubkey: PUBKEY,
            referencedEvent: { kind: 0, pubkey: PUBKEY } } as unknown as ReplyQuoteState;
        expect(service.buildQuoteTags(quote, true)).toEqual([["q", ADDRESS, RELAY], ["p", PUBKEY]]);
        expect(service.extractInlineQuoteTags(`${uri} ${uri} nostr:${article}`, true)).toEqual([["q", ADDRESS, RELAY], ["p", PUBKEY]]);
        expect(service.extractInlineQuoteTags(uri)).toEqual([["q", ADDRESS, RELAY]]);
    });

    it("引用したプロフィールは本文のURIを消してカードにする", () => {
        const event = { kind: 1, content: `${uri}\nなんだろうね`, tags: [["q", ADDRESS, ""]] };
        expect(parseProfileQuotes(event)).toEqual([{ pubkey: PUBKEY, relayHints: [RELAY] }]);
        const displayContent = stripPostHistoryInlineQuoteUrisForDisplay(event);
        expect(displayContent).toBe("なんだろうね");
        expect(buildPostContentRenderModel({ ...event, sourceContent: event.content, displayContent }).profileQuotes)
            .toEqual([{ pubkey: PUBKEY, relayHints: [RELAY] }]);
        // The last quote level keeps the URI, so it gets no card.
        expect(buildPostContentRenderModel({ ...event, sourceContent: event.content }).profileQuotes).toBeUndefined();
        // Without a q tag it is plain text.
        expect(stripPostHistoryInlineQuoteUrisForDisplay({ ...event, tags: [] })).toBe(event.content);
    });

    it("自分のプロフィールの引用は引用の通知になる", () => {
        const event = { kind: 1, content: uri, tags: [["q", ADDRESS], ["p", PUBKEY]] } as unknown as NostrEvent;
        expect(notificationType(event, PUBKEY)).toBe("quote");
    });

    it("リポストとリアクションから対象のプロフィールを読む", () => {
        const e = ["e", "e".repeat(64), RELAY], p = ["p", PUBKEY], k = ["k", "0"];
        const expected = { pubkey: PUBKEY, relayHints: [RELAY] };
        expect(parseProfileInteractionTarget({ kind: 16, tags: [["a", ADDRESS, RELAY]] })).toEqual(expected);
        expect(parseProfileInteractionTarget({ kind: 16, tags: [e, p, k] })).toEqual(expected);
        expect(parseProfileInteractionTarget({ kind: 7, tags: [e, ["p", "b".repeat(64)], p, k] })).toEqual(expected);
        expect(parseProfileInteractionTarget({ kind: 7, tags: [e, p, ["k", "1"]] })).toBeNull();
        expect(parseProfileInteractionTarget({ kind: 7, tags: [e, p] })).toBeNull();
        expect(parseProfileInteractionTarget({ kind: 1, tags: [e, p, k] })).toBeNull();
    });

    it("kind 0のコピーはneventではなくnprofileにする", () => {
        const post = { eventId: "e".repeat(64), pubkeyHex: PUBKEY, kind: 0, acceptedRelays: [], relayHints: [RELAY] } as unknown as PostHistoryRecord;
        expect(nip19.decode(buildPostHistoryCopyPointer(post))).toEqual({ type: "nprofile", data: { pubkey: PUBKEY, relays: [RELAY] } });
        expect(buildPostHistoryCopyPointer({ ...post, kind: 1 })).toMatch(/^nevent1/);
    });
});
