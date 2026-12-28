import { afterEach, describe, expect, it } from "vitest";
import {
    configureAppRuntimeEnvironment,
    getAppRuntimeEnvironment,
} from "../../lib/appRuntimeEnvironment";
import { resolveAppAssetUrl, resolveAppPageUrl } from "../../lib/appAssetUrl";

const previousEnvironment = getAppRuntimeEnvironment();

afterEach(() => {
    configureAppRuntimeEnvironment(previousEnvironment);
});

describe("resolveAppAssetUrl", () => {
    it("uses the active runtime asset base", () => {
        configureAppRuntimeEnvironment({
            assetBase: new URL("https://component.example/assets/"),
        });

        expect(resolveAppAssetUrl("ehagaki_icon.svg")).toBe(
            "https://component.example/assets/ehagaki_icon.svg",
        );
    });
});

describe("resolveAppPageUrl", () => {
    it.each(["standalone", "iframe"] as const)("%s opens this deployment of the app", (runtimeKind) => {
        configureAppRuntimeEnvironment({ runtimeKind, assetBase: new URL("https://app.example/ehagaki/") });

        expect(resolveAppPageUrl()).toBe("https://app.example/ehagaki/");
    });

    it("web-component opens the public app, not the host page or the delivery base", () => {
        configureAppRuntimeEnvironment({
            runtimeKind: "web-component",
            assetBase: new URL("https://cdn.example/ehagaki/web-component/"),
        });

        expect(resolveAppPageUrl()).toBe("https://lokuyow.github.io/ehagaki/");
    });
});
