import { existsSync } from 'node:fs';

const passedWithDuration = /^\s*(\d+) (passed|failed|skipped)(?: \(([\d.]+(?:ms|s|m|h))\))?\s*$/;
const skippedWithDuration = /^\s*(\d+) skipped(?: \(([\d.]+(?:ms|s|m|h))\))?\s*$/;
const vitestSummary = /^\s*(Test Files|Tests)\s+\d+\s+(?:passed|failed|skipped|todo)(?:\s+\|\s+\d+\s+(?:passed|failed|skipped|todo)){0,3}\s+\(\d+\)\s*$/;
const vitestDuration = /^\s*Duration\s+\d+(?:\.\d+)?(?:ms|s)(?: \((?:transform|setup|import|tests|environment|worker|typecheck) \d+%(?:, (?:transform|setup|import|tests|environment|worker|typecheck) \d+%)*\))?\s*$/;
const vitestFile = /^\s*([✓✔❯↓-]) ((?:src|(?:packages|examples)\/[A-Za-z0-9_-]+\/test)\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+\.(?:test|spec)\.[jt]s) (\(\d+ tests?(?: \| \d+ (?:failed|skipped|todo))*\) \d+(?:\.\d+)?ms)\s*$/;
const vitestIsolate = /^\s*Isolate\s+\d+ workers spawned · ~\d+(?:\.\d+)?(?:ms|s) startup each \(spawn \+ environment, per file\)\s*$/;
const vitestEnvironment = /^\s*Environment\s+(?:jsdom|node) was created \d+ times · \d+(?:\.\d+)?(?:ms|s) total, \d+% of tracked time\s*$/;
const vitestUnhandledErrors = /^\s*Unhandled errors: \d+\s*$/;
const vitestCacheCleared = /^\s*(?:\d{1,2}:\d{2}:\d{2}(?: [AP]M)? )?(?:\[vitest\] )?fs cache was cleared because lockfile has changed\s*$/;
const reported = new Set();

function printSummary(line) {
    line = line.replace(/\x1b\[[0-9;]*m/g, '');
    // Match whole reporter lines so titles and diagnostic values cannot be
    // carried through alongside the new performance metrics.
    const file = vitestFile.exec(line.replaceAll('\\', '/'));
    if (file && existsSync(file[2])) {
        process.stdout.write(`${file[1]} ${file[2]} ${file[3]}\n`);
        return;
    }
    if ([vitestDuration, vitestIsolate, vitestEnvironment, vitestUnhandledErrors].some(pattern => pattern.test(line))) {
        process.stdout.write(`${line.trim()}\n`);
        return;
    }
    if (vitestCacheCleared.test(line)) {
        process.stdout.write('fs cache was cleared because lockfile has changed\n');
        return;
    }
    const metricMatch = line.match(/CI_METRICS\s+(\{[^{}]*\})/);
    if (metricMatch) {
        try {
            const metrics = JSON.parse(metricMatch[1]);
            const allowed = new Set([
                'testLine', 'scrollTop', 'clientHeight', 'scrollHeight', 'count',
                'firstIndex', 'lastIndex', 'year', 'month', 'day', 'newerTop',
                'olderTop', 'rootTop', 'rootBottom', 'coveragePresent',
                'savedCountFunction', 'savedCountAfterFailure', 'historyReady', 'preferredBefore',
                'preferredAfter', 'editorHeightBefore', 'editorHeightAfter',
                'outerClientHeight', 'outerScrollHeight', 'pickerOpen',
                'backgroundChanged', 'colorChanged', 'iconBackgroundChanged',
                'statusVisible', 'statusHasSyncText', 'statusPlaceholderCount',
                'enteredYear', 'enteredMonth', 'enteredDay', 'newerVisibleChunkCalls',
                'lastNewerVisibleChunkCount', 'lastNewerVisibleChunkVisibleUntil',
                'newerButtonCount', 'latestButtonCount',
                'hoverMatches', 'hoverMedia', 'pointerFine', 'settingsButtonDisabled',
                'hostLightClass', 'requestedYear', 'requestedMonth', 'requestedDay',
                'documentReadyState',
                'mediaListingActions', 'mediaListingRequests', 'mediaListingSignatures',
            ]);
            const safe = Object.fromEntries(Object.entries(metrics).filter(([key, value]) =>
                allowed.has(key) && typeof value === 'number' && Number.isFinite(value)));
            process.stdout.write(`CI metrics: ${JSON.stringify(safe)}\n`);
        } catch { /* Drop malformed diagnostic data. */ }
    }
    const failure = line.replaceAll('\\', '/').match(/\[(desktop-chromium|mobile-chromium|android-chromium|mobile-webkit|desktop-firefox|desktop-firefox-editor-paste|sw-chromium|sw-firefox|sw-webkit)\].*?(src\/test\/e2e\/[A-Za-z0-9_-]+\.spec\.ts:\d+:\d+)/);
    if (failure && existsSync(failure[2].split(':')[0])) {
        process.stdout.write(`Failure: ${failure[1]} ${failure[2]}\n`);
    }
    const assertion = line.match(/^\s*(?:Error: )?expect\((?:received|locator)\)\.(?:not\.)?(to[A-Za-z]+)\(/);
    if (assertion) process.stdout.write(`Assertion: ${assertion[1]}\n`);
    // Emit only allowlisted numeric metrics, existing repository test paths, and
    // numeric locations, never titles, assertion values, excerpts, or arbitrary text.
    for (const match of line.replaceAll('\\', '/').matchAll(/(?:(?:src\/test|(?:packages|examples)\/[A-Za-z0-9_-]+\/test)\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(?:test|spec)\.[jt]s|scripts\/[A-Za-z0-9_-]+\.(?:mjs|js|ts)|node_modules\/(?:[@A-Za-z0-9_.-]+\/)+[A-Za-z0-9_.-]+\.(?:mjs|cjs|js))(?::\d+(?::\d+)?)?/g)) {
        const location = match[0];
        if (existsSync(location.split(':')[0]) && !reported.has(location)) {
            reported.add(location);
            process.stdout.write(`Test location: ${location}\n`);
        }
    }
    for (const kind of ['TimeoutError', 'AssertionError', 'TypeError', 'ReferenceError', 'SyntaxError', 'RangeError', 'EACCES', 'EADDRINUSE', 'ENOENT', 'EINVAL', 'ERR_MODULE_NOT_FOUND', 'ERR_NO_BUFFER_SPACE', 'Cannot find module', 'Could not resolve', 'Executable doesn\'t exist', 'Failed to launch', 'Execution context was destroyed', 'Test timeout of', 'Target page, context or browser has been closed']) {
        if (line.includes(kind) && !reported.has(kind)) {
            reported.add(kind);
            process.stdout.write(`Error category: ${kind}\n`);
        }
    }
    const vitest = vitestSummary.exec(line);
    if (vitest) {
        process.stdout.write(`${vitest[0].trim()}\n`);
        return;
    }

    const passed = passedWithDuration.exec(line);
    if (passed) {
        process.stdout.write(`${passed[1]} ${passed[2]}${passed[3] ? ` (${passed[3]})` : ''}\n`);
        return;
    }

    const skipped = skippedWithDuration.exec(line);
    if (skipped) {
        process.stdout.write(`${skipped[1]} skipped${skipped[2] ? ` (${skipped[2]})` : ""}\n`);
    }
}

let pending = "";
for await (const chunk of process.stdin) {
    const lines = `${pending}${chunk.toString()}`.split(/\r?\n/);
    pending = lines.pop() ?? "";
    for (const line of lines) printSummary(line);
}
if (pending) printSummary(pending);
