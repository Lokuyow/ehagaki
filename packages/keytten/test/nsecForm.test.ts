import { render } from "@testing-library/svelte";
import type { LoginSession } from "keytten-core/loginSession";
import { describe, expect, it, vi } from "vitest";
import { getMessages } from "../src/i18n";
import NsecForm from "../src/ui/NsecForm.svelte";
import { isNsecInput, isPasswordInput } from "../src/ui/nsecInput";

const NSEC = `nsec1${"q".repeat(58)}`;
const GENERATED = "Xk7#pV2!mQ9$tL4z";

function setup() {
    const loginWithNsec = vi.fn().mockResolvedValue({ ok: false, error: "cancelled" });
    const { container } = render(NsecForm, {
        core: { loginWithNsec } as unknown as LoginSession,
        messages: getMessages("en"),
        passkeySupported: false,
        allowPlainStorage: false,
        onFinish: vi.fn(),
    });
    const field = (name: string) => container.querySelector<HTMLInputElement>(`input[name=${name}]`)!;
    return { container, loginWithNsec, field };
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

    it("leaves an empty field empty, also after the key was cleared", async () => {
        const { container, field } = setup();
        fill(field("nsec"), GENERATED);
        expect(field("nsec").value).toBe("");

        fill(field("nsec"), NSEC);
        const clear = await vi.waitFor(() => {
            const button = container.querySelector<HTMLButtonElement>("button.clear");
            expect(button).not.toBeNull();
            return button!;
        });
        clear.click();
        await vi.waitFor(() => expect(field("nsec").value).toBe(""));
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
        expect(field("new-password").value).toBe("");
        expect(field("confirm-password").value).toBe("");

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

    it.each([
        ["new-password", messages.clearPassword, ["", GENERATED]],
        ["confirm-password", messages.clearPasswordConfirm, [GENERATED, ""]],
    ])("clears only its own field: %s", async (name, label, left) => {
        const { container, field } = setup();
        fill(field("nsec"), NSEC);
        expect(buttons(container, label)).toHaveLength(0);
        for (const password of ["new-password", "confirm-password"]) fill(field(password), GENERATED);
        await vi.waitFor(() => expect(buttons(container, label)).toHaveLength(1));
        buttons(container, label)[0].click();
        await vi.waitFor(() => expect(field(name).value).toBe(""));
        expect(["new-password", "confirm-password"].map((password) => field(password).value)).toEqual(left);
        expect(field("nsec").value).toBe(NSEC);
        expect(document.activeElement).toBe(field(name));
        expect(buttons(container, label)).toHaveLength(0);

        // A filled-in key does not bring it back either.
        fill(field(name), NSEC);
        expect(field(name).value).toBe("");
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
