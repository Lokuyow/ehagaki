import { describe, expect, it, vi } from "vitest";
import { generateSecretKey, getPublicKey, nip19 } from "nostr-tools";
import * as nostrNip44 from "nostr-tools/nip44";
import { bindNip44Cipher, isNip44Payload, Nip44Error, type Nip44Cipher } from "keytten-core/nip44";
import { NostrAuthService, type NostrAuthContext } from "keytten-core/nostrAuthService";
import { createSecretKeySigner } from "keytten-core/secretKeySigner";
import type { SessionAuthSnapshot } from "keytten-core/session";
import { AuthenticationRequiredError } from "keytten-core/sessionLiveness";
import type { SessionSignerCandidate } from "keytten-core/sessionSigner";
import { createDeferred } from "./support";

const TEXT = "only for you ひみつ";

function account() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

/** NIP-44 as the other side runs it. */
function cipherOf({ key }: { key: Uint8Array }): Nip44Cipher {
    const shared = (pubkey: string) => nostrNip44.getConversationKey(key, pubkey);
    return {
        encrypt: async (pubkey, plaintext) => nostrNip44.encrypt(plaintext, shared(pubkey)),
        decrypt: async (pubkey, payload) => nostrNip44.decrypt(payload, shared(pubkey)),
    };
}

/** A session of `user` by `type`, whose signer is `candidate`. */
function createSession(
    type: "nsec" | "nip07" | "nip46" | "nosskey",
    user: { nsec: string; pubkey: string },
    candidate?: SessionSignerCandidate,
) {
    const state: { value: SessionAuthSnapshot } = { value: { type, isAuthenticated: true, pubkey: user.pubkey } };
    const context: NostrAuthContext = {
        authState: state,
        signerProviders: {
            nip07: () => candidate,
            nip46: async () => candidate,
            nosskey: () => candidate,
            getSecretKey: () => user.nsec,
            createSecretKeySigner,
        },
    };
    return { state, context, signer: () => new NostrAuthService(context).getEventSigner() };
}

/** A signer that only counts what it is asked. */
function fakeSigner(pubkey: string, nip44?: Partial<Nip44Cipher>) {
    return {
        getPublicKey: vi.fn(async () => pubkey),
        signEvent: vi.fn(async () => ({})),
        ...(nip44 ? { nip44: nip44 as Nip44Cipher } : {}),
    };
}

describe("isNip44Payload", () => {
    it("knows a version 2 payload by its form", () => {
        const payload = nostrNip44.encrypt("a", generateSecretKey());
        expect(isNip44Payload(payload)).toBe(true);
        expect(isNip44Payload(nostrNip44.encrypt("a".repeat(70_000), generateSecretKey()))).toBe(true);
        for (const other of ["", "hello", payload.slice(0, 100), `#${payload.slice(1)}`, `AQ${payload.slice(2)}`, `${payload}?iv=AAAA`,
            `${payload}A`, `${payload}====`, `${payload.slice(0, 4)}=${payload.slice(5)}`, null, 1]) {
            expect(isNip44Payload(other), String(other)).toBe(false);
        }
    });
});

describe("bindNip44Cipher", () => {
    it("keeps the methods bound, and refuses a part without both", async () => {
        const extension = {
            marker: "own",
            async encrypt(this: { marker: string }) { return this.marker; },
            async decrypt(this: { marker: string }) { return this.marker; },
        };
        const { encrypt, decrypt } = bindNip44Cipher(extension)!;
        await expect(encrypt("", "")).resolves.toBe("own");
        await expect(decrypt("", "")).resolves.toBe("own");
        for (const value of [undefined, null, "nip44", {}, { encrypt: extension.encrypt }]) {
            expect(bindNip44Cipher(value)).toBeNull();
        }
    });
});

describe("NIP-44 of an nsec session", () => {
    it("reads and writes what the other side writes and reads", async () => {
        const [user, other] = [account(), account()];
        const { nip44 } = await createSession("nsec", user).signer();

        const payload = await nip44!.encrypt(other.pubkey, TEXT);
        expect(payload).not.toContain(TEXT);
        await expect(cipherOf(other).decrypt(user.pubkey, payload)).resolves.toBe(TEXT);
        await expect(nip44!.decrypt(other.pubkey, await cipherOf(other).encrypt(user.pubkey, TEXT))).resolves.toBe(TEXT);
        // To the account itself, as for a private list.
        await expect(nip44!.decrypt(user.pubkey, await nip44!.encrypt(user.pubkey, TEXT))).resolves.toBe(TEXT);
    });

    it("fails without the key, the text or the payload in the error", async () => {
        const [user, other, third] = [account(), account(), account()];
        const { nip44 } = await createSession("nsec", user).signer();
        const payload = await cipherOf(third).encrypt(other.pubkey, TEXT);

        const error = await nip44!.decrypt(other.pubkey, payload).catch((thrown: unknown) => thrown) as Error;
        expect(error).toBeInstanceOf(Error);
        const shown = `${error.name} ${error.message} ${error.stack} ${JSON.stringify(error)}`;
        for (const secret of [user.nsec, Buffer.from(user.key).toString("hex"), TEXT, payload]) {
            expect(shown).not.toContain(secret);
        }
    });
});

