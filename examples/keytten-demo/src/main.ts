import { npubEncode } from "nostr-tools/nip19";
import { createKeytten, type Keytten, type KeyttenLocale } from "keytten";
import { htmlCode, npmCode, scriptCode } from "./code";
import { hasFolded, readSettings, toCss, toOptions, toPageCss, writeSettings, type Settings } from "./settings";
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

// The address holds the settings, so a reload and a shared link keep them.
const query = new URLSearchParams(location.search);
/** What the form has. */
let settings = readSettings(query);
/** What keytten was made with: the form's, once the button is pressed. */
let used = settings;
// Only from the address, for tests: `?relay=wss://…` meets a remote signer there,
// and `?name=…&picture=…` stands for what a site knows about the account.
const signerRelays = query.has("relay") ? query.getAll("relay") : undefined;
const givenProfile = query.has("name")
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
const defaults = readSettings(new URLSearchParams());
const isDefault = () => JSON.stringify(settings) === JSON.stringify(defaults);

/** Makes keytten for the settings, in place of the one before, and brings the last login back. */
async function start(): Promise<void> {
    applied = wanted();
    checking = true;
    delete document.body.dataset.ready;
    unsubscribe();
    keytten?.destroy();
    used = settings;
    page.dataset.theme = used.theme;
    page.dataset.button = used.button;
    style.textContent = toCss(used) + toPageCss(used);
    render();

    const mine = createKeytten({
        // Without a choice, the language of this page.
        locale: language(),
        ...toOptions(used),
        appName: text().title,
        storagePrefix: "keytten-demo:",
        // With it, keytten asks no relays.
        ...(givenProfile && { getProfile: () => givenProfile }),
        // As without `onAccountCreated`, which the page has only for its own message.
        publishNewAccount: true,
        onAccountCreated: (pubkey) => { created = pubkey; },
        signerRelays,
    });
    keytten = mine;
    // Only on this preview: `?later=12,en,dark` changes both after that many seconds, and `?create` opens a new account.
    const [seconds, nextLocale, nextTheme] = query.get("later")?.split(",") ?? [];
    if (seconds) {
        setTimeout(() => {
            mine.setLocale(nextLocale as "ja");
            mine.setTheme(nextTheme as "dark");
        }, Number(seconds) * 1000);
    }
    if (query.has("create")) void mine.open({ startWith: "createAccount" });
    const restored = await mine.restore();
    if (keytten !== mine) return;
    checking = false;
    const unsubscribes = [
        mine.session.subscribe(() => {
            // Any login or logout ends the wait for an unlock.
            locked = false;
            render();
        }),
        // A key can also be saved later.
        mine.accounts.subscribe(renderApply),
    ];
    unsubscribe = () => { for (const end of unsubscribes) end(); };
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
    renderApply();
    element("asks").hidden = used.profile === "none" || givenProfile !== null;
    if (checking) {
        // Not the way in before it is known whether anyone is logged in.
        element("open").hidden = true;
        status.textContent = text().checking;
        return;
    }

    const { isAuthenticated, pubkey, method } = keytten.session.value;
    if (method) {
        const npub = document.createElement("code");
        npub.textContent = npubEncode(pubkey);
        status.replaceChildren(text().signedIn(text().methods[method]), npub);
    } else {
        status.textContent = locked ? text().locked : text().signedOut;
    }
    // What the account before did says nothing about this one.
    if (status.dataset.pubkey !== pubkey) {
        result.textContent = event.textContent = element("event-json").textContent = "";
        element("signed").hidden = true;
    }
    status.dataset.pubkey = pubkey;
    status.dataset.method = method ?? "none";
    // keytten's own button takes over, also to unlock a key.
    element("open").hidden = isAuthenticated || locked;
    for (const id of ["sign", "encrypt", "logout"]) element(id).hidden = !isAuthenticated;
    element("window-nostr").hidden = !used.flags.includes("window-nostr");
}

function renderCode(): void {
    const isNpm = new FormData(ways).get("way") === "npm";
    const css = toCss(settings);
    element("npm-install").hidden = !isNpm;
    element("html").hidden = !isNpm;
    element("html-code").textContent = htmlCode(settings, language());
    element("code-kind").textContent = isNpm ? "JavaScript" : "HTML";
    element("code").textContent = (isNpm ? npmCode : scriptCode)(settings, language());
    element("css").hidden = css === "";
    element("css-code").textContent = css;
    element("copied").textContent = "";
}

/** The buttons below the settings. The page's keytten changes only when the first one is pressed: some logins end with it. */
function renderApply(): void {
    const isChanged = applied !== wanted();
    element("apply").setAttribute("aria-disabled", String(!isChanged));
    element("reset").setAttribute("aria-disabled", String(isDefault()));
    const { method = null, isAuthenticated = false } = keytten?.session.value ?? {};
    const hasAccountButton = isAuthenticated || locked;
    element("apply-login").hidden = hasAccountButton;
    element("apply-account").hidden = !hasAccountButton;
    // A key that is not saved is gone with keytten, and a method that is no longer offered brings nobody back.
    const isKept = keytten?.accounts.value.find(({ current }) => current)?.kept;
    const isEnding = method !== null && (!isKept || !settings.methods.includes(method));
    element("apply-logout").hidden = !isChanged || !isEnding;
    element("apply-unlock").hidden = !isChanged || isEnding || method !== "nsec";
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

async function applySettings(): Promise<void> {
    if (applied === wanted()) return;
    await start();
    // Unless something was changed in the meantime.
    if (applied === wanted()) element("applied").textContent = text().applied;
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
    element("sign").focus();
    return outcome.pubkey === created ? text().created : text().loggedIn;
});

onPress("sign", async (mine) => {
    // Signed only, not published.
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

/** Changes the form, the address and the code. */
function choose(chosen: Settings): void {
    settings = chosen;
    fillForm();
    writeAddress();
    renderCode();
    renderApply();
    element("applied").textContent = "";
}

form.addEventListener("change", () => {
    // At least one method: taking the last one away chooses all of them.
    choose(readSettings(new URLSearchParams([...new FormData(form)] as [string, string][])));
});

element("reset").addEventListener("click", () => {
    if (!isDefault()) choose(defaults);
});

form.addEventListener("submit", (submitted) => {
    submitted.preventDefault();
    applySettings().catch((error: unknown) => { result.textContent = reason(error); });
});

ways.addEventListener("change", renderCode);

for (const button of document.querySelectorAll<HTMLElement>("[data-language]")) {
    button.addEventListener("click", () => {
        const wasChanged = applied !== wanted();
        page.lang = button.dataset.language ?? "";
        query.set("lang", language());
        writeAddress();
        result.textContent = element("applied").textContent = "";
        // The dialog follows, unless that could end a login or would apply other changes too.
        if (wasChanged || applied === wanted() || checking || keytten.session.value.isAuthenticated) render();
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
element<HTMLDetailsElement>("more").open = hasFolded(settings);
start().catch((error: unknown) => {
    checking = false;
    element("open").hidden = false;
    status.textContent = "";
    result.textContent = reason(error);
});
