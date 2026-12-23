// Builds the publishable form of the package: ESM JavaScript and type
// declarations, with a package.json whose `exports` point at them.
//
//   node packages/keytten-core/scripts/build.mjs [outDir]
//
// `outDir` must be empty or missing; only the default `dist` is cleared.
//
// The repository itself keeps reading `src/*.ts`; only the output is published
// (`npm publish packages/keytten-core/dist`).
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repositoryRoot = resolve(packageRoot, "../..");
const sourceRoot = join(packageRoot, "src");
const defaultOutDir = join(packageRoot, "dist");
const outDir = resolve(process.argv[2] ?? defaultOutDir);
const REPOSITORY_URL = "https://github.com/Lokuyow/ehagaki";

function fail(diagnostics) {
    console.error(ts.formatDiagnostics(diagnostics, {
        getCanonicalFileName: (name) => name,
        getCurrentDirectory: () => packageRoot,
        getNewLine: () => "\n",
    }));
    process.exit(1);
}

/** Node resolves ESM only with full file names, so `./x` becomes `./x.js`. */
function addExtensions(fileName, text) {
    const source = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true);
    const literals = [];
    const visit = (node) => {
        let specifier;
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
            specifier = node.moduleSpecifier;
        } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
            specifier = node.arguments[0];
        } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)) {
            specifier = node.argument.literal;
        }
        if (specifier && ts.isStringLiteral(specifier) && /^\.\.?\//.test(specifier.text)) {
            literals.push(specifier);
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
    // From the end, so earlier positions stay valid.
    return literals
        .sort((a, b) => b.end - a.end)
        .reduce((result, literal) => `${result.slice(0, literal.end - 1)}.js${result.slice(literal.end - 1)}`, text);
}

// Never delete a folder that was only named on the command line.
if (outDir !== defaultOutDir && existsSync(outDir) && readdirSync(outDir).length > 0) {
    console.error(`The output folder is not empty: ${outDir}`);
    process.exit(1);
}

const rootNames = readdirSync(sourceRoot, { recursive: true })
    .filter((file) => file.endsWith(".ts"))
    .map((file) => join(sourceRoot, file));

const program = ts.createProgram(rootNames, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
    // No ambient types of this repository: a consumer does not have them.
    types: [],
    strict: true,
    skipLibCheck: true,
    isolatedModules: true,
    declaration: true,
    sourceMap: true,
    inlineSources: true,
    noEmitOnError: true,
    rootDir: sourceRoot,
    outDir,
});

if (outDir === defaultOutDir) rmSync(outDir, { recursive: true, force: true });
const diagnostics = ts.getPreEmitDiagnostics(program);
if (diagnostics.length > 0) fail(diagnostics);
const emitted = program.emit(undefined, (fileName, text) => {
    mkdirSync(dirname(fileName), { recursive: true });
    writeFileSync(fileName, fileName.endsWith(".map") ? text : addExtensions(fileName, text));
});
if (emitted.emitSkipped || emitted.diagnostics.length > 0) fail(emitted.diagnostics);

const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
const { name, version, description, keywords, license, type, sideEffects, peerDependencies, peerDependenciesMeta } = manifest;
writeFileSync(join(outDir, "package.json"), `${JSON.stringify({
    name,
    version,
    description,
    keywords,
    license,
    repository: { type: "git", url: `git+${REPOSITORY_URL}.git`, directory: "packages/keytten-core" },
    type,
    sideEffects,
    // The same subpaths as in the repository.
    exports: { "./*": { types: "./*.d.ts", default: "./*.js" } },
    peerDependencies,
    peerDependenciesMeta,
    // A scoped package is private on npm unless it says otherwise.
    publishConfig: { access: "public" },
}, null, 2)}\n`);

// Links that leave the package do not work on npm, so they point at GitHub.
const readme = readFileSync(join(packageRoot, "README.md"), "utf8")
    .replaceAll("](../../", `](${REPOSITORY_URL}/blob/main/`);
writeFileSync(join(outDir, "README.md"), readme);
copyFileSync(join(repositoryRoot, "LICENSE"), join(outDir, "LICENSE"));
