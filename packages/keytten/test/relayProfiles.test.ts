import { finalizeEvent, generateSecretKey, getPublicKey, type Event } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../src";
import { createRelayProfiles, DEFAULT_PROFILE_RELAYS, type RelayProfilesOptions } from "../src/relayProfiles";
import { readRelays } from "../src/relays";

const KEY = "test:profiles";
const PICTURE = "https://picture.example/a.png";

/** A relay that does what the test says, in place of the network. */
class FakeSocket {
    static all: FakeSocket[] = [];
    /** Answers a request at once. Without it, the test does. */
    static answer: ((socket: FakeSocket, pubkey: string) => void) | null = null;
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: unknown }) => void) | null = null;
    onerror: (() => void) | null = null;
    onclose: (() => void) | null = null;
    sent: unknown[] = [];
    closed = false;

    constructor(readonly url: string) {
        FakeSocket.all.push(this);
        queueMicrotask(() => this.onopen?.());
    }

    send(data: string): void {
        const message = JSON.parse(data) as [string, string, { authors: string[] }];
        this.sent.push(message);
        FakeSocket.answer?.(this, message[2].authors[0]);
    }

    close(): void { this.closed = true; }
    say(...message: unknown[]): void { this.onmessage?.({ data: JSON.stringify(message) }); }
}

const open = () => FakeSocket.all.filter(({ closed }) => !closed);
/** Everyone that a relay was asked about. */
const asked = () => FakeSocket.all.flatMap(({ sent }) => sent.map((message) => (message as [string, string, { authors: string[] }])[2].authors)).flat();

function account() {
    const key = generateSecretKey();
    const pubkey = getPublicKey(key);
    return {
        key, pubkey, nsec: nsecEncode(key),
        profile: (content: unknown, created_at = 1_700_000_000): Event => finalizeEvent({
            kind: 0, tags: [], created_at, content: typeof content === "string" ? content : JSON.stringify(content),
        }, key),
    };
}

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    FakeSocket.all = [];
    FakeSocket.answer = null;
    vi.stubGlobal("WebSocket", FakeSocket);
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

describe("readRelays", () => {
    it("takes wss relays and those on this device, each once", () => {
        expect(readRelays(["wss://a.example", "wss://a.example/", "ws://b.example", "ws://localhost:4869", "not a relay", "", "https://a.example"]))
            .toEqual(["wss://a.example/", "ws://localhost:4869/"]);
        expect(readRelays(DEFAULT_PROFILE_RELAYS)).toEqual(DEFAULT_PROFILE_RELAYS);
    });
});

