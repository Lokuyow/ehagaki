import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import manifest from "../package.json";

/**
 * The package must work outside eHagaki: its source may import only its own
 * files and its peer dependencies, never the app's `src/`, Svelte, Dexie or
 * i18n.
 */
const PACKAGE_ROOT = resolve(import.meta.dirname, "..");
const SOURCE_ROOT = join(PACKAGE_ROOT, "src");
const PEERS = Object.keys(manifest.peerDependencies ?? {});

function listFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? listFiles(path) : [path];
    });
}

/** Every module the file loads: static, side-effect, re-export and dynamic imports. */
function importSpecifiers(source: string): string[] {
    const { importedFiles } = ts.preProcessFile(source, true, true);
    return importedFiles.map((file) => file.fileName);
}

/** Static imports and re-exports, type-only ones included; `import()` is left out. */
function staticImportSpecifiers(source: string): string[] {
    const file = ts.createSourceFile("source.ts", source, ts.ScriptTarget.Latest);
    const specifiers: string[] = [];
    for (const statement of file.statements) {
        if (
            (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement))
            && statement.moduleSpecifier
            && ts.isStringLiteral(statement.moduleSpecifier)
        ) {
            specifiers.push(statement.moduleSpecifier.text);
        }
    }
    return specifiers;
}

/** The source without comments, so prose in JSDoc does not count as code. */
function code(source: string): string {
    const printer = ts.createPrinter({ removeComments: true });
    return printer.printFile(ts.createSourceFile("source.ts", source, ts.ScriptTarget.Latest));
}

const ALL_FILES = listFiles(SOURCE_ROOT);
const FILES = ALL_FILES.filter((path) => path.endsWith(".ts"));

describe("nostr-login-core package boundary", () => {
    it("has only TypeScript source files", () => {
        expect(FILES.length).toBeGreaterThan(0);
        expect(ALL_FILES.filter((path) => !path.endsWith(".ts") || path.endsWith(".svelte.ts"))).toEqual([]);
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

    // An optional peer is installed only by clients that use its method, so
    // only that method's module may load it, and the session layer and the
    // other modules keep working without it.
    it("loads each optional peer only from the module of its method", () => {
        const optional = Object.entries(manifest.peerDependenciesMeta ?? {})
            .filter(([, meta]) => (meta as { optional?: boolean }).optional)
            .map(([name]) => name);
        expect(optional.sort()).toEqual(["nip07-awaiter", "nosskey-iframe", "rx-nostr"]);
        const allowed: Record<string, string[]> = {
            "nip07-awaiter": ["nip07AuthService.ts"],
            "nosskey-iframe": ["nosskey/nosskeyService.ts"],
            "rx-nostr": ["nip42.ts"],
        };
        for (const path of FILES) {
            const file = relative(SOURCE_ROOT, path).replaceAll("\\", "/");
            for (const specifier of importSpecifiers(readFileSync(path, "utf8"))) {
                const peer = optional.find((name) => specifier === name || specifier.startsWith(`${name}/`));
                if (peer) expect(allowed[peer], `${file} -> ${specifier}`).toContain(file);
            }
        }
    });

    // Type-checking follows type imports too, and the package ships its
    // source, so a module that reaches an optional peer even by a type would
    // need the peer installed to build. Only dynamic imports are left out.
    it("reaches no optional peer from modules outside its method", () => {
        const methodModules = new Set(["nip07AuthService.ts", "nosskey/nosskeyService.ts", "nip42.ts"]);
        const optional = ["nip07-awaiter", "nosskey-iframe", "rx-nostr"];
        const byFile = new Map(FILES.map((path) => [relative(SOURCE_ROOT, path).replaceAll("\\", "/"), path]));
        const resolveLocal = (from: string, specifier: string): string => {
            const target = relative(SOURCE_ROOT, join(byFile.get(from)!, "..", specifier)).replaceAll("\\", "/");
            return target.endsWith(".ts") ? target : `${target}.ts`;
        };
        for (const start of byFile.keys()) {
            if (methodModules.has(start)) continue;
            const seen = new Set<string>([start]);
            const queue = [start];
            while (queue.length > 0) {
                const file = queue.shift()!;
                for (const specifier of staticImportSpecifiers(readFileSync(byFile.get(file)!, "utf8"))) {
                    if (!specifier.startsWith(".")) {
                        const peer = optional.find((name) => specifier === name || specifier.startsWith(`${name}/`));
                        expect(peer, `${start} reaches ${specifier} through ${file}`).toBeUndefined();
                        continue;
                    }
                    const target = resolveLocal(file, specifier);
                    expect(methodModules.has(target), `${start} reaches ${target} through ${file}`).toBe(false);
                    if (!seen.has(target) && byFile.has(target)) {
                        seen.add(target);
                        queue.push(target);
                    }
                }
            }
        }
    });

    it("needs no IP address library", () => {
        expect(PEERS).not.toContain("ipaddr.js");
    });

    it.each(FILES)("%s does not use Svelte runes or the browser window", (path) => {
        const source = code(readFileSync(path, "utf8"));
        expect(source).not.toMatch(/\$(?:state|derived|effect|props|bindable|inspect|host)\b/);
        expect(source).not.toMatch(/\bwindow\s*(?:\?\.|\.|\[)|\btypeof\s+window\b/);
    });
});

const TEST_ROOT = join(PACKAGE_ROOT, "test");
const TEST_FILES = listFiles(TEST_ROOT).filter((path) => path.endsWith(".ts"));

describe("nostr-login-core package tests", () => {
    it.each(TEST_FILES)("%s does not import files outside the package", (path) => {
        for (const specifier of importSpecifiers(readFileSync(path, "utf8"))) {
            if (!specifier.startsWith(".")) continue;
            const target = relative(PACKAGE_ROOT, join(path, "..", specifier)).replaceAll("\\", "/");
            expect(target.startsWith(".."), `${path} -> ${specifier}`).toBe(false);
        }
    });
});

describe("package boundary checks", () => {
    it("see side-effect, re-export, dynamic and commented imports", () => {
        const source = [
            'import "fake-indexeddb/auto";',
            "import {",
            "    // the user's key",
            "    a,",
            '} from "../../../src/stores/authStore.svelte";',
            'export { b } from "./b";',
            'const c = () => import("dexie");',
        ].join("\n");
        expect(importSpecifiers(source)).toEqual([
            "fake-indexeddb/auto",
            "../../../src/stores/authStore.svelte",
            "./b",
            "dexie",
        ]);
    });

    it("ignore window and runes in comments only", () => {
        expect(code("/** Reads window.nostr. */\nexport const a = 1;")).not.toMatch(/window/);
        expect(code("const x = $state.raw(1);")).toMatch(/\$state\b/);
    });
});
