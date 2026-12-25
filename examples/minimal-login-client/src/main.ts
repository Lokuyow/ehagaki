import { nip19 } from "nostr-tools";
import { SimplePool } from "nostr-tools/pool";
import type { LoginLogger } from "keytten-core/logger";
import { createBrowserClientKeyProtection } from "keytten-core/nip46/clientKeyProtection";
import { Nip46Service } from "keytten-core/nip46Service";
import { createInlineNip49Codec } from "keytten-core/nip49";
import { createNosskeyService } from "keytten-core/nosskey/nosskeyService";
import { createPasskeyUnlock } from "keytten-core/passkeyUnlock";
import { CLIENT_NAME, NIP46_PERMISSIONS, readNostrConnectRelays, readRelays } from "./config";
import { mountComposer, publishNote } from "./composer";
import { createLoginClient, type LoginResult, type SecretKeyStorage } from "./loginClient";
import { guardNsecField, guardPasswordField } from "./secretFields";
import { LOGIN_STORAGE_KEYS, NIP46_CLIENT_KEY_PROTECTION_NAMES, PASSKEY_UNLOCK_HKDF_INFO } from "./session";

function element<T extends HTMLElement>(id: string): T {
    const found = document.getElementById(id);
    if (!found) throw new Error(`#${id} is missing`);
    return found as T;
}

const status = element("status");
const message = element("message");
const loginSection = element("login");
const unlockSection = element("unlock");
const accountSection = element("account");
const published = element<HTMLUListElement>("published");

const relays = readRelays(location.search);
const nostrConnectRelays = readNostrConnectRelays(location.search);
const pool = new SimplePool();

// Every login part takes a logger; this page sends them all to the console.
const logger: LoginLogger = console;

const nosskeyLayer = element("nosskey-layer");
const nosskey = createNosskeyService({
    logger,
    environment: {
        isSecureContext,
        publicKeyCredential: typeof PublicKeyCredential === "undefined" ? undefined : PublicKeyCredential,
        credentials: navigator.credentials,
    },
    onStateChange: (state) => {
        // The package reports what to show; the layer itself is the page's.
        nosskeyLayer.hidden = !state.visible;
        for (const section of document.querySelectorAll<HTMLElement>("body > :not(#nosskey-layer)")) {
            section.inert = state.visible;
        }
    },
});
nosskey.attach(element("nosskey-frame"));
element("nosskey-cancel").addEventListener("click", () => nosskey.dismissApproval());
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !nosskeyLayer.hidden) nosskey.dismissApproval();
});

const client = createLoginClient({
    storage: localStorage,
    logger,
    nip49Codec: createInlineNip49Codec(),
    passkeyUnlock: createPasskeyUnlock({
        credentials: navigator.credentials,
        crypto,
        publicKeyCredential: typeof PublicKeyCredential === "undefined" ? undefined : PublicKeyCredential,
        isSecureContext,
        rpId: location.hostname,
        rpName: CLIENT_NAME,
        hkdfInfo: PASSKEY_UNLOCK_HKDF_INFO,
    }),
    nip07Host: window,
    nip46: new Nip46Service({
        clientMetadata: { name: CLIENT_NAME, url: location.origin },
        permissions: NIP46_PERMISSIONS,
        // Saved sessions keep the client key sealed with a key that stays in this browser.
        clientKeyProtection: createBrowserClientKeyProtection(NIP46_CLIENT_KEY_PROTECTION_NAMES),
        storageKeys: LOGIN_STORAGE_KEYS,
        logger,
    }),
    nosskey,
});

// The signer app may be on the same phone, which cuts this page's connections while it is open.
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") client.renewConnection();
});

function show(section: "login" | "unlock" | "account"): void {
    loginSection.hidden = section !== "login";
    unlockSection.hidden = section !== "unlock";
    accountSection.hidden = section !== "account";
}

function report(result: LoginResult): void {
    // A login replaced by a newer one has nothing to tell; the newer one reports.
    if (!result.ok && result.error === "cancelled") return;
    message.textContent = result.ok ? "" : `失敗しました：${result.error}`;
}

function render(session: typeof client.session.value): void {
    if (session.isAuthenticated) {
        status.textContent = `ログイン中：${nip19.npubEncode(session.pubkey)}（${session.type}）`;
        status.dataset.pubkey = session.pubkey;
        status.dataset.method = session.type;
        show("account");
    } else {
        status.textContent = "ログインしていません";
        delete status.dataset.pubkey;
        delete status.dataset.method;
        if (unlockSection.hidden) show("login");
    }
}

