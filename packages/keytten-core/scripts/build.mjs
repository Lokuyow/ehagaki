// Builds the publishable form of the package: ESM JavaScript and type
// declarations, with a package.json whose `exports` point at them.
//
//   node packages/keytten-core/scripts/build.mjs [outDir]
//
// `outDir` must be empty or missing; only the default `dist` is cleared.
//
// The repository itself keeps reading `src/*.ts`; only the output is published
// (docs/PACKAGE_RELEASE.md).
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
    checkProgram,
    chooseOutDir,
    createPackageProgram,
    emitProgram,
    listTypeScriptFiles,
    writeFiles,
    writePackageFiles,
} from "../../../scripts/packageBuild.mjs";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = join(packageRoot, "src");
const { outDir, clear } = chooseOutDir(packageRoot, process.argv[2]);

const program = createPackageProgram(listTypeScriptFiles(sourceRoot), sourceRoot, outDir, {
    sourceMap: true,
    inlineSources: true,
});
checkProgram(program);
const files = emitProgram(program, sourceRoot, outDir);
clear();
writeFiles(files);

writePackageFiles(packageRoot, outDir, ({ sideEffects, exports, peerDependencies, peerDependenciesMeta }) => ({
    sideEffects,
    // The same subpaths as in the repository; every other file is internal.
    exports: Object.fromEntries(Object.entries(exports).map(([subpath, target]) => {
        const module = target.match(/^\.\/src\/(.+)\.ts$/)?.[1];
        return [subpath, module ? { types: `./${module}.d.ts`, default: `./${module}.js` } : target];
    })),
    peerDependencies,
    peerDependenciesMeta,
}));
