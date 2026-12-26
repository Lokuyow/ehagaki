import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import manifest from "../package.json";

/** The package must work outside eHagaki, so it never imports the app's `src/`. */
const SOURCE_ROOT = resolve(import.meta.dirname, "../src");
const DEPENDENCIES = [...Object.keys(manifest.dependencies), ...Object.keys(manifest.devDependencies)];
const FILES = readdirSync(SOURCE_ROOT, { recursive: true, encoding: "utf8" }).filter((file) => /\.(?:ts|svelte)$/.test(file));

function importSpecifiers(file: string, source: string): string[] {
    const scripts = file.endsWith(".svelte")
        ? [...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1])
        : [source];
    return scripts.flatMap((script) => ts.preProcessFile(script, true, true).importedFiles.map(({ fileName }) => fileName));
}

function isAllowed(file: string, specifier: string): boolean {
    // Vite takes only the names imported from it, such as the version.
    if (specifier.startsWith(".") && join(SOURCE_ROOT, file, "..", specifier) === resolve(SOURCE_ROOT, "../package.json")) return true;
    if (specifier.startsWith(".")) return !relative(SOURCE_ROOT, join(SOURCE_ROOT, file, "..", specifier)).startsWith("..");
    return DEPENDENCIES.some((name) => specifier === name || specifier.startsWith(`${name}/`));
}

describe("keytten package boundary", () => {
    it.each(FILES)("%s imports only package files and declared dependencies", (file) => {
        for (const specifier of importSpecifiers(file, readFileSync(join(SOURCE_ROOT, file), "utf8"))) {
            expect(isAllowed(file, specifier), `${file} -> ${specifier}`).toBe(true);
        }
    });

    // Styles in the page's <head> do not reach the shadow root.
    it.each(FILES.filter((file) => file.endsWith(".svelte")))("%s puts its styles in the shadow root", (file) => {
        expect(readFileSync(join(SOURCE_ROOT, file), "utf8")).toContain('<svelte:options css="injected" />');
    });

    it("sees imports in components and rejects the app's source", () => {
        const source = '<script lang="ts" module>\nimport "a";\n</script>\n<script lang="ts">\nimport b from "../b";\n</script>';
        expect(importSpecifiers("x.svelte", source)).toEqual(["a", "../b"]);
        expect(isAllowed("ui/x.svelte", "../b")).toBe(true);
        expect(isAllowed("ui/x.svelte", "../../package.json")).toBe(true);
        expect(isAllowed("ui/x.svelte", "../../../keytten-core/package.json")).toBe(false);
        expect(isAllowed("ui/x.svelte", "../../../../src/lib/authService")).toBe(false);
        expect(isAllowed("ui/x.svelte", "bits-ui")).toBe(false);
    });
});
