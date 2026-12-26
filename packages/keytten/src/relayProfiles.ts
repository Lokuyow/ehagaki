import type { Event } from "nostr-tools";
import { verifyEvent } from "nostr-tools/pure";
import { checkProfile, type KeyttenProfile } from "./profile";

/** Relays that collect the profiles of everyone, and need no login to read. */
export const DEFAULT_PROFILE_RELAYS: readonly string[] = [
    "wss://directory.yabu.me/",
    "wss://purplepag.es/",
    "wss://indexer.coracle.social/",
    "wss://user.kindpag.es/",
    "wss://profiles.nostr1.com/",
];

/** How long a found profile is good for, before the relays are asked again. */
const FRESH_MS = 60 * 60_000;
/** The same while a screen shows it, and after a lookup that found none. */
export const RECENT_MS = 60_000;
/** The connections are closed by then, whatever they are doing. */
const TIME_LIMIT_MS = 8_000;
/** A profile is far shorter; more is not even parsed. */
const MAX_MESSAGE_LENGTH = 100_000;
const MAX_NAME_LENGTH = 100;
const MAX_PICTURE_LENGTH = 2_000;

/** The name and picture of a profile event, or null for one that cannot be read. Anyone can write anything there. */
function readContent(content: string): KeyttenProfile | null {
    try {
        const found: unknown = JSON.parse(content);
        if (typeof found !== "object" || found === null) return null;
        const { name, display_name: displayName, picture } = found as Record<string, unknown>;
        const profile = checkProfile({ name, picture });
        const shown = checkProfile({ name: displayName }).name ?? profile.name;
        return {
            name: shown && Array.from(shown).slice(0, MAX_NAME_LENGTH).join(""),
            picture: profile.picture?.startsWith("https:") && profile.picture.length <= MAX_PICTURE_LENGTH
                ? profile.picture : undefined,
        };
    } catch {
        return null;
    }
}

/** The event in a relay's answer, if it is the account's own profile. */
function readEvent(value: unknown, pubkey: string): Event | null {
    const event = value as Event | null | undefined;
    return typeof event === "object" && event?.kind === 0 && event.pubkey === pubkey
        && Number.isSafeInteger(event.created_at) && verifyEvent(event) ? event : null;
}

interface RelayAnswer {
    /** Whether the relay said what it has, also when that is nothing. */
    answered: boolean;
    event: Event | null;
}

/** Asks one relay once, and closes the connection. Never rejects. */
function askRelay(relay: string, pubkey: string, signal: AbortSignal): Promise<RelayAnswer> {
    return new Promise((resolve) => {
        let socket: WebSocket | undefined;
        const finish = (answered: boolean, event: Event | null = null): void => {
            signal.removeEventListener("abort", giveUp);
            if (socket) {
                socket.onopen = socket.onmessage = socket.onerror = socket.onclose = null;
                socket.close();
            }
            resolve({ answered, event });
        };
        const giveUp = (): void => finish(false);
        if (signal.aborted) return giveUp();
        signal.addEventListener("abort", giveUp);
        try {
            socket = new WebSocket(relay);
        } catch {
            // Refused by the page's Content Security Policy, for one.
            return giveUp();
        }
        socket.onopen = () => {
            socket!.send(JSON.stringify(["REQ", "profile", { kinds: [0], authors: [pubkey], limit: 1 }]));
        };
        socket.onerror = socket.onclose = giveUp;
        socket.onmessage = ({ data }: MessageEvent<unknown>) => {
            if (typeof data !== "string" || data.length > MAX_MESSAGE_LENGTH) return giveUp();
            try {
                const message: unknown = JSON.parse(data);
                if (!Array.isArray(message) || message[1] !== "profile") return;
                if (message[0] === "EOSE") finish(true);
                else if (message[0] === "CLOSED") giveUp();
                // One is all that was asked for, so whatever it is ends this.
                else if (message[0] === "EVENT") {
                    const event = readEvent(message[2], pubkey);
                    finish(event !== null, event);
                }
            } catch {
                giveUp();
            }
        };
    });
}

/** What is known of an account's profile. */
interface KnownProfile {
    profile: KeyttenProfile;
    /** The event's time, in seconds. 0 when the relays had none. */
    createdAt: number;
    /** When the relays were last asked, in milliseconds. */
    checkedAt: number;
}

export interface RelayProfiles {
    /**
     * The account's profile as far as it is known, which asks the relays when
     * that is older than `maxAge`. Only the account that is signed in is
     * asked about. Never rejects.
     */
    load(pubkey: string, maxAge?: number): Promise<KeyttenProfile>;
    /** Takes a profile that was just published for the account that is signed in. */
    add(event: Event): void;
    /** To be called when the session or the accounts changed: forgets those that are gone. */
    update(): void;
    /** Closes the connections. */
    stop(): void;
}

export interface RelayProfilesOptions {
    relays: readonly string[];
    storage: Storage;
    /** Where the profiles of the accounts on this device are kept. */
    storageKey: string;
    accounts: () => readonly { pubkey: string; kept: boolean }[];
    /** Who is signed in, if anyone. */
    current: () => string | null;
    /** Called for each profile that is newer than what is known, also for the first one. */
    onFound: (pubkey: string, profile: KeyttenProfile) => void;
}

