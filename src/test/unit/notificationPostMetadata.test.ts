import { render } from "@testing-library/svelte";
import { readable } from "svelte/store";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("svelte-i18n", () => ({ _: readable((key: string) => key), locale: readable("ja") }));
const mocks = vi.hoisted(() => ({ resolveChannel: vi.fn(), registerPreview: vi.fn() }));
vi.mock("../../lib/profileMentionPreviewContext", () => ({
    getProfileMentionPreview: () => ({ read: () => null, load: () => undefined, resolveChannel: mocks.resolveChannel }),
}));
vi.mock("../../lib/hooks/useNotificationPostInteractions.svelte", () => ({
    getNotificationPostInteractions: () => ({
        preview: { previewRef: () => undefined, isPostExpanded: () => false, shouldCollapsePost: () => false,
            togglePostExpanded: () => undefined, emojiLoadStateByUrl: {}, emojiImageMetaByUrl: {} },
        operations: { isPending: () => false }, active: () => true, props: () => ({ readOnly: true, pubkeyHex: null }),
        isDeleted: () => false, deleted: () => undefined, register: () => undefined, unregister: () => undefined,
        registerPreview: mocks.registerPreview, unregisterPreview: () => undefined,
    }),
}));

import NotificationPost from "../../components/NotificationPost.svelte";
import type { NostrEvent } from "../../lib/types";

const CREATOR = "a".repeat(64);
const EMOJI = "https://emoji.example/cat.png";
const event = { id: "e".repeat(64), pubkey: CREATOR, kind: 40, created_at: 1, tags: [["emoji", "cat", EMOJI]], sig: "",
    content: JSON.stringify({ name: "old", about: "one line" }) } as NostrEvent;
const lastEntry = () => mocks.registerPreview.mock.lastCall?.[0];

async function renderWithLatestAbout(about: string | null) {
    const snapshot = { source: "network", cache: { resolutionQuality: "verified-metadata", creatorPubkey: CREATOR },
        context: { eventId: event.id, relayHints: [], name: "new", about, picture: null } };
    let finish!: () => void;
    const ready = new Promise<void>((resolve) => { finish = resolve; });
    mocks.resolveChannel.mockReturnValue({ initial: snapshot, cacheReady: ready.then(() => snapshot),
        refresh: ready.then(() => ({ status: "updated", snapshot })), release: vi.fn() });
    render(NotificationPost, { event, onImageOpen: vi.fn() });
    await tick();
    expect(lastEntry()).toMatchObject({ content: "one line", emojiUrls: [] });
    finish();
    for (let i = 0; i < 5; i++) await tick();
    expect(document.querySelector(".metadata-name")?.textContent).toBe("new");
}

describe("notification cards of updated metadata", () => {
    beforeEach(() => {
        mocks.registerPreview.mockReset();
        vi.stubGlobal("IntersectionObserver", class {
            constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
            observe() { this.callback([{ isIntersecting: true }]); }
            disconnect() {}
        });
    });
    afterEach(() => vi.unstubAllGlobals());

    it("更新後の説明を、折りたたみの計測と絵文字の読み込みに使う", async () => {
        const about = [..."1234567890"].join("\n") + " :cat:";
        await renderWithLatestAbout(about);
        expect(lastEntry()).toMatchObject({ content: about, emojiUrls: [EMOJI] });
    });

    it("更新で説明がなくなれば、前の説明を計測に使わない", async () => {
        await renderWithLatestAbout(null);
        expect(lastEntry()).toMatchObject({ content: "", emojiUrls: [] });
    });
});
