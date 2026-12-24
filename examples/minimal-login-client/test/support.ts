import { vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, type EventTemplate } from "nostr-tools";
import { createInlineNip49Codec } from "keytten-core/nip49";
import type { PasskeyUnlock, PasskeyUnlockRecord } from "keytten-core/passkeyUnlock";
import { Nip46Error, NIP46_ERROR_MESSAGES } from "keytten-core/nip46ErrorMessages";
import { Nip46Service } from "keytten-core/nip46Service";
import { createLoginClient, type LoginClientOptions } from "../src/loginClient";
import { LOGIN_STORAGE_KEYS } from "../src/session";

/** Test doubles shared by the example's tests. */

export class MemoryStorage implements Storage {
    private items = new Map<string, string>();
    get length() { return this.items.size; }
    clear() { this.items.clear(); }
    getItem(key: string) { return this.items.get(key) ?? null; }
    key(index: number) { return [...this.items.keys()][index] ?? null; }
    removeItem(key: string) { this.items.delete(key); }
    setItem(key: string, value: string) { this.items.set(key, value); }
}

/** A storage whose writes fail once `blocked` is set, as a full quota would. */
export class BlockedStorage extends MemoryStorage {
    blocked = false;
    override setItem(key: string, value: string) {
        if (this.blocked) throw new DOMException("The quota has been exceeded.", "QuotaExceededError");
        super.setItem(key, value);
    }
}

export const PASSWORD = "correct horse battery";

export function account() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

export function fakeNip07(key: Uint8Array) {
    return {
        nostr: {
            getPublicKey: vi.fn(async () => getPublicKey(key)),
            signEvent: vi.fn(async (template: EventTemplate) => finalizeEvent(template, key)),
        },
    };
}