describe("createRelayProfiles", () => {
    const user = account();
    let current: string | null;
    let listed: { pubkey: string; kept: boolean }[];
    let onFound: ReturnType<typeof vi.fn<(pubkey: string, profile: unknown) => void>>;

    beforeEach(() => {
        current = user.pubkey;
        listed = [{ pubkey: user.pubkey, kept: true }];
        onFound = vi.fn();
    });

    const create = (options: Partial<RelayProfilesOptions> = {}) => createRelayProfiles({
        relays: ["wss://a.example/", "wss://b.example/"],
        storage: localStorage, storageKey: KEY, accounts: () => listed, current: () => current, onFound, ...options,
    });

    /** Starts a lookup, up to where the relays have the request. */
    async function start(profiles = create()) {
        const loaded = profiles.load(user.pubkey);
        await vi.waitFor(() => expect(asked()).toHaveLength(2));
        const [a, b] = FakeSocket.all;
        return { profiles, loaded, a, b };
    }

    it("asks each relay for one profile, and closes the connections", async () => {
        const { loaded, a, b } = await start();
        expect(a.sent).toEqual([["REQ", "profile", { kinds: [0], authors: [user.pubkey], limit: 1 }]]);
        a.say("NOTICE", "hello");
        a.say("AUTH", "challenge");
        a.say("EVENT", "profile", user.profile({ name: "Kitten", picture: PICTURE }));
        b.say("EOSE", "profile");
        await expect(loaded).resolves.toEqual({ name: "Kitten", picture: PICTURE });
        expect(open()).toEqual([]);
        // It never signs in to a relay.
        expect(a.sent).toHaveLength(1);
    });

    it("shows the first answer without the slowest relay, and a newer one later", async () => {
        const { loaded, a, b } = await start();
        a.say("EVENT", "profile", user.profile({ name: "Old" }, 100));
        await expect(loaded).resolves.toEqual({ name: "Old", picture: undefined });
        expect(b.closed).toBe(false);
        b.say("EVENT", "profile", user.profile({ name: "New" }, 200));
        await vi.waitFor(() => expect(onFound).toHaveBeenLastCalledWith(user.pubkey, { name: "New", picture: undefined }));
        // Not asked again, also by the next page.
        await expect(create().load(user.pubkey)).resolves.toMatchObject({ name: "New" });
        expect(FakeSocket.all).toHaveLength(2);
    });

    it("keeps the newest when an older one comes last", async () => {
        const { loaded, a, b } = await start();
        a.say("EVENT", "profile", user.profile({ name: "New" }, 200));
        b.say("EVENT", "profile", user.profile({ name: "Old" }, 100));
        await expect(loaded).resolves.toMatchObject({ name: "New" });
        await vi.waitFor(() => expect(localStorage.getItem(KEY)).toContain("New"));
        expect(onFound).toHaveBeenCalledOnce();
    });

    it.each<[string, () => unknown]>([
        ["someone else's profile", () => account().profile({ name: "Bad" })],
        ["another kind", () => finalizeEvent({ kind: 1, tags: [], created_at: 1, content: '{"name":"Bad"}' }, user.key)],
        ["a changed profile", () => ({ ...user.profile({ name: "Good" }), content: '{"name":"Bad"}' })],
        ["a broken signature", () => ({ ...user.profile({ name: "Bad" }), sig: "00".repeat(64) })],
        ["no event", () => null],
        ["broken content", () => user.profile("{")],
        ["content that is no object", () => user.profile('"Bad"')],
        ["too much", () => user.profile({ name: "Bad", about: "x".repeat(100_000) })],
    ])("does not use %s", async (_, event) => {
        const { loaded, a, b } = await start();
        a.say("EVENT", "profile", event());
        b.say("EOSE", "profile");
        await expect(loaded).resolves.toEqual({});
        expect(onFound).not.toHaveBeenCalled();
        expect(localStorage).toHaveLength(0);
    });

    it("goes on when a relay says what is no message", async () => {
        const { loaded, a, b } = await start();
        a.onmessage!({ data: "{" });
        b.onmessage!({ data: new ArrayBuffer(1) });
        await expect(loaded).resolves.toEqual({});
        expect(open()).toEqual([]);
    });

    it("shows only a short name and an https picture", async () => {
        const read = async (content: unknown) => {
            localStorage.clear();
            FakeSocket.all = [];
            const { loaded, a, b } = await start();
            a.say("EVENT", "profile", user.profile(content));
            b.onclose!();
            return loaded;
        };
        await expect(read({ name: "kitten", display_name: " Kitten ", picture: "javascript:alert(1)" })).resolves.toEqual({ name: "Kitten" });
        await expect(read({ name: "kitten", display_name: " ", picture: "data:image/png;base64,AA==" })).resolves.toEqual({ name: "kitten" });
        expect((await read({ name: "🐱".repeat(500) })).name).toBe("🐱".repeat(100));
        await expect(read({ name: 1, picture: `https://picture.example/${"a".repeat(3_000)}` })).resolves.toEqual({});
    });

    it("gives up on relays that do not answer, and asks again later", async () => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
        const profiles = create();
        const loaded = profiles.load(user.pubkey);
        await vi.advanceTimersByTimeAsync(7_999);
        expect(open()).toHaveLength(2);
        await vi.advanceTimersByTimeAsync(1);
        await expect(loaded).resolves.toEqual({});
        expect(open()).toEqual([]);
        void profiles.load(user.pubkey);
        expect(FakeSocket.all).toHaveLength(4);
        profiles.stop();
    });

    it("asks again after an hour, sooner on a screen, and after a minute when there was none", async () => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
        let event: Event | null = null;
        FakeSocket.answer = (socket) => event ? socket.say("EVENT", "profile", event) : socket.say("EOSE", "profile");
        const profiles = create();
        const rounds = async (wait: number, maxAge?: number) => {
            await vi.advanceTimersByTimeAsync(wait);
            FakeSocket.all = [];
            await profiles.load(user.pubkey, maxAge);
            await vi.advanceTimersByTimeAsync(400);
            return FakeSocket.all.length / 2;
        };
        expect(await rounds(0)).toBe(1);
        expect(await rounds(50_000)).toBe(0);
        event = user.profile({ name: "Kitten" });
        expect(await rounds(10_000)).toBe(1);
        expect(await rounds(59 * 60_000)).toBe(0);
        expect(await rounds(0, 60_000)).toBe(1);
        expect(await rounds(61 * 60_000)).toBe(1);
        // The clock was set back.
        vi.setSystemTime(0);
        expect(await rounds(0)).toBe(1);
    });

    it("asks only about who is signed in, and shows the others as they were", async () => {
        const other = account();
        listed.push({ pubkey: other.pubkey, kept: true });
        FakeSocket.answer = (socket, pubkey) => {
            socket.say("EVENT", "profile", pubkey === user.pubkey ? user.profile({ name: "Kitten" }) : other.profile({ name: "Stamp" }));
        };
        const profiles = create();
        await profiles.load(user.pubkey);
        await expect(profiles.load(other.pubkey)).resolves.toEqual({});
        expect(asked()).toEqual([user.pubkey, user.pubkey]);

        current = other.pubkey;
        profiles.update();
        await expect(profiles.load(other.pubkey)).resolves.toMatchObject({ name: "Stamp" });
        await expect(profiles.load(user.pubkey)).resolves.toMatchObject({ name: "Kitten" });
        // Locked or signed out after a reload.
        current = null;
        FakeSocket.all = [];
        await expect(create().load(user.pubkey)).resolves.toMatchObject({ name: "Kitten" });
        expect(FakeSocket.all).toEqual([]);
    });

    it("forgets an account that is gone, also when its answer comes late", async () => {
        const { profiles, loaded, a } = await start();
        const late = a.onmessage!;
        a.say("EVENT", "profile", user.profile({ name: "Kitten" }));
        await loaded;
        expect(localStorage.getItem(KEY)).toContain("Kitten");
        current = null;
        listed = [];
        profiles.update();
        expect(localStorage).toHaveLength(0);
        expect(open()).toEqual([]);
        late({ data: JSON.stringify(["EVENT", "profile", user.profile({ name: "Late" }, 1_800_000_000)]) });
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(localStorage).toHaveLength(0);
        await expect(profiles.load(user.pubkey)).resolves.toEqual({});
    });

    it("saves nothing about an account that is not saved", async () => {
        listed = [{ pubkey: user.pubkey, kept: false }];
        FakeSocket.answer = (socket) => socket.say("EVENT", "profile", user.profile({ name: "Kitten" }));
        const profiles = create();
        await expect(profiles.load(user.pubkey)).resolves.toMatchObject({ name: "Kitten" });
        expect(localStorage).toHaveLength(0);
        await profiles.load(user.pubkey);
        expect(FakeSocket.all).toHaveLength(2);
    });

    it("checks what is saved like an answer, and works without a storage", async () => {
        current = null;
        localStorage.setItem(KEY, JSON.stringify({ [user.pubkey]: { name: " Kitten ", picture: "javascript:alert(1)", createdAt: 1, checkedAt: 1 }, x: null }));
        await expect(create().load(user.pubkey)).resolves.toEqual({ name: "Kitten" });
        localStorage.setItem(KEY, "{");
        await expect(create().load(user.pubkey)).resolves.toEqual({});

        current = user.pubkey;
        const blocked = () => { throw new DOMException("blocked", "SecurityError"); };
        FakeSocket.answer = (socket) => socket.say("EVENT", "profile", user.profile({ name: "Kitten" }));
        await expect(create({ storage: { getItem: blocked, setItem: blocked, removeItem: blocked } as unknown as Storage }).load(user.pubkey))
            .resolves.toMatchObject({ name: "Kitten" });
    });

    it("shows nothing where the page may not connect", async () => {
        vi.stubGlobal("WebSocket", class { constructor() { throw new DOMException("refused", "SecurityError"); } });
        await expect(create().load(user.pubkey)).resolves.toEqual({});
    });
});

