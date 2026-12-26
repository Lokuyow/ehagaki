import { finalizeEvent, generateSecretKey, verifyEvent, type Event, type EventTemplate } from "nostr-tools";
import { npubEncode, nsecEncode } from "nostr-tools/nip19";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanAccountName, isAccountNameTooLong, MAX_NAME_LENGTH } from "../src/accountName";
import { chooseRelays, JAPAN_RELAYS, publishAccount, WORLD_RELAYS } from "../src/publishAccount";
import { DEFAULT_PROFILE_RELAYS } from "../src/relayProfiles";
import { readRelays } from "../src/relays";
import { hasHexKey, hasSecretKey } from "../src/secretKeyText";
import { FakeRelay, took, type Behavior } from "./fakeRelay";

const COLLECTORS = ["wss://collector.example/", "wss://collector2.example/"];
const relaysOf = (event: Event | undefined) => event?.tags.map(([tag, url]) => {
    expect(tag).toBe("r");
    return url;
});

let sign: ReturnType<typeof vi.fn<(event: EventTemplate) => Promise<Event>>>;

function publish(name: string, relays: string[] | null = null, isJapanese = false, signal = new AbortController().signal) {
    return publishAccount({ name, relays: chooseRelays(relays, isJapanese), collectors: COLLECTORS, sign, signal });
}

beforeEach(() => {
    const key = generateSecretKey();
    sign = vi.fn(async (event) => finalizeEvent(event, key));
    FakeRelay.all = [];
    FakeRelay.behavior = () => "accepts";
    vi.stubGlobal("WebSocket", FakeRelay);
});

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    // Whatever happened, no connection is left.
    expect(FakeRelay.all.filter(({ closed }) => !closed)).toEqual([]);
});

describe("chooseRelays", () => {
    const pick = (relays: string[] | null, isJapanese: boolean) => chooseRelays(relays, isJapanese).map((next) => next()!);

    it("knows each relay in the form that is published", () => {
        for (const relays of [WORLD_RELAYS, JAPAN_RELAYS]) expect(readRelays(relays)).toEqual(relays);
    });

    it("takes four at random, for a Japanese browser two of them in Japan", () => {
        const seen = new Set<string>();
        for (let i = 0; i < 200; i++) {
            const [japanese, other] = [pick(null, true), pick(null, false)];
            for (const relays of [japanese, other]) expect(new Set(relays).size).toBe(4);
            expect(japanese.filter((url) => JAPAN_RELAYS.includes(url))).toHaveLength(2);
            expect(other.every((url) => WORLD_RELAYS.includes(url))).toBe(true);
            for (const url of [...japanese, ...other]) seen.add(url);
        }
        expect(seen.size).toBe(WORLD_RELAYS.length + JAPAN_RELAYS.length);
    });

    it("tries every one before it gives up", () => {
        for (const isJapanese of [true, false]) {
            const choices = chooseRelays(null, isJapanese);
            const tried = Array.from({ length: 8 }, (_, index) => choices[index % 4]!());
            expect([...tried].sort()).toEqual([...WORLD_RELAYS, ...JAPAN_RELAYS].sort());
            expect(choices.map((next) => next())).toEqual([undefined, undefined, undefined, undefined]);
        }
    });

    it("takes the page's own relays, all of them", () => {
        expect(pick(["wss://a.example/", "wss://b.example/"], true)).toEqual(["wss://a.example/", "wss://b.example/"]);
    });
});

