import type { KeyttenLocale } from "keytten";
import { version } from "keytten/package.json";
import { toOptions, type Settings } from "./settings";

// The code to copy, for the chosen settings.

const COMMENTS = {
    ja: {
        logIn: "ログイン",
        restore: "前回のログインを戻す。ダイアログは出さない",
        button: "ログインすると、keytten のボタンが代わりに出る",
        locked: "保存した秘密鍵がロック中のときも",
        sign: "署名する。リレーへ送るのはサイトの側",
    },
    en: {
        logIn: "Log in",
        restore: "Brings back the last login. Shows nothing",
        button: "After a login, keytten's button takes over",
        locked: "Also while the saved secret key is locked",
        sign: "Signs an event. Your site sends it to relays",
    },
} as const satisfies Record<KeyttenLocale, Record<string, string>>;

function literal(value: unknown): string {
    if (Array.isArray(value)) return `[${value.map(literal).join(", ")}]`;
    if (typeof value !== "object" || value === null) return JSON.stringify(value);
    return `{ ${Object.entries(value).map(([name, item]) => `${name}: ${literal(item)}`).join(", ")} }`;
}

/** The way in, in the element that keytten's button goes to, if it goes into the page. */
export function htmlCode({ button }: Settings, language: KeyttenLocale): string {
    const logIn = `<button id="login" type="button" hidden>${COMMENTS[language].logIn}</button>`;
    return button === "page" ? `<div id="account">\n  ${logIn}\n</div>` : logIn;
}

/** Shows the way in only while nobody is logged in. */
const buttonCode = (language: KeyttenLocale) => `// ${COMMENTS[language].restore}
const { status } = await keytten.restore();

// ${COMMENTS[language].button}
const login = document.getElementById("login");
login.onclick = () => keytten.open();
keytten.session.subscribe(({ isAuthenticated }) => {
  login.hidden = isAuthenticated;
});
// ${COMMENTS[language].locked}
if (status === "locked") login.hidden = true;`;

export function npmCode(settings: Settings, language: KeyttenLocale): string {
    const options = Object.entries(toOptions(settings)).map(([name, value]) => `\n  ${name}: ${literal(value)},`).join("");
    return `import { createKeytten } from "keytten";

const keytten = createKeytten({
  appName: "My Client",${options}
});

${buttonCode(language)}

// ${COMMENTS[language].sign}
const sign = (content) => keytten.signEvent({
  kind: 1,
  content,
  tags: [],
  created_at: Math.floor(Date.now() / 1000),
});`;
}

/** `data-window-nostr` for `windowNostr`. */
const attributeName = (option: string) => `data-${option.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;

/** One attribute, or one for each part of an option that has parts, such as `data-account-button-target`. */
function attributes(name: string, value: unknown): string {
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        // The corner is the value of `data-account-button` itself.
        return Object.entries(value).map(([part, item]) => attributes(part === "position" ? name : name + part[0].toUpperCase() + part.slice(1), item)).join("");
    }
    return `\n  ${attributeName(name)}${value === true ? "" : `="${String(value)}"`}`;
}

export function scriptCode(settings: Settings, language: KeyttenLocale): string {
    const options = Object.entries(toOptions(settings)).map(([name, value]) => attributes(name, value)).join("");
    return `<script src="https://cdn.jsdelivr.net/npm/keytten@${version}/keytten.min.js"
  data-app-name="My Client"${options}></script>

${htmlCode(settings, language)}

<script type="module">
  const { keytten } = window;

${buttonCode(language).replace(/^(?=.)/gm, "  ")}
</script>`;
}
