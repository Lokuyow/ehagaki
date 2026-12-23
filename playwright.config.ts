import { defineConfig, devices, type Project } from '@playwright/test';
import {
    buildPlaywrightEndpoints,
    buildPlaywrightViteCommand,
    resolvePlaywrightPort,
} from './scripts/playwrightWorktreePort';
import { isChromiumOnlyPlaywrightRun } from './scripts/playwrightChromiumOnlyMode.mjs';

const resolvedPort = resolvePlaywrightPort({});
const endpoints = buildPlaywrightEndpoints(resolvedPort);
// Inherited by the dev server and by specs that load its optimized deps directly.
process.env.EHAGAKI_VITE_CACHE_DIR ??= 'node_modules/.vite-e2e';

const productionSwSpecs = [
    '**/serviceWorkerUpdate.spec.ts',
    '**/uploadedMediaServiceWorker.spec.ts',
];

// Playwright's Windows WebKit spends about 15ms per IndexedDB request, and Firefox starts
// pages several times slower than Chromium. Passing tests used over 90% of the default
// budget with parallel workers, so ordinary load turned into failures.
const slowEngineTimeouts = {
    timeout: 90_000,
    expect: { timeout: 15_000 },
} satisfies Partial<Project>;

const playwrightProjects: Project[] = [
    {
        name: 'desktop-chromium',
        testIgnore: ['**/webComponentDevServer.spec.ts', ...productionSwSpecs],
        use: {
            ...devices['Desktop Chrome'],
        },
    },
    {
        name: 'mobile-chromium',
        testMatch: [
            '**/nosskeyLogin.spec.ts',
            '**/postHistoryDialog.spec.ts',
            '**/uploadRelaySync.spec.ts',
            '**/postEditorSending.spec.ts',
            '**/webComponentEmbed.spec.ts',
            '**/webComponentLite.spec.ts',
            '**/composerTargetDialog.spec.ts',
        ],
        use: {
            ...devices['iPhone 13'],
            browserName: 'chromium',
        },
    },
    {
        name: 'android-chromium',
        testMatch: ['**/webComponentLite.spec.ts', '**/loginLatency.spec.ts', '**/nosskeyLogin.spec.ts', '**/postEditorSending.spec.ts', '**/keytten.spec.ts'],
        grep: /@android-chrome/,
        use: {
            ...devices['Pixel 7'],
            browserName: 'chromium',
        },
    },
    {
        name: 'mobile-webkit',
        ...slowEngineTimeouts,
        testMatch: [
            '**/uploadRelaySync.spec.ts',
            '**/nosskeyLogin.spec.ts',
            '**/composerTargetDialog.spec.ts',
            '**/webComponentEmbed.spec.ts',
            '**/webComponentLite.spec.ts',
            '**/webComponentParentClientExample.spec.ts',
            '**/footerSettingShortcuts.spec.ts',
            '**/postEditorSending.spec.ts',
            '**/postHistoryDialog.spec.ts',
            '**/postMediaCacheConcurrency.spec.ts',
            '**/historyTabs.spec.ts', '**/notifications.spec.ts',
            '**/iframeParentLogin.spec.ts', '**/loginLatency.spec.ts',
            '**/postHistoryFullScan.spec.ts',
            '**/postHistoryJsonlWorker.spec.ts',
            '**/postRepost.spec.ts',
            '**/postReaction.spec.ts',
            '**/zap.spec.ts',
            '**/gifUpload.spec.ts', '**/webpUpload.spec.ts', '**/avifUpload.spec.ts',
            '**/sensitiveContentPayload.spec.ts',
            '**/relayDeliveryProgress.spec.ts',
        ],
        use: {
            ...devices['iPhone 13'],
            browserName: 'webkit',
        },
    },
    {
        name: 'desktop-firefox',
        ...slowEngineTimeouts,
        testMatch: ['**/nosskeyLogin.spec.ts', '**/notifications.spec.ts', '**/postMediaCacheConcurrency.spec.ts', '**/webComponentEmbed.spec.ts', '**/uploadRelaySync.spec.ts', '**/iframeParentLogin.spec.ts', '**/loginLatency.spec.ts', '**/keytten.spec.ts',
            '**/gifUpload.spec.ts', '**/webpUpload.spec.ts', '**/avifUpload.spec.ts', '**/relayDeliveryProgress.spec.ts'],
        use: {
            ...devices['Desktop Firefox'],
        },
    },
    {
        name: 'desktop-firefox-editor-paste',
        ...slowEngineTimeouts,
        testMatch: ['**/postEditorSending.spec.ts', '**/webComponentLite.spec.ts'],
        grep: /pastes HTML with clipboard plain text/,
        use: {
            ...devices['Desktop Firefox'],
        },
    },
];

const projects = isChromiumOnlyPlaywrightRun()
    ? playwrightProjects.filter((project) => {
          const name = project.name ?? '';
          return !name.includes('firefox') && !name.includes('webkit');
      })
    : playwrightProjects;

export default defineConfig({
    testDir: './src/test/e2e',
    testIgnore: productionSwSpecs,
    timeout: 30_000,
    expect: {
        timeout: 5_000,
    },
    fullyParallel: false,
    workers: 4,
    use: {
        baseURL: endpoints.appBaseURL,
        locale: 'ja-JP',
        trace: 'on-first-retry',
    },
    webServer: {
        command: buildPlaywrightViteCommand(resolvedPort),
        url: endpoints.readyURL,
        reuseExistingServer: false,
        timeout: 120_000,
    },
    projects,
});
