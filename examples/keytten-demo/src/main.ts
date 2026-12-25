import { npubEncode } from "nostr-tools/nip19";
import { createKeytten, type KeyttenButtonPosition, type KeyttenLocale, type KeyttenTheme } from "keytten";

function element(id: string): HTMLElement {
    const found = document.getElementById(id);
    if (!found) throw new Error(`#${id} is missing`);
    return found;
}

// The page's address chooses what to try, such as `?theme=dark&locale=en&plain`.
const query = new URLSearchParams(location.search);

/** The account made in the dialog, if any. */
let created = "";

const keytten = createKeytten({
    appName: "keytten デモ",
    storagePrefix: "keytten-demo:",
    locale: (query.get("locale") as KeyttenLocale | null) ?? undefined,
    theme: (query.get("theme") as KeyttenTheme | null) ?? undefined,
    allowPlainStorage: query.has("plain"),
    // `?single` is one account at a time.
    multipleAccounts: !query.has("single"),
    windowNostr: query.has("window-nostr"),
    permissions: ["sign_event:1"],
    // `?button` or `?button=top-left`
    accountButton: query.has("button") && ((query.get("button") as KeyttenButtonPosition | "") || true),
    // `?name=…&picture=…` stands for what a client knows about the account.
    getProfile: query.has("name")
        ? () => ({ name: query.get("name") ?? undefined, picture: query.get("picture") ?? undefined })
        : undefined,
    // A client could ask for a name here and publish the first profile.
    onAccountCreated: (pubkey) => { created = pubkey; },
    // `?relay=wss://…` meets a remote signer on that relay instead of the default ones.
    relays: query.has("relay") ? query.getAll("relay") : undefined,
});

const status = element("status");
const result = element("result");

function report(error: unknown): void {
    result.textContent = `失敗しました：${error instanceof Error ? error.message : String(error)}`;
}

element("open").addEventListener("click", () => {
    keytten.open().then((outcome) => {
        result.textContent = !outcome.ok
            ? "ログインをやめました"
            : outcome.pubkey === created ? "アカウントを作りました" : "ログインしました";
    }, report);
});

element("account").addEventListener("click", () => {
    keytten.openAccount().catch(report);
});

element("sign").addEventListener("click", () => {
    // Signed only; the demo sends nothing to a relay.
    keytten.signEvent({ kind: 1, content: "keytten demo", tags: [], created_at: Math.floor(Date.now() / 1000) })
        .then((event) => { element("event").textContent = event.id; }, report);
});

/** Encrypts a fixed text to the account itself, and opens it again. */
async function tryEncryption(): Promise<void> {
    const text = "keytten demo";
    const pubkey = await keytten.getPublicKey();
    const payload = await keytten.nip44.encrypt(pubkey, text);
    result.textContent = "暗号化しました。元に戻しています…";
    const opened = await keytten.nip44.decrypt(pubkey, payload);
    // The end of the encrypted text is another one each time, so a second press shows too.
    result.textContent = opened === text
        ? `暗号化して、元に戻せました（暗号文の末尾：${payload.slice(-12)}）`
        : "元の文に戻りませんでした";
}

element("encrypt").addEventListener("click", () => {
    result.textContent = "暗号化しています…";
    tryEncryption().catch(report);
});

element("logout").addEventListener("click", () => {
    keytten.logout();
});

const restored = await keytten.restore();
keytten.session.subscribe((session) => {
    status.textContent = session.isAuthenticated
        ? `ログイン中：${npubEncode(session.pubkey)}（${session.type}）`
        : "ログインしていません";
    // What the account before did says nothing about this one.
    if (status.dataset.pubkey !== session.pubkey) result.textContent = element("event").textContent = "";
    status.dataset.pubkey = session.pubkey;
    status.dataset.method = session.type;
    element("sign").hidden = element("encrypt").hidden = element("logout").hidden = !session.isAuthenticated;
});
if (restored.status === "locked") status.textContent = "保存した秘密鍵はロック中です";
document.body.dataset.ready = restored.status;
