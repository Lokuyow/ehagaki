/**
 * How eHagaki shows a passkey error: the translated message, then the failed
 * step in full-width parentheses for diagnosis (`splitPasskeyErrorDetail` from
 * the login package gives the code and the step).
 */
export function appendPasskeyErrorDetail(message: string, detail: string | null): string {
    return detail ? `${message}（${detail}）` : message;
}
