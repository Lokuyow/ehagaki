import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { Fragment, Slice } from "@tiptap/pm/model";
import { nip19 } from "nostr-tools";
import { createRxBackwardReq, type RxNostr } from "rx-nostr";
import { Observable } from "rxjs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { readable } from "svelte/store";
import { PollQuote, type ResolvePollQuote } from "../../lib/editor/pollQuoteExtension";
import { parsePollQuotePointer, type PollQuoteAttrs } from "../../lib/pollQuote";
import { fetchPollQuoteAttrs } from "../../lib/pollQuoteFetchService";

vi.mock("svelte-i18n", () => ({
    _: readable((key: string) => key),
    locale: readable("ja"),
}));

const id = "a".repeat(64);
const author = "b".repeat(64);
const uri = `nostr:${nip19.neventEncode({ id, relays: ["wss://relay.example.com"], author, kind: 1068 })}`;
const attrs: PollQuoteAttrs = {
    uri,
    question: "お昼ごはん何にする？",
    options: [{ id: "a1", label: "ラーメン" }, { id: "b2", label: "カレー" }],
    pollType: "singlechoice",
    endsAt: null,
};
const pollEvent = {
    id,
    pubkey: author,
    kind: 1068,
    created_at: 1_700_000_000,
    content: "お昼ごはん何にする？",
    tags: [["option", "a1", "ラーメン"], ["option", "b2", "カレー"], ["polltype", "singlechoice"]],
    sig: "c".repeat(128),
};

let editor: Editor | null = null;
afterEach(() => {
    editor?.destroy();
    editor = null;
});

function createEditor(resolve: ResolvePollQuote | null, content = "<p></p>") {
    editor = new Editor({
        element: document.createElement("div"),
        extensions: [StarterKit, PollQuote.configure({ resolve })],
        content,
    });
    return editor;
}

/** ClipboardExtension と同じく、行ごとの段落を paste として差し込む */
function paste(target: Editor, lines: string[]) {
    const { state } = target.view;
    const paragraphs = lines.map((line) => state.schema.nodes.paragraph.create(null, line ? state.schema.text(line) : null));
    target.view.dispatch(state.tr.replaceSelection(new Slice(Fragment.from(paragraphs), 1, 1)).setMeta("paste", true));
}

const topLevel = (target: Editor) => target.getJSON().content?.map((node) =>
    node.type === "paragraph" ? `p:${(node.content?.[0] as { text?: string } | undefined)?.text ?? ""}` : node.type) ?? [];

describe("parsePollQuotePointer", () => {
    it("reads nostr: and bare nevent lines, and skips non-poll kinds without fetching", () => {
        expect(parsePollQuotePointer(`  ${uri} `)).toMatchObject({ uri, id, author, kind: 1068, relays: ["wss://relay.example.com"] });
        expect(parsePollQuotePointer(uri.slice("nostr:".length))?.uri).toBe(uri);
        expect(parsePollQuotePointer(`nostr:${nip19.noteEncode(id)}`)).toMatchObject({ id, relays: [] });
        expect(parsePollQuotePointer(`nostr:${nip19.neventEncode({ id, kind: 1 })}`)).toBeNull();
        expect(parsePollQuotePointer(`見て ${uri}`)).toBeNull();
    });
});

