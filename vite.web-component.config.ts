import { verifyRxNostrPatch } from "./scripts/verifyRxNostrPatch.mjs";
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { getWebComponentIconVariableName } from "./src/web-component/iconAssets.ts";
import {
    createFullSelfPublishGraphGate,
    createHostOwnedLiteGraphGate,
} from "./scripts/hostOwnedLiteGraphGate.mjs";
import { resolve } from "node:path";
import { APP_BROWSER_TARGETS } from "./scripts/browserTargets.ts";

const iconUrlPattern = /url\((["'])\/icons\/([^"'()]+)\1\)/g;

function resolveWebComponentIconUrls() {
    return {
        name: "ehagaki-web-component-icon-urls",
        enforce: "pre" as const,
        transform(source: string, id: string) {
            if (!id.endsWith(".svelte") || !source.includes("/icons/")) {
                return null;
            }
            return {
                code: source.replace(
                    iconUrlPattern,
                    (_match, _quote, iconPath: string) =>
                        `var(${getWebComponentIconVariableName(iconPath)})`,
                ),
                map: null,
            };
        },
    };
}

function resolveHostOwnedLiteFullOnlyImports() {
    const root = process.cwd();
    const fullOnlyStub = resolve(root, "src/host-owned-composer-lite/fullOnlyRuntimeStub.ts");
    const normalUploadStub = resolve(root, "src/host-owned-composer-lite/normalUploadLiteStub.ts");
    const fullOnlyImports = new Set([
        "../lib/postManager",
        "../lib/postReactionService",
        "../lib/pollPublishService",
        "../lib/reactionMediaController",
        "../lib/appNip46Service",
        "../lib/parentClientAuthService",
        "../lib/postHistoryMediaPersistence",
        "../lib/storage/postHistoryRepository",
        "../lib/replyQuoteService",
    ]);
    return {
        name: "ehagaki-host-owned-lite-full-only-imports",
        enforce: "pre" as const,
        resolveId(source: string, importer?: string) {
            if (source.endsWith('/reactionValue') || source.endsWith('/reactionInput')
                || source.includes('/reactionComposerStore.svelte')) {
                return resolve(root, 'src/host-owned-composer-lite/reactionRuntimeLite.ts');
            }
            if (source.endsWith("/customEmoji") || source === "../customEmoji") {
                return resolve(root, "src/host-owned-composer-lite/customEmojiLite.ts");
            }
            if (source.includes("customEmojiStore.svelte")) {
                return resolve(root, "src/host-owned-composer-lite/customEmojiStoreLite.ts");
            }
            if (!importer?.endsWith("src/components/PostComponent.svelte")) return null;
            if (fullOnlyImports.has(source)) return fullOnlyStub;
            if (source === "../lib/normalUploadHelper") return normalUploadStub;
            return null;
        },
    };
}

/**
 * PostComponent statically imports the Host-owned output/upload modules for
 * the Lite build. Full compiles those branches out, so resolve the imports to
 * a stub that keeps the Host-owned modules out of the Full module graph.
 */
function resolveFullHostOwnedImports() {
    const fullHostOwnedStub = resolve(process.cwd(), "src/web-component/fullHostOwnedRuntimeStub.ts");
    const hostOwnedImports = new Set([
        "../lib/hostOwnedComposer",
        "../lib/hostOwnedUpload",
    ]);
    return {
        name: "ehagaki-full-host-owned-imports",
        enforce: "pre" as const,
        resolveId(source: string, importer?: string) {
            if (!importer?.endsWith("src/components/PostComponent.svelte")) return null;
            return hostOwnedImports.has(source) ? fullHostOwnedStub : null;
        },
    };
}

/**
 * Standalone Web Component distribution. It intentionally excludes the PWA
 * plugin, manifest, service worker registration, share target, and fixed
 * iframe bridge used by the regular application build.
 */
verifyRxNostrPatch();

export default defineConfig(({ mode }) => {
    const isHostOwnedLite = mode === "host-owned-lite";
    const isWatchBuild = mode === "web-component-watch";
    const distributionDirectory = isHostOwnedLite
        ? "dist-web-component/host-owned"
        : "dist-web-component";

    return {
    base: "./",
    define: {
        __EHAGAKI_COMPOSER_LITE__: isHostOwnedLite ? "true" : "false",
    },
    // Do not copy the PWA's public service worker or iframe sample. The small
    // set of runtime assets used by the component is copied explicitly below.
    publicDir: false,
    optimizeDeps: {
        exclude: ["@jsquash/webp"],
    },
    worker: { format: "es" },
    assetsInclude: ["**/*.wasm"],
    plugins: [
        resolveWebComponentIconUrls(),
        isHostOwnedLite ? resolveHostOwnedLiteFullOnlyImports() : resolveFullHostOwnedImports(),
        // The public custom element is implemented by web-component/element.ts
        // and mounts ordinary Svelte components. Inject their styles into that
        // element's ShadowRoot without generating unused custom element wrappers.
        svelte({ emitCss: false }),
        isHostOwnedLite
            ? createHostOwnedLiteGraphGate(process.cwd())
            : createFullSelfPublishGraphGate(process.cwd()),
        viteStaticCopy({
            targets: [
                {
                    src: "public/icons/**/*",
                    dest: "icons",
                    rename: { stripBase: true },
                },
                {
                    src: "public/ehagaki_icon.svg",
                    dest: ".",
                    rename: { stripBase: true },
                },
            ],
        }),
    ],
    build: {
        target: APP_BROWSER_TARGETS,
        cssTarget: APP_BROWSER_TARGETS,
        // app.css is adapted for Shadow DOM and switches color-scheme at runtime.
        cssMinify: "esbuild",
        outDir: distributionDirectory,
        // The Lite directory is nested under the full distribution output.
        // It must not erase the full files built immediately before it.
        emptyOutDir: !isHostOwnedLite && !isWatchBuild,
        cssCodeSplit: false,
        lib: {
            entry: isHostOwnedLite
                ? "src/web-component/host-owned-entry.ts"
                : "src/web-component/entry.ts",
            formats: ["es"],
            fileName: "ehagaki-composer",
        },
        rolldownOptions: {
            experimental: {
                // The default `// <module id>` comments embed absolute build
                // paths in the published files. Legal comments are kept.
                attachDebugInfo: "none",
            },
            output: {
                entryFileNames: "ehagaki-composer.js",
                chunkFileNames: "assets/[name]-[hash].js",
                assetFileNames: "assets/[name]-[hash][extname]",
            },
        },
    },
};
});
