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
// (`npm publish packages/keytten/dist`, after `keytten-core`).
import { readFileSync } from "node:fs";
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

const { version: coreVersion } = JSON.parse(readFileSync(join(packageRoot, "../keytten-core/package.json"), "utf8"));
writePackageFiles(packageRoot, outDir, () => ({
    sideEffects: ["./keytten.min.js"],
    exports: {
        ".": { types: "./index.d.ts", default: "./index.js" },
        "./keytten.min.js": "./keytten.min.js",
    },
    unpkg: "./keytten.min.js",
    jsdelivr: "./keytten.min.js",
    // The workspace takes any version; a published package needs the one it was built with.
    dependencies: { ...dependencies, "keytten-core": `^${coreVersion}` },
}));
