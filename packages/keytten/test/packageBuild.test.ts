import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import ts from "typescript";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { Keytten } from "../src";

const PACKAGE_ROOT = resolve(import.meta.dirname, "..");
const CORE_ROOT = resolve(PACKAGE_ROOT, "../keytten-core");
// Inside the package, so the built modules resolve the npm dependencies like a consumer's.
const CACHE = join(PACKAGE_ROOT, "node_modules/.cache");

function files(directory: string, suffix: string): string[] {
    return readdirSync(directory, { recursive: true, encoding: "utf8" })
        .map((file) => file.replaceAll("\\", "/"))
        .filter((file) => file.endsWith(suffix));
}

function build(packageRoot: string, outDir: string): void {
    execFileSync(process.execPath, [join(packageRoot, "scripts/build.mjs"), outDir], { stdio: "pipe" });
}

describe("publishable build", () => {
    /** A project that has both packages installed as npm would. */
    let project: string;
    let outDir: string;

    beforeAll(() => {
        mkdirSync(CACHE, { recursive: true });
        project = mkdtempSync(join(CACHE, "build-test-"));
        outDir = join(project, "node_modules/keytten");
        build(CORE_ROOT, join(project, "node_modules/keytten-core"));
        build(PACKAGE_ROOT, outDir);
        writeFileSync(join(project, "package.json"), '{ "type": "module" }');
    }, 120_000);

    afterAll(() => {
        rmSync(project, { recursive: true, force: true });
    });

    const manifest = () => JSON.parse(readFileSync(join(outDir, "package.json"), "utf8"));

    it("describes itself so that npm can install it", () => {
        const source = JSON.parse(readFileSync(join(PACKAGE_ROOT, "package.json"), "utf8"));
        const core = JSON.parse(readFileSync(join(CORE_ROOT, "package.json"), "utf8"));
        const built = manifest();
        expect(built.dependencies).toEqual({ ...source.dependencies, "keytten-core": `^${core.version}` });
        expect(built.private).toBeUndefined();
        expect(built.devDependencies).toBeUndefined();
        for (const file of [built.exports["."].types, built.exports["."].default, built.unpkg, "LICENSE", "THIRD_PARTY_LICENSES.md"]) {
            expect(existsSync(join(outDir, file)), file).toBe(true);
        }
        expect(built.homepage).toMatch(/\/packages\/keytten#readme$/);
        // Every link leaves the package, so none may be relative.
        expect(readFileSync(join(outDir, "README.md"), "utf8")).not.toMatch(/\]\((?!https:|#)/);
    });

    it("has the licenses of what is inside it, also of the icons", () => {
        const text = readFileSync(join(outDir, "THIRD_PARTY_LICENSES.md"), "utf8");
        expect(text).toMatch(/^## svelte - /m);
        const icons = text.slice(text.indexOf("\n## Material Symbols (Apache-2.0)\n"));
        expect(icons).toContain("https://github.com/google/material-design-icons");
        expect(icons).toContain("Apache License");
        expect(icons).toContain("END OF TERMS AND CONDITIONS");
        // Copied alone, the script says where they are.
        expect(readFileSync(join(outDir, "keytten.min.js"), "utf8").split("\n", 1)[0]).toContain("icons: THIRD_PARTY_LICENSES.md");
    });

    it("has one version everywhere", () => {
        const { version } = manifest();
        expect(version).not.toBe("0.0.0");
        expect(JSON.parse(readFileSync(join(CORE_ROOT, "package.json"), "utf8")).version).toBe(version);
        const { packages } = JSON.parse(readFileSync(resolve(PACKAGE_ROOT, "../../package-lock.json"), "utf8"));
        expect(packages["packages/keytten"].version).toBe(version);
        expect(packages["packages/keytten-core"].version).toBe(version);
        for (const readme of ["README.md", "README.ja.md"]) {
            const named = [...readFileSync(join(PACKAGE_ROOT, readme), "utf8").matchAll(/keytten@(\d[^/]*)\//g)].map(([, found]) => found);
            expect(named, readme).toEqual([version]);
        }
    });

    it("publishes only the built files", () => {
        // npm takes everything in the folder, as there is no `files` list.
        const published = readdirSync(outDir, { recursive: true, withFileTypes: true })
            .filter((entry) => entry.isFile())
            .map((entry) => relative(outDir, join(entry.parentPath, entry.name)).replaceAll("\\", "/"));
        const unexpected = published.filter((file) => !/^(?:package\.json|README\.md|LICENSE|THIRD_PARTY_LICENSES\.md|index\.js|keytten\.min\.js|chunks\/[^/]+\.js|(?:[\w-]+\/)?[\w-]+\.d\.ts)$/.test(file));
        expect(unexpected).toEqual([]);
    });

    it("imports only its own files and the declared dependencies", () => {
        const declared = Object.keys(manifest().dependencies);
        const wrong: string[] = [];
        for (const file of [...files(outDir, ".js"), ...files(outDir, ".d.ts")]) {
            if (file === "keytten.min.js") continue;
            const text = readFileSync(join(outDir, file), "utf8");
            for (const { fileName } of ts.preProcessFile(text, true, true).importedFiles) {
                const found = fileName.startsWith(".")
                    ? fileName.endsWith(".js") && existsSync(join(outDir, dirname(file), file.endsWith(".d.ts") ? fileName.replace(/\.js$/, ".d.ts") : fileName))
                    : declared.some((name) => fileName === name || fileName.startsWith(`${name}/`));
                if (!found) wrong.push(`${file}: ${fileName}`);
            }
        }
        expect(wrong).toEqual([]);
    });

    it("loads in Node without a bundler or a page, until it is used", () => {
        const script = 'const { createKeytten } = await import("keytten"); if (typeof createKeytten !== "function") throw new Error();';
        expect(() => execFileSync(process.execPath, ["--input-type=module", "-e", script], { cwd: project, stdio: "pipe" })).not.toThrow();
    }, 60_000);

    it.each([
        ["bundler", ts.ModuleKind.ESNext, ts.ModuleResolutionKind.Bundler],
        ["nodenext", ts.ModuleKind.NodeNext, ts.ModuleResolutionKind.NodeNext],
    ])("has types that a consumer can use, as in the READMEs (%s)", (_name, module, moduleResolution) => {
        const readmes = [outDir, join(project, "node_modules/keytten-core")].map((packageDir, index) => {
            const text = readFileSync(join(packageDir, "README.md"), "utf8");
            // The first example that creates something; the others are parts of it. A Windows checkout has CRLF.
            const example = [...text.matchAll(/```ts\r?\n([\s\S]*?)```/g)].map(([, code]) => code).find((code) => /create\w+\(\{/.test(code));
            expect(example, packageDir).toBeDefined();
            const readme = join(project, `readme-${index}.ts`);
            writeFileSync(readme, `declare const loginButton: HTMLElement;\n${example}`);
            return readme;
        });
        const file = join(project, "consumer.ts");
        writeFileSync(file, `
            import { createKeytten, KeyttenError, type KeyttenErrorCode, type KeyttenOptions, type LoginResult } from "keytten";
            const options: KeyttenOptions = { appName: "x", methods: ["nip07"] };
            const keytten = createKeytten(options);
            const result: LoginResult = await keytten.open();
            if (result.ok) result.pubkey.toUpperCase();
            keytten.session.subscribe((session) => { session.canSign.valueOf(); session.method?.toUpperCase(); });
            const known = (error: unknown): KeyttenErrorCode | null => error instanceof KeyttenError ? error.code : null;
            if (known(null) === "not_logged_in") keytten.close();
            const id: string = (await keytten.signEvent({ kind: 1, content: "", tags: [], created_at: 0 })).id;
            // @ts-expect-error the types are the real ones, not any
            createKeytten({ appName: 1, methods: [id] });
        `);
        const program = ts.createProgram([file, ...readmes], {
            module, moduleResolution, target: ts.ScriptTarget.ES2022, strict: true, noEmit: true, types: [],
            lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"], skipLibCheck: true,
        });
        const messages = ts.getPreEmitDiagnostics(program).map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, "\n"));
        expect(messages).toEqual([]);
    }, 60_000);

    it("has the version from package.json, and nothing else of it", () => {
        const source = JSON.parse(readFileSync(join(PACKAGE_ROOT, "package.json"), "utf8"));
        for (const file of ["index.js", ...files(outDir, ".js").filter((name) => name.startsWith("chunks/")), "keytten.min.js"]) {
            expect(readFileSync(join(outDir, file), "utf8"), file).not.toContain(source.description);
        }
    });

    it("reads the same in a page of any encoding, and names its license", () => {
        const code = readFileSync(join(outDir, "keytten.min.js"));
        expect(code.every((byte) => byte < 0x80)).toBe(true);
        expect(code.toString()).toMatch(/^\/\*! keytten \| MIT License /);
        // Still the same text: \u30ed\u30b0\u30a4\u30f3 is the Japanese title.
        expect(code.toString()).toContain("\\u30ed\\u30b0\\u30a4\\u30f3");
    });

    it("runs from one script tag, once, with the options in its attributes", async () => {
        const page = window as Window & { keytten?: Keytten; nostr?: unknown };
        const tag = document.createElement("script");
        Object.assign(tag.dataset, { methods: "nip46, nsec", locale: "en", windowNostr: "" });
        const currentScript = vi.spyOn(document, "currentScript", "get").mockReturnValue(tag);
        // jsdom has neither of these.
        vi.stubGlobal("isSecureContext", true);
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
        // An element with this id is `window.keytten` until something is assigned there.
        const element = document.createElement("div");
        element.id = "keytten";
        document.body.append(element);
        const run = new Function(readFileSync(join(outDir, "keytten.min.js"), "utf8"));
        try {
            run();
            const keytten = page.keytten!;
            run();
            expect(page.keytten).toBe(keytten);
            expect(page.nostr).toBeDefined();
            await expect(keytten.restore()).resolves.toEqual({ status: "signed-out" });

            const opened = keytten.open();
            const buttons = await vi.waitFor(() => {
                const found = document.querySelector("[data-keytten]")?.shadowRoot?.querySelectorAll<HTMLElement>("[data-method]");
                if (!found?.length) throw new Error("The dialog is not shown");
                return [...found];
            }, 10_000);
            expect(buttons.map((button) => button.dataset.method)).toEqual(["nip46", "nsec"]);
            expect(buttons[1].textContent).toContain("Secret key");
            expect(buttons[1].getRootNode().textContent).toContain(`keytten ${manifest().version}`);
            keytten.close();
            await expect(opened).resolves.toEqual({ ok: false, error: "cancelled" });
            keytten.destroy();
            expect("nostr" in page).toBe(false);
        } finally {
            currentScript.mockRestore();
            element.remove();
            vi.unstubAllGlobals();
            delete page.keytten;
        }
    }, 60_000);

    it("refuses an output folder that has files in it, and leaves them alone", () => {
        const occupied = mkdtempSync(join(CACHE, "build-test-"));
        try {
            writeFileSync(join(occupied, "keep.txt"), "keep");
            expect(() => build(PACKAGE_ROOT, occupied)).toThrow("The output folder is not empty");
            expect(readdirSync(occupied)).toEqual(["keep.txt"]);
        } finally {
            rmSync(occupied, { recursive: true, force: true });
        }
    }, 60_000);
});
