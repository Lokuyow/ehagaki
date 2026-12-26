import { generateSecretKey, getPublicKey } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { describe, expect, it, vi } from "vitest";
import { exportNcryptsec, exportNsec, type SecretKeyExportSource } from "keytten-core/secretKeyExport";
import { createInlineNip49Codec, decryptNcryptsec, readNcryptsecParams, type Nip49Codec, type Nip49KeySecurityByte } from "keytten-core/nip49";
import type { PasskeyUnlock, PasskeyUnlockRecord } from "keytten-core/passkeyUnlock";

const PASSWORD = "correct horse battery";
const OTHER_PASSWORD = "another horse battery";
const inline = createInlineNip49Codec();
const RECORD = { credentialId: "Y3JlZA" } as PasskeyUnlockRecord;

/** Keeps the bytes it was given, to see that they are wiped, and encrypts at a low cost. */
function createCodec() {
    const given: Uint8Array[] = [];
    const codec = {
        encrypt: vi.fn((secretKey: Uint8Array, password: string, options: Parameters<Nip49Codec["encrypt"]>[2]) => {
            given.push(secretKey);
            return inline.encrypt(secretKey, password, { ...options, logN: 4 });
        }),
        decrypt: vi.fn(async (...args: Parameters<Nip49Codec["decrypt"]>) => {
            const secretKey = await inline.decrypt(...args);
            given.push(secretKey);
            return secretKey;
        }),
    };
    return { codec, given };
}

function account() {
    const key = generateSecretKey();
    return { key, nsec: nsecEncode(key), pubkey: getPublicKey(key) };
}

const isWiped = (bytes: Uint8Array) => bytes.every((byte) => byte === 0);

async function encrypted(key: Uint8Array, keySecurityByte: Nip49KeySecurityByte = 0x00) {
    return { mode: "encrypted" as const, ncryptsec: await inline.encrypt(key, PASSWORD, { logN: 4, keySecurityByte }) };
}

async function keyOf(result: Awaited<ReturnType<typeof exportNcryptsec>>, password: string): Promise<string> {
    if (!result.ok) throw new Error(result.error);
    return nsecEncode(await decryptNcryptsec(inline, result.ncryptsec, password));
}

