import type { Event, EventTemplate } from "nostr-tools";
import { waitNostr } from "nip07-awaiter";
import { isHex64 } from "./hex";
import type { LoginLogger } from "./logger";
import { createPublicKeyFormats } from "./keys";
import { bindNip44Cipher, type Nip44Cipher } from "./nip44";
import type { Nip07AuthError, Nip07AuthResult, Nip07Extension, Nip07Host } from "./nip07Types";

export type { Nip07AuthError, Nip07AuthResult, Nip07Extension, Nip07Host } from "./nip07Types";

/**
 * How long {@link Nip07AuthService.getPublicKey} waits for the extension by
 * default. The extension may show a prompt first (to unlock, or to allow the
 * read), so this leaves a person time to answer, and still ends a wait for an
 * extension that never answers.
 */
export const NIP07_GET_PUBLIC_KEY_TIMEOUT_MS = 60_000;

// --- NIP-07（ブラウザ拡張機能）認証サービス ---

/**
 * window.nostrの検出とNIP-07認証を担当するサービス
 * nip07-awaiterを利用してブラウザ拡張機能の注入タイミングを待機
 */
export class Nip07AuthService {
    /**
     * 捕捉したwindow.nostrの参照。
     */
    private capturedNostr: Nip07Extension | null;

    /** テスト用: waitNostrの代替関数 */
    private waitNostrFn: (
        timeout: number,
        options?: { signal?: AbortSignal },
    ) => Promise<Nip07Extension | undefined>;

    constructor(
        private windowObj: Nip07Host = globalThis,
        private logger: Pick<LoginLogger, "error"> = globalThis.console,
        waitNostrFn?: (
            timeout: number,
            options?: { signal?: AbortSignal },
        ) => Promise<Nip07Extension | undefined>,
    ) {
        // 構築時点でwindow.nostrを捕捉する
        this.capturedNostr = this.getValidNostr();
        this.waitNostrFn = waitNostrFn || waitNostr;
    }

    /**
     * windowObj.nostrが有効なNIP-07インターフェースを持つか確認し、持つなら返す
     */
    private getValidNostr(): Nip07Extension | null {
        const nostr: unknown = this.windowObj.nostr;
        return isNip07Extension(nostr) ? nostr : null;
    }

    /**
     * 捕捉済みのwindow.nostrが利用可能かどうかを返す
     */
    isAvailable(): boolean {
        return this.capturedNostr !== null;
    }

    /**
     * window.nostrが利用可能になるまでnip07-awaiterで待機し、見つかり次第capturedNostrを更新する。
     * nos2x等のdocument_endで注入される拡張機能にも対応。
     * 既定ではコンストラクターの host ではなくブラウザの window.nostr を待つ。
     * 別の場所を待つときは waitNostrFn を渡す。
     */
    async waitForExtension(
        maxWaitMs: number = 3000,
        options: { signal?: AbortSignal } = {},
    ): Promise<boolean> {
        if (this.isAvailable()) return true;

        let nostr: unknown;
        try {
            nostr = options.signal
                ? await this.waitNostrFn(maxWaitMs, options)
                : await this.waitNostrFn(maxWaitMs);
        } catch {
            return false;
        }
        // What the wait found is checked like the extension found at construction.
        if (isNip07Extension(nostr)) {
            this.capturedNostr = nostr;
            return true;
        }
        return false;
    }

    /**
     * NIP-07拡張機能から公開鍵を取得し、npub/nprofileを導出
     */
    async authenticate(
        options: { timeoutMs?: number } = {},
    ): Promise<Nip07AuthResult> {
        if (options.timeoutMs !== undefined) assertTimeout(options.timeoutMs);
        const nostr = this.capturedNostr;
        if (!nostr) {
            return { success: false, error: 'nip07_not_available' };
        }

        try {
            const read = await readPubkey(nostr, options.timeoutMs);
            if (!read.ok) return { success: false, error: read.error };
            const pubkeyHex = read.pubkeyHex;
            const { npub, nprofile } = createPublicKeyFormats(pubkeyHex);
            return {
                success: true,
                pubkeyHex,
                pubkeyData: { hex: pubkeyHex, npub, nprofile },
            };
        } catch (error) {
            if (typeof options.timeoutMs !== 'number' || options.timeoutMs <= 0) {
                this.logger.error('NIP-07 authentication failed:', error);
            }
            return { success: false, error: 'nip07_auth_error' };
        }
    }