describe("NIP-44 of a session's signer", () => {
    it("is left out when the signer has none", async () => {
        const user = account();
        expect(await createSession("nip07", user, fakeSigner(user.pubkey)).signer()).not.toHaveProperty("nip44");
        const half = fakeSigner(user.pubkey, { encrypt: async () => "" });
        expect(await createSession("nip07", user, half).signer()).not.toHaveProperty("nip44");
    });

    it("refuses bad input before it asks the signer", async () => {
        const user = account();
        const cipher = { encrypt: vi.fn(), decrypt: vi.fn() };
        const candidate = fakeSigner(user.pubkey, cipher);
        const { nip44 } = await createSession("nip07", user, candidate).signer();
        const payload = await cipherOf(user).encrypt(user.pubkey, TEXT);

        for (const pubkey of ["", "abc", user.pubkey.toUpperCase(), nip19.npubEncode(user.pubkey)]) {
            await expect(nip44!.encrypt(pubkey, TEXT)).rejects.toThrow("nip44_invalid_pubkey");
            await expect(nip44!.decrypt(pubkey, payload)).rejects.toThrow("nip44_invalid_pubkey");
        }
        await expect(nip44!.encrypt(user.pubkey, "")).rejects.toMatchObject({ code: "invalid_plaintext" });
        await expect(nip44!.decrypt(user.pubkey, "text?iv=x")).rejects.toMatchObject({ code: "invalid_payload" });
        expect(cipher.encrypt).not.toHaveBeenCalled();
        expect(cipher.decrypt).not.toHaveBeenCalled();
        expect(candidate.getPublicKey).not.toHaveBeenCalled();
    });

    it("does not hand on readable text as an encrypted one", async () => {
        const user = account();
        const { nip44 } = await createSession("nip46", user, fakeSigner(user.pubkey, {
            encrypt: async (_pubkey, plaintext) => plaintext,
            decrypt: async () => ({}) as string,
        })).signer();

        const error = await nip44!.encrypt(user.pubkey, TEXT).catch((thrown: unknown) => thrown) as Nip44Error;
        expect(error).toBeInstanceOf(Nip44Error);
        expect(error.message).toBe("nip44_invalid_result");
        await expect(nip44!.decrypt(user.pubkey, await cipherOf(user).encrypt(user.pubkey, TEXT)))
            .rejects.toThrow("nip44_invalid_result");
    });

    it("neither encrypts nor decrypts with an extension that moved on to another account", async () => {
        const [user, other] = [account(), account()];
        const cipher = cipherOf(other);
        const payload = await cipherOf(user).encrypt(other.pubkey, TEXT);
        const encrypt = vi.spyOn(cipher, "encrypt");
        const decrypt = vi.spyOn(cipher, "decrypt");
        const candidate = fakeSigner(other.pubkey, cipher);
        const { nip44 } = await createSession("nip07", user, candidate).signer();
        await expect(nip44!.encrypt(user.pubkey, TEXT)).rejects.toBeInstanceOf(AuthenticationRequiredError);
        await expect(nip44!.decrypt(user.pubkey, payload)).rejects.toBeInstanceOf(AuthenticationRequiredError);
        expect(encrypt).not.toHaveBeenCalled();
        expect(decrypt).not.toHaveBeenCalled();
    });

    it.each(["nip46", "nosskey"] as const)("asks a %s signer for nothing but the encryption", async (type) => {
        const user = account();
        const candidate = fakeSigner(user.pubkey, cipherOf(user));
        const { nip44 } = await createSession(type, user, candidate).signer();
        await expect(nip44!.decrypt(user.pubkey, await nip44!.encrypt(user.pubkey, TEXT))).resolves.toBe(TEXT);
        expect(candidate.getPublicKey).not.toHaveBeenCalled();
    });

    it("drops a text that arrives after the session ended", async () => {
        const user = account();
        const answer = createDeferred<string>();
        const { state, signer } = createSession("nip46", user, fakeSigner(user.pubkey, {
            encrypt: async () => "",
            decrypt: () => answer.promise,
        }));
        const { nip44 } = await signer();
        const opening = nip44!.decrypt(user.pubkey, await cipherOf(user).encrypt(user.pubkey, TEXT));
        state.value = { type: "none", isAuthenticated: false, pubkey: "" };
        answer.resolve(TEXT);
        await expect(opening).rejects.toBeInstanceOf(AuthenticationRequiredError);
        await expect(nip44!.encrypt(user.pubkey, TEXT)).rejects.toBeInstanceOf(AuthenticationRequiredError);
    });
});
