import { describe, expect, it } from "vitest";
import {
    buildPostHistoryDirectReplyParentContext,
    buildPostHistoryParentValidationContext,
    validatePostHistoryDirectReplyRelation,
    type PostHistoryDirectReplyParentContext,
} from "../../lib/postHistoryDirectReplyRelationUtils";
import { buildNip22ReplyTags } from "../../lib/sensitiveEventUtils";
import { resolveValidPostHistoryParentNode } from "../../lib/hooks/usePostHistoryThreadGraph.svelte";
import { buildThreadGraphNode } from "../../lib/postHistoryThreadGraphUtils";
import type { NostrEvent } from "../../lib/types";

const PARENT_ID = "1".repeat(64);
const CHILD_ID = "2".repeat(64);
const CHANNEL_ID = "3".repeat(64);
const OTHER_CHANNEL_ID = "4".repeat(64);
const ROOT_ID = "7".repeat(64);
const ROOT_AUTHOR = "5".repeat(64);
const PARENT_AUTHOR = "6".repeat(64);

function parent(overrides: Partial<PostHistoryDirectReplyParentContext> = {}): PostHistoryDirectReplyParentContext {
    return {
        eventId: PARENT_ID,
        eventKind: 42,
        channelEventId: CHANNEL_ID,
        createdAt: 100,
        relayHints: [],
        ...overrides,
    };
}

function child(overrides: Partial<NostrEvent> = {}): NostrEvent {
    return {
        id: CHILD_ID,
        pubkey: "a".repeat(64),
        kind: 42,
        content: "reply",
        tags: [
            ["e", CHANNEL_ID, "", "root"],
            ["e", PARENT_ID, "", "reply"],
        ],
        created_at: 101,
        sig: "sig",
        ...overrides,
    };
}

function event(kind: number, id: string, pubkey: string, tags: string[][]): NostrEvent {
    return {
        id,
        pubkey,
        kind,
        content: "body",
        tags,
        created_at: 101,
        sig: "signature",
    };
}