    /**
     * The extension's public key, checked as {@link authenticate} checks it
     * (64 hex characters, returned in lowercase). As a session signer, this
     * lets the caller compare the extension's account with the session's.
     * Each call asks the extension, which may show a prompt.
     * Throws when there is no extension, it gives no key, the key is not 64
     * hex characters, or it does not answer within `timeoutMs` (default
     * {@link NIP07_GET_PUBLIC_KEY_TIMEOUT_MS}; 0 waits as long as it takes; a
     * negative or non-finite value throws a `TypeError`).
     */
    async getPublicKey(options: { timeoutMs?: number } = {}): Promise<string> {
        const timeoutMs = options.timeoutMs ?? NIP07_GET_PUBLIC_KEY_TIMEOUT_MS;
        assertTimeout(timeoutMs);
        const nostr = this.capturedNostr;
        if (!nostr) throw new Error('nip07_not_available');
        const read = await readPubkey(nostr, timeoutMs);
        if (!read.ok) throw new Error(read.error);
        return read.pubkeyHex;
    }

    /**
     * NIP-07経由でイベントに署名
     */
    async signEvent(event: EventTemplate): Promise<Event> {
        const nostr = this.capturedNostr;
        if (!nostr) {
            throw new Error('NIP-07 extension is not available');
        }
        return await nostr.signEvent(event);
    }

    /** The extension's NIP-44 encryption, or `undefined` when it has none. It may ask the user on each call. */
    get nip44(): Nip44Cipher | undefined {
        return bindNip44Cipher(this.capturedNostr?.nip44) ?? undefined;
    }
}

function assertTimeout(timeoutMs: number): void {
    // A negative or non-number limit would quietly mean "wait forever".
    if (!Number.isFinite(timeoutMs) || timeoutMs < 0) {
        throw new TypeError('timeoutMs must be 0 or a positive number of milliseconds');
    }
}

function isNip07Extension(value: unknown): value is Nip07Extension {
    return typeof value === "object"
        && value !== null
        && "getPublicKey" in value
        && typeof value.getPublicKey === "function"
        && "signEvent" in value
        && typeof value.signEvent === "function";
}

/**
 * Reads the extension's public key, within `timeoutMs` when it is positive.
 * The extension is outside our trust boundary: only a 64-hex key may become an
 * account identity. Throws what the extension throws, or on the timeout.
 */
async function readPubkey(
    nostr: Nip07Extension,
    timeoutMs?: number,
): Promise<{ ok: true; pubkeyHex: string } | { ok: false; error: Exclude<Nip07AuthError, 'nip07_not_available' | 'nip07_auth_error'> }> {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    try {
        const readPromise = Promise.resolve().then(() => nostr.getPublicKey());
        const rawPubkey: unknown = typeof timeoutMs === 'number' && timeoutMs > 0
            ? await Promise.race([
                readPromise,
                new Promise<never>((_, reject) => {
                    timeoutId = setTimeout(() => {
                        reject(new Error('nip07_identity_read_timeout'));
                    }, timeoutMs);
                }),
            ])
            : await readPromise;
        if (!rawPubkey) return { ok: false, error: 'nip07_no_pubkey' };
        if (!isHex64(rawPubkey)) return { ok: false, error: 'nip07_invalid_pubkey' };
        return { ok: true, pubkeyHex: rawPubkey.toLowerCase() };
    } finally {
        if (timeoutId !== undefined) clearTimeout(timeoutId);
    }
}
