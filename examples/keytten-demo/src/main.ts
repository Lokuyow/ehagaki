import { npubEncode } from "nostr-tools/nip19";
import { createKeytten, type Keytten, type KeyttenLocale, type KeyttenMethod } from "keytten";
import { npmCode, scriptCode } from "./code";
import { readSettings, toCss, toOptions, writeSettings } from "./settings";
import { TEXT } from "./text";

function element<T extends HTMLElement = HTMLElement>(id: string): T {
    const found = document.getElementById(id);
    if (!found) throw new Error(`#${id} is missing`);
    return found as T;
}

const page = document.documentElement;
const form = element<HTMLFormElement>("settings");
const ways = element<HTMLFormElement>("ways");
const status = element("status");
const result = element("result");
const event = element("event");
const style = document.head.appendChild(document.createElement("style"));

/** A drawing of this page's own, for the sample profile. */
const SAMPLE_PICTURE = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><path fill="#f3d9a4" d="M0 0h44v44H0z"/><circle cx="22" cy="20" r="9" fill="#d9663b"/><path fill="#2f6f8f" d="M0 28h44v16H0z"/></svg>',
)}`;

// The address holds the settings, so a reload and a shared link keep them.
const query = new URLSearchParams(location.search);
/** What the form has. */
let settings = readSettings(query);
/** What keytten was made with: the form's, once the button is pressed. */
let used = settings;
// Only from the address, for tests: `?relay=wss://…` meets a remote signer there,
// and `?name=…&picture=…` stands for what a site knows about the account.
const relays = query.has("relay") ? query.getAll("relay") : undefined;
const profile = query.has("name")
    ? { name: query.get("name") ?? undefined, picture: query.get("picture") ?? undefined }
    : null;

let keytten: Keytten;
let unsubscribe = () => {};
/** `used` and the page's language, to tell whether anything was changed since. */
let applied = "";
let checking = true;
let locked = false;
/** The account made in the dialog, if any. */
let created = "";

/** The page's language. index.html sets it first. */
const language = (): KeyttenLocale => (page.lang === "ja" ? "ja" : "en");
const text = () => TEXT[language()];
const wanted = () => JSON.stringify([settings, language()]);

/** Makes keytten for the settings, in place of the one before, and brings the last login back. */
async function start(): Promise<void> {
    applied = wanted();
    checking = true;
    delete document.body.dataset.ready;
    unsubscribe();
    keytten?.destroy();
    used = settings;
    page.dataset.theme = used.theme;
    style.textContent = toCss(used);
    render();

    const mine = createKeytten({
        // Without a choice, the language of this page.
        locale: language(),
        ...toOptions(used),
        appName: text().title,
        storagePrefix: "keytten-demo:",
        getProfile: () => profile ?? (used.flags.includes("profile") ? { name: text().sampleName, picture: SAMPLE_PICTURE } : null),
        // A client could ask for a name here and publish the first profile.
        onAccountCreated: (pubkey) => { created = pubkey; },
        relays,
    });
    keytten = mine;
    const restored = await mine.restore();
    if (keytten !== mine) return;
    checking = false;
    unsubscribe = mine.session.subscribe(() => {
        // Any login or logout ends the wait for an unlock.
        locked = false;
        render();
    });
    locked = restored.status === "locked";
    render();
    if (restored.status === "failed") result.textContent = text().notRestored(restored.error);
    document.body.dataset.ready = restored.status;
}

/** Shows the session, or that the last one is being looked for. */
function render(): void {
    document.title = text().title;
    for (const button of document.querySelectorAll<HTMLElement>("[data-language]")) {
        button.setAttribute("aria-pressed", String(button.dataset.language === language()));
    }
    renderCode();
    renderUnapplied();
    if (checking) {
        status.textContent = text().checking;
        return;
    }

    const { isAuthenticated, pubkey, type } = keytten.session.value;
    if (isAuthenticated) {
        const npub = document.createElement("code");
        npub.textContent = npubEncode(pubkey);
        status.replaceChildren(text().signedIn(text().methods[type as KeyttenMethod]), npub);
    } else {
        status.textContent = locked ? text().locked : text().signedOut;
    }
    // What the account before did says nothing about this one.
    if (status.dataset.pubkey !== pubkey) {
        result.textContent = event.textContent = element("event-json").textContent = "";
        element("signed").hidden = true;
    }
    status.dataset.pubkey = pubkey;
    status.dataset.method = type;
    element("open").hidden = isAuthenticated;
    for (const id of ["sign", "encrypt", "logout"]) element(id).hidden = !isAuthenticated;
    element("window-nostr").hidden = !used.flags.includes("window-nostr");
}

function renderCode(): void {
    const isNpm = new FormData(ways).get("way") === "npm";
    const css = toCss(settings);
    element("npm-install").hidden = !isNpm;
    element("code-kind").textContent = isNpm ? "JavaScript" : "HTML";
    element("code").textContent = (isNpm ? npmCode : scriptCode)(settings, language());
    element("css").hidden = css === "";
    element("css-code").textContent = css;
    element("no-profile").hidden = isNpm || !settings.flags.includes("profile");
    element("copied").textContent = "";
}

