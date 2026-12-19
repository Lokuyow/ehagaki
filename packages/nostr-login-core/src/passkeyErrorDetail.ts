/**
 * Passkey errors travel as plain error codes. A detail of where the step
 * failed (see `PasskeyFailureDetail`) rides after `#`, so the code still
 * picks the message and the detail is shown next to it for diagnosis.
 */
const SEPARATOR = '#';
const DETAIL_PATTERN = /^[A-Za-z:-]{1,80}$/;

export function withPasskeyErrorDetail(code: string, detail?: string): string {
    return detail && DETAIL_PATTERN.test(detail) ? `${code}${SEPARATOR}${detail}` : code;
}

export function splitPasskeyErrorDetail(error: string): { code: string; detail: string | null } {
    const index = error.indexOf(SEPARATOR);
    if (index < 0) return { code: error, detail: null };
    const detail = error.slice(index + 1);
    return { code: error.slice(0, index), detail: DETAIL_PATTERN.test(detail) ? detail : null };
}

/** The message with the detail after it, when there is one. */
export function appendPasskeyErrorDetail(message: string, detail: string | null): string {
    return detail ? `${message}（${detail}）` : message;
}