describe("pasting a poll nevent", () => {
    it("replaces the pasted line with a card and moves the caret below it", async () => {
        const resolve = vi.fn<ResolvePollQuote>(async () => attrs);
        const target = createEditor(resolve, "<p>前の行</p>");
        target.commands.setTextSelection(target.state.doc.content.size - 1);
        paste(target, ["", uri]);
        expect(resolve).toHaveBeenCalledTimes(1);
        expect(resolve.mock.calls[0]![0]).toMatchObject({ id, author });

        await vi.waitFor(() => expect(topLevel(target)).toEqual(["p:前の行", "pollQuote", "p:"]));
        expect(target.state.selection.$from.parent.type.name).toBe("paragraph");
        expect(target.state.selection.$from.index(0)).toBe(2);
        expect(target.getJSON().content?.[1]?.attrs).toEqual(attrs);
    });

    it("keeps the text when the event is not a poll or the line was edited meanwhile", async () => {
        const notFound = createEditor(async () => null);
        paste(notFound, [uri]);
        await Promise.resolve();
        await Promise.resolve();
        expect(topLevel(notFound)).toEqual([`p:${uri}`]);
        notFound.destroy();

        let release!: (value: PollQuoteAttrs) => void;
        const edited = createEditor(() => new Promise((resolve) => { release = resolve; }));
        paste(edited, [uri]);
        edited.commands.insertContent("!");
        release(attrs);
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(topLevel(edited)).toEqual([`p:${uri}!`]);
    });

    it("does not fetch for typed text, sentences containing a link, or without a resolver", () => {
        const resolve = vi.fn<ResolvePollQuote>(async () => attrs);
        const target = createEditor(resolve);
        target.commands.insertContent(uri);
        paste(target, [`見て ${uri}`]);
        expect(resolve).not.toHaveBeenCalled();
        target.destroy();

        const withoutResolver = createEditor(null);
        expect(() => paste(withoutResolver, [uri])).not.toThrow();
    });

    it("fetches a pasted line once even when the view updates again without a new transaction", async () => {
        const resolve = vi.fn<ResolvePollQuote>(async () => null);
        const target = createEditor(resolve);
        paste(target, [uri]);
        target.view.setProps({});
        target.view.updateState(target.state);
        await Promise.resolve();
        target.view.setProps({});
        expect(resolve).toHaveBeenCalledTimes(1);
    });

    it("aborts pending fetches when the editor is destroyed", () => {
        let signal: AbortSignal | undefined;
        const target = createEditor((_pointer, abortSignal) => {
            signal = abortSignal;
            return new Promise(() => {});
        });
        paste(target, [uri]);
        target.destroy();
        editor = null;
        expect(signal?.aborted).toBe(true);
    });
});

describe("fetchPollQuoteAttrs", () => {
    function createRx(packets: Array<{ event: typeof pollEvent }>, use = vi.fn()) {
        use.mockImplementation((req: ReturnType<typeof createRxBackwardReq>) => new Observable((subscriber) => {
            const sub = req.getReqPacketObservable().subscribe({
                next: () => {
                    for (const packet of packets) subscriber.next({ ...packet, from: "wss://relay.example.com" });
                },
                complete: () => subscriber.complete(),
            });
            return () => sub.unsubscribe();
        }));
        return { rx: { use } as unknown as RxNostr, use };
    }

    it("asks for the kind 1068 by id at the read relays and the pointer's hints", async () => {
        const { rx, use } = createRx([{ event: pollEvent }]);
        const pointer = parsePollQuotePointer(uri)!;
        await expect(fetchPollQuoteAttrs(rx, pointer)).resolves.toEqual(attrs);
        expect(use.mock.calls[0]![1]).toEqual({ on: { relays: ["wss://relay.example.com/"] } });
    });

    it("ignores events with another kind, id or author", async () => {
        const pointer = parsePollQuotePointer(uri)!;
        const { rx } = createRx([
            { event: { ...pollEvent, kind: 1 } },
            { event: { ...pollEvent, id: "d".repeat(64) } },
            { event: { ...pollEvent, pubkey: "e".repeat(64) } },
        ]);
        await expect(fetchPollQuoteAttrs(rx, pointer)).resolves.toBeNull();
    });

    it("resolves null when aborted", async () => {
        const controller = new AbortController();
        controller.abort();
        const { rx, use } = createRx([{ event: pollEvent }]);
        await expect(fetchPollQuoteAttrs(rx, parsePollQuotePointer(uri)!, { signal: controller.signal })).resolves.toBeNull();
        expect(use).not.toHaveBeenCalled();
    });
});
