import { getAppRuntimeEnvironment } from "./appRuntimeEnvironment";

/** The public eHagaki app. */
export const OFFICIAL_EHAGAKI_URL = "https://lokuyow.github.io/ehagaki/";

/**
 * The page that opens the app itself, for links handed to other people.
 * A Web Component runs on its host's page, so its links open the public app.
 */
export function resolveAppPageUrl(): string {
    const { runtimeKind, assetBase } = getAppRuntimeEnvironment();
    return runtimeKind === "web-component" || !assetBase
        ? OFFICIAL_EHAGAKI_URL
        : assetBase.href;
}

/** Resolves a small app-owned static asset from the active runtime delivery base. */
export function resolveAppAssetUrl(path: string): string {
    const assetBase = getAppRuntimeEnvironment().assetBase;
    return assetBase ? new URL(path, assetBase).href : `./${path}`;
}