describe("validatePostHistoryDirectReplyRelation", () => {
    it("ID・kind・channelが一致するkind 42返信を受け入れる", () => {
        expect(validatePostHistoryDirectReplyRelation({ child: child(), parent: parent() })).toEqual({
            valid: true,
            parentEventId: PARENT_ID,
        });
    });

    it("self reference、異種kind、channel不一致を拒否する", () => {
        expect(validatePostHistoryDirectReplyRelation({
            child: child({ id: PARENT_ID }),
            parent: parent(),
        })).toMatchObject({ valid: false, reason: "self-reference" });
        expect(validatePostHistoryDirectReplyRelation({
            child: child({ kind: 1 }),
            parent: parent(),
        })).toMatchObject({ valid: false, reason: "kind-mismatch" });
        expect(validatePostHistoryDirectReplyRelation({
            child: child({ tags: [
                ["e", OTHER_CHANNEL_ID, "", "root"],
                ["e", PARENT_ID, "", "reply"],
            ] }),
            parent: parent(),
        })).toMatchObject({ valid: false, reason: "channel-mismatch" });
    });

    it("accepts NIP-22 replies to a kind 1111 parent only when root and direct parent metadata agree", () => {
        const commentParent = {
            ...event(1111, PARENT_ID, PARENT_AUTHOR, [
                ["E", PARENT_ID, "", PARENT_AUTHOR], ["K", "1111"], ["P", PARENT_AUTHOR],
                ["e", PARENT_ID, "", PARENT_AUTHOR], ["k", "1111"], ["p", PARENT_AUTHOR],
            ]),
        };
        const context = buildPostHistoryDirectReplyParentContext({ event: commentParent });
        expect(context).toMatchObject({
            eventKind: 1111,
            rootEventId: PARENT_ID,
            rootKind: "1111",
            rootPubkey: PARENT_AUTHOR,
        });
        const comment = event(1111, CHILD_ID, ROOT_AUTHOR, [
            ["E", PARENT_ID, "", PARENT_AUTHOR], ["K", "1111"], ["P", PARENT_AUTHOR],
            ["e", PARENT_ID, "", PARENT_AUTHOR], ["k", "1111"], ["p", PARENT_AUTHOR],
        ]);
        expect(validatePostHistoryDirectReplyRelation({ child: comment, parent: context! })).toEqual({
            valid: true,
            parentEventId: PARENT_ID,
        });
        expect(validatePostHistoryDirectReplyRelation({
            child: event(1111, CHILD_ID, ROOT_AUTHOR, [
                ["E", OTHER_CHANNEL_ID, "", PARENT_AUTHOR], ["K", "1111"], ["P", PARENT_AUTHOR],
                ["e", PARENT_ID, "", PARENT_AUTHOR], ["k", "1111"], ["p", PARENT_AUTHOR],
            ]),
            parent: context!,
        })).toMatchObject({ valid: false, reason: "kind-mismatch" });
    });

    it("carries and validates an A-scope root when replying to an NIP-22 comment", () => {
        const rootAddress = `30023:${ROOT_AUTHOR}:article`;
        const parentEvent = event(1111, PARENT_ID, PARENT_AUTHOR, [
            ["A", rootAddress, "wss://root.example.com/"], ["K", "30023"], ["P", ROOT_AUTHOR],
            ["e", ROOT_ID, "", ROOT_AUTHOR], ["k", "36"], ["p", ROOT_AUTHOR],
        ]);
        const context = buildPostHistoryDirectReplyParentContext({ event: parentEvent });
        const childEvent = event(1111, CHILD_ID, "7".repeat(64), [
            ["A", rootAddress, "wss://root.example.com/"], ["K", "30023"], ["P", ROOT_AUTHOR],
            ["e", PARENT_ID, "", PARENT_AUTHOR], ["k", "1111"], ["p", PARENT_AUTHOR],
        ]);
        expect(validatePostHistoryDirectReplyRelation({ child: childEvent, parent: context! })).toEqual({
            valid: true,
            parentEventId: PARENT_ID,
        });
    });

    it("supports replies to comments whose external I/i scope has no author tags", () => {
        const externalComment = event(1111, PARENT_ID, PARENT_AUTHOR, [
            ["I", "https://example.test/article/1"], ["K", "web"],
            ["i", "https://example.test/article/1"], ["k", "web"],
        ]);
        const context = buildPostHistoryDirectReplyParentContext({ event: externalComment });
        expect(context).toMatchObject({
            eventId: PARENT_ID,
            eventKind: 1111,
            rootKind: "web",
            rootPubkey: null,
        });
        const childEvent = event(1111, CHILD_ID, ROOT_AUTHOR, [
            ["I", "https://example.test/article/1"], ["K", "web"],
            ["e", PARENT_ID, "", PARENT_AUTHOR], ["k", "1111"], ["p", PARENT_AUTHOR],
        ]);
        expect(validatePostHistoryDirectReplyRelation({ child: childEvent, parent: context! })).toEqual({
            valid: true,
            parentEventId: PARENT_ID,
        });
    });

    it.each([1068, 7, 9735])("accepts a displayed kind %s parent of the NIP-22 comment rooted at it, but keeps fetch contexts unchanged", (kind) => {
        const rootOnlyParent = event(kind, PARENT_ID, PARENT_AUTHOR, kind === 1068
            ? [["option", "a1", "A"], ["option", "b2", "B"]]
            : [["e", ROOT_ID], ["p", ROOT_AUTHOR], ["k", "1"]]);
        expect(buildPostHistoryDirectReplyParentContext({ event: rootOnlyParent })).toBeNull();
        const context = buildPostHistoryParentValidationContext({ event: rootOnlyParent });
        expect(context).toMatchObject({ eventId: PARENT_ID, eventKind: kind, rootEventId: PARENT_ID, rootKind: kind });

        const comment = event(1111, CHILD_ID, ROOT_AUTHOR, buildNip22ReplyTags(rootOnlyParent, "wss://relay.example/")!);
        expect(validatePostHistoryDirectReplyRelation({ child: comment, parent: context! }))
            .toEqual({ valid: true, parentEventId: PARENT_ID });
        expect(resolveValidPostHistoryParentNode({
            childNode: buildThreadGraphNode({ event: comment, sources: ["history-record"] }),
            parentNode: buildThreadGraphNode({ event: rootOnlyParent, sources: ["fetched-parent"] }),
        })?.eventId).toBe(PARENT_ID);

        const kind1Reply = event(1, CHILD_ID, ROOT_AUTHOR, [["e", PARENT_ID, "", "reply"], ["p", PARENT_AUTHOR]]);
        expect(validatePostHistoryDirectReplyRelation({ child: kind1Reply, parent: context! }).valid).toBe(false);
        const otherAuthorComment = event(1111, CHILD_ID, ROOT_AUTHOR, buildNip22ReplyTags({ ...rootOnlyParent, pubkey: ROOT_AUTHOR })!);
        expect(validatePostHistoryDirectReplyRelation({ child: otherAuthorComment, parent: context! }).valid).toBe(false);
    });
});