/** Nothing changes until the button is pressed: it ends the login with a key that is not saved. */
function renderUnapplied(): void {
    const isChanged = applied !== wanted();
    element("unapplied").hidden = !isChanged;
    element("unapplied-key").hidden = !isChanged || keytten?.session.value.type !== "nsec";
}

function fillForm(): void {
    const { flags, methods, ...choices } = settings;
    for (const input of form.querySelectorAll("input")) {
        const { name, value } = input;
        if (name === "methods") input.checked = methods.some((method) => method === value);
        else if (input.type === "checkbox") input.checked = flags.some((flag) => flag === name);
        else input.checked = choices[name as keyof typeof choices] === value;
    }
}

function writeAddress(): void {
    writeSettings(settings, query);
    const written = String(query);
    history.replaceState(history.state, "", location.pathname + (written && `?${written}`));
}

async function trySettings(): Promise<void> {
    if (applied !== wanted()) await start();
    const before = keytten.session.value.pubkey;
    await keytten.openAccount();
    // Who is logged in shows above, out of sight on a phone.
    if (keytten.session.value.pubkey !== before) element("try").scrollIntoView();
}

const reason = (error: unknown) => text().failed(error instanceof Error ? error.message : String(error));

/** Does something with keytten when the button is pressed, and shows what comes of it unless keytten was replaced. */
function onPress(id: string, act: (mine: Keytten) => Promise<string | void>): void {
    element(id).addEventListener("click", () => {
        const mine = keytten;
        const show = (message: string | void) => {
            if (keytten === mine && message !== undefined) result.textContent = message;
        };
        act(mine).then(show, (error: unknown) => show(reason(error)));
    });
}

onPress("open", async (mine) => {
    const outcome = await mine.open();
    if (!outcome.ok) return text().cancelled;
    // The button that had the focus is hidden now.
    element("account").focus();
    return outcome.pubkey === created ? text().created : text().loggedIn;
});

onPress("account", (mine) => mine.openAccount());

onPress("sign", async (mine) => {
    // Signed only; the demo publishes nothing.
    const signed = await mine.signEvent({ kind: 1, content: "keytten demo", tags: [], created_at: Math.floor(Date.now() / 1000) });
    if (keytten !== mine || mine.session.value.pubkey !== signed.pubkey) return;
    event.textContent = signed.id;
    element("event-json").textContent = JSON.stringify(signed, null, 2);
    element("signed").hidden = false;
    return "";
});

/** Encrypts a fixed text to the account itself, and opens it again. */
onPress("encrypt", async (mine) => {
    const sample = "keytten demo";
    result.textContent = text().encrypting;
    const pubkey = await mine.getPublicKey();
    const payload = await mine.nip44.encrypt(pubkey, sample);
    result.textContent = text().decrypting;
    const opened = await mine.nip44.decrypt(pubkey, payload);
    // The end of the encrypted text is another one each time, so a second press shows too.
    return opened === sample ? text().decrypted(payload.slice(-12)) : text().different;
});

onPress("window-nostr", async () => {
    // As code written for an extension does. It shows the login dialog when nobody is logged in.
    await (window as unknown as { nostr: { getPublicKey(): Promise<string> } }).nostr.getPublicKey();
    return text().windowNostr;
});

onPress("logout", async (mine) => mine.logout());

form.addEventListener("change", () => {
    settings = readSettings(new URLSearchParams([...new FormData(form)] as [string, string][]));
    // At least one method: taking the last one away chooses all of them.
    fillForm();
    writeAddress();
    renderCode();
    renderUnapplied();
});

form.addEventListener("submit", (submitted) => {
    submitted.preventDefault();
    trySettings().catch((error: unknown) => { result.textContent = reason(error); });
});

ways.addEventListener("change", renderCode);

for (const button of document.querySelectorAll<HTMLElement>("[data-language]")) {
    button.addEventListener("click", () => {
        page.lang = button.dataset.language ?? "";
        query.set("lang", language());
        writeAddress();
        result.textContent = "";
        // The dialog follows, unless that could end a login.
        if (applied === wanted() || checking || keytten.session.value.isAuthenticated) render();
        else start().catch((error: unknown) => { result.textContent = reason(error); });
    });
}

for (const button of document.querySelectorAll<HTMLElement>("[data-copy]")) {
    button.addEventListener("click", () => {
        const copied = element("copied");
        // Next to the button that was pressed; the end of the code may be out of sight.
        copied.textContent = "";
        button.before(copied);
        navigator.clipboard.writeText(element(button.dataset.copy ?? "").textContent ?? "").then(
            () => { copied.textContent = text().copied; },
            () => { copied.textContent = text().notCopied; },
        );
    });
}

fillForm();
start().catch((error: unknown) => {
    checking = false;
    status.textContent = "";
    result.textContent = reason(error);
});
