import type { EventTemplate } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten } from "../src";
import { clients, nosskeyPubkey } from "./fakeNosskey";

vi.mock("nosskey-iframe", () => import("./fakeNosskey"));

const NOTE: EventTemplate = { kind: 1, content: "hello", tags: [], created_at: 1_700_000_000 };

const dialog = () => document.querySelector("[data-keytten]")?.shadowRoot?.querySelector("dialog") ?? null;
const isOpen = (expected: boolean) => vi.waitFor(() => expect(dialog()?.open).toBe(expected), 10_000);

describe("signing with Nosskey", () => {
    let keytten: Keytten;

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
        clients.length = 0;
        vi.stubGlobal("isSecureContext", true);
        vi.stubGlobal("PublicKeyCredential", class {});
        Object.defineProperty(navigator, "credentials", { configurable: true, value: {} });
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
        HTMLDialogElement.prototype.close ??= function close(this: HTMLDialogElement) { this.open = false; };
        keytten = createKeytten({ appName: "Test", theme: "light", methods: ["nosskey"], profileRelays: false });
    });

    afterEach(() => {
        keytten.destroy();
        vi.unstubAllGlobals();
        delete (navigator as { credentials?: unknown }).credentials;
        expect(dialog()).toBeNull();
    });

    it("takes the approval of a signature that is given up away, and asks for the next one", async () => {
        await expect(keytten.core.loginWithNosskey()).resolves.toEqual({ ok: true, pubkey: nosskeyPubkey });
        const stop = new AbortController();
        const given = expect(keytten.signEvent(NOTE, { signal: stop.signal })).rejects.toMatchObject({ name: "AbortError" });
        await isOpen(true);
        // Another one waits behind it, and a third is given up before its turn.
        const next = keytten.signEvent(NOTE);
        const early = new AbortController();
        const waiting = expect(keytten.signEvent(NOTE, { signal: early.signal })).rejects.toMatchObject({ name: "AbortError" });
        early.abort();
        await waiting;
        expect(dialog()!.open).toBe(true);

        stop.abort();
        await given;
        expect(clients[0]!.iframe.isConnected).toBe(false);
        await vi.waitFor(() => expect(clients[1]?.iframe.style.display).toBe("block"));
        await isOpen(true);
        clients[1]!.approve();
        await expect(next).resolves.toMatchObject({ pubkey: nosskeyPubkey });
        await isOpen(false);
        expect(clients).toHaveLength(2);

        // With nobody behind it, the dialog closes.
        const last = new AbortController();
        const gone = expect(keytten.signEvent(NOTE, { signal: last.signal })).rejects.toMatchObject({ name: "AbortError" });
        await isOpen(true);
        last.abort();
        await gone;
        await isOpen(false);
    });
});
