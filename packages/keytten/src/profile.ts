import type { LoginLogger } from "keytten-core/logger";

/** What the page knows about an account, for the account screen. */
export interface KeyttenProfile {
    name?: string;
    /** An `https:` address, or a `data:image/` or `blob:` one. */
    picture?: string;
}

/** Looks an account up; nothing found is `null` or `undefined`. */
export type GetKeyttenProfile = (
    pubkey: string,
) => Promise<KeyttenProfile | null | undefined> | KeyttenProfile | null | undefined;

/** A profile's picture comes from whoever wrote the profile, so only plain image sources pass. */
function safePicture(value: unknown): string | undefined {
    if (typeof value !== "string") return undefined;
    try {
        const { protocol, href } = new URL(value);
        return protocol === "https:" || protocol === "blob:" || /^data:image\//i.test(href) ? href : undefined;
    } catch {
        return undefined;
    }
}

/** Asks the page for the profile. A failure is logged and gives an empty one, which shows the npub. */
export async function loadProfile(
    getProfile: GetKeyttenProfile | undefined,
    pubkey: string,
    logger: Pick<LoginLogger, "error">,
): Promise<KeyttenProfile> {
    try {
        const found = await getProfile?.(pubkey);
        return {
            name: typeof found?.name === "string" ? found.name.trim() || undefined : undefined,
            picture: safePicture(found?.picture),
        };
    } catch (error) {
        logger.error("getProfile failed", error);
        return {};
    }
}
