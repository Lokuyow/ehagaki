import { createSubscriber } from "svelte/reactivity";
import { getMessages, type KeyttenLocale, type Messages } from "../i18n";
import type { Live } from "../live";

/** What a screen needs for its texts. */
interface Texts {
    readonly locale: KeyttenLocale;
    readonly messages: Messages;
}

/** The props of a screen without its texts, which `withTexts` adds. */
export type WithoutTexts<Props extends Texts> = Omit<Props, keyof Texts>;

/** Adds the texts, which follow the language while the screen is shown. Nothing else on it changes. */
export function withTexts<Props extends object>(locale: Live<KeyttenLocale>, props: Props): Props & Texts {
    const follow = createSubscriber((update) => locale.subscribe(update));
    return {
        ...props,
        get locale() {
            follow();
            return locale.value;
        },
        get messages() {
            follow();
            return getMessages(locale.value);
        },
    };
}
