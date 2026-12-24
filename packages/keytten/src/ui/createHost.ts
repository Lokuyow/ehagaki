import type { KeyttenTheme } from "../createKeytten";
import { THEME_CSS } from "./theme";

/** An element of ours at the end of the page, with a shadow root the page's styles do not reach. */
export function createHost(theme: KeyttenTheme): { host: HTMLElement; root: ShadowRoot } {
    const host = document.createElement("div");
    host.dataset.keytten = "";
    host.dataset.theme = theme;
    // The page's inherited styles stop here; its `--keytten-*` properties still pass.
    host.style.setProperty("all", "initial");
    // Outside the shadow root a key looks typed into a plain element, so the
    // page's shortcuts would act on every letter of a key or password.
    for (const name of ["keydown", "keypress", "keyup"]) {
        host.addEventListener(name, (event) => event.stopPropagation());
    }
    const root = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = THEME_CSS;
    root.append(style);
    document.body.append(host);
    return { host, root };
}
