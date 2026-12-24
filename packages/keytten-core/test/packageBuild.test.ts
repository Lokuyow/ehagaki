import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const PACKAGE_ROOT = resolve(import.meta.dirname, "..");
// Inside the package, so the built modules resolve the peers like a consumer's.
const CACHE = join(PACKAGE_ROOT, "node_modules/.cache");

function files(directory: string, suffix: string): string[] {
    return readdirSync(directory, { recursive: true, encoding: "utf8" })
        .map((file) => file.replaceAll("\\", "/"))
        .filter((file) => file.endsWith(suffix));
}

describe("publishable build", () => {
    let outDir: string;

    beforeAll(() => {
        mkdirSync(CACHE, { recursive: true });
        outDir = mkdtempSync(join(CACHE, "build-test-"));
        execFileSync(process.execPath, [join(PACKAGE_ROOT, "scripts/build.mjs"), outDir], { stdio: "pipe" });
    }, 120_000);

    afterAll(() => {
        rmSync(outDir, { recursive: true, force: true });
    });

    const modules = () => files(join(PACKAGE_ROOT, "src"), ".ts").map((file) => file.slice(0, -".ts".length));

    it("emits JavaScript and declarations for every source module", () => {
        const missing = modules().flatMap((name) => [`${name}.js`, `${name}.d.ts`])
            .filter((file) => !existsSync(join(outDir, file)));
        expect(missing).toEqual([]);
    });

    it("points the same subpaths at the built files", () => {
        const manifest = JSON.parse(readFileSync(join(outDir, "package.json"), "utf8"));
        const source = JSON.parse(readFileSync(join(PACKAGE_ROOT, "package.json"), "utf8"));
        expect(Object.keys(manifest.exports)).toEqual(Object.keys(source.exports));
        expect(manifest.exports["./loginSession"]).toEqual({ types: "./loginSession.d.ts", default: "./loginSession.js" });
        for (const target of Object.values<string | Record<string, string>>(manifest.exports)) {
            for (const file of typeof target === "string" ? [target] : Object.values(target)) {
                expect(existsSync(join(outDir, file)), file).toBe(true);
            }
        }
        expect(manifest.peerDependencies).toEqual(source.peerDependencies);
        expect(manifest.peerDependenciesMeta).toEqual(source.peerDependenciesMeta);
        expect(manifest.private).toBeUndefined();
        expect(manifest.devDependencies).toBeUndefined();
        expect(existsSync(join(outDir, "LICENSE"))).toBe(true);
        expect(manifest.homepage).toMatch(/\/packages\/keytten-core#readme$/);
        // Every link leaves the package, so none may be relative.
        expect(readFileSync(join(outDir, "README.md"), "utf8")).not.toMatch(/\]\((?!https:|#)/);
    });

    it("exports the modules that the READMEs list, and nothing else", () => {
        const source = JSON.parse(readFileSync(join(PACKAGE_ROOT, "package.json"), "utf8"));
        const exported = Object.keys(source.exports).filter((subpath) => subpath !== "./package.json").sort();
        for (const readme of ["README.md", "README.ja.md"]) {
            // The table's rows that start with a module; one row can name several.
            const listed = readFileSync(join(PACKAGE_ROOT, readme), "utf8").split(/\r?\n/)
                .map((line) => /^\| ((?:`[\w/]+`(?:, |、)?)+) \|/.exec(line)?.[1] ?? "")
                .flatMap((cell) => [...cell.matchAll(/`([\w/]+)`/g)].map(([, name]) => `./${name}`))
                .filter((subpath) => existsSync(join(PACKAGE_ROOT, "src", `${subpath}.ts`)));
            expect([...new Set(listed)].sort(), readme).toEqual(exported);
        }
    });

    it("publishes only the built files", () => {
        // npm takes everything in the folder, as there is no `files` list.
        const expected = modules().flatMap((name) => [`${name}.js`, `${name}.js.map`, `${name}.d.ts`]);
        const published = files(outDir, "").filter((file) => statSync(join(outDir, file)).isFile());
        expect(published.sort()).toEqual([...expected, "LICENSE", "README.md", "package.json"].sort());
    });

    it("writes relative imports that resolve to a built file", () => {
        const broken: string[] = [];
        for (const file of [...files(outDir, ".js"), ...files(outDir, ".d.ts")]) {
            const text = readFileSync(join(outDir, file), "utf8");
            for (const [, specifier] of text.matchAll(/(?:\bfrom\s+|\bimport\s*\(\s*)["'](\.\.?\/[^"']*)["']/g)) {
                if (!specifier.endsWith(".js") || !existsSync(join(outDir, dirname(file), specifier))) {
                    broken.push(`${file}: ${specifier}`);
                }
            }
        }
        expect(broken).toEqual([]);
    });

    it("refuses an output folder that has files in it, and leaves them alone", () => {
        const occupied = mkdtempSync(join(CACHE, "build-test-"));
        try {
            writeFileSync(join(occupied, "keep.txt"), "keep");
            expect(() => execFileSync(process.execPath, [join(PACKAGE_ROOT, "scripts/build.mjs"), occupied], { stdio: "pipe" }))
                .toThrow("The output folder is not empty");
            expect(readdirSync(occupied)).toEqual(["keep.txt"]);
        } finally {
            rmSync(occupied, { recursive: true, force: true });
        }
    }, 60_000);

    it("loads every module in Node without a bundler", () => {
        const urls = modules().map((name) => pathToFileURL(join(outDir, `${name}.js`)).href);
        const script = `for (const url of ${JSON.stringify(urls)}) await import(url);`;
        expect(() => execFileSync(process.execPath, ["--input-type=module", "-e", script], { stdio: "pipe" }))
            .not.toThrow();
    }, 60_000);
});
