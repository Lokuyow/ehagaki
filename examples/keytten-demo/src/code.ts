import type { KeyttenLocale } from "keytten";
import { version } from "keytten/package.json";
import { toOptions, type Settings } from "./settings";

// The code to copy, for the chosen settings.

const COMMENTS = {
    ja: {
        restore: "前回のログインを戻す。画面は出さない",
        session: "ログインとログアウトのたびに呼ばれる",
        login: "loginButton は、サイトのログインボタン",
        sign: "署名する。リレーへ送るのはサイトの側",
        profile: "myProfiles は、サイトが持っているプロフィール",
    },
    en: {
        restore: "Brings back the last login. Shows nothing",
        session: "Called at each login and logout",
        login: "loginButton is your site's own button",
        sign: "Signs an event. Your site sends it to relays",
        profile: "myProfiles stands for the profiles your site has",
    },
} as const satisfies Record<KeyttenLocale, Record<string, string>>;

const literal = (value: unknown) => (Array.isArray(value) ? `[${value.map((item) => JSON.stringify(item)).join(", ")}]` : JSON.stringify(value));

export function npmCode(settings: Settings, language: KeyttenLocale): string {
    const comments = COMMENTS[language];
    const profile = settings.flags.includes("profile")
        ? `
  // ${comments.profile}
  getProfile: async (pubkey) => {
    const profile = await myProfiles.get(pubkey);
    return profile && { name: profile.name, picture: profile.picture };
  },`
        : "";
    const options = Object.entries(toOptions(settings)).map(([name, value]) => `\n  ${name}: ${literal(value)},`).join("");
    return `import { createKeytten } from "keytten";

const keytten = createKeytten({
  appName: "My Client",${options}${profile}
});

// ${comments.restore}
await keytten.restore();

// ${comments.session}
keytten.session.subscribe((session) => {
  console.log(session.isAuthenticated, session.pubkey);
});

// ${comments.login}
loginButton.onclick = () => keytten.open();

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
