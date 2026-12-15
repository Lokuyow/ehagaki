/** setTimeout に渡せる最大の待ち時間（約 24.8 日）。これより先の締め切りは途中で待ち直す */
const MAX_TIMEOUT_MS = 2_147_483_647;
const MAX_DATE_FORMATTERS = 16;
const DEFAULT_LOCALE_KEY = "__default__";

interface DeadlineListener {
    deadlineMs: number;
    onReach: () => void;
}

const listeners = new Set<DeadlineListener>();
let timerId: ReturnType<typeof setTimeout> | null = null;
let scheduledTargetMs = Infinity;

function clearScheduledTimer(): void {
    if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
    }
    scheduledTargetMs = Infinity;
}

function findEarliestDeadlineMs(): number {
    let earliest = Infinity;
    for (const listener of listeners) {
        if (listener.deadlineMs < earliest) earliest = listener.deadlineMs;
    }
    return earliest;
}

function scheduleFor(nowMs: number): void {
    if (listeners.size === 0) {
        clearScheduledTimer();
        return;
    }
    const earliest = findEarliestDeadlineMs();
    const delayMs = Math.min(Math.max(earliest - nowMs, 0), MAX_TIMEOUT_MS);
    const targetMs = nowMs + delayMs;
    if (timerId !== null && scheduledTargetMs <= targetMs) return;
    clearScheduledTimer();
    scheduledTargetMs = targetMs;
    timerId = setTimeout(flushDeadlines, delayMs);
}

function flushDeadlines(): void {
    timerId = null;
    scheduledTargetMs = Infinity;
    const nowMs = Date.now();
    const due: DeadlineListener[] = [];
    for (const listener of listeners) {
        if (listener.deadlineMs <= nowMs) due.push(listener);
    }
    for (const listener of due) listeners.delete(listener);
    for (const listener of due) listener.onReach();
    scheduleFor(Date.now());
}

/**
 * 締め切り到達の通知を購読する。表示中の全 PollSummary で単一の setTimeout だけを共有し、
 * 最も早い締め切り（上限 MAX_TIMEOUT_MS）で起床して、到達した購読者だけに通知する。
 */
export function subscribePollDeadline(deadlineMs: number, onReach: () => void): () => void {
    const listener: DeadlineListener = { deadlineMs, onReach };
    listeners.add(listener);
    scheduleFor(Date.now());
    return () => {
        if (!listeners.delete(listener)) return;
        if (listeners.size === 0) {
            clearScheduledTimer();
            return;
        }
        if (findEarliestDeadlineMs() > scheduledTargetMs) {
            clearScheduledTimer();
            scheduleFor(Date.now());
        }
    };
}

const dateFormatters = new Map<string, Intl.DateTimeFormat>();

/** ロケールごとの Intl.DateTimeFormat を再利用して締め切り時刻を整形する */
export function formatPollDeadline(endsAtSeconds: number, localeValue: string | null | undefined): string {
    const date = new Date(endsAtSeconds * 1000);
    const cacheKey = localeValue ?? DEFAULT_LOCALE_KEY;
    try {
        let formatter = dateFormatters.get(cacheKey);
        if (formatter) {
            dateFormatters.delete(cacheKey);
            dateFormatters.set(cacheKey, formatter);
        } else {
            formatter = new Intl.DateTimeFormat(localeValue ?? undefined, {
                dateStyle: "medium",
                timeStyle: "short",
            });
            dateFormatters.set(cacheKey, formatter);
            if (dateFormatters.size > MAX_DATE_FORMATTERS) {
                const oldestKey = dateFormatters.keys().next().value;
                if (oldestKey !== undefined) dateFormatters.delete(oldestKey);
            }
        }
        return formatter.format(date);
    } catch {
        return date.toLocaleString();
    }
}
