import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const exampleRoot = fileURLToPath(new URL(".", import.meta.url));
const repositoryRoot = fileURLToPath(new URL("../..", import.meta.url));
/** Built by `npm run build:web-component` at the repository root. */
const liteDirectory = join(repositoryRoot, "dist-web-component", "host-owned");

const CONTENT_TYPES: Record<string, string> = {
    ".js": "text/javascript",
    ".css": "text/css",
    ".svg": "image/svg+xml",
    ".wasm": "application/wasm",
    ".json": "application/json",
};

/** Serves the Host-owned Composer Lite build at `/lite/` while developing. */
function serveLite(): Plugin {
    return {
        name: "minimal-login-client-lite",
        configureServer(server) {
            server.middlewares.use("/lite", async (request, response, next) => {
                let pathname: string;
                try {
                    pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
                } catch {
                    // A malformed percent-encoding.
                    response.statusCode = 400;
                    response.end();
                    return;
                }
                const filePath = normalize(join(liteDirectory, pathname));
                if (!filePath.startsWith(liteDirectory + sep)) {
                    response.statusCode = 400;
                    response.end();
                    return;
                }
                try {
                    if (!(await stat(filePath)).isFile()) return next();
                } catch {
                    response.statusCode = 404;
                    response.end("Host-owned Composer Lite is not built. Run `npm run build:web-component`.");
                    return;
                }
                response.setHeader("Content-Type", CONTENT_TYPES[extname(filePath)] ?? "application/octet-stream");
                createReadStream(filePath).pipe(response);
            });
        },
    };
}

export default defineConfig({
    root: exampleRoot,
    base: "./",
    // The example lives outside the npm workspaces and resolves the package
    // through the repository root's node_modules link.
    server: {
        // Not eHagaki's 5173, so the example opens on an origin of its own.
        // The two would not overlap on one origin either: the example saves
        // under its own storage key prefix and sealing names (README, 保存するもの).
        port: 5180,
        // Another port would be another origin, without the saved data.
        strictPort: true,
        fs: { allow: [repositoryRoot] },
    },
    build: { outDir: join(exampleRoot, "dist"), emptyOutDir: true },
    plugins: [serveLite()],
});
