# Development and verification

Read for setup, implementation/configuration verification, builds, or browser-test execution. `package.json`, installed tools, and current test configs are the command sources of truth. Completion and authorization rules are in [AGENTS.md](../../AGENTS.md).

## Setup and commands

Use Node 24.24.0 from `.node-version` and npm 12.2.3 from `package.json`'s `packageManager`; GitHub workflows use these same versions. Install with `npm ci`; `postinstall` applies and verifies the rx-nostr patch documented in [RX_NOSTR_PATCH.md](../../docs/RX_NOSTR_PATCH.md). npm 12 blocks dependency install scripts unless covered by the reviewed `allowScripts` entries; review changed scripts before updating their version pins. No secrets or external accounts are required to boot the composer.

| Purpose | Command |
| --- | --- |
| Develop / preview | `npm run dev` / `npm run preview` |
| Web Component sample | `npm run dev:web-component` |
| Focused Vitest | `npm run test -- <file-or-filter>` |
| Full Vitest / unit directory (with `packages/*/test`) | `npm test` / `npm run test:unit` |
| Svelte / TypeScript | `npm run check` |
| Build | `npm run build` |
| Combined Vitest, check, build, and diff check | `npm run validate` |
| Selected default-config Playwright | `npx playwright test <file-or-filter> --reporter=dot` |
| Two-stage Playwright: dev-server then ordinary projects | `npm run test:e2e:agent` |
| Local relay HTTPS Playwright | `npm run test:e2e:local-relay -- --reporter=dot` |
| Production Service Worker Playwright | `npm run test:e2e:sw -- --reporter=dot` |
| Explicitly authorized deployment, after build | `npm run deploy` |

`npm test`, `test:unit`, and focused `npm run test -- ...` include the thread-graph complexity check. `validate` runs the full Vitest suite and build; it is an available combined command, not a requirement for every edit, and does not include Playwright.

The Test reliability workflow runs Vitest, type checks, and builds on Ubuntu for pull requests, and on Ubuntu and Windows for pushes to `main` and manual runs. GitHub Actions does not run Playwright. Before publishing to GitHub Pages, follow the [pre-deployment E2E procedure](../../README.md#デプロイ前のe2e確認) for the exact `main` commit and hold the deployment if any suite fails or has not run.

Vercel deploys only `main` and `preview/**` branches (`vercel.json`), because the account has 100 deployments a day and each push makes two (eHagaki and the keytten demo). When a page has to be seen on Vercel, push the finished commit once with `git push origin HEAD:preview/<name>`; an Ignored Build Step would not help, since canceled builds count too.

`npm run dev` uses `vite --host` (default port 5173). Without `VERCEL`, the app URL is `http://127.0.0.1:5173/ehagaki/`; `/` is not the app. Build includes `prebuild` (`npx rimraf dist`). In non-interactive environments use `CI=true` to avoid npx confirmation prompts; note the browser-selection effect below if reusing that environment for Playwright.

## Select verification by impact

Start with the narrowest checks that prove the changed behavior. Do not select a full suite solely because a file lives in a shared directory.

| Change or remaining uncertainty | Required verification |
| --- | --- |
| Local behavior with bounded consumers | Relevant unit/component/integration tests; cover a bug's evidenced cause at the lowest sufficient level |
| Svelte or TypeScript | `npm run check` in addition to relevant behavior checks |
| Common logic affecting multiple features; persistence; contracts spanning runtimes; dependency/test-infrastructure changes; impact that cannot be bounded confidently | Full `npm test`, after focused checks |
| Bundling, generated output, entrypoints, delivery/samples, asset/base paths, PWA/SW/workers, FFmpeg/Mediabunny/WebCodecs/WASM | `npm run build` and checks for the affected behavior |
| Rendering, browser integration, or gestures lower-level tests cannot prove | Relevant Playwright coverage; inspect actual rendering/geometry for visual changes |

For broad browser changes whose affected consumers cannot be covered confidently with selected specs, run the two-stage E2E suite. SW changes use mirrored unit coverage and the separate production SW suite for affected install/update/offline/cache behavior. Scope an E2E command with its actual config/project: neither two-stage E2E nor `validate` includes the SW suite.

Documentation-only validation is defined in AGENTS.md. For Skill edits, also run the available `skill-creator` validator and check representative triggering/non-triggering requests. A static routing walkthrough does not establish actual automatic invocation.

When redesigning instructions, use OpenAI's [AGENTS.md guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [Skills guide](https://learn.chatgpt.com/docs/build-skills), and [instruction review guidance](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) for concise routing and conditional detail. For invocation evaluation, see the [Skill eval examples](https://developers.openai.com/blog/eval-skills). These references do not require model-specific repository policies.

## Test quality and browser evidence

- Test public behavior and meaningful regressions. Reuse `src/test/setup.ts`, `src/test/helpers.ts`, `src/test/mocks/`, store-module mock helpers, and existing Playwright harnesses. Keep tests deterministic and independent of real relays, accounts, secrets, and local user data.
- Respect `vi.mock()` hoisting with safe factories or `vi.hoisted`. Do not mask failures with arbitrary delays, blanket retries, weakened assertions, duplicate state, broad invalidation, or catch-all fallbacks. Use observable readiness, events, and resource/geometry state.
- Playwright needs browser binaries separately from `npm ci` (`npx playwright install chromium`, or the required other engines). `CI=true` or `EHAGAKI_E2E_AGENT=1` selects Chromium-only mode; `EHAGAKI_E2E_ALL_BROWSERS=1` overrides it to use configured browser projects. Inspect `scripts/playwrightChromiumOnlyMode.mjs` and the selected config instead of inferring coverage from a project/device name.
- `npm run test:e2e:parallel` (and the two-stage suite) prepares the production build that the Web Component specs read before Playwright starts. A direct `npx playwright test` of those specs builds inside a worker when the output is stale; do not combine that with timing-sensitive specs.
- `mobile-webkit` and the Firefox projects have longer test and assertion timeouts in `playwright.config.ts` because Windows WebKit's IndexedDB and Firefox startup are slow. A per-test `test.setTimeout()` replaces that budget, so do not set one below 90 seconds in specs those projects run.
- Buttons spring back from their pressed scale after a click. Wait for `getAnimations()` to finish, or poll, before measuring them.
- To check a suspected flake, repeat it under load, for example `npx playwright test <file> --project=<name> -g "<title>" --repeat-each=40 --workers=8`. If it still fails with a longer timeout, look for a race in the app before changing the test.
- Ordinary E2E uses `scripts/playwrightWorktreePort.ts`; `EHAGAKI_E2E_PORT` can specify a port, otherwise the runner probes for a bindable candidate in its automatic range. It uses its own Vite cache (`EHAGAKI_VITE_CACHE_DIR`, default `node_modules/.vite-e2e`), so it can run beside `npm run dev`; two simultaneous E2E runs in one checkout need different cache directories. Preserve strict-port isolation and do not reuse unrelated worktree servers.
- Report project/engine, viewport or host size, operation, result, and real-device status. Emulation does not prove OS keyboards, browser chrome, PWA standalone UI, or WebViews. Use the [browser debug Skill](../skills/ehagaki-browser-debug/SKILL.md) for investigating those defects; merely running a browser test does not require that Skill.
