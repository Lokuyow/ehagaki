// Builds the publishable form of the package:
//
// - `index.js` and its chunks: ESM for bundlers, with Svelte and the
//   components compiled in, and the npm dependencies left as imports.
// - `index.d.ts` and the declarations it needs.
// - `keytten.min.js`: everything in one file for a `<script>` tag.
//
//   node packages/keytten/scripts/build.mjs [outDir]
//
// `outDir` must be empty or missing; only the default `dist` is cleared.
//
// The repository itself keeps reading `src/`; only the output is published
// (docs/PACKAGE_RELEASE.md).
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { build } from "vite";
import {
    checkProgram,
    chooseOutDir,
    createPackageProgram,
    emitProgram,
    listTypeScriptFiles,
    reachableDeclarations,
    REPOSITORY_URL,
    writeFiles,
    writePackageFiles,
} from "../../../scripts/packageBuild.mjs";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = join(packageRoot, "src");
const { outDir, clear } = chooseOutDir(packageRoot, process.argv[2]);
const { dependencies } = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));

// The components' own types are checked by `npm run check`; here they only have to be importable.
const program = createPackageProgram(
    [...listTypeScriptFiles(sourceRoot), join(packageRoot, "scripts/svelte-shim.d.ts")],
    sourceRoot,
    outDir,
    { emitDeclarationOnly: true },
);
checkProgram(program);
const declarations = reachableDeclarations(emitProgram(program, sourceRoot, outDir), join(outDir, "index.d.ts"));
clear();

/** The browsers the package supports. */
const target = ["chrome107", "edge107", "firefox104", "safari16"];
const isDependency = (id) => Object.keys(dependencies).some((name) => id === name || id.startsWith(`${name}/`));

function bundle(options) {
    return build({
        root: packageRoot,
        configFile: false,
        envDir: false,
        publicDir: false,
        logLevel: "warn",
        plugins: [svelte({ configFile: false, compilerOptions: { runes: true } })],
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: { outDir, emptyOutDir: false, target, ...options },
    });
}

await bundle({
    minify: false,
    lib: { entry: join(sourceRoot, "index.ts"), formats: ["es"], fileName: "index" },
    rolldownOptions: { external: isDependency, output: { chunkFileNames: "chunks/[name].js" } },
});
await bundle({
    // Of everything in either form: this one contains what the other does, and more.
    license: { fileName: "THIRD_PARTY_LICENSES.md" },
    lib: { entry: join(sourceRoot, "script.ts"), formats: ["iife"], name: "keyttenScript", fileName: () => "keytten.min.js" },
});
writeFiles(declarations);

// The icons are copied into Icon.svelte, not a package, so Vite does not know of them.
const iconLicense = readFileSync(join(packageRoot, "licenses/material-symbols.txt"), "utf8").replaceAll("\r\n", "\n");
appendFileSync(join(outDir, "THIRD_PARTY_LICENSES.md"), `
## Material Symbols (Apache-2.0)

The icons are Material Symbols by Google, in the Sharp style and unchanged: https://github.com/google/material-design-icons

${iconLicense.trim()}
`);

// A script is read in its page's encoding, which may be another one: only
// ASCII means the same in all of them. This file is also copied alone, so it
// says itself where the licenses are.
const scriptFile = join(outDir, "keytten.min.js");
const code = readFileSync(scriptFile, "utf8")
    .replace(/[^\0-\x7f]/g, (unit) => `\\u${unit.charCodeAt(0).toString(16).padStart(4, "0")}`);
writeFileSync(scriptFile, `/*! keytten | MIT License | ${REPOSITORY_URL} | Bundled packages and icons: THIRD_PARTY_LICENSES.md in the npm package */\n${code}`);

const { version: coreVersion } = JSON.parse(readFileSync(join(packageRoot, "../keytten-core/package.json"), "utf8"));
writePackageFiles(packageRoot, outDir, () => ({
    sideEffects: ["./keytten.min.js"],
    exports: {
        ".": { types: "./index.d.ts", default: "./index.js" },
        "./keytten.min.js": "./keytten.min.js",
        "./package.json": "./package.json",
    },
    unpkg: "./keytten.min.js",
    jsdelivr: "./keytten.min.js",
    // The workspace takes any version; a published package needs the one it was built with.
    dependencies: { ...dependencies, "keytten-core": `^${coreVersion}` },
}));
