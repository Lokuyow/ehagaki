import { render } from "@testing-library/svelte";
import type { LoginSession } from "keytten-core/loginSession";
import { createInlineNip49Codec } from "keytten-core/nip49";
import type { ComponentProps } from "svelte";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { getMessages } from "../src/i18n";
import NsecForm from "../src/ui/NsecForm.svelte";
import { isNsecInput, isPasswordInput } from "../src/ui/nsecInput";

const NSEC = `nsec1${"q".repeat(58)}`;
const GENERATED = "Xk7#pV2!mQ9$tL4z";

function setup(props: Partial<ComponentProps<typeof NsecForm>> = {}) {
    const loginWithNsec = vi.fn().mockResolvedValue({ ok: false, error: "cancelled" });
    const loginWithNcryptsec = vi.fn().mockResolvedValue({ ok: false, error: "cancelled" });
    const { container, rerender } = render(NsecForm, {
        core: { loginWithNsec, loginWithNcryptsec } as unknown as LoginSession,
        messages: getMessages("en"),
        passkeySupported: false,
        allowPlainStorage: false,
        onFinish: vi.fn(),
        ...props,
    });
    const field = (name: string) => container.querySelector<HTMLInputElement>(`input[name=${name}]`)!;
    const submit = () => container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
    const error = () => container.querySelector("#error")!.textContent;
    return { container, rerender, loginWithNsec, loginWithNcryptsec, field, submit, error };
}

/** The order of events of Bitwarden's extension, which fills every password field of the form. */
function fill(field: HTMLInputElement, value: string): void {
    field.click();
    field.focus();
    const pressKey = () => {
        for (const type of ["keydown", "keypress", "keyup"]) field.dispatchEvent(new KeyboardEvent(type, { bubbles: true }));
    };
    pressKey();
    field.value = value;
    pressKey();
    for (const type of ["input", "change"]) field.dispatchEvent(new Event(type, { bubbles: true }));
}

describe("where the key is saved, when a passkey turns out to be possible late", () => {
    const checked = (container: Element) => container.querySelector<HTMLInputElement>("input[name=storage]:checked")!.value;

    it("offers it first while nothing was typed as a password", async () => {
        const { container, field, rerender } = setup();
        fill(field("nsec"), NSEC);
        expect(checked(container)).toBe("encrypted");
        await rerender({ passkeySupported: true });
        expect(checked(container)).toBe("passkey");
    });

    it.each(["new-password", "confirm-password"])("stays with the password once the user is at %s", async (name) => {
        for (const typed of ["", "correct horse"]) {
            const { container, field, rerender } = setup();
            fill(field("nsec"), NSEC);
            field(name).focus();
            if (typed) fill(field(name), typed);
            await rerender({ passkeySupported: true });
            expect(checked(container)).toBe("encrypted");
            expect(field(name).value).toBe(typed);
            expect(field(name).type).toBe("password");
        }
    });
});

describe("nsec form with a password manager", () => {
    it("keeps the key when a new password is filled into every password field", async () => {
        const { container, field, loginWithNsec } = setup();
        fill(field("nsec"), NSEC);
        for (const input of container.querySelectorAll<HTMLInputElement>("input[type=password]")) fill(input, GENERATED);

        expect(field("nsec").value).toBe(NSEC);
        expect(field("new-password").value).toBe(GENERATED);
        expect(field("confirm-password").value).toBe(GENERATED);
        container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
        await vi.waitFor(() => expect(loginWithNsec).toHaveBeenCalledWith(NSEC, "encrypted", GENERATED));
    });

    it("leaves an empty field empty", () => {
        const { field } = setup();
        fill(field("nsec"), GENERATED);
        expect(field("nsec").value).toBe("");
    });

    it("takes a key saved in a password manager in place of another", () => {
        const { field } = setup();
        const other = `nsec1${"p".repeat(58)}`;
        fill(field("nsec"), NSEC);
        fill(field("nsec"), other);
        expect(field("nsec").value).toBe(other);
    });

    it.each([NSEC, `ncryptsec1${"q".repeat(150)}`])("fills a saved key into the nsec field only: %s", async (key) => {
        const { container, field } = setup();
        const fields = () => container.querySelectorAll<HTMLInputElement>("input[type=password]");
        expect(fields()).toHaveLength(3);
        for (const input of fields()) fill(input, key);
        expect(field("nsec").value).toBe(key);
        for (const input of [...fields()].slice(1)) expect(input.value).toBe("");
        // An ncryptsec has another password field from here on; see below.
        if (key !== NSEC) return;

        // A password that is already there stays.
        for (const name of ["new-password", "confirm-password"]) fill(field(name), GENERATED);
        for (const input of fields()) fill(input, key);
        expect(field("new-password").value).toBe(GENERATED);
        expect(field("confirm-password").value).toBe(GENERATED);
    });

    it("does not log in with the key as its password", async () => {
        const { container, loginWithNsec } = setup();
        for (const input of container.querySelectorAll<HTMLInputElement>("input[type=password]")) fill(input, NSEC);
        container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
        await vi.waitFor(() => expect(container.querySelector("#error")!.textContent).toBe(getMessages("en").errorPasswordRequired));
        expect(loginWithNsec).not.toHaveBeenCalled();
    });

    it("hides the key and writes it to no attribute", () => {
        const { container, field } = setup();
        fill(field("nsec"), NSEC);
        fill(field("nsec"), GENERATED);
        expect(field("nsec").type).toBe("password");
        expect(field("nsec").getAttribute("autocomplete")).toBe("off");
        expect(container.innerHTML).not.toContain(NSEC);
        expect(container.innerHTML).not.toContain(GENERATED);
    });
});

