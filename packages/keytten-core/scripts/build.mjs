// Builds the publishable form of the package: ESM JavaScript and type
// declarations, with a package.json whose `exports` point at them.
//
//   node packages/keytten-core/scripts/build.mjs [outDir]
//
// `outDir` must be empty or missing; only the default `dist` is cleared.
//
// The repository itself keeps reading `src/*.ts`; only the output is published
// (`npm publish packages/keytten-core/dist`).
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

writePackageFiles(packageRoot, outDir, ({ sideEffects, peerDependencies, peerDependenciesMeta }) => ({
    sideEffects,
    // The same subpaths as in the repository.
    exports: { "./*": { types: "./*.d.ts", default: "./*.js" } },
    peerDependencies,
    peerDependenciesMeta,
}));
