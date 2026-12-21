import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Login modules meant to move into a shared package later. They take the
 * session and services from their callers instead of the app's Svelte stores
 * and singletons; the app binds them in `appAuthSession.ts`,
 * `appAuthService.ts`, `appNostrAuth.ts`, `appNip46Service.ts` and
 * `appNosskeyService.svelte.ts`.
 */
const LOGIN_CORE_MODULES = [
    "src/lib/authService.ts",
    "src/lib/authServiceRuntime.ts",
    "src/lib/keyManager.svelte.ts",
];

const STORE_IMPORT = /from\s+["'][^"']*\/stores\//;
const APP_BINDING_IMPORT = /from\s+["']\.{1,2}\/(?:[^"']*\/)?app(?:AuthSession|AuthService|NostrAuth|Nip46Service|NosskeyService\.svelte)["']/;
/** The app's runtime settings, storage, name, key protection names and storage keys, which callers pass in instead. */
const APP_CONFIG_IMPORT = /from\s+["'][^"']*\/(?:appRuntimeEnvironment|appStorage|appKeyProtectionNames|appLoginStorageKeys|tags\/clientTag)["']/;
/** Value imports of the app's service instances (type-only imports are fine). */
const SINGLETON_IMPORT = /import\s+\{[^}]*(?<!type\s)\b(?:nip46Service|parentClientAuthService|keyManager|authService|nosskey)\b[^}]*\}\s+from/;

describe("login module boundary", () => {
    it.each(LOGIN_CORE_MODULES)("%s does not import app stores", (path) => {
        expect(readFileSync(path, "utf8")).not.toMatch(STORE_IMPORT);
    });

    it.each(LOGIN_CORE_MODULES)("%s does not import the app's service instances", (path) => {
        const source = readFileSync(path, "utf8");
        expect(source).not.toMatch(APP_BINDING_IMPORT);
        expect(source).not.toMatch(SINGLETON_IMPORT);
    });

    it.each(LOGIN_CORE_MODULES)("%s does not read the app's settings or storage", (path) => {
        expect(readFileSync(path, "utf8")).not.toMatch(APP_CONFIG_IMPORT);
    });

    it("recognizes the Nosskey binding but not the bridge's helpers", () => {
        const binding = 'import { nosskey } from "./appNosskeyService.svelte";';
        expect(binding).toMatch(APP_BINDING_IMPORT);
        expect(binding).toMatch(SINGLETON_IMPORT);
        expect('import { canUseNosskey } from "./nosskeyBridge.svelte";').not.toMatch(SINGLETON_IMPORT);
        expect('import type { nosskey } from "./appNosskeyService.svelte";').not.toMatch(SINGLETON_IMPORT);
    });

    it("recognizes eHagaki's key protection names as app settings", () => {
        expect('import { EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO } from "./appKeyProtectionNames";').toMatch(APP_CONFIG_IMPORT);
    });

    it("recognizes eHagaki's login storage keys as app settings", () => {
        expect('import { EHAGAKI_LOGIN_STORAGE_KEYS } from "./appLoginStorageKeys";').toMatch(APP_CONFIG_IMPORT);
    });
});
