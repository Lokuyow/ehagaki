import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

const exampleRoot = fileURLToPath(new URL(".", import.meta.url));
const repositoryRoot = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig({
    root: exampleRoot,
    base: "./",
    // The package's source is Svelte; its published build will not need this plugin.
    plugins: [svelte({ configFile: false, compilerOptions: { runes: true } })],
    server: {
        // Not eHagaki's 5173 or the minimal client's 5180, so it has an origin of its own.
        port: 5181,
        // Another port would be another origin, without the saved data.
        strictPort: true,
        fs: { allow: [repositoryRoot] },
    },
    build: { outDir: fileURLToPath(new URL("dist", import.meta.url)), emptyOutDir: true },
});
