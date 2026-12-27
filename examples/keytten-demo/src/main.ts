import { npubEncode } from "nostr-tools/nip19";
import { createKeytten, type Keytten, type KeyttenLocale, type KeyttenMethod, type KeyttenProfile } from "keytten";
// The same check of names and pictures as in the dialog.
import { loadProfile } from "../../../packages/keytten/src/profile";
// And the same limit for showing that it goes on.
import { waitForLookup } from "../../../packages/keytten/src/ui/waitForLookup";
import { installCode, npmCode, scriptCode } from "./code";
import { getProfile } from "./profile";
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
const accountPicture = element<HTMLImageElement>("account-picture");
const style = document.head.appendChild(document.createElement("style"));

// The address holds the settings, so a reload and a shared link keep them.
const query = new URLSearchParams(location.search);
/** What the form has. */
let settings = readSettings(query);
/** What keytten was made with: the form's, once the button is pressed. */
let used = settings;
// Only from the address, for tests: `?relay=wss://…` meets a remote signer there,
// and `?name=…&picture=…` stands for what a site knows about the account.
const relays = query.has("relay") ? query.getAll("relay") : undefined;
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

/** What the relays said about an account. The answer waits until they are asked. */
interface Asked {
    readonly answer: Promise<KeyttenProfile>;
    give(found: KeyttenProfile): void;
    isAsked: boolean;
    /** The relays are being asked, for as long as that is worth showing. */
    isLooking: boolean;
    found?: KeyttenProfile;
}
const asked = new Map<string, Asked>();

/** The page's language. index.html sets it first. */
const language = (): KeyttenLocale => (page.lang === "ja" ? "ja" : "en");
const text = () => TEXT[language()];
const wanted = () => JSON.stringify([settings, language()]);

function profileOf(pubkey: string): Asked {
    const known = asked.get(pubkey);
    if (known) return known;
    let give!: Asked["give"];
    const answer = new Promise<KeyttenProfile>((resolve) => { give = resolve; });
    const entry: Asked = { answer, give, isAsked: false, isLooking: false };
    asked.set(pubkey, entry);
    return entry;
}

/** Looks up the account that is logged in, once. Nothing waits for it but the name and picture. */
async function askProfile(pubkey: string): Promise<void> {
    const entry = profileOf(pubkey);
    if (entry.isAsked) return;
    entry.isAsked = entry.isLooking = true;
    waitForLookup(entry.answer, () => {
        entry.isLooking = false;
        render();
    });
    // The content is whatever its author wrote.
    entry.found = await loadProfile(givenProfile ? () => givenProfile : getProfile, pubkey, console);
    entry.give(entry.found);
    // Also when it comes after the limit.
    render();
}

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
    style.textContent = toCss(used);
    render();

    const mine = createKeytten({
        // Without a choice, the language of this page.
        locale: language(),
        ...toOptions(used),
        appName: text().title,
        storagePrefix: "keytten-demo:",
        // Only `askProfile` asks relays: the other accounts on this device wait until they log in.
        getProfile: (pubkey) => givenProfile ?? (used.profile === "relays" ? profileOf(pubkey).answer : null),
        // As without `onAccountCreated`, which the page has only for its own message and name.
        publishNewAccount: true,
        onAccountCreated: (pubkey) => {
            created = pubkey;
            // The relays were asked at the login, before a name could be published.
            asked.delete(pubkey);
            if (hasProfiles()) void askProfile(pubkey);
            render();
        },
        relays,
    });
    keytten = mine;
    const restored = await mine.restore();
    if (keytten !== mine) return;
    checking = false;
    unsubscribe = mine.session.subscribe(({ isAuthenticated, pubkey }) => {
        // Any login or logout ends the wait for an unlock.
        locked = false;
        if (isAuthenticated && hasProfiles()) void askProfile(pubkey);
        render();
    });
    locked = restored.status === "locked";
    render();
    if (restored.status === "failed") result.textContent = text().notRestored(restored.error);
    document.body.dataset.ready = restored.status;
}

const asksRelays = () => used.profile === "relays" && !givenProfile;
const hasProfiles = () => used.profile === "relays" || givenProfile !== null;