/**
 * The profiles of the accounts on this device, from relays. What was found is
 * kept, so that the accounts in a list have a name without asking about them:
 * a relay that is asked about several at once learns that they are one
 * person's.
 */
export function createRelayProfiles(options: RelayProfilesOptions): RelayProfiles {
    const { relays, storage, storageKey, accounts, current, onFound } = options;
    /** For this page, also of an account that nothing is saved for. */
    const memory = new Map<string, KnownProfile>();
    let lookup: { pubkey: string; first: Promise<KeyttenProfile>; abort: AbortController } | null = null;

    /** Other scripts of the origin can write there too, so it is checked like a relay's answer. */
    function readStored(): Map<string, KnownProfile> {
        const known = new Map<string, KnownProfile>();
        try {
            for (const [pubkey, value] of Object.entries(JSON.parse(storage.getItem(storageKey) ?? "{}") as object)) {
                const { name, picture, createdAt, checkedAt } = value as Record<string, unknown>;
                if (typeof createdAt !== "number" || typeof checkedAt !== "number") continue;
                known.set(pubkey, { profile: checkProfile({ name, picture }), createdAt, checkedAt });
            }
        } catch {
            // Blocked or broken: asked again.
        }
        return known;
    }

    function writeStored(known: Map<string, KnownProfile>): void {
        try {
            if (known.size === 0) return storage.removeItem(storageKey);
            storage.setItem(storageKey, JSON.stringify(Object.fromEntries([...known].map(
                ([pubkey, { profile, createdAt, checkedAt }]) => [pubkey, { ...profile, createdAt, checkedAt }],
            ))));
        } catch {
            // Full or blocked: known for this page only.
        }
    }

    function read(pubkey: string): KnownProfile | undefined {
        const [here, stored] = [memory.get(pubkey), readStored().get(pubkey)];
        return here && stored ? (here.checkedAt >= stored.checkedAt ? here : stored) : here ?? stored;
    }

    function save(pubkey: string, known: KnownProfile): void {
        memory.set(pubkey, known);
        // What the user chose not to save leaves nothing of the account on the device.
        if (known.createdAt === 0 || !accounts().some((account) => account.pubkey === pubkey && account.kept)) return;
        const stored = readStored();
        stored.set(pubkey, known);
        writeStored(stored);
    }

    function isFresh({ createdAt, checkedAt }: KnownProfile, maxAge: number): boolean {
        const age = Date.now() - checkedAt;
        // Below zero when the clock was set back.
        return age >= 0 && age < (createdAt === 0 ? RECENT_MS : maxAge);
    }

    function stop(): void {
        const stopped = lookup;
        lookup = null;
        stopped?.abort.abort();
    }

    function ask(pubkey: string, known: KnownProfile | undefined): void {
        if (lookup?.pubkey === pubkey) return;
        stop();
        let best = known ?? { profile: {}, createdAt: 0, checkedAt: 0 };
        let settle!: (profile: KeyttenProfile) => void;
        const abort = new AbortController();
        const mine = { pubkey, abort, first: new Promise<KeyttenProfile>((resolve) => { settle = resolve; }) };
        lookup = mine;
        const limit = setTimeout(() => abort.abort(), TIME_LIMIT_MS);
        let answered = false;

        void Promise.all(relays.map(async (relay) => {
            const answer = await askRelay(relay, pubkey, abort.signal);
            // Signed out, switched or destroyed meanwhile.
            if (lookup !== mine) return;
            answered ||= answer.answered;
            const { event } = answer;
            if (!event || event.created_at <= best.createdAt) return;
            const profile = readContent(event.content);
            if (!profile) return;
            best = { profile, createdAt: event.created_at, checkedAt: Date.now() };
            // At once, as the page may be left before the slowest relay is done.
            save(pubkey, best);
            settle(profile);
            onFound(pubkey, profile);
        })).then(() => {
            clearTimeout(limit);
            if (lookup === mine) {
                lookup = null;
                // Without any answer, as while offline, it is still to be asked.
                if (answered) save(pubkey, { ...best, checkedAt: Date.now() });
            }
            settle(best.profile);
        });
    }

    return {
        async load(pubkey, maxAge = FRESH_MS) {
            const known = read(pubkey);
            if (pubkey !== current()) return known?.profile ?? {};
            if (!known || !isFresh(known, maxAge)) ask(pubkey, known);
            if (known && known.createdAt > 0) return known.profile;
            return lookup?.pubkey === pubkey ? lookup.first : {};
        },
        add({ pubkey, content, created_at: createdAt }) {
            const profile = readContent(content);
            if (!profile || pubkey !== current()) return;
            // It would end with what the relays had before.
            stop();
            save(pubkey, { profile, createdAt, checkedAt: Date.now() });
            onFound(pubkey, profile);
        },
        update() {
            if (lookup && lookup.pubkey !== current()) stop();
            const listed = accounts();
            for (const pubkey of memory.keys()) {
                if (!listed.some((account) => account.pubkey === pubkey)) memory.delete(pubkey);
            }
            const stored = readStored();
            const kept = new Map([...stored].filter(([pubkey]) => listed.some((account) => account.pubkey === pubkey && account.kept)));
            if (kept.size < stored.size) writeStored(kept);
        },
        stop,
    };
}
