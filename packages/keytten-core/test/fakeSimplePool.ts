import { finalizeEvent, generateSecretKey, getPublicKey, nip44, type NostrEvent } from "nostr-tools";

/**
 * Stands in for `nostr-tools/pool`, with relays that pass on what is published
 * to the subscriptions that ask for it. For the tests of the NIP-46 login that
 * keep the encryption of nostr-tools:
 *
 *     vi.mock("nostr-tools/pool", () => import("./fakeSimplePool"));
 */
interface Subscription {
    relays: string[];
    filter: { authors?: string[]; "#p"?: string[] };
    onevent?: (event: NostrEvent) => void;
}

export const pools = new Set<SimplePool>();

export function useWebSocketImplementation(): void {}

export class SimplePool {
    maxWaitForConnection = 0;
    subscriptions = new Set<Subscription>();
    destroyed = false;

    constructor() {
        pools.add(this);
    }

    async ensureRelay(): Promise<object> {
        return {};
    }

    subscribe(relays: string[], filter: Subscription["filter"], params: { onevent?: Subscription["onevent"] }) {
        const subscription = { relays, filter, onevent: params.onevent };
        this.subscriptions.add(subscription);
        return { close: () => { this.subscriptions.delete(subscription); } };
    }

    publish(relays: string[], event: NostrEvent): Promise<string>[] {
        queueMicrotask(() => publish(relays, event));
        return relays.map(async () => "");
    }

    destroy(): void {
        this.destroyed = true;
        this.subscriptions.clear();
    }
}

export function openPools(): SimplePool[] {
    return [...pools].filter((pool) => !pool.destroyed);
}

const remoteSigners = new Map<string, (relays: string[], event: NostrEvent) => void>();

function publish(relays: string[], event: NostrEvent): void {
    const to = event.tags.find(([name]) => name === "p")?.[1] ?? "";
    remoteSigners.get(to)?.(relays, event);
    for (const pool of openPools()) {
        for (const { relays: asked, filter, onevent } of [...pool.subscriptions]) {
            if (filter.authors && !filter.authors.includes(event.pubkey)) continue;
            if (!filter["#p"]?.includes(to) || !asked.some((relay) => relays.includes(relay))) continue;
            onevent?.(event);
        }
    }
}

/** Forgets the connections and the remote signers of the test before. */
export function resetRelays(): void {
    pools.clear();
    remoteSigners.clear();
}

/** The `result`, or the whole answer without its id. Null for none. */
type AnswerValue = string | { result?: string; error?: string } | null;
/** A list is sent one after the other, all for the same request. */
export type Answer = AnswerValue | Promise<AnswerValue> | (AnswerValue | Promise<AnswerValue>)[];

/** A remote signer for `userPubkey`. `answer` may give another answer than the usual one, or null for none. */
export function createRemoteSigner(
    userPubkey: string,
    answer: (method: string, relays: string[], params: string[]) => Answer | undefined = () => undefined,
) {
    const key = generateSecretKey();
    const pubkey = getPublicKey(key);
    const usual: Record<string, string> = { connect: "ack", get_public_key: userPubkey, switch_relays: "null" };

    /** Sends any text to a client, encrypted unless `encrypted` is false. */
    const send = (relays: string[], clientPubkey: string, content: string, encrypted = true): void => {
        publish(relays, finalizeEvent({
            kind: 24133,
            created_at: Math.floor(Date.now() / 1000),
            tags: [["p", clientPubkey]],
            content: encrypted ? nip44.encrypt(content, nip44.getConversationKey(key, clientPubkey)) : content,
        }, key));
    };
    remoteSigners.set(pubkey, async (relays, event) => {
        const request = JSON.parse(nip44.decrypt(event.content, nip44.getConversationKey(key, event.pubkey)));
        const reply = (value: AnswerValue | undefined): void => {
            if (value == null) return;
            const content = typeof value === "string" ? { result: value } : value;
            send(relays, event.pubkey, JSON.stringify({ id: request.id, ...content }));
        };
        const other = answer(request.method, relays, request.params);
        if (other === undefined) reply(usual[request.method]);
        else for (const value of Array.isArray(other) ? other : [other]) reply(await value);
    });
    return {
        pubkey,
        send,
        bunkerUrl: (relay: string) => `bunker://${pubkey}?relay=${encodeURIComponent(relay)}`,
    };
}
