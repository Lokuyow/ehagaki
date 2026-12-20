import { nip19 } from "nostr-tools";
import { SimplePool } from "nostr-tools/pool";
import { createInlineNip49Codec } from "@ehagaki/nostr-login-core/nip49";
import { createPasskeyUnlock } from "@ehagaki/nostr-login-core/passkeyUnlock";
import { CLIENT_NAME, readRelays } from "./config";
import { mountComposer, publishNote } from "./composer";
import { createLoginClient, type LoginResult, type SecretKeyStorage } from "./loginClient";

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
const pool = new SimplePool();
const client = createLoginClient({
    storage: localStorage,
    console,
    nip49Codec: createInlineNip49Codec(),
    passkeyUnlock: createPasskeyUnlock({
        credentials: navigator.credentials,
        crypto,
        publicKeyCredential: typeof PublicKeyCredential === "undefined" ? undefined : PublicKeyCredential,
        isSecureContext,
        rpId: location.hostname,
        rpName: CLIENT_NAME,
    }),
    nip07Host: window,
});

function show(section: "login" | "unlock" | "account"): void {
    loginSection.hidden = section !== "login";
    unlockSection.hidden = section !== "unlock";
    accountSection.hidden = section !== "account";
}

function report(result: LoginResult): void {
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

onClick("nsec-login", async () => {
    const mode = (document.querySelector<HTMLInputElement>('input[name="storage"]:checked')?.value ?? "plain") as SecretKeyStorage;
    const nsecInput = element<HTMLInputElement>("nsec");
    const passwordInput = element<HTMLInputElement>("password");
    const result = await client.loginWithNsec(nsecInput.value, mode, passwordInput.value);
    if (result.ok) {
        nsecInput.value = "";
        passwordInput.value = "";
    }
    report(result);
});

onClick("nip07-login", async () => {
    report(await client.loginWithNip07());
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