describe("createKeytten with profile relays", () => {
    let created: Keytten[] = [];
    const create = (options: Partial<KeyttenOptions> = {}): Keytten => {
        const keytten = createKeytten({ appName: "Test", locale: "en", methods: ["nsec"], ...options });
        created.push(keytten);
        return keytten;
    };
    const roots = () => [...document.querySelectorAll<HTMLElement>("[data-keytten]")].map((host) => host.shadowRoot!);
    const button = () => roots().map((root) => root.querySelector("button[data-position]")).find((found) => !!found);

    beforeEach(() => {
        vi.stubGlobal("isSecureContext", true);
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    });

    afterEach(() => {
        for (const keytten of created) keytten.destroy();
        created = [];
    });

    it("asks nobody until something shows the account", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "plain");
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(FakeSocket.all).toEqual([]);

        const opened = keytten.openAccount();
        await vi.waitFor(() => expect(asked()).toHaveLength(5), 10_000);
        expect(FakeSocket.all.map(({ url }) => url)).toEqual(DEFAULT_PROFILE_RELAYS);
        const text = () => roots()[0]?.querySelector(".account")?.textContent;
        FakeSocket.all[0].say("EVENT", "profile", user.profile({ name: "Old" }, 100));
        await vi.waitFor(() => expect(text()).toContain("Old"));
        FakeSocket.all[1].say("EVENT", "profile", user.profile({ name: "New" }, 200));
        await vi.waitFor(() => expect(text()).toContain("New"));
        keytten.close();
        await opened;
        keytten.logout();
        expect(open()).toEqual([]);
        expect(localStorage).toHaveLength(0);
    });

    it("asks about a key only once it is unlocked, and closes with the page's object", async () => {
        const user = account();
        await create().core.loginWithNsec(user.nsec, "encrypted", "correct horse battery");
        const keytten = create({ accountButton: true, profileRelays: ["wss://a.example"] });
        await vi.waitFor(() => expect(button()?.getAttribute("aria-label")).toMatch(/^Unlock: npub1/), 10_000);
        expect(FakeSocket.all).toEqual([]);

        await keytten.core.unlockWithPassword("correct horse battery");
        await vi.waitFor(() => expect(asked()).toEqual([user.pubkey]));
        FakeSocket.all[0].say("EVENT", "profile", user.profile({ name: "Kitten" }));
        await vi.waitFor(() => expect(button()?.getAttribute("aria-label")).toBe("Account: Kitten"));

        const other = account();
        await keytten.core.loginWithNsec(other.nsec, "none");
        await vi.waitFor(() => expect(asked()).toEqual([user.pubkey, other.pubkey]));
        expect(open()).toHaveLength(1);
        keytten.destroy();
        expect(open()).toEqual([]);
    });

    it.each<[string, Partial<KeyttenOptions>]>([
        ["the page gives the profiles", { getProfile: () => ({ name: "Kitten" }) }],
        ["it is turned off", { profileRelays: false }],
    ])("asks no relay when %s", async (_, options) => {
        localStorage.setItem("keytten:profiles", "{}");
        const keytten = create({ accountButton: true, ...options });
        expect(localStorage).toHaveLength(0);
        await keytten.core.loginWithNsec(account().nsec, "none");
        await vi.waitFor(() => expect(button()).toBeDefined(), 10_000);
        void keytten.openAccount();
        await vi.waitFor(() => expect(roots()).toHaveLength(2), 10_000);
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(FakeSocket.all).toEqual([]);
    });
});