function base64Url(bytes: Uint8Array): string {
    return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

/** A passkey that keeps the wrapped key in memory, as the authenticator would. */
export function fakePasskey() {
    const wrapped = new Map<string, Uint8Array>();
    return {
        isSupported: async () => true,
        register: vi.fn(async ({ secretKey }) => {
            const credentialId = base64Url(new Uint8Array([wrapped.size + 1]));
            wrapped.set(credentialId, new Uint8Array(secretKey));
            const record: PasskeyUnlockRecord = {
                version: 1,
                credentialId,
                prfSalt: base64Url(new Uint8Array(32)),
                iv: base64Url(new Uint8Array(12)),
                ciphertext: base64Url(new Uint8Array(48)),
            };
            return { ok: true as const, record };
        }),
        unlock: vi.fn(async (record: PasskeyUnlockRecord) => {
            const key = wrapped.get(record.credentialId);
            return key ? { ok: true as const, secretKey: new Uint8Array(key) } : { ok: false as const, error: "passkey_failed" as const };
        }),
        forget: vi.fn<(record: PasskeyUnlockRecord) => void>(),
    } satisfies PasskeyUnlock;
}

export function createClient(storage: Storage, overrides: Partial<LoginClientOptions> = {}) {
    return createLoginClient({
        storage,
        logger: { ...console, error: vi.fn() },
        nip49Codec: createInlineNip49Codec(),
        nip07Host: {},
        nip07WaitMs: 10,
        ...overrides,
    });
}

/** Signs a note through the package's session signer. */
export async function signNote(client: ReturnType<typeof createClient>) {
    const signer = await client.createAuthService().getEventSigner(client.session.value.pubkey);
    return signer.signEvent({ kind: 1, content: "hello", tags: [], created_at: 1 });
}

/** A remote signer behind a NIP-46 service, without relays. */
export function fakeNip46(user: { key: Uint8Array; pubkey: string }) {
    let mismatch: ((userPubkey: string) => void | Promise<void>) | null = null;
    let answer: ((pubkey: string) => void) | undefined;
    let connectBunker: (() => void) | undefined;
    let refuse: ((error: Error) => void) | undefined;
    let live = false;
    let holdBunker = false;
    let lastNostrConnect: { cancel: ReturnType<typeof vi.fn> } | undefined;
    const remoteSignerPubkey = getPublicKey(generateSecretKey());
    const signer = {
        getPublicKey: async () => user.pubkey,
        signEvent: vi.fn(async (template: EventTemplate) => finalizeEvent(template, user.key)),
    };
    const service = {
        storageKeys: LOGIN_STORAGE_KEYS,
        connect: vi.fn(async (url: string) => {
            if (!url.startsWith("bunker://")) throw new Nip46Error("invalid_bunker_url", NIP46_ERROR_MESSAGES.invalidBunkerUrl);
            if (holdBunker) await new Promise<void>((resolve) => { connectBunker = resolve; });
            live = true;
            return user.pubkey;
        }),
        startNostrConnect: vi.fn(async () => {
            const clientPubkey = getPublicKey(generateSecretKey());
            const pending = {
                // As the real service: every candidate relay until `ready`, then the ones that answered.
                connectionUri: `nostrconnect://${clientPubkey}?relay=wss%3A%2F%2Fdown.example%2F&relay=wss%3A%2F%2Frelay.example%2F`,
                ready: Promise.resolve().then(() => {
                    pending.connectionUri = `nostrconnect://${clientPubkey}?relay=wss%3A%2F%2Frelay.example%2F`;
                }),
                handshakeStarted: Promise.resolve(),
                completion: new Promise<string>((resolve, reject) => {
                    answer = (pubkey) => { live = true; resolve(pubkey); };
                    refuse = reject;
                }),
                cancel: vi.fn(async () => { refuse?.(new Error("nostrconnect cancelled")); }),
            };
            pending.completion.catch(() => {});
            lastNostrConnect = pending;
            return pending;
        }),
        // The real service writes the session itself; this writes its shape.
        saveSession: vi.fn((storage: Storage, pubkeyHex?: string) => {
            storage.setItem(LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex), JSON.stringify({
                clientSecretKeyHex: "11".repeat(32),
                remoteSignerPubkey,
                relays: ["wss://relay.example/"],
                userPubkey: user.pubkey,
            }));
        }),
        // Reads and removes what saveSession wrote, as the real service does.
        loadSavedSession: vi.fn((storage: Storage, pubkeyHex: string) => Nip46Service.loadSession(storage, LOGIN_STORAGE_KEYS, pubkeyHex)),
        clearSavedSession: vi.fn((storage: Storage, pubkeyHex: string) => Nip46Service.clearSession(storage, LOGIN_STORAGE_KEYS, pubkeyHex)),
        restoreSessionInBackground: vi.fn(async (session: { userPubkey: string }) => {
            live = true;
            return session.userPubkey;
        }),
        bindSessionPersistence: vi.fn(),
        renewConnection: vi.fn(),
        disconnect: vi.fn(async () => { live = false; }),
        getSignerForSession: vi.fn(async (pubkey: string) => (live && pubkey === user.pubkey ? signer : null)),
        setIdentityMismatchHandler: vi.fn((handler: typeof mismatch) => { mismatch = handler; }),
    };
    return {
        // The fake signer is not a Nip46SignerAdapter; the client only signs with it.
        service: service as unknown as NonNullable<LoginClientOptions["nip46"]>,
        calls: service,
        signer,
        answerNostrConnect: () => answer?.(user.pubkey),
        lastNostrConnect: () => lastNostrConnect,
        /** Holds the next bunker connect until `releaseBunker`. */
        holdBunker: () => { holdBunker = true; },
        releaseBunker: () => { holdBunker = false; connectBunker?.(); },
        /** The service reports the saved session's account, as Nip46Runtime does. */
        reportIdentityMismatch: (sessionPubkey = user.pubkey) => mismatch?.(sessionPubkey),
    };
}

/** Nosskey's approval iframe, answered at once. */
export function fakeNosskey(user: { key: Uint8Array; pubkey: string }) {
    const service = {
        readPublicKey: vi.fn(async (_isCurrent: () => boolean) => user.pubkey),
        signer: vi.fn((pubkey: string, isCurrent: () => boolean) => ({
            getPublicKey: async () => pubkey,
            signEvent: async (template: EventTemplate) => {
                if (!isCurrent()) throw new Error("cancelled");
                return finalizeEvent(template, user.key);
            },
        })),
        dismissApproval: vi.fn(),
    };
    return service satisfies NonNullable<LoginClientOptions["nosskey"]>;
}
