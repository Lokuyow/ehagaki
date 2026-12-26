import { expect, type Page } from "@playwright/test";
import {
    finalizeEvent, generateSecretKey, getPublicKey, matchFilters, nip44,
    type EventTemplate, type Filter, type NostrEvent,
} from "nostr-tools";

/** A disposable account made for one test. */
export interface TestAccount {
    key: Uint8Array;
    pubkey: string;
}

/** NIP-44 with the account's key, by the method's NIP-46 and Nosskey name. */
export function cipherAs(user: TestAccount, method: string, pubkey: string, text: string): string {
    const conversationKey = nip44.v2.utils.getConversationKey(user.key, pubkey);
    return method === "nip44_encrypt" ? nip44.v2.encrypt(text, conversationKey) : nip44.v2.decrypt(text, conversationKey);
}

/**
 * A relay that delivers events between its sockets, with a NIP-46 remote
 * signer for the account listening on it. The signer answers with NIP-44 and
 * signs with the account's key, as a bunker would.
 */
export async function routeRelayWithSigner(page: Page, user: TestAccount, relay: string) {
    const received: NostrEvent[] = [];
    const methods: string[] = [];
    /** The page the user has to approve each of these methods on, and the answers that wait for it. */
    const approvals = new Map<string, { url: string; approve: (() => void)[] }>();
    const remoteKey = generateSecretKey();
    const remotePubkey = getPublicKey(remoteKey);
    const sockets = new Set<{ send(data: string): void; subscriptions: Map<string, Filter[]> }>();

    function deliver(event: NostrEvent): void {
        received.push(event);
        for (const socket of sockets) {
            for (const [id, filters] of socket.subscriptions) {
                if (matchFilters(filters, event)) socket.send(JSON.stringify(["EVENT", id, event]));
            }
        }
    }

    function reply(clientPubkey: string, payload: { id: string; result?: string; error?: string }): void {
        const conversationKey = nip44.v2.utils.getConversationKey(remoteKey, clientPubkey);
        deliver(finalizeEvent({
            kind: 24133,
            created_at: Math.floor(Date.now() / 1000),
            tags: [["p", clientPubkey]],
            content: nip44.v2.encrypt(JSON.stringify(payload), conversationKey),
        }, remoteKey));
    }

    function answer(request: NostrEvent): void {
        const conversationKey = nip44.v2.utils.getConversationKey(remoteKey, request.pubkey);
        const { id, method, params } = JSON.parse(nip44.v2.decrypt(request.content, conversationKey)) as {
            id: string; method: string; params: string[];
        };
        methods.push(method);
        const approval = approvals.get(method);
        if (approval) {
            approval.approve.push(() => answerNow(request, id, method, params));
            return reply(request.pubkey, { id, result: "auth_url", error: approval.url });
        }
        answerNow(request, id, method, params);
    }

    function answerNow(request: NostrEvent, id: string, method: string, params: string[]): void {
        switch (method) {
            case "connect": return reply(request.pubkey, { id, result: "ack" });
            case "get_public_key": return reply(request.pubkey, { id, result: user.pubkey });
            case "ping": return reply(request.pubkey, { id, result: "pong" });
            case "sign_event": {
                const signed = finalizeEvent(JSON.parse(params[0]) as EventTemplate, user.key);
                return reply(request.pubkey, { id, result: JSON.stringify(signed) });
            }
            case "nip44_encrypt":
            case "nip44_decrypt":
                return reply(request.pubkey, { id, result: cipherAs(user, method, params[0], params[1]) });
            // switch_relays included: the client then keeps the relays it started with.
            default: return reply(request.pubkey, { id, error: "unknown method" });
        }
    }

    await page.routeWebSocket(/^wss:\/\//, (route) => {
        const socket = { send: (data: string) => route.send(data), subscriptions: new Map<string, Filter[]>() };
        sockets.add(socket);
        route.onClose(() => sockets.delete(socket));
        route.onMessage((raw) => {
            try {
                const [type, ...rest] = JSON.parse(raw.toString());
                if (type === "REQ") {
                    const [id, ...filters] = rest as [string, ...Filter[]];
                    socket.subscriptions.set(id, filters);
                    // Like a real relay, it keeps no ephemeral events (NIP-46's kind 24133 among them).
                    for (const event of received) {
                        const ephemeral = event.kind >= 20000 && event.kind < 30000;
                        if (!ephemeral && matchFilters(filters, event)) socket.send(JSON.stringify(["EVENT", id, event]));
                    }
                    socket.send(JSON.stringify(["EOSE", id]));
                } else if (type === "CLOSE") {
                    socket.subscriptions.delete(rest[0]);
                } else if (type === "EVENT") {
                    const event = rest[0] as NostrEvent;
                    socket.send(JSON.stringify(["OK", event.id, true, ""]));
                    deliver(event);
                    const toSigner = event.kind === 24133 && event.tags.some(([name, value]) => name === "p" && value === remotePubkey);
                    if (toSigner) answer(event);
                }
            } catch { /* A socket of the previous page may already be closed. */ }
        });
    });

    return {
        received,
        methods,
        /** From now on, the method waits for an approval on the page; the function returned gives it to what waits. */
        needApproval(method: string, url: string): () => void {
            const approval = { url, approve: [] as (() => void)[] };
            approvals.set(method, approval);
            return () => { for (const approve of approval.approve.splice(0)) approve(); };
        },
        bunkerUrl: `bunker://${remotePubkey}?relay=${encodeURIComponent(relay)}`,
        /** Answers a nostrconnect:// URI as the signer app would after the user scans it. */
        async acceptNostrConnect(uri: string): Promise<void> {
            const url = new URL(uri);
            const clientPubkey = url.host || url.pathname.replace(/^\/\//, "");
            // The relay keeps no ephemeral events, so answer once the client listens.
            await expect.poll(() => [...sockets].some((socket) => [...socket.subscriptions.values()].some((filters) =>
                filters.some((filter) => filter.kinds?.includes(24133) && filter["#p"]?.includes(clientPubkey)))),
            ).toBe(true);
            reply(clientPubkey, { id: "connect", result: url.searchParams.get("secret") ?? "" });
        },
    };
}

