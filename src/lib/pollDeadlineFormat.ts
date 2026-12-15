/** 締め切りの日時を整形する。Intl.DateTimeFormat の生成は重いので、ロケールごとに 1 つを使い回す */
const dateFormatters = new Map<string, Intl.DateTimeFormat>();

export function formatPollDeadline(endsAtSeconds: number, localeValue: string | null | undefined): string {
    const date = new Date(endsAtSeconds * 1000);
    // アプリのロケールは限られるので上限は設けない（未設定は空文字のキーで既定のロケール）
    const cacheKey = localeValue ?? "";
    try {
        let formatter = dateFormatters.get(cacheKey);
        if (!formatter) {
            formatter = new Intl.DateTimeFormat(localeValue ?? undefined, { dateStyle: "medium", timeStyle: "short" });
            dateFormatters.set(cacheKey, formatter);
        }
        return formatter.format(date);
    } catch {
        return date.toLocaleString();
    }
}
