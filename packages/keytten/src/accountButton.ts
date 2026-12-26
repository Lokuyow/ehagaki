export type KeyttenButtonPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left";

/** Where the account button goes, and what it shows. */
export interface KeyttenAccountButton {
    /** The corner of the page. Default: `"bottom-right"`. */
    position?: KeyttenButtonPosition;
    /**
     * Puts the button at the end of this element, in place of a corner. With a
     * CSS selector it goes to the first match, also when the page makes the
     * element later or makes it again. While there is none, it is not shown.
     */
    target?: string | Element;
    /** Also shows the account's name, or its npub without one. Default: false. */
    showName?: boolean;
}

/** The checked option. One of `position` and `target` is null. */
export interface AccountButtonPlace {
    position: KeyttenButtonPosition | null;
    target: string | Element | null;
    showName: boolean;
}

const POSITIONS: readonly KeyttenButtonPosition[] = ["bottom-right", "bottom-left", "top-right", "top-left"];

function isSelector(value: string): boolean {
    try {
        document.createDocumentFragment().querySelector(value);
        return true;
    } catch {
        return false;
    }
}

/** Reads the option; null when there is no button. Throws a `TypeError` for what cannot be used. */
export function readAccountButton(
    option: boolean | KeyttenButtonPosition | KeyttenAccountButton | undefined,
): AccountButtonPlace | null {
    if (!option) return null;
    const { position, target, showName = false } = typeof option === "object" ? option
        : { position: option === true ? undefined : option };
    if (position !== undefined && !POSITIONS.includes(position)) {
        throw new TypeError(`accountButton must be true, false or one of ${POSITIONS.join(", ")}`);
    }
    if (typeof showName !== "boolean") throw new TypeError("accountButton.showName must be true or false");
    if (target === undefined) return { position: position ?? "bottom-right", target: null, showName };
    if (position !== undefined) throw new TypeError("accountButton takes a position or a target, not both");
    // `null` is what looking for a missing element gives. By nodeType, as `instanceof` misses other windows' elements.
    if (typeof target === "string" ? !isSelector(target) : target?.nodeType !== 1) {
        throw new TypeError("accountButton.target must be a CSS selector or an element");
    }
    return { position: null, target, showName };
}
