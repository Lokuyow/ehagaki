import type { KeyttenLocale } from "keytten";
import { version } from "keytten/package.json";
import profileSource from "./profile.ts?raw";
import { toOptions, type Settings } from "./settings";

// The code to copy, for the chosen settings.

const COMMENTS = {
    ja: {
        profile: "名前と画像を取りに行くリレー",
        restore: "前回のログインを戻す。画面は出さない",
        login: '<button id="login"> に「ログイン」を、ログイン中はアイコンと名前を出す',
        loginOnly: '<button id="login"> に「ログイン」を、ログイン中は「アカウント」を出す',
        logIn: "ログイン",
        account: "アカウント",
        sign: "署名する。リレーへ送るのはサイトの側",
    },
    en: {
        profile: "Where names and pictures come from",
        restore: "Brings back the last login. Shows nothing",
        login: '<button id="login"> says "Log in", then shows the picture and name',
        loginOnly: '<button id="login"> says "Log in", then "Account"',
        logIn: "Log in",
        account: "Account",
        sign: "Signs an event. Your site sends it to relays",
    },
} as const satisfies Record<KeyttenLocale, Record<string, string>>;

/** profile.ts as JavaScript, without its own comment: the import, and the rest. */
const [profileImport, profileCode] = (() => {
    const source = profileSource.replaceAll("\r", "");
    const [first, ...rest] = source.slice(source.indexOf("\nimport ") + 1).split("\n");
    return [first, rest.join("\n").replace("export ", "").replace("pubkey: string", "pubkey").trim()];
})();

const literal = (value: unknown) => (Array.isArray(value) ? `[${value.map((item) => JSON.stringify(item)).join(", ")}]` : JSON.stringify(value));

/** What the npm code imports. */
export const installCode = ({ profile }: Settings) => `npm install keytten${profile === "relays" ? " nostr-tools" : ""}`;

export function npmCode(settings: Settings, language: KeyttenLocale): string {
    const comments = COMMENTS[language];
    const hasProfile = settings.profile === "relays";
    const options = Object.entries(toOptions(settings)).map(([name, value]) => `\n  ${name}: ${literal(value)},`).join("");
    return `import { createKeytten } from "keytten";
${hasProfile ? `${profileImport}\n\n// ${comments.profile}\n${profileCode}\n` : ""}
const keytten = createKeytten({
  appName: "My Client",${options}${hasProfile ? "\n  getProfile," : ""}
});

// ${comments.restore}
await keytten.restore();

// ${hasProfile ? comments.login : comments.loginOnly}
const button = document.getElementById("login");
button.onclick = () => keytten.openAccount();
keytten.session.subscribe(${hasProfile ? "async ({ isAuthenticated, pubkey })" : "({ isAuthenticated })"} => {
  button.textContent = isAuthenticated ? "${comments.account}" : "${comments.logIn}";${hasProfile ? `
  const profile = isAuthenticated && await getProfile(pubkey);
  if (!profile || keytten.session.value.pubkey !== pubkey) return;
  const icon = new Image(32, 32);
  icon.style = "border-radius: 50%; object-fit: cover; vertical-align: middle";
  icon.onerror = () => icon.remove();
  icon.src = profile.picture ?? "";
  button.replaceChildren(icon, " ", profile.name || "${comments.account}");` : ""}
});

// ${comments.sign}
const sign = (content) => keytten.signEvent({
  kind: 1,
  content,
  tags: [],
  created_at: Math.floor(Date.now() / 1000),
});`;
}

/** `data-window-nostr` for `windowNostr`. */
const attributeName = (option: string) => `data-${option.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;

export function scriptCode(settings: Settings, language: KeyttenLocale): string {
    const attributes = Object.entries(toOptions(settings)).map(([name, value]) => (
        value === true ? `\n  ${attributeName(name)}` : `\n  ${attributeName(name)}="${String(value)}"`
    )).join("");
    return `<script src="https://cdn.jsdelivr.net/npm/keytten@${version}/keytten.min.js"
  data-app-name="My Client"${attributes}></script>

<button id="login" type="button">${language === "ja" ? "ログイン" : "Log in"}</button>

<script>
  document.getElementById("login").onclick = () => window.keytten.open();
</script>`;
}