describe("the form with an ncryptsec", () => {
    const messages = getMessages("en");
    const PASSWORD = "correct horse battery";
    let ncryptsec: string;
    beforeAll(async () => {
        ncryptsec = await createInlineNip49Codec().encrypt(new Uint8Array(32).fill(7), PASSWORD, { logN: 1, keySecurityByte: 0x02 });
    });
    const modes = (container: HTMLElement) => [...container.querySelectorAll<HTMLInputElement>("input[name=storage]")].map(({ value }) => value);
    const checked = (container: HTMLElement) => container.querySelector<HTMLInputElement>("input[name=storage]:checked")!.value;

    it("asks for its password only, and saves it as it is unless the user chooses another way", async () => {
        const { container, field, submit, error, loginWithNsec, loginWithNcryptsec } = setup({ passkeySupported: true, allowPlainStorage: true });
        expect(checked(container)).toBe("passkey");
        fill(field("nsec"), ncryptsec);
        await vi.waitFor(() => expect(field("password")).not.toBeNull());
        expect(field("password").type).toBe("password");
        expect(field("password").autocomplete).toBe("current-password");
        expect(field("new-password")).toBeNull();
        expect(checked(container)).toBe("encrypted");
        // Never without the encryption that the user has on it.
        expect(modes(container)).toEqual(["passkey", "encrypted", "none"]);

        submit();
        await vi.waitFor(() => expect(error()).toBe(messages.errorPasswordRequired));
        fill(field("password"), PASSWORD);
        submit();
        await vi.waitFor(() => expect(loginWithNcryptsec).toHaveBeenCalledWith(ncryptsec, PASSWORD, "encrypted"));
        for (const mode of ["none", "passkey"]) {
            container.querySelector<HTMLInputElement>(`input[value=${mode}]`)!.click();
            await vi.waitFor(() => expect(container.querySelector<HTMLButtonElement>("button[type=submit]")!.disabled).toBe(false));
            submit();
            await vi.waitFor(() => expect(loginWithNcryptsec).toHaveBeenLastCalledWith(ncryptsec, PASSWORD, mode));
        }
        expect(loginWithNsec).not.toHaveBeenCalled();
        expect(container.innerHTML).not.toContain(ncryptsec);
        expect(container.innerHTML).not.toContain(PASSWORD);
    });

    it("goes back to a new password for an nsec, and forgets the other password", async () => {
        const { container, field, submit, loginWithNsec } = setup({ allowPlainStorage: true });
        container.querySelector<HTMLInputElement>("input[value=plain]")!.click();
        await vi.waitFor(() => expect(field("new-password")).toBeNull());
        fill(field("nsec"), ncryptsec);
        await vi.waitFor(() => expect(checked(container)).toBe("encrypted"));
        fill(field("password"), PASSWORD);
        fill(field("nsec"), NSEC);
        await vi.waitFor(() => expect(field("password")).toBeNull());
        expect(checked(container)).toBe("plain");
        submit();
        await vi.waitFor(() => expect(loginWithNsec).toHaveBeenCalledWith(NSEC, "plain", ""));
        fill(field("nsec"), ncryptsec);
        await vi.waitFor(() => expect(field("password")?.value).toBe(""));
    });

    it("keeps the key and its password apart when a password manager fills every field", async () => {
        const { container, field } = setup();
        const fields = () => container.querySelectorAll<HTMLInputElement>("input[type=password]");
        fill(field("nsec"), ncryptsec);
        await vi.waitFor(() => expect(fields()).toHaveLength(2));
        for (const input of fields()) fill(input, GENERATED);
        expect(field("nsec").value).toBe(ncryptsec);
        expect(field("password").value).toBe(GENERATED);
        for (const input of fields()) fill(input, ncryptsec);
        expect(field("nsec").value).toBe(ncryptsec);
        expect(field("password").value).toBe(GENERATED);
        for (const input of fields()) fill(input, NSEC);
        expect(field("password")?.value).not.toBe(NSEC);
    });

    it("says what is wrong with it, and tries no password on a broken one", async () => {
        const { field, submit, error, loginWithNcryptsec } = setup();
        fill(field("nsec"), ncryptsec.slice(0, -1));
        await vi.waitFor(() => expect(field("password")).not.toBeNull());
        fill(field("password"), PASSWORD);
        submit();
        await vi.waitFor(() => expect(error()).toBe(messages.errorNcryptsecInvalid));
        expect(field("nsec").getAttribute("aria-invalid")).toBe("true");
        expect(loginWithNcryptsec).not.toHaveBeenCalled();

        fill(field("nsec"), ncryptsec);
        for (const [code, text] of [["cost-too-high", messages.errorNcryptsecCost], ["wrong-password", messages.errorPasswordWrong]]) {
            loginWithNcryptsec.mockResolvedValueOnce({ ok: false, error: code });
            submit();
            await vi.waitFor(() => expect(error()).toBe(text));
        }
        expect(field("nsec").value).toBe(ncryptsec);
    });

    it("asks a new key only where to save it", () => {
        const { container, field } = setup({ newKey: NSEC });
        expect(field("nsec")).toBeNull();
        expect(field("password")).toBeNull();
        expect(checked(container)).toBe("encrypted");
        expect(field("new-password")).not.toBeNull();
    });
});