/** Runs a button's action and shows an unexpected failure instead of losing it. */
function onClick(id: string, action: () => Promise<void> | void): void {
    element(id).addEventListener("click", async () => {
        try {
            await action();
        } catch (error) {
            message.textContent = `失敗しました：${error instanceof Error ? error.message : String(error)}`;
        }
    });
}

/**
 * Hides a shown nostrconnect:// URI. The login client cancels its wait when
 * another login starts, so only the display is left to clear here.
 */
function hideNostrConnect(): void {
    element("nostrconnect").hidden = true;
    element("nostrconnect-uri").textContent = "";
}

const nsecInput = element<HTMLInputElement>("nsec");
const nsecField = guardNsecField(nsecInput);
const passwordInput = element<HTMLInputElement>("password");
const passwordField = guardPasswordField(passwordInput);

onClick("nsec-login", async () => {
    hideNostrConnect();
    const mode = (document.querySelector<HTMLInputElement>('input[name="storage"]:checked')?.value ?? "plain") as SecretKeyStorage;
    const result = await client.loginWithNsec(nsecInput.value, mode, passwordInput.value);
    if (result.ok) {
        nsecField.clear();
        passwordField.clear();
    }
    report(result);
});

onClick("nip07-login", async () => {
    hideNostrConnect();
    report(await client.loginWithNip07());
});

onClick("bunker-login", async () => {
    hideNostrConnect();
    const input = element<HTMLInputElement>("bunker-url");
    message.textContent = "署名アプリに接続しています";
    const result = await client.loginWithBunker(input.value);
    if (result.ok) input.value = "";
    report(result);
});

onClick("nostrconnect-start", async () => {
    hideNostrConnect();
    message.textContent = "リレーに接続しています";
    // Resolves once the client listens on the relays that answered, with the URI narrowed to them.
    const started = await client.startNostrConnect(nostrConnectRelays);
    if ("ok" in started) {
        report(started);
        return;
    }
    message.textContent = "";
    element("nostrconnect-uri").textContent = started.uri;
    element("nostrconnect").hidden = false;
    const result = await started.completion;
    // A cancelled wait was replaced by another login or the cancel button, which handle the screen.
    if (!result.ok && result.error === "cancelled") return;
    hideNostrConnect();
    report(result);
});

onClick("nostrconnect-cancel", async () => {
    hideNostrConnect();
    await client.cancelNostrConnect();
});

onClick("nosskey-login", async () => {
    hideNostrConnect();
    report(await client.loginWithNosskey());
});

onClick("unlock-password-button", async () => {
    const input = element<HTMLInputElement>("unlock-password");
    const result = await client.unlockWithPassword(input.value);
    if (result.ok) input.value = "";
    report(result);
});

onClick("unlock-passkey-button", async () => {
    report(await client.unlockWithPasskey());
});

for (const id of ["logout", "unlock-cancel"]) {
    onClick(id, () => {
        hideNostrConnect();
        client.logout();
        message.textContent = "";
        show("login");
    });
}

async function start(): Promise<void> {
    // Every section stays hidden until the last session is restored, so a
    // login cannot race the restore (which may wait for a NIP-07 extension).
    const restored = await client.restore();
    client.session.subscribe(render);
    if (restored.status === "locked") {
        element("unlock-password-form").hidden = restored.unlock !== "password";
        element("unlock-passkey-button").hidden = restored.unlock !== "passkey";
        status.textContent = `ロック中：${nip19.npubEncode(restored.pubkey)}`;
        show("unlock");
    } else if (restored.status === "failed") {
        message.textContent = `前回のセッションを戻せませんでした：${restored.error}`;
        if (!client.session.value.isAuthenticated) show("login");
    } else if (!client.session.value.isAuthenticated) {
        show("login");
    }

    await mountComposer(element("composer-mount"), new URL("lite/", document.baseURI), async (output, signal) => {
        const event = await publishNote(client, pool, relays, output, signal);
        const item = document.createElement("li");
        item.textContent = event.id;
        item.dataset.eventId = event.id;
        published.prepend(item);
        return event;
    });
    document.body.dataset.ready = "true";
}

void start().catch((error: unknown) => {
    message.textContent = `起動に失敗しました：${error instanceof Error ? error.message : String(error)}`;
});
