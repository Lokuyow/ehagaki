import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Login modules meant to move into a shared package later. They report the
 * session through `AuthSessionSink` instead of the app's Svelte stores, and
 * the app binds them in `appAuthSession.ts` / `appAuthService.ts`.
 */
const STORE_FREE_AUTH_MODULES = [
    "src/lib/authService.ts",
    "src/lib/authServiceRuntime.ts",
    "src/lib/keyManager.svelte.ts",
    ...readdirSync("src/lib/auth").map((file) => `src/lib/auth/${file}`),
];

const STORE_IMPORT = /from\s+["'][^"']*\/stores\//;

describe("login module boundary", () => {
    it.each(STORE_FREE_AUTH_MODULES)("%s does not import app stores", (path) => {
        expect(readFileSync(path, "utf8")).not.toMatch(STORE_IMPORT);
    });
});
