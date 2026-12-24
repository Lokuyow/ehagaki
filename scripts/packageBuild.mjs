// What the builds of the publishable packages (`packages/*/scripts/build.mjs`) share.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const REPOSITORY_URL = "https://github.com/Lokuyow/ehagaki";

/** Every module under the folder, as TypeScript roots. */
export function listTypeScriptFiles(sourceRoot) {
    return readdirSync(sourceRoot, { recursive: true })
        .filter((file) => file.endsWith(".ts"))
        .map((file) => join(sourceRoot, file));
}

/**
 * The folder to build into: the one named on the command line, or the
 * package's `dist`. Never delete a folder that was only named: it must be
 * empty or missing. `clear` empties the default one; call it once the source
 * is known to be sound, so a failed build keeps the last good output.
 */
export function chooseOutDir(packageRoot, named) {
    const defaultOutDir = join(packageRoot, "dist");
    const outDir = resolve(named ?? defaultOutDir);
    if (outDir !== defaultOutDir && existsSync(outDir) && readdirSync(outDir).length > 0) {
        console.error(`The output folder is not empty: ${outDir}`);
        process.exit(1);
    }
    return {
        outDir,
        clear() {
            if (outDir === defaultOutDir) rmSync(outDir, { recursive: true, force: true });
        },
    };
}

function fail(diagnostics) {
    console.error(ts.formatDiagnostics(diagnostics, {
        getCanonicalFileName: (name) => name,
        getCurrentDirectory: () => repositoryRoot,
        getNewLine: () => "\n",
    }));
    process.exit(1);
}

/** The TypeScript program of a package, for the environments its consumers have. */
export function createPackageProgram(rootNames, sourceRoot, outDir, options = {}) {
    return ts.createProgram(rootNames, {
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
        noEmitOnError: true,
        rootDir: sourceRoot,
        outDir,
        ...options,
    });
}

/** Stops the build on a type error. */
export function checkProgram(program) {
    const diagnostics = ts.getPreEmitDiagnostics(program);
    if (diagnostics.length > 0) fail(diagnostics);
}

/** Emits the program; returns each output file's text by its path. */
export function emitProgram(program, sourceRoot, outDir) {
    const files = new Map();
    const emitted = program.emit(undefined, (fileName, text) => {
        const file = resolve(fileName);
        const sourceDirectory = resolve(sourceRoot, dirname(file).slice(resolve(outDir).length + 1));
        files.set(file, file.endsWith(".map") ? text : addExtensions(file, text, sourceDirectory));
    });
    if (emitted.emitSkipped || emitted.diagnostics.length > 0) fail(emitted.diagnostics);
    return files;
}

export function writeFiles(files) {
    for (const [file, text] of files) {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, text);
    }
}

/** The relative module names in a file, as nodes. */
function relativeSpecifiers(fileName, text) {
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
    return literals;
}

/** Node resolves ESM only with full file names, so `./x` becomes `./x.js`, or `./x/index.js` for a folder. */
function addExtensions(fileName, text, sourceDirectory) {
    // From the end, so earlier positions stay valid.
    return relativeSpecifiers(fileName, text)
        .sort((a, b) => b.end - a.end)
        .reduce((result, literal) => {
            const isFolder = existsSync(join(sourceDirectory, literal.text, "index.ts"));
            return `${result.slice(0, literal.end - 1)}${isFolder ? "/index" : ""}.js${result.slice(literal.end - 1)}`;
        }, text);
}

/** The declaration files that the entry reaches, by their paths. */
export function reachableDeclarations(files, entry) {
    const reached = new Map();
    const visit = (file) => {
        if (reached.has(file)) return;
        const text = files.get(file);
        if (text === undefined) throw new Error(`No declarations for ${file}`);
        reached.set(file, text);
        for (const { text: specifier } of relativeSpecifiers(file, text)) {
            visit(resolve(dirname(file), specifier.replace(/\.js$/, ".d.ts")));
        }
    };
    visit(resolve(entry));
    return reached;
}

/** Writes what npm needs beside the code: package.json, README.md and LICENSE. */
export function writePackageFiles(packageRoot, outDir, createFields) {
    const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
    const { name, version, description, keywords, license, type } = manifest;
    const directory = `packages/${basename(packageRoot)}`;
    writeFileSync(join(outDir, "package.json"), `${JSON.stringify({
        name,
        version,
        description,
        keywords,
        license,
        // Without it, npm links to the README of the whole repository.
        homepage: `${REPOSITORY_URL}/tree/main/${directory}#readme`,
        repository: { type: "git", url: `git+${REPOSITORY_URL}.git`, directory },
        type,
        ...createFields(manifest),
    }, null, 2)}\n`);

    // Links that leave the package do not work on npm, so they point at GitHub.
    const readme = readFileSync(join(packageRoot, "README.md"), "utf8")
        .replaceAll("](../../", `](${REPOSITORY_URL}/blob/main/`)
        .replaceAll("](../", `](${REPOSITORY_URL}/blob/main/packages/`)
        // The Japanese one is not in the package.
        .replaceAll("](README.ja.md", `](${REPOSITORY_URL}/blob/main/${directory}/README.ja.md`);
    writeFileSync(join(outDir, "README.md"), readme);
    copyFileSync(join(repositoryRoot, "LICENSE"), join(outDir, "LICENSE"));
}