/** Shows the session, or that the last one is being looked for. */
function render(): void {
    document.title = text().title;
    for (const button of document.querySelectorAll<HTMLElement>("[data-language]")) {
        button.setAttribute("aria-pressed", String(button.dataset.language === language()));
    }
    renderCode();
    renderBar();
    element("asks").hidden = !asksRelays();
    page.toggleAttribute("data-locked", locked);
    const account = element("account");
    if (checking) {
        // Not the way in before it is known whether anyone is logged in.
        account.hidden = element("open").hidden = true;
        status.textContent = text().checking;
        return;
    }

    const { isAuthenticated, pubkey, type } = keytten.session.value;
    // One account button at a time: the page's own, or keytten's in the corner.
    account.hidden = !isAuthenticated || used.button !== "none";
    if (isAuthenticated) {
        const npub = document.createElement("code");
        npub.textContent = npubEncode(pubkey);
        const profile = hasProfiles() ? profileOf(pubkey) : undefined;
        const found = profile?.found;
        const loading = !found && profile?.isLooking === true;
        showAccount(found ?? {}, loading);
        status.replaceChildren(text().signedIn(text().methods[type as KeyttenMethod]), npub);
        // The button in the corner has no room for the name.
        if (account.hidden && (found?.name || loading)) {
            const name = document.createElement("strong");
            name.dir = "auto";
            // Keeps the line, so nothing moves when the name comes.
            name.classList.toggle("loading", loading);
            name.textContent = found?.name ?? "";
            npub.before(name);
        }
        if (asksRelays() && found && !found.name && !found.picture) {
            const note = document.createElement("small");
            note.textContent = text().noProfile;
            npub.before(note);
        }
    } else {
        showAccount({}, false);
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

/** What the page's own account button shows. */
function showAccount({ name, picture }: KeyttenProfile, loading: boolean): void {
    element("account").classList.toggle("loading", loading);
    element("account-name").textContent = name || text().account;
    element("account").setAttribute("aria-label", name ? text().accountOf(name) : text().account);
    if (picture && accountPicture.getAttribute("src") === picture) return;
    accountPicture.hidden = !picture;
    if (picture) accountPicture.src = picture;
    else accountPicture.removeAttribute("src");
}

function renderCode(): void {
    const isNpm = new FormData(ways).get("way") === "npm";
    const css = toCss(settings);
    element("npm-install").hidden = !isNpm;
    element("install-code").textContent = installCode(settings);
    element("code-kind").textContent = isNpm ? "JavaScript" : "HTML";
    element("code").textContent = (isNpm ? npmCode : scriptCode)(settings, language());
    element("css").hidden = css === "";
    element("css-code").textContent = css;
    element("no-profile").hidden = isNpm || settings.profile === "none";
    element("copied").textContent = "";
}

/** Nothing changes until the button is pressed: it ends the login with a key that is not saved. */
function renderBar(): void {
    element("bar").hidden = applied === wanted();
    element("unapplied-key").hidden = keytten?.session.value.type !== "nsec";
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
    // The button that had the focus is hidden now.
    form.focus({ preventScroll: true });
    element("applied").textContent = text().applied;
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
    element(element("account").hidden ? "sign" : "account").focus();
    return outcome.pubkey === created ? text().created : text().loggedIn;
});

onPress("account", async (mine) => {
    await mine.openAccount();
    // A logout hides the button that had the focus.
    if (keytten === mine && element("account").hidden) element("open").focus();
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

form.addEventListener("change", () => {
    settings = readSettings(new URLSearchParams([...new FormData(form)] as [string, string][]));
    // At least one method: taking the last one away chooses all of them.
    fillForm();
    writeAddress();
    renderCode();
    renderBar();
    element("applied").textContent = "";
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
        result.textContent = "";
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

// The person shows in place of a picture that does not load.
accountPicture.addEventListener("error", () => { accountPicture.hidden = true; });

fillForm();
start().catch((error: unknown) => {
    checking = false;
    element("open").hidden = false;
    status.textContent = "";
    result.textContent = reason(error);
});
