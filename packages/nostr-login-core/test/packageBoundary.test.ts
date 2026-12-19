import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../package.json";

/**
 * The package must work outside eHagaki: its source may import only its own
 * files and its peer dependencies, never the app's `src/`, Svelte, Dexie or
 * i18n.
 */
const PACKAGE_ROOT = "packages/nostr-login-core";
const SOURCE_ROOT = join(PACKAGE_ROOT, "src");
const PEERS = Object.keys(manifest.peerDependencies ?? {});

function listSourceFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? listSourceFiles(path) : /\.ts$/.test(name) ? [path] : [];
    });
}

function importSpecifiers(source: string): string[] {
    return [...source.matchAll(/(?:import|export)\s[^'"]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g)]
        .map((match) => match[1] ?? match[2]);
}

const FILES = listSourceFiles(SOURCE_ROOT);

describe("nostr-login-core package boundary", () => {
    it("has source files", () => {
        expect(FILES.length).toBeGreaterThan(0);
    });

    it.each(FILES)("%s imports only package files and peer dependencies", (path) => {
        for (const specifier of importSpecifiers(readFileSync(path, "utf8"))) {
            if (specifier.startsWith(".")) {
                const target = relative(SOURCE_ROOT, join(path, "..", specifier)).replaceAll("\\", "/");
                expect(target.startsWith(".."), `${path} -> ${specifier}`).toBe(false);
                continue;
            }
            const isPeer = PEERS.some((peer) => specifier === peer || specifier.startsWith(`${peer}/`));
            expect(isPeer, `${path} -> ${specifier}`).toBe(true);
        }
    });

    it.each(FILES)("%s does not touch Svelte runes or the browser window", (path) => {
        const source = readFileSync(path, "utf8");
        expect(source).not.toMatch(/\$(?:state|derived|effect)\s*[(<]/);
        expect(source).not.toMatch(/\bwindow\./);
    });
});
