import { describe, expect, it } from "vitest";
import { generateSecretKey, getPublicKey, nip19, verifyEvent } from "nostr-tools";
import { createSecretKeySigner } from "@ehagaki/nostr-login-core/secretKeySigner";

describe("createSecretKeySigner", () => {
    it("signs for the nsec's account", async () => {
        const key = generateSecretKey();
        const signer = createSecretKeySigner(nip19.nsecEncode(key));

        await expect(signer.getPublicKey!()).resolves.toBe(getPublicKey(key));
        const event = await signer.signEvent!({ kind: 1, content: "hello", tags: [], created_at: 1 });
        expect(verifyEvent(event as never)).toBe(true);
        expect((event as { pubkey: string }).pubkey).toBe(getPublicKey(key));
    });

    it("refuses anything that is not an nsec", () => {
        expect(() => createSecretKeySigner(nip19.npubEncode(getPublicKey(generateSecretKey())))).toThrow();
        expect(() => createSecretKeySigner("nsec1broken")).toThrow();
    });
});