/**
 * Replaces nosskey.app with a page for the account that asks to approve or
 * decline each request. `origin` is the client's. Counts how often it loads.
 */
export async function routeNosskey(page: Page, user: TestAccount, origin: string): Promise<{ readonly frames: number }> {
    const counter = { frames: 0 };
    await page.exposeFunction("__testNosskeySign", (template: EventTemplate) => finalizeEvent(template, user.key));
    await page.exposeFunction("__testNosskeyPubkey", () => user.pubkey);
    await page.exposeFunction("__testNosskeyCipher", (method: string, pubkey: string, text: string) => cipherAs(user, method, pubkey, text));
    // nosskey.app is replaced with a page that speaks the same postMessage
    // protocol (nosskey-iframe); whether the real one serves this origin is
    // left to a manual check (docs/AUTH_ARCHITECTURE.md).
    await page.route("https://nosskey.app/**", (route) => {
        counter.frames++;
        return route.fulfill({ contentType: "text/html", body: `
            <button id="approve">Approve</button>
            <button id="decline">Decline</button>
            <script>
            const origin = ${JSON.stringify(origin)};
            let request;
            const send = (data) => parent.postMessage(data, origin);
            addEventListener("message", (event) => {
                if (event.origin !== origin || event.data.type !== "nosskey:request") return;
                request = event.data;
                send({ type: "nosskey:visibility", visible: true });
            });
            const respond = (payload) => {
                send({ type: "nosskey:visibility", visible: false });
                send({ type: "nosskey:response", id: request.id, ...payload });
            };
            document.querySelector("#decline").onclick = () => respond({ error: { code: "USER_REJECTED", message: "Declined" } });
            const answer = ({ method, params }) => {
                if (method === "signEvent") return window.__testNosskeySign(params.event);
                if (method.startsWith("nip44_")) return window.__testNosskeyCipher(method, params.pubkey, params.plaintext ?? params.ciphertext);
                return window.__testNosskeyPubkey();
            };
            document.querySelector("#approve").onclick = async () => respond({ result: await answer(request) });
            send({ type: "nosskey:ready" });
            </script>` });
    });
    return counter;
}
