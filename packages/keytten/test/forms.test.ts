import { render } from "@testing-library/svelte";
import type { LoginSession } from "keytten-core/loginSession";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { describe, expect, it, vi } from "vitest";
import { getMessages } from "../src/i18n";
import NpubForm from "../src/ui/NpubForm.svelte";
import UnlockForm from "../src/ui/UnlockForm.svelte";

const messages = getMessages("en");
const PASSWORD = "correct horse battery";
const key = generateSecretKey();
const HEX = Array.from(key, (byte) => byte.toString(16).padStart(2, "0")).join("");

describe("the form for a public key", () => {
    it.each([
        [nsecEncode(key), messages.errorNpubIsSecretKey],
        [HEX, messages.errorNpubInvalid],
        [`0x${HEX}`, messages.errorNpubInvalid],
    ])("removes a key that was filled in without an event (%#)", async (entered, message) => {
        const loginWithNpub = vi.fn();
        const { container } = render(NpubForm, { core: { loginWithNpub } as unknown as LoginSession, messages, onFinish: vi.fn() });
        const field = container.querySelector<HTMLInputElement>("input[name=npub]")!;
        field.value = entered;
        container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
        await vi.waitFor(() => expect(container.querySelector("#error")!.textContent).toBe(message));
        expect(field.value).toBe("");
        expect(loginWithNpub).not.toHaveBeenCalled();
        expect(container.innerHTML).not.toContain(HEX);
    });
});

describe("the form that unlocks a saved key", () => {
    it("takes a password from a password manager, but no key", async () => {
        const unlockWithPassword = vi.fn().mockResolvedValue({ ok: false, error: "wrong-password" });
        const { container } = render(UnlockForm, {
            core: { unlockWithPassword } as unknown as LoginSession,
            messages,
            locked: { pubkey: getPublicKey(key), unlock: "password" },
            onFinish: vi.fn(),
        });
        const field = container.querySelector<HTMLInputElement>("input[name=password]")!;
        const fill = (value: string, types = ["input", "change"]) => {
            field.value = value;
            for (const type of types) field.dispatchEvent(new Event(type, { bubbles: true }));
        };
        expect(field.type).toBe("password");
        for (const secret of [nsecEncode(key), `ncryptsec1${"q".repeat(152)}`]) {
            fill(secret);
            expect(field.value).toBe("");
            fill(secret, ["change"]);
            expect(field.value).toBe("");
        }
        fill(PASSWORD);
        fill(nsecEncode(key));
        expect(field.value).toBe(PASSWORD);
        container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
        await vi.waitFor(() => expect(unlockWithPassword.mock.calls).toEqual([[PASSWORD]]));
    });
});
