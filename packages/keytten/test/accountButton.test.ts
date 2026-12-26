import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readAccountButton, type KeyttenAccountButton } from "../src/accountButton";
import { keepInTarget } from "../src/ui/keepInTarget";

describe("readAccountButton", () => {
    it("keeps what a flag or a corner has meant so far", () => {
        for (const off of [undefined, false]) expect(readAccountButton(off)).toBeNull();
        expect(readAccountButton(true)).toEqual({ position: "bottom-right", target: null, showName: false });
        expect(readAccountButton("top-left")).toEqual({ position: "top-left", target: null, showName: false });
    });

    it("reads an element of the page, and whether to show the name", () => {
        const element = document.createElement("div");
        expect(readAccountButton({ target: "#account" })).toEqual({ position: null, target: "#account", showName: false });
        expect(readAccountButton({ target: element, showName: true })).toEqual({ position: null, target: element, showName: true });
        expect(readAccountButton({ showName: true })).toEqual({ position: "bottom-right", target: null, showName: true });
        expect(readAccountButton({ position: "top-right" })).toEqual({ position: "top-right", target: null, showName: false });
    });

    it.each([
        ["an unknown corner", { position: "middle" }],
        ["both places", { position: "top-left", target: "#account" }],
        ["an element that was not found", { target: null }],
        ["an empty selector", { target: "" }],
        ["a broken selector", { target: "#" }],
        ["what is no element", { target: {} }],
        ["a name that is no flag", { showName: "yes" }],
    ])("refuses %s", (_, option) => {
        expect(() => readAccountButton(option as unknown as KeyttenAccountButton)).toThrow(TypeError);
    });
});

describe("keepInTarget", () => {
    let host: HTMLElement;
    let stop: () => void;
    const keep = (target: string | Element) => {
        const kept = keepInTarget(host, target);
        stop = kept.stop;
        return kept;
    };
    /** Longer than it takes to answer a change of the page. */
    const settle = () => new Promise((resolve) => setTimeout(resolve, 60));

    beforeEach(() => { host = document.createElement("div"); });
    afterEach(() => {
        stop();
        document.body.replaceChildren();
    });

    it("waits for the element, and follows it when the page makes it again", async () => {
        keep("#account").start();
        expect(host.isConnected).toBe(false);

        document.body.innerHTML = '<header><span id="account">Hi</span></header>';
        await vi.waitFor(() => expect(host.parentElement?.id).toBe("account"));
        // After what the page has there.
        expect(host.previousSibling?.textContent).toBe("Hi");

        document.body.innerHTML = '<main><p id="account"></p></main>';
        await vi.waitFor(() => expect(host.parentElement?.localName).toBe("p"));

        document.body.innerHTML = "";
        await settle();
        expect(host.isConnected).toBe(false);
    });

    it("comes back when the page empties the element", async () => {
        const target = document.createElement("div");
        document.body.append(target);
        for (const by of ["#account", target]) {
            target.id = "account";
            const { start } = keep(by);
            start();
            target.replaceChildren("New");
            await vi.waitFor(() => expect(host.parentElement).toBe(target));
            expect(target.textContent).toBe("New");
            stop();
            host.remove();
        }
    });

    it("stays in its element when another one matches too", async () => {
        document.body.innerHTML = '<div class="account"></div>';
        keep(".account").start();
        const first = host.parentElement;
        document.body.insertAdjacentHTML("afterbegin", '<div class="account"></div>');
        await settle();
        expect(host.parentElement).toBe(first);
    });

    it("leaves the page alone once it is stopped", async () => {
        const { start } = keep("#account");
        start();
        stop();
        document.body.innerHTML = '<div id="account"></div>';
        await settle();
        expect(host.isConnected).toBe(false);
        start();
        expect(host.parentElement?.id).toBe("account");
        // Also when a change was waiting for its turn.
        host.parentElement!.replaceChildren();
        await Promise.resolve();
        stop();
        await settle();
        expect(host.isConnected).toBe(false);
    });

    it("does not hold up a page that removes it each time", async () => {
        document.body.innerHTML = '<div id="account"></div>';
        const target = document.querySelector("#account")!;
        let removed = 0;
        const page = new MutationObserver(() => {
            if (!host.isConnected) return;
            removed++;
            host.remove();
        });
        page.observe(target, { childList: true });
        keep("#account").start();
        await settle();
        page.disconnect();
        expect(removed).toBeGreaterThan(0);
        // At most once a frame.
        expect(removed).toBeLessThan(20);
    });
});
