/**
 * Side-effect-free Zap capability checks shared by the post action bar and the Zap services.
 * Keep this module free of stores, signers and network code: action bars import it on every card.
 */

/** Kinds a Zap button is offered for: profiles, text notes, channels, public chat messages, NIP-88 polls and NIP-22 comments. */
export const ZAP_TARGET_KINDS = [0, 1, 40, 42, 1068, 1111] as const;

/** A Zap to a profile (kind 0) goes to the person: NIP-57 leaves out the `e` tag. */
export function isProfileZapTargetKind(kind: number): boolean {
    return kind === 0;
}

export function isZapTargetKind(kind: number): boolean {
    return (ZAP_TARGET_KINDS as readonly number[]).includes(kind);
}

export interface LightningAddress {
    type: "lud16" | "lud06";
    value: string;
}

/** Reads lud16 (preferred) or lud06 from raw kind 0 content. */
export function extractLightningAddress(metadataRaw: string | null | undefined): LightningAddress | null {
    if (typeof metadataRaw !== "string" || !metadataRaw) return null;
    let metadata: unknown;
    try {
        metadata = JSON.parse(metadataRaw);
    } catch {
        return null;
    }
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return null;
    const { lud16, lud06 } = metadata as { lud16?: unknown; lud06?: unknown };
    if (typeof lud16 === "string" && lud16.trim()) return { type: "lud16", value: lud16.trim() };
    if (typeof lud06 === "string" && lud06.trim()) return { type: "lud06", value: lud06.trim() };
    return null;
}