describe("exportNcryptsec", () => {
    it("gives an encrypted key back as saved, only for its password", async () => {
        const user = account();
        const { codec, given } = createCodec();
        const saved = await encrypted(user.key);
        const source = { pubkey: user.pubkey, saved, nip49Codec: codec };

        for (const currentPassword of [undefined, "", OTHER_PASSWORD]) {
            await expect(exportNcryptsec(source, { currentPassword })).resolves.toEqual({ ok: false, error: "wrong-password" });
        }
        // Another password for the export is no way around the saved one.
        await expect(exportNcryptsec(source, { password: OTHER_PASSWORD })).resolves.toEqual({ ok: false, error: "wrong-password" });
        await expect(exportNcryptsec(source, { password: OTHER_PASSWORD, nsec: user.nsec })).resolves.toEqual({ ok: false, error: "wrong-password" });

        await expect(exportNcryptsec(source, { currentPassword: PASSWORD })).resolves.toEqual({ ok: true, ncryptsec: saved.ncryptsec });
        expect(codec.encrypt).not.toHaveBeenCalled();
        expect(given).toHaveLength(1);
        expect(given.every(isWiped)).toBe(true);
    });

    it.each([0x00, 0x01, 0x02] as const)("encrypts with another password and keeps the key security byte %s", async (byte) => {
        const user = account();
        const { codec, given } = createCodec();
        const source = { pubkey: user.pubkey, saved: await encrypted(user.key, byte), nip49Codec: codec };
        const result = await exportNcryptsec(source, { currentPassword: PASSWORD, password: OTHER_PASSWORD });
        await expect(keyOf(result, OTHER_PASSWORD)).resolves.toBe(user.nsec);
        expect(result.ok && readNcryptsecParams(result.ncryptsec)?.keySecurityByte).toBe(byte);
        expect(codec.encrypt).toHaveBeenCalledWith(expect.anything(), OTHER_PASSWORD, { logN: 16, keySecurityByte: byte });
        expect(given.every(isWiped)).toBe(true);
    });

    it("asks for the passkey of a key that only it protects", async () => {
        const user = account();
        const { codec } = createCodec();
        const unlocked = Uint8Array.from(user.key);
        const unlock = vi.fn<PasskeyUnlock["unlock"]>()
            .mockResolvedValueOnce({ ok: false, error: "passkey_cancelled", detail: "get:NotAllowedError" })
            .mockResolvedValueOnce({ ok: true, secretKey: unlocked });
        const source: SecretKeyExportSource = {
            pubkey: user.pubkey, saved: { mode: "passkey", record: RECORD }, nip49Codec: codec, passkeyUnlock: { unlock },
        };
        // Not before there is a password to encrypt with.
        await expect(exportNcryptsec(source, { password: "short" })).resolves.toEqual({ ok: false, error: "password_too_short" });
        expect(unlock).not.toHaveBeenCalled();

        await expect(exportNcryptsec(source, { password: PASSWORD, nsec: user.nsec }))
            .resolves.toMatchObject({ ok: false, error: "passkey_cancelled", detail: "get:NotAllowedError" });
        expect(codec.encrypt).not.toHaveBeenCalled();
        await expect(keyOf(await exportNcryptsec(source, { password: PASSWORD }), PASSWORD)).resolves.toBe(user.nsec);
        expect(unlock).toHaveBeenCalledWith(RECORD, user.pubkey);
        expect(isWiped(unlocked)).toBe(true);

        await expect(exportNcryptsec({ ...source, passkeyUnlock: undefined }, { password: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "passkey_unsupported" });
    });

    it("needs the nsec again for a key that is not saved", async () => {
        const user = account();
        const { codec, given } = createCodec();
        const source: SecretKeyExportSource = { pubkey: user.pubkey, saved: { mode: "none" }, nip49Codec: codec };
        for (const [nsec, error] of [
            [undefined, "nsec_required"],
            [" ", "nsec_required"],
            ["nsec1invalid", "invalid_nsec"],
            // The checksum does not match.
            [`nsec1${"q".repeat(58)}`, "invalid_nsec"],
            [account().nsec, "identity_mismatch"],
        ] as const) {
            await expect(exportNcryptsec(source, { password: PASSWORD, nsec }), nsec).resolves.toEqual({ ok: false, error });
        }
        expect(codec.encrypt).not.toHaveBeenCalled();
        await expect(keyOf(await exportNcryptsec(source, { password: PASSWORD, nsec: ` ${user.nsec} ` }), PASSWORD)).resolves.toBe(user.nsec);
        expect(given.every(isWiped)).toBe(true);
    });

    it("encrypts a plain saved key, and only the account's own", async () => {
        const user = account();
        const { codec } = createCodec();
        const source: SecretKeyExportSource = { pubkey: user.pubkey, saved: { mode: "plain", secretKey: user.nsec }, nip49Codec: codec };
        await expect(exportNcryptsec(source, {})).resolves.toEqual({ ok: false, error: "password_too_short" });
        await expect(keyOf(await exportNcryptsec(source, { password: PASSWORD }), PASSWORD)).resolves.toBe(user.nsec);
        await expect(exportNcryptsec({ ...source, pubkey: account().pubkey }, { password: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "identity_mismatch" });
    });

    it("refuses an encrypted key of another account", async () => {
        const { codec, given } = createCodec();
        const source = { pubkey: account().pubkey, saved: await encrypted(account().key), nip49Codec: codec };
        await expect(exportNcryptsec(source, { currentPassword: PASSWORD })).resolves.toEqual({ ok: false, error: "identity_mismatch" });
        expect(given.every(isWiped)).toBe(true);
    });

    it("asks for nothing when the saved key cannot be read, or nothing can encrypt", async () => {
        const user = account();
        const { codec } = createCodec();
        await expect(exportNcryptsec({ pubkey: user.pubkey, saved: { mode: "unavailable" }, nip49Codec: codec }, { password: PASSWORD, nsec: user.nsec }))
            .resolves.toEqual({ ok: false, error: "storage" });
        await expect(exportNcryptsec({ pubkey: user.pubkey, saved: { mode: "plain", secretKey: user.nsec } }, { password: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "nip49_unsupported" });
        expect(codec.encrypt).not.toHaveBeenCalled();
    });

    it("never passes on what a part threw, which may name the key", async () => {
        const user = account();
        const encrypt = vi.fn(async () => { throw new Error(`cannot encrypt ${user.nsec} with ${PASSWORD}`); });
        const source: SecretKeyExportSource = {
            pubkey: user.pubkey, saved: { mode: "plain", secretKey: user.nsec }, nip49Codec: { ...inline, encrypt },
        };
        await expect(exportNcryptsec(source, { password: PASSWORD })).resolves.toEqual({ ok: false, error: "codec-failed" });
    });
});

describe("exportNsec", () => {
    it("gives an encrypted key only for its password", async () => {
        const user = account();
        const { codec, given } = createCodec();
        const source = { pubkey: user.pubkey, saved: await encrypted(user.key), nip49Codec: codec };
        for (const currentPassword of [undefined, "", OTHER_PASSWORD]) {
            await expect(exportNsec(source, { currentPassword })).resolves.toEqual({ ok: false, error: "wrong-password" });
        }
        // The nsec typed again, or a new password, is not what protects the key.
        await expect(exportNsec(source, { password: PASSWORD, nsec: user.nsec } as object)).resolves.toEqual({ ok: false, error: "wrong-password" });
        await expect(exportNsec(source, { currentPassword: PASSWORD })).resolves.toEqual({ ok: true, nsec: user.nsec });
        await expect(exportNsec({ ...source, nip49Codec: undefined }, { currentPassword: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "nip49_unsupported" });
        expect(given).toHaveLength(1);
        expect(given.every(isWiped)).toBe(true);
    });

    it("gives a key that a passkey protects only after the passkey", async () => {
        const user = account();
        const unlocked = Uint8Array.from(user.key);
        const unlock = vi.fn<PasskeyUnlock["unlock"]>()
            .mockResolvedValueOnce({ ok: false, error: "passkey_cancelled" })
            .mockResolvedValueOnce({ ok: true, secretKey: unlocked });
        const source: SecretKeyExportSource = { pubkey: user.pubkey, saved: { mode: "passkey", record: RECORD }, passkeyUnlock: { unlock } };
        await expect(exportNsec(source, { currentPassword: PASSWORD })).resolves.toEqual({ ok: false, error: "passkey_cancelled" });
        await expect(exportNsec(source, {})).resolves.toEqual({ ok: true, nsec: user.nsec });
        expect(unlock).toHaveBeenCalledTimes(2);
        expect(isWiped(unlocked)).toBe(true);
        await expect(exportNsec({ ...source, passkeyUnlock: undefined }, {})).resolves.toEqual({ ok: false, error: "passkey_unsupported" });
    });

    it("gives a plain saved key, and none that is not saved or cannot be read", async () => {
        const user = account();
        await expect(exportNsec({ pubkey: user.pubkey, saved: { mode: "plain", secretKey: user.nsec } }, {})).resolves.toEqual({ ok: true, nsec: user.nsec });
        await expect(exportNsec({ pubkey: user.pubkey, saved: { mode: "none" } }, { nsec: user.nsec } as object))
            .resolves.toEqual({ ok: false, error: "nsec_not_saved" });
        await expect(exportNsec({ pubkey: user.pubkey, saved: { mode: "unavailable" } }, {})).resolves.toEqual({ ok: false, error: "storage" });
    });

    it("never gives the key of another account, or what a part threw", async () => {
        const user = account();
        const other = account();
        const { codec, given } = createCodec();
        await expect(exportNsec({ pubkey: other.pubkey, saved: { mode: "plain", secretKey: user.nsec } }, {}))
            .resolves.toEqual({ ok: false, error: "identity_mismatch" });
        await expect(exportNsec({ pubkey: other.pubkey, saved: await encrypted(user.key), nip49Codec: codec }, { currentPassword: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "identity_mismatch" });
        expect(given.every(isWiped)).toBe(true);
        const decrypt = vi.fn(async () => { throw new Error(`cannot open ${user.nsec} with ${PASSWORD}`); });
        await expect(exportNsec({ pubkey: user.pubkey, saved: await encrypted(user.key), nip49Codec: { ...inline, decrypt } }, { currentPassword: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "codec-failed" });
    });
});
