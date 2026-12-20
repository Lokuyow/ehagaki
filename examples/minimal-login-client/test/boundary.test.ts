import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import manifest from "../../../packages/nostr-login-core/package.json";

/**
 * The example stands in for another Nostr client: its source may import only
 * the login package, the package's peer dependencies and its own files, never
 * eHagaki's `src/`.
 */
const CLIENT_ROOT = resolve(import.meta.dirname, "..");
const SOURCE_ROOT = join(CLIENT_ROOT, "src");
const PACKAGE = "@ehagaki/nostr-login-core";
const PEERS = Object.keys(manifest.peerDependencies ?? {});

function listFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? listFiles(path) : [path];
    });
}

/** Every module the file loads: static, side-effect, re-export and dynamic imports. */
function importSpecifiers(source: string): string[] {
    return ts.preProcessFile(source, true, true).importedFiles.map((file) => file.fileName);
}

function isAllowed(path: string, specifier: string): boolean {
    if (specifier.startsWith(".")) {
        const target = relative(SOURCE_ROOT, join(path, "..", specifier)).replaceAll("\\", "/");
        return !target.startsWith("..");
    }
    if (specifier.startsWith(`${PACKAGE}/`)) return true;
    return PEERS.some((peer) => specifier === peer || specifier.startsWith(`${peer}/`));
}

const FILES = listFiles(SOURCE_ROOT).filter((path) => path.endsWith(".ts"));

describe("minimal login client boundary", () => {
    it("has source files", () => {
        expect(FILES.length).toBeGreaterThan(0);
    });

    it.each(FILES)("%s imports only the login package, its peers and the client's own files", (path) => {
        for (const specifier of importSpecifiers(readFileSync(path, "utf8"))) {
            expect(isAllowed(path, specifier), `${path} -> ${specifier}`).toBe(true);
        }
    });

    it("loads only its own entry from the page", () => {
        const html = readFileSync(join(CLIENT_ROOT, "index.html"), "utf8");
        const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);
        expect(scripts).toEqual(["./src/main.ts"]);
    });

    it("rejects eHagaki's source, the package's internals by path and other packages", () => {
        const path = join(SOURCE_ROOT, "main.ts");
        expect(isAllowed(path, "../../../src/lib/authService")).toBe(false);
        expect(isAllowed(path, "../../../packages/nostr-login-core/src/keys")).toBe(false);
        expect(isAllowed(path, "svelte")).toBe(false);
        expect(isAllowed(path, "dexie")).toBe(false);
        expect(isAllowed(path, "./session")).toBe(true);
        expect(isAllowed(path, `${PACKAGE}/keys`)).toBe(true);
        expect(isAllowed(path, "nostr-tools/pool")).toBe(true);
    });

    it("sees side-effect, re-export and dynamic imports", () => {
        expect(importSpecifiers([
            'import "../../../src/App.svelte";',
            'export { a } from "./a";',
            'const b = () => import("dexie");',
        ].join("\n"))).toEqual(["../../../src/App.svelte", "./a", "dexie"]);
    });
});
