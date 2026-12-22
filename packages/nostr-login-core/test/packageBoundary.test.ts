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

/** The source without comments, so prose in JSDoc does not count as code. */
function code(source: string): string {
    const printer = ts.createPrinter({ removeComments: true });
    return printer.printFile(ts.createSourceFile("source.ts", source, ts.ScriptTarget.Latest));
}

/** Kana, kanji, CJK punctuation and full- and half-width forms. */
const JAPANESE_TEXT = /[\u3000-\u30ff\u3400-\u9fff\uff01-\uff9f]/u;

/**
 * The source text of every token, without comments. Unlike `code`, string
 * literals keep the characters as written (the printer escapes non-ASCII).
 */
function tokenTexts(source: string): string[] {
    const file = ts.createSourceFile("source.ts", source, ts.ScriptTarget.Latest, true);
    const texts: string[] = [];
    const visit = (node: ts.Node): void => {
        // JSDoc comments are nodes too; they are prose, like other comments.
        if (ts.isJSDoc(node) || node.kind === ts.SyntaxKind.JSDocComment) return;
        if (node.getChildCount(file) === 0) {
            texts.push(node.getText(file));
            return;
        }
        for (const child of node.getChildren(file)) visit(child);
    };
    visit(file);
    return texts;
}

function hasJapaneseText(source: string): boolean {
    return tokenTexts(source).some((text) => JAPANESE_TEXT.test(text));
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

    // Type-checking follows type imports and `import()` too, and the package
    // ships its source, so a module that reaches an optional peer in any way
    // needs the peer installed to build. From every module, everything it
    // reaches may load only the optional peer of its own method.
    it("reaches from each module no optional peer but that of its own method", () => {
        const ownPeer: Record<string, string> = {
            "nip07AuthService.ts": "nip07-awaiter",
            "nosskey/nosskeyService.ts": "nosskey-iframe",
            "nip42.ts": "rx-nostr",
        };
        const optional = Object.values(ownPeer);
        const byFile = new Map(FILES.map((path) => [relative(SOURCE_ROOT, path).replaceAll("\\", "/"), path]));
        /** The package file a local specifier names (`./x`, `./x.ts`, `./x.js` or `./x/index`), or null. */
        const resolveLocal = (from: string, specifier: string): string | null => {
            const base = relative(SOURCE_ROOT, join(byFile.get(from)!, "..", specifier)).replaceAll("\\", "/");
            const stem = base.replace(/\.(?:ts|js)$/, "");
            return [`${stem}.ts`, `${stem}/index.ts`].find((candidate) => byFile.has(candidate)) ?? null;
        };
        for (const start of byFile.keys()) {
            const allowed = ownPeer[start];
            const seen = new Set<string>([start]);
            const queue = [start];
            while (queue.length > 0) {
                const file = queue.shift()!;
                for (const specifier of importSpecifiers(readFileSync(byFile.get(file)!, "utf8"))) {
                    if (!specifier.startsWith(".")) {
                        const peer = optional.find((name) => specifier === name || specifier.startsWith(`${name}/`));
                        if (peer) expect(peer, `${start} reaches ${specifier} through ${file}`).toBe(allowed);
                        continue;
                    }
                    const target = resolveLocal(file, specifier);
                    expect(target, `${file} imports ${specifier}, which is no package file`).not.toBeNull();
                    if (target && !seen.has(target)) {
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

    // Other clients choose where logs go: every log goes through a logger the
    // client can pass, with `globalThis.console` only as the default value.
    it.each(FILES)("%s logs only through a logger it is given", (path) => {
        const source = code(readFileSync(path, "utf8"));
        expect(source).not.toMatch(/(?<!globalThis\.)\bconsole\b/);
        expect(source).not.toMatch(/\bglobalThis\.console\s*(?:\?\.|\.|\[)/);
    });

    // Logs, warnings and error messages are English or codes; the app
    // translates what it shows.
    it.each(FILES)("%s has no Japanese text outside comments", (path) => {
        expect(hasJapaneseText(readFileSync(path, "utf8"))).toBe(false);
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

    it("tell a console call from the console as a default logger", () => {
        const call = /(?<!globalThis\.)\bconsole\b/;
        expect(code("const logger = options.logger ?? globalThis.console;")).not.toMatch(call);
        expect(code("console.warn('x');")).toMatch(call);
        expect(code("globalThis.console.warn('x');")).toMatch(/\bglobalThis\.console\s*(?:\?\.|\.|\[)/);
        expect(code("// console.warn('x')\nexport const a = 1;")).not.toMatch(call);
    });

    it("see Japanese punctuation, full-width and half-width forms as Japanese text", () => {
        for (const text of ["、", "。", "「", "\u3000", "（", "ｶ", "鍵", "かな"]) {
            expect(hasJapaneseText(`const a = "${text}";`), text).toBe(true);
            expect(hasJapaneseText(`const a = \`x${text}\`;`), text).toBe(true);
        }
        expect(hasJapaneseText("const a = f(\"鍵の保存に失敗:\", error);")).toBe(true);
        expect(hasJapaneseText("// 鍵の保存\n/** 鍵 */\nconst a = \"key — saved\"; /* 鍵 */")).toBe(false);
    });

    it("ignore window and runes in comments only", () => {
        expect(code("/** Reads window.nostr. */\nexport const a = 1;")).not.toMatch(/window/);
        expect(code("const x = $state.raw(1);")).toMatch(/\$state\b/);
    });
});
