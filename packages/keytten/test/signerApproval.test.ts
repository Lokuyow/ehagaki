import type { Nip46Approval } from "keytten-core/nip46/types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "../src/i18n";
import { createSignerApprovals, type SignerApprovals } from "../src/signerApproval";
import { createLook } from "../src/ui/theme";

const URL_A = "https://signer.example/approve?token=secret-token";

/** An approval as `keytten-core` offers it. */
function createApproval(url = URL_A): Nip46Approval & { cancel: ReturnType<typeof vi.fn<() => void>>; end: () => void } {
    const ended = new AbortController();
    return { url, signal: ended.signal, cancel: vi.fn(() => ended.abort()), end: () => ended.abort() };
}

const roots = () => [...document.querySelectorAll<HTMLElement>("[data-keytten]")].map((host) => host.shadowRoot!);
const query = <T extends HTMLElement = HTMLElement>(selector: string) => roots()[0]?.querySelector<T>(selector) ?? null;
const host = () => query("[data-host]")?.textContent;

describe("the screen for an approval on a signer app's page", () => {
    let approvals: SignerApprovals;
    let open: ReturnType<typeof vi.fn>;
    const logger = { error: vi.fn() };

    beforeEach(() => {
        vi.stubGlobal("open", open = vi.fn(() => null));
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
        approvals = createSignerApprovals({ messages: getMessages("en"), locale: "en", look: createLook("auto"), logger });
    });

    afterEach(() => {
        approvals.destroy();
        vi.unstubAllGlobals();
        expect(roots()).toHaveLength(0);
        expect(logger.error).not.toHaveBeenCalled();
    });

    // The first screen waits for its code to be compiled.
    const shown = (expected: string) => vi.waitFor(() => expect(host()).toBe(expected), 10_000);

    it("shows where the page is, and opens it only on a press", async () => {
        const approval = createApproval();
        approvals.ask(approval);
        await shown("signer.example");
        expect(open).not.toHaveBeenCalled();
        // Neither the address nor its secret is anywhere on the page.
        expect(roots()[0]!.innerHTML).not.toContain("secret-token");
        expect(roots()[0]!.querySelector("a")).toBeNull();
        await vi.waitFor(() => expect(roots()[0]!.activeElement).toBe(query("#title")));

        const button = query<HTMLButtonElement>("[data-approve]")!;
        // Not by a press that was on its way when the screen came up.
        expect(button.disabled).toBe(true);
        await vi.waitFor(() => expect(button.disabled).toBe(false), 2_000);
        button.click();
        expect(open).toHaveBeenCalledExactlyOnceWith(URL_A, "_blank", "noopener,noreferrer");
        await vi.waitFor(() => expect(query("[role=status]")?.textContent).not.toBe(""));

        approval.end();
        expect(roots()).toHaveLength(0);
        expect(approval.cancel).not.toHaveBeenCalled();
    });

    it.each([
        // A Cyrillic "а".
        ["https://signer.ex\u0430mple/", "signer.xn--exmple-4nf"],
        ["https://signer.example.evil.example:8443/signer.example", "signer.example.evil.example:8443"],
        ["https://EVIL.example/#https://signer.example", "evil.example"],
    ])("shows the host of %s as the browser goes there", async (url, expected) => {
        approvals.ask(createApproval(url));
        await shown(expected);
    });

    it("never changes the page under the button", async () => {
        const [first, second] = [createApproval(), createApproval("https://other.example/")];
        approvals.ask(first);
        await shown("signer.example");
        await vi.waitFor(() => expect(query<HTMLButtonElement>("[data-approve]")!.disabled).toBe(false), 2_000);
        approvals.ask(second);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(roots()).toHaveLength(1);
        expect(host()).toBe("signer.example");

        // One takes the other's place in one go.
        const seen = new Set<number>();
        const observer = new MutationObserver(() => { seen.add(roots().length); });
        observer.observe(document.body, { childList: true });
        first.end();
        await shown("other.example");
        await Promise.resolve();
        observer.disconnect();
        expect([...seen]).toEqual([1]);
        // A new screen waits again before it can be pressed.
        expect(query<HTMLButtonElement>("[data-approve]")!.disabled).toBe(true);
    });

    it.each(["[data-cancel]", "header button"])("gives up every request for the page with %s", async (selector) => {
        const [first, same, other] = [createApproval(), createApproval(), createApproval("https://other.example/")];
        for (const approval of [first, same, other]) approvals.ask(approval);
        await shown("signer.example");
        query(selector)!.click();
        expect(first.cancel).toHaveBeenCalledOnce();
        expect(same.cancel).toHaveBeenCalledOnce();
        expect(other.cancel).not.toHaveBeenCalled();
        await shown("other.example");
    });

    it("shows nothing for a request that is over, and takes all away at the end", async () => {
        const over = createApproval();
        over.end();
        approvals.ask(over);
        const late = createApproval();
        approvals.ask(late);
        // Before its screen is there.
        late.end();
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(roots()).toHaveLength(0);

        const left = createApproval();
        approvals.ask(left);
        await shown("signer.example");
        approvals.destroy();
        expect(left.cancel).toHaveBeenCalledOnce();
    });
});
