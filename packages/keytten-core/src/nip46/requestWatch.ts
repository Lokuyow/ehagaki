/**
 * Tells which request of a remote signer got an `auth_url`, NIP-46's answer
 * for "the user has to approve on a web page first". nostr-tools reports that
 * without the request, and others may be open beside it. So the messages are
 * also read here, on their way between nostr-tools' signer and the relays.
 */
import { nip44 } from 'nostr-tools';
import type { Nip46RelayPool } from './relayPool';

type SignerPool = Pick<Nip46RelayPool, 'subscribe' | 'publish'>;

export class Nip46RequestWatch {
    private conversationKey: Uint8Array | null = null;
    /** What to call for each open request, by its id. */
    private readonly requests = new Map<string, () => void>();
    /** Takes the id of the request that is being sent. */
    private onSend: ((id: string) => void) | null = null;

    constructor(
        private readonly clientSecretKey: Uint8Array,
        private readonly remoteSignerPubkey: string,
    ) { }

    /** Null for a message that cannot be read, which nostr-tools skips as well. */
    private read(content: string): { id?: unknown; result?: unknown } | null {
        try {
            this.conversationKey ??= nip44.getConversationKey(this.clientSecretKey, this.remoteSignerPubkey);
            return JSON.parse(nip44.decrypt(content, this.conversationKey)) as { id?: unknown; result?: unknown } | null;
        } catch {
            return null;
        }
    }

    /** The pool to give to nostr-tools' signer. Everything passes through unchanged. */
    wrap(pool: Nip46RelayPool): SignerPool {
        return {
            subscribe: (relays, filter, params) => pool.subscribe(relays, filter, {
                ...params,
                onevent: (event) => {
                    if (this.requests.size > 0) {
                        const answer = this.read(event.content);
                        if (answer?.result === 'auth_url' && typeof answer.id === 'string') this.requests.get(answer.id)?.();
                    }
                    return params.onevent?.(event);
                },
            }),
            publish: (relays, event, ...rest) => {
                if (this.onSend) {
                    const id = this.read(event.content)?.id;
                    if (typeof id === 'string') this.onSend(id);
                }
                return pool.publish(relays, event, ...rest);
            },
        };
    }

    /**
     * Makes the request, and calls `onAuthUrl` when it is the one that gets an
     * `auth_url`. Call `stop` when nobody waits for the answer any more, since
     * nostr-tools does not settle a request that is never answered.
     */
    track<T>(request: () => Promise<T>, onAuthUrl: () => void): { answer: Promise<T>; stop: () => void } {
        let sent: string | null = null;
        // nostr-tools sends the message before it first waits for anything.
        this.onSend = (id) => {
            sent = id;
            this.requests.set(id, onAuthUrl);
        };
        try {
            return {
                answer: request(),
                stop: () => { if (sent !== null) this.requests.delete(sent); },
            };
        } finally {
            this.onSend = null;
        }
    }
}