describe("buttons of the secret fields", () => {
    const messages = getMessages("en");
    const buttons = (container: HTMLElement, label: string) =>
        [...container.querySelectorAll<HTMLButtonElement>("button")].filter((button) => button.getAttribute("aria-label") === label);

    it("shows the passwords without the key, and the key without the passwords", async () => {
        const { container, field } = setup();
        const types = () => ["nsec", "new-password", "confirm-password"].map((name) => field(name).type);
        const [first, second] = buttons(container, messages.showPassword);
        first.click();
        await vi.waitFor(() => expect(types()).toEqual(["password", "text", "text"]));
        expect(second.getAttribute("aria-pressed")).toBe("true");
        second.click();
        await vi.waitFor(() => expect(types()).toEqual(["password", "password", "password"]));
        buttons(container, messages.showSecret)[0].click();
        await vi.waitFor(() => expect(types()).toEqual(["text", "password", "password"]));
    });

    it("keeps a filled key out of the passwords while they are shown", async () => {
        const { container, field } = setup();
        buttons(container, messages.showPassword)[0].click();
        await vi.waitFor(() => expect(field("new-password").type).toBe("text"));
        for (const name of ["new-password", "confirm-password"]) {
            fill(field(name), GENERATED);
            fill(field(name), NSEC);
            expect(field(name).value).toBe(GENERATED);
        }
    });

    it("names each password field by its label alone", () => {
        const { container, field } = setup();
        expect(field("new-password").labels![0].textContent).toBe("Password (8 characters or more)");
        expect(field("confirm-password").labels![0].textContent).toBe(messages.passwordConfirm);
        expect(container.querySelectorAll("label button")).toHaveLength(0);
    });
});

describe("isNsecInput and isPasswordInput", () => {
    it.each(["insertText", "insertCompositionText", "insertFromPaste", "insertFromDrop", "deleteContentBackward", "historyUndo"])(
        "accepts any text the user enters: %s",
        (inputType) => {
            expect(isNsecInput("ns", { isTrusted: true, inputType })).toBe(true);
            expect(isNsecInput("", { isTrusted: true, inputType })).toBe(true);
            expect(isPasswordInput(NSEC, { isTrusted: true, inputType })).toBe(true);
        },
    );

    it.each([
        ["an extension's event", { isTrusted: false }],
        ["an extension's event that looks like typing", { isTrusted: false, inputType: "insertText" }],
        ["the browser's own autofill", { isTrusted: true }],
        ["the browser's own autofill in Firefox", { isTrusted: true, inputType: "insertReplacementText" }],
    ])("tells a key from a password when they come from %s", (_, event) => {
        expect(isPasswordInput(GENERATED, event)).toBe(true);
        expect(isPasswordInput("", event)).toBe(true);
        expect(isPasswordInput(NSEC, event)).toBe(false);
        expect(isPasswordInput(` ncryptsec1${"q".repeat(20)}`, event)).toBe(false);
        expect(isNsecInput(GENERATED, event)).toBe(false);
        expect(isNsecInput("", event)).toBe(false);
        expect(isNsecInput(NSEC, event)).toBe(true);
        expect(isNsecInput(` ncryptsec1${"q".repeat(20)}`, event)).toBe(true);
    });
});
