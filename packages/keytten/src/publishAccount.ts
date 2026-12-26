import type { Event, EventTemplate } from "nostr-tools";

/** Relays that anyone may write to. An account made here gets a few of them. */
export const WORLD_RELAYS: readonly string[] = [
    "wss://nos.lol/",
    "wss://relay.damus.io/",
    "wss://relay.primal.net/",
    "wss://nostr.mom/",
    "wss://offchain.pub/",
];
export const JAPAN_RELAYS: readonly string[] = [
    "wss://yabu.me/",
    "wss://relay.nostr.wirednet.jp/",
    "wss://x.kojira.io/",
];

const CONNECT_LIMIT_MS = 4_000;
const ANSWER_LIMIT_MS = 4_000;
/** No other relay is tried after this. */
const CHOOSE_LIMIT_MS = 10_000;
/** An answer is far shorter. */
const MAX_MESSAGE_LENGTH = 10_000;

/** Gives the next relay to try for one of the account's relays, until there is none left. */
type NextRelay = () => string | undefined;

function shuffle(relays: readonly string[]): string[] {
    const left = [...relays];
    return relays.map(() => left.splice(Math.floor(Math.random() * left.length), 1)[0]!);
}

/**
 * One for each relay the account gets: those of the page, or four at random.
 * For a Japanese reader two of them are in Japan, near the people they are
 * likely to look for. When one side runs out, the other fills in.
 */
export function chooseRelays(relays: readonly string[] | null, isJapanese: boolean): NextRelay[] {
    if (relays) {
        const left = [...relays];
        return relays.map(() => () => left.shift());
    }
    const [world, japan] = [shuffle(WORLD_RELAYS), shuffle(JAPAN_RELAYS)];
    const inWorld = () => world.shift() ?? japan.shift();
    const inJapan = () => japan.shift() ?? world.shift();
    return isJapanese ? [inJapan, inJapan, inWorld, inWorld] : [inWorld, inWorld, inWorld, inWorld];
}

interface Relay {
    url: string;
    /** Whether the relay said that it took the event. It is never signed in to. */
    send(event: Event): Promise<boolean>;
    close(): void;
}

/** Null when it cannot be reached in time, or when the signal ends it. Never rejects. */
function connect(url: string, signal: AbortSignal): Promise<Relay | null> {
    return new Promise((resolve) => {
        if (signal.aborted) return resolve(null);
        let socket: WebSocket;
        try {
            socket = new WebSocket(url);
        } catch {
            // Refused by the page's Content Security Policy, for one.
            return resolve(null);
        }
        const waiting = new Map<string, (accepted: boolean) => void>();
        let closed = false;
        const close = (): void => {
            closed = true;
            clearTimeout(limit);
            signal.removeEventListener("abort", close);
            socket.onopen = socket.onmessage = socket.onerror = socket.onclose = null;
            socket.close();
            for (const answer of waiting.values()) answer(false);
            resolve(null);
        };
        const limit = setTimeout(close, CONNECT_LIMIT_MS);
        signal.addEventListener("abort", close);
        socket.onerror = socket.onclose = close;
        socket.onmessage = ({ data }: MessageEvent<unknown>) => {
            if (typeof data !== "string" || data.length > MAX_MESSAGE_LENGTH) return;
            try {
                const message: unknown = JSON.parse(data);
                if (Array.isArray(message) && message[0] === "OK") waiting.get(message[1] as string)?.(message[2] === true);
            } catch {
                // Not for us.
            }
        };
        socket.onopen = () => {
            clearTimeout(limit);
            resolve({
                url,
                close,
                send: (event) => new Promise((settle) => {
                    if (closed) return settle(false);
                    const answer = (accepted: boolean): void => {
                        clearTimeout(timer);
                        waiting.delete(event.id);
                        settle(accepted);
                    };
                    const timer = setTimeout(answer, ANSWER_LIMIT_MS, false);
                    waiting.set(event.id, answer);
                    socket.send(JSON.stringify(["EVENT", event]));
                }),
            });
        };
    });
}

export interface PublishAccountOptions {
    /** The account's name; empty publishes only its relays. */
    name: string;
    /** For the account's relays, from `chooseRelays`. */
    relays: readonly NextRelay[];
    /** Relays that collect everyone's profiles and relay lists, where others look a new account up. */
    collectors: readonly string[];
    sign: (event: EventTemplate) => Promise<Event>;
    /** Ends it, and closes the connections. */
    signal: AbortSignal;
}

/**
 * Publishes the name (kind 0) and the relays (kind 10002, NIP-65) of an
 * account made here. Both replace what the account had, so this is never to
 * be called for one that someone may have used before.
 *
 * Only relays that took the events are in the list: a relay that is full, or
 * refuses new keys, would leave the account where nobody finds it. Another
 * one takes its place while there is one.
 *
 * Resolves to the name's event, or to null without a name. Rejects when no
 * relay took both.
 */
export async function publishAccount({ name, relays, collectors, sign, signal }: PublishAccountOptions): Promise<Event | null> {
    let time = Math.floor(Date.now() / 1000);
    const lastChoice = Date.now() + CHOOSE_LIMIT_MS;
    const profile = name ? await sign({ kind: 0, content: JSON.stringify({ name }), tags: [], created_at: time }) : null;
    const slots = relays.map((next) => ({ next, relay: null as Relay | null }));
    const waiting = collectors.map((url) => connect(url, signal));

    /** Finds the slot a relay that takes the name. */
    async function fill(slot: (typeof slots)[number]): Promise<void> {
        while (!slot.relay && !signal.aborted && Date.now() < lastChoice) {
            const url = slot.next();
            if (url === undefined) return;
            const relay = await connect(url, signal);
            if (relay && (!profile || await relay.send(profile))) slot.relay = relay;
            else relay?.close();
        }
    }

    try {
        for (;;) {
            await Promise.all(slots.map(fill));
            const chosen = slots.filter(({ relay }) => relay !== null);
            if (chosen.length === 0) throw new Error("no relay took the account");
            // Each list is newer than the one before, which it replaces on the relays that have it.
            const list = await sign({ kind: 10002, content: "", tags: chosen.map(({ relay }) => ["r", relay!.url]), created_at: time++ });
            await Promise.all(chosen.map(async (slot) => {
                if (await slot.relay!.send(list)) return;
                slot.relay!.close();
                slot.relay = null;
            }));
            if (chosen.some(({ relay }) => relay === null)) continue;

            await Promise.all(waiting.map(async (connecting) => {
                const collector = await connecting;
                if (!collector) return;
                await Promise.all([profile, list].map((event) => event && collector.send(event)));
            }));
            return profile;
        }
    } finally {
        for (const { relay } of slots) relay?.close();
        for (const connecting of waiting) void connecting.then((collector) => collector?.close());
    }
}
