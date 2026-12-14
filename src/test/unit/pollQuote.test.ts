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
    parsePollEvent,
    parsePollQuoteElement,
    pollQuoteAttrsFromEvent,
    type PollQuoteAttrs,
} from "../../lib/pollQuote";
import { extractPostContentFromDoc, resolveLivePostEligibility } from "../../lib/utils/editorDocumentUtils";
import { isDraggableBlockNodeType, moveImageNode } from "../../lib/utils/editorNodeActions";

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

    it("reads poll display data from kind 1068 only, ignoring malformed tags", () => {
        expect(parsePollEvent({
            kind: 1068,
            content: "どっち？",
            tags: [["option", "a1"], ["option", "bad id", "x"], ["option", "b2", "犬"], ["polltype", "x"], ["endsAt", "abc"]],
        })).toEqual({ question: "どっち？", options: [{ id: "b2", label: "犬" }], pollType: "singlechoice", endsAt: null });
        expect(parsePollEvent({ kind: 1, content: "x", tags: [["option", "a", "b"]] })).toBeNull();
        expect(parsePollEvent({ content: "x", tags: [["option", "a", "b"]] })).toBeNull();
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
    it("keeps an empty first line with the caret above a card inserted into an empty editor", () => {
        const editor = createEditor();
        try {
            expect(insertPollQuote(editor, attrs)).toBe(true);
            // 1 行目が空行（キャレット）、2 行目がカード
            expect(editor.getJSON().content?.slice(0, 2).map((node) => node.type)).toEqual(["paragraph", "pollQuote"]);
            expect(editor.state.selection.empty).toBe(true);
            expect(editor.state.selection.from).toBe(1);
            editor.commands.insertContent("みんな投票してね");
            expect(extractPostContentFromDoc(editor.state.doc).content.trimEnd()).toBe(`みんな投票してね\n${uri}`);
        } finally {
            editor.destroy();
        }
    });

    it("puts the card on the line after the caret's paragraph without splitting it", () => {
        const editor = createEditor("<p>前半後半</p><p>次の行</p>");
        try {
            editor.commands.setTextSelection(3);
            expect(insertPollQuote(editor, attrs)).toBe(true);
            expect(editor.state.selection.from).toBe(3);
            editor.commands.insertContent("と");
            expect(extractPostContentFromDoc(editor.state.doc).content).toBe(`前半と後半\n${uri}\n次の行`);

            // 入力を戻したあと、カードの挿入も 1 回の undo で戻る
            editor.commands.undo();
            expect(extractPostContentFromDoc(editor.state.doc).content).toBe(`前半後半\n${uri}\n次の行`);
            editor.commands.undo();
            expect(extractPostContentFromDoc(editor.state.doc).content).toBe("前半後半\n次の行");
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
            expect([...card!.querySelectorAll(".poll-summary-option-label")].map((el) => el.textContent))
                .toEqual(["ラーメン", "カレー"]);
            expect(card?.querySelectorAll(".poll-summary-marker.multiple")).toHaveLength(2);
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

    it("moves a card to another line with the shared drag-and-drop move", () => {
        const editor = createEditor("<p>1行目</p><p>2行目</p><p>3行目</p>");
        try {
            editor.commands.setTextSelection(2);
            insertPollQuote(editor, attrs);
            const types = () => editor.getJSON().content?.map((node) =>
                node.type === "paragraph" ? (node.content?.[0] as { text?: string } | undefined)?.text ?? "" : node.type);
            expect(types()?.slice(0, 4)).toEqual(["1行目", "pollQuote", "2行目", "3行目"]);

            let cardPos = -1;
            editor.state.doc.forEach((node, offset) => {
                if (node.type.name === "pollQuote") cardPos = offset;
            });
            // 「3行目」の段落内へドロップすると、その段落の後ろへ移動する
            let thirdLine = -1;
            editor.state.doc.forEach((node, offset) => {
                if (node.textContent === "3行目") thirdLine = offset + 1;
            });
            expect(moveImageNode(editor.view, { type: "pollQuote", attrs: { ...attrs }, pos: cardPos }, thirdLine)).toBe(true);
            expect(types()?.slice(0, 4)).toEqual(["1行目", "2行目", "3行目", "pollQuote"]);
            expect(editor.getJSON().content?.find((node) => node.type === "pollQuote")?.attrs).toEqual(attrs);

            // 先頭（位置 0）へも移動できる
            editor.state.doc.forEach((node, offset) => {
                if (node.type.name === "pollQuote") cardPos = offset;
            });
            expect(moveImageNode(editor.view, { type: "pollQuote", attrs: { ...attrs }, pos: cardPos }, 0)).toBe(true);
            expect(types()?.[0]).toBe("pollQuote");

            // 元の位置にカードが無い（ドラッグ中に文書が変わった）なら、何も消さずに中止する
            const before = editor.getJSON();
            expect(moveImageNode(editor.view, { type: "pollQuote", attrs: { ...attrs }, pos: 1 }, 0)).toBe(false);
            expect(moveImageNode(editor.view, { type: "image", attrs: {}, pos: 0 }, 5)).toBe(false);
            expect(editor.getJSON()).toEqual(before);
        } finally {
            editor.destroy();
        }
    });

    it("only allows images and poll cards to be dragged", () => {
        expect(isDraggableBlockNodeType("image")).toBe(true);
        expect(isDraggableBlockNodeType("pollQuote")).toBe(true);
        expect(isDraggableBlockNodeType("paragraph")).toBe(false);
        expect(isDraggableBlockNodeType(undefined)).toBe(false);
    });
});