describe("publishAccount", () => {
    it("publishes the name and the relays, and nothing else, to them and to the collectors", async () => {
        // Without the mark that nostr-tools leaves on what it signed.
        const profile = JSON.parse(JSON.stringify(await publish("Kitten"))) as Event;
        const [first] = COLLECTORS;
        const list = took(first!, 10002);
        expect(profile).toEqual(took(first!, 0));
        expect(JSON.parse(profile.content)).toEqual({ name: "Kitten" });
        expect(profile.tags).toEqual([]);
        expect(list!.content).toBe("");
        expect(relaysOf(list)).toHaveLength(4);
        for (const url of [...COLLECTORS, ...relaysOf(list)!]) {
            expect(took(url!, 0)).toEqual(profile);
            expect(took(url!, 10002)).toEqual(list);
        }
        for (const event of [profile, list!]) expect(verifyEvent(event)).toBe(true);
        expect(FakeRelay.all).toHaveLength(6);
        expect(sign).toHaveBeenCalledTimes(2);
    });

    it("publishes no empty profile without a name", async () => {
        await expect(publish("", null, true)).resolves.toBeNull();
        expect(FakeRelay.all.flatMap(({ events }) => events).map(({ event }) => event.kind)).toEqual(Array(6).fill(10002));
        expect(relaysOf(took(COLLECTORS[0]!, 10002))!.filter((url) => JAPAN_RELAYS.includes(url!))).toHaveLength(2);
    });

    it.each<Behavior>(["refuses", "is down", "is blocked", "drops"])("takes another relay for one that %s", async (behavior) => {
        const bad = WORLD_RELAYS.slice(0, 3);
        FakeRelay.behavior = (url) => bad.includes(url) ? behavior : "accepts";
        for (const name of ["Kitten", ""]) {
            FakeRelay.all = [];
            await publish(name);
            const relays = relaysOf(took(COLLECTORS[0]!, 10002))!;
            expect(relays).toHaveLength(4);
            expect(relays.filter((url) => bad.includes(url!))).toEqual([]);
            // Those that stay have the last list, also when an earlier one named a relay that refused it.
            for (const url of relays) expect(relaysOf(took(url!, 10002))).toEqual(relays);
        }
    });

    it("replaces a list that a relay in it refused with a newer one", async () => {
        const relays = ["wss://a.example/", "wss://b.example/", "wss://c.example/"];
        FakeRelay.behavior = (url) => url === relays[1] ? "refuses lists" : "accepts";
        await publish("Kitten", relays);
        const lists = FakeRelay.all.find(({ url }) => url === relays[0])!.events.map(({ event }) => event).filter(({ kind }) => kind === 10002);
        expect(lists.map(relaysOf)).toEqual([relays, [relays[0], relays[2]]]);
        expect(lists[1]!.created_at).toBeGreaterThan(lists[0]!.created_at);
        // The collectors never see the first one.
        for (const url of COLLECTORS) {
            expect(FakeRelay.all.find((relay) => relay.url === url)!.events.map(({ event }) => event.kind)).toEqual([0, 10002]);
            expect(took(url, 10002)).toEqual(lists[1]);
        }
    });

    it.each<Behavior>(["is silent", "hangs"])("does not wait long for a relay that %s", async (behavior) => {
        vi.useFakeTimers();
        const relays = ["wss://a.example/", "wss://b.example/"];
        FakeRelay.behavior = (url) => url === relays[0] || url === COLLECTORS[0] ? behavior : "accepts";
        const published = publish("Kitten", relays);
        await vi.advanceTimersByTimeAsync(10_000);
        await published;
        expect(relaysOf(took(relays[1]!, 10002))).toEqual([relays[1]]);
        expect(vi.getTimerCount()).toBe(0);
    });

    it("succeeds without the collectors, and fails without a relay of its own", async () => {
        FakeRelay.behavior = (url) => COLLECTORS.includes(url) ? "is down" : "accepts";
        await expect(publish("Kitten")).resolves.toMatchObject({ kind: 0 });
        for (const behavior of ["refuses", "refuses lists", "is down", "is blocked"] as const) {
            FakeRelay.all = [];
            FakeRelay.behavior = (url) => COLLECTORS.includes(url) ? "accepts" : behavior;
            await expect(publish("Kitten")).rejects.toThrow("no relay took the account");
            // Nobody is told of relays that do not have the account.
            for (const url of COLLECTORS) expect(took(url, 10002)).toBeUndefined();
        }
    });

    it("gives up in the end when no relay answers", async () => {
        vi.useFakeTimers();
        FakeRelay.behavior = () => "hangs";
        const published = expect(publish("Kitten")).rejects.toThrow("no relay took the account");
        await vi.advanceTimersByTimeAsync(20_000);
        await published;
        expect(vi.getTimerCount()).toBe(0);
    });

    it("sends nothing more once it is ended", async () => {
        vi.useFakeTimers();
        const end = new AbortController();
        FakeRelay.behavior = () => "is silent";
        const published = expect(publish("Kitten", null, false, end.signal)).rejects.toThrow();
        await vi.advanceTimersByTimeAsync(10);
        const sent = () => FakeRelay.all.flatMap(({ events }) => events).length;
        expect(sent()).toBe(4);
        end.abort();
        await published;
        await vi.advanceTimersByTimeAsync(20_000);
        expect(sent()).toBe(4);
        expect(FakeRelay.all).toHaveLength(6);
        expect(vi.getTimerCount()).toBe(0);
        await expect(publish("Kitten", null, false, AbortSignal.abort())).rejects.toThrow();
        expect(FakeRelay.all).toHaveLength(6);
    });

    it("leaves nothing open when signing fails", async () => {
        sign.mockRejectedValueOnce(new Error("signed out"));
        await expect(publish("Kitten")).rejects.toThrow("signed out");
        sign.mockRejectedValueOnce(new Error("signed out"));
        await expect(publish("")).rejects.toThrow("signed out");
        await vi.waitFor(() => expect(FakeRelay.all.every(({ closed }) => closed)).toBe(true));
    });
});

describe("the account's name", () => {
    it.each([
        ["  Kitten \n", "Kitten"],
        ["a\r\nb\tc\u0000d\u2028e", "a b c d e"],
        ["\u202eabc\u2066", "abc"],
        ["子猫 👨‍👩‍👧", "子猫 👨‍👩‍👧"],
        [" \n ", ""],
        ["猫".repeat(200), "猫".repeat(MAX_NAME_LENGTH)],
    ])("%j is published as %j", (input, name) => {
        expect(cleanAccountName(input)).toBe(name);
    });

    it("is too long by what is published, not by what is typed", () => {
        for (const name of ["", "猫".repeat(MAX_NAME_LENGTH), "😺".repeat(MAX_NAME_LENGTH), ` ${"a".repeat(MAX_NAME_LENGTH)}\n`]) {
            expect(isAccountNameTooLong(name)).toBe(false);
        }
        expect(isAccountNameTooLong("a".repeat(MAX_NAME_LENGTH + 1))).toBe(true);
    });

    it("is told from a key", () => {
        const key = generateSecretKey();
        const nsec = nsecEncode(key);
        const hex = Array.from(key, (byte) => byte.toString(16).padStart(2, "0")).join("");
        for (const text of [nsec, nsec.toUpperCase(), `me ${nsec}`, nsec.slice(0, 12), "ncryptsec1q"]) expect(hasSecretKey(text)).toBe(true);
        for (const text of [hex, ` ${hex.toUpperCase()} `, `key:${hex}`, `0x${hex}`, `me${hex}you`]) expect(hasHexKey(text)).toBe(true);
        for (const text of ["Kitten", npubEncode("ab".repeat(32)), "nsec", "a".repeat(63), ...DEFAULT_PROFILE_RELAYS]) {
            expect([hasSecretKey(text), hasHexKey(text)]).toEqual([false, false]);
        }
    });
});
