import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildPostHistoryReactionReadModel } from "../../lib/postHistoryReactionReadModel";
import { stubListIntersections } from "../listIntersectionTestUtils";
import PostHistoryReactionDetailsHarness from "./fixtures/PostHistoryReactionDetailsHarness.svelte";

const pubkeyOf = (index: number) => (index + 1).toString(16).padStart(64, "0");

function createReadModel(count: number) {
    return buildPostHistoryReactionReadModel(Array.from({ length: count }, (_, index) => ({
        kind: 7, content: "+", tags: [], eventId: `reaction-${index}`, authorPubkey: pubkeyOf(index), createdAt: index,
    })));
}

describe("PostHistoryReactionDetails", () => {
    afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

    it("looks up a reactor's profile only when the avatar comes on screen", () => {
        const show = stubListIntersections();
        const requestProfile = vi.fn();
        const { container } = render(PostHistoryReactionDetailsHarness, {
            props: { readModel: createReadModel(150), requestProfile },
        });
        const actors = container.querySelectorAll(".post-preview-reaction-actor");
        expect(actors).toHaveLength(150);
        expect(requestProfile).not.toHaveBeenCalled();

        show(actors[120]);

        expect(requestProfile.mock.calls).toEqual([[pubkeyOf(120)]]);
    });

    it("looks up every reactor where the browser cannot observe visibility", () => {
        vi.stubGlobal("IntersectionObserver", undefined);
        const requestProfile = vi.fn();
        render(PostHistoryReactionDetailsHarness, { props: { readModel: createReadModel(3), requestProfile } });

        expect(requestProfile.mock.calls.map(([pubkey]) => pubkey)).toEqual([0, 1, 2].map(pubkeyOf));
    });
});
