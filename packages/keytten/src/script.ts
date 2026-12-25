/*
 * The entry of `keytten.min.js`, for a page without a bundler. The script tag's
 * `data-*` attributes are the options, and the result is `window.keytten`.
 */
import { createKeytten, type Keytten } from "./createKeytten";
import { readScriptOptions } from "./scriptOptions";

const page = window as Window & { keytten?: Keytten };
const script = document.currentScript;
if (!script) throw new Error("keytten.min.js must be loaded by a <script> tag without type=\"module\"");
// A second tag must not replace the login that the page already uses. An
// element with id="keytten" is at `window.keytten` too, and may be replaced.
if (typeof page.keytten?.open !== "function") {
    page.keytten = createKeytten(readScriptOptions(script.dataset, document.title.trim() || location.hostname));
    page.keytten.restore().catch((error: unknown) => {
        console.error("keytten could not restore the last login", error);
    });
}
