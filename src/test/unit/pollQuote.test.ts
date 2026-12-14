import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { nip19 } from "nostr-tools";
import { describe, expect, it, vi } from "vitest";
import { readable } from "svelte/store";
import { sanitizeDraftHtml } from "../../lib/draftHtmlSanitizer";
import { ClipboardExtension } from "../../lib/editor/clipboardExtension";
import { insertPollQuote, PollQuote } from "../../lib/editor/pollQuoteExtension";
import {
    normalizePollQuoteAttrs,
    normalizePollQuoteUri,
    parsePollQuoteElement,
    pollQuoteAttrsFromEvent,
    type PollQuoteAttrs,
} from "../../lib/pollQuote";
import { extractPostContentFromDoc, resolveLivePostEligibility } from "../../lib/utils/editorDocumentUtils";

vi.mock("svelte-i18n", () => ({
    _: readable((key: string, options?: { values?: Record<string, unknown> }) =>
        options?.values ? `${key}:${JSON.stringify(options.values)}` : key),
    locale: readable("ja"),
}));

const uri = `nostr:${nip19.neventEncode({
    id: "a".repeat(64),
    relays: ["wss://relay.example.com"],
    author: "b".repeat(64),
    kind: 1068,
})}`;

const attrs: PollQuoteAttrs = {
    uri,
    question: "お昼ごはん何にする？",
    options: [{ id: "a1", label: "ラーメン" }, { id: "b2", label: "カレー" }],
    pollType: "multiplechoice",
    endsAt: 1_800_000_000,
};

function createEditor(content = "<p></p>") {
    return new Editor({
        element: document.createElement("div"),
        extensions: [StarterKit, PollQuote, ClipboardExtension],
        content,
    });
}

describe("pollQuote helpers", () => {
    it("accepts only decodable event URIs", () => {
        expect(normalizePollQuoteUri(uri)).toBe(uri);
        expect(normalizePollQuoteUri(`nostr:${nip19.npubEncode("b".repeat(64))}`)).toBeNull();
        expect(normalizePollQuoteUri("nostr:nevent1broken")).toBeNull();
        expect(normalizePollQuoteUri(`${uri} extra`)).toBeNull();
        expect(normalizePollQuoteUri(42)).toBeNull();
    });

    it("builds card attrs from a published kind 1068", () => {
        expect(pollQuoteAttrsFromEvent({
            kind: 1068,
            content: " お昼ごはん何にする？ ",
            tags: [
                ["option", "a1", "ラーメン"],
                ["option", "b2", "カレー"],
                ["relay", "wss://relay.example.com"],
                ["polltype", "multiplechoice"],
                ["endsAt", "1800000000"],
                ["client", "eHagaki"],
            ],
        }, uri)).toEqual(attrs);
        expect(pollQuoteAttrsFromEvent({ kind: 1, content: "x", tags: [] }, uri)).toBeNull();
    });

    it("falls back to safe defaults for malformed display data", () => {
        expect(parsePollQuoteElement(uri, "{not json")).toEqual({
            uri, question: "", options: [], pollType: "singlechoice", endsAt: null,
        });
        expect(normalizePollQuoteAttrs({
            uri,
            question: 1,
            options: [{ id: "bad id", label: "x" }, { id: "ok", label: "  残る  " }, "x"],
            pollType: "other",
            endsAt: -5,
        })).toEqual({ uri, question: "", options: [{ id: "ok", label: "残る" }], pollType: "singlechoice", endsAt: null });
        expect(parsePollQuoteElement("nostr:nevent1broken", null)).toBeNull();
    });
});

describe("PollQuote node", () => {
    it("inserts a card mid-paragraph and leaves the caret after it", () => {
        const editor = createEditor("<p>前半後半</p>");
        try {
            editor.commands.setTextSelection(3);
            expect(insertPollQuote(editor, attrs)).toBe(true);
            editor.commands.insertContent("続き");
            expect(editor.getJSON().content?.map((node) => node.type)).toEqual(["paragraph", "pollQuote", "paragraph"]);
            expect(extractPostContentFromDoc(editor.state.doc).content).toBe(`前半\n${uri}\n続き後半`);

            // 挿入と直後の入力は同じ undo グループになり、1 回で挿入前に戻る
            editor.commands.undo();
            expect(extractPostContentFromDoc(editor.state.doc).content).toBe("前半後半");
        } finally {
            editor.destroy();
        }
    });

    it("adds a paragraph for typing when inserted at the end of the document", () => {
        const editor = createEditor();
        try {
            expect(insertPollQuote(editor, attrs)).toBe(true);
            expect(editor.state.selection.empty).toBe(true);
            editor.commands.insertContent("みんな投票してね");
            expect(extractPostContentFromDoc(editor.state.doc).content).toBe(`${uri}\nみんな投票してね`);
        } finally {
            editor.destroy();
        }
    });

    it("makes a card-only document postable and copies it as its URI", () => {
        const editor = createEditor();
        try {
            insertPollQuote(editor, attrs);
            editor.commands.setContent({ type: "doc", content: [{ type: "pollQuote", attrs }] });
            expect(resolveLivePostEligibility(editor, false)).toBe(true);

            editor.commands.selectAll();
            const clipboardText = editor.view.someProp("clipboardTextSerializer",
                (serialize) => serialize(editor.state.selection.content(), editor.view));
            expect(clipboardText?.trim()).toBe(uri);
        } finally {
            editor.destroy();
        }
    });

    it("survives a draft round trip with its display data", () => {
        const editor = createEditor();
        try {
            insertPollQuote(editor, attrs);
            const draft = sanitizeDraftHtml(editor.getHTML());
            editor.commands.clearContent();
            editor.commands.setContent(draft);
            const restored = editor.getJSON().content?.find((node) => node.type === "pollQuote");
            expect(restored?.attrs).toEqual(attrs);
            const card = editor.view.dom.querySelector("[data-testid=poll-quote-card]");
            expect(card?.querySelector(".poll-quote-question")?.textContent).toBe(attrs.question);
            expect([...card!.querySelectorAll(".poll-quote-option-label")].map((el) => el.textContent))
                .toEqual(["ラーメン", "カレー"]);
            expect(card?.querySelectorAll(".poll-quote-marker.multiple")).toHaveLength(2);
        } finally {
            editor.destroy();
        }
    });

    it("drops forged poll spans from drafts but keeps their text", () => {
        const sanitized = sanitizeDraftHtml(
            `<p>a</p><span data-nostr-poll="javascript:alert(1)" data-poll="{}">質問</span>`,
        );
        expect(sanitized).not.toContain("data-nostr-poll");
        expect(sanitized).toContain("質問");
    });

    it("returns false when the schema has no poll card", () => {
        const editor = new Editor({ element: document.createElement("div"), extensions: [StarterKit] });
        try {
            expect(insertPollQuote(editor, attrs)).toBe(false);
        } finally {
            editor.destroy();
        }
    });
});
