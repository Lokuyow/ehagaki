/**
 * NIP-46's `auth_url`: the remote signer wants its user to approve on a web
 * page before it answers. The client decides how to show that page
 * (`Nip46ServiceOptions.onApprovalNeeded`); nothing here opens or loads it.
 */
import type { LoginLogger } from '../logger';
import { NIP46_APPROVAL_WAIT_MS } from './constants';
import type { Nip46LogFailureReason } from './logging';
import type { Nip46Approval } from './types';

const MAX_URL_LENGTH = 4_096;

/** Whom to hand an approval to. Without it, a login that needs one fails. */
export interface ApprovalOptions {
    onApprovalNeeded: (approval: Nip46Approval) => void;
    logger: Pick<LoginLogger, 'debug' | 'error'>;
    /** Aborted when the login is not wanted any more. */
    signal?: AbortSignal;
}

/**
 * The page's address, or null for one that must not be offered. The remote
 * signer can write anything there. `user@host` is refused: it only makes one
 * host look like another.
 */
export function readApprovalUrl(value: unknown): string | null {
    if (typeof value !== 'string' || value.length > MAX_URL_LENGTH) return null;
    try {
        const { protocol, username, password, href } = new URL(value);
        return protocol === 'https:' && !username && !password ? href : null;
    } catch {
        return null;
    }
}

/**
 * Offers the page to the user. Returns what takes the offer back once the
 * answer is there, or null when the page must not be offered. `giveUp` is
 * called at most once: when the user, or the time, ends the wait.
 */
export function offerApproval(
    { onApprovalNeeded, logger, signal }: ApprovalOptions,
    value: unknown,
    giveUp: () => void,
): (() => void) | null {
    const url = readApprovalUrl(value);
    if (!url || signal?.aborted) {
        logger.debug('[NIP-46] approval page not offered', { reason: 'auth-challenge' satisfies Nip46LogFailureReason });
        return null;
    }
    const ended = new AbortController();
    const end = (): void => {
        clearTimeout(timer);
        signal?.removeEventListener('abort', cancel);
        ended.abort();
    };
    const cancel = (): void => {
        if (ended.signal.aborted) return;
        end();
        giveUp();
    };
    const timer = setTimeout(cancel, NIP46_APPROVAL_WAIT_MS);
    signal?.addEventListener('abort', cancel);
    logger.debug('[NIP-46] waiting for an approval on a web page');
    try {
        onApprovalNeeded({ url, signal: ended.signal, cancel });
    } catch {
        // Not with the error: it may hold the address, which can have a secret in it.
        logger.error('[NIP-46] onApprovalNeeded failed', { reason: 'unexpected' satisfies Nip46LogFailureReason });
        cancel();
    }
    return end;
}
