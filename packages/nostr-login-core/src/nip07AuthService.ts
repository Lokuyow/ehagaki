import type { Event, EventTemplate } from "nostr-tools";
import { waitNostr } from "nip07-awaiter";
import { isHex64 } from "./hex";
import { createPublicKeyFormats, type PublicKeyData } from "./keys";

/** The part of a NIP-07 extension (`window.nostr`) the service uses. */
export interface Nip07Extension {
    getPublicKey: () => Promise<string>;
    signEvent: (event: EventTemplate) => Promise<Event>;
}

/**
 * Where the NIP-07 extension is injected: the browser's `window` in a page.
 *
 * Only the check when the service is constructed reads it. The default
 * `waitForExtension` waits through `nip07-awaiter`, which watches the
 * browser's `window.nostr`; pass `waitNostrFn` to wait somewhere else.
 */
export interface Nip07Host {
    nostr?: unknown;
}

/** The result of reading the account from the extension. */
export interface Nip07AuthResult {
    success: boolean;
    /** `nip07_not_available`, `nip07_no_pubkey`, `nip07_invalid_pubkey` or `nip07_auth_error`. */
    error?: string;
    pubkeyHex?: string;
    pubkeyData?: PublicKeyData;
}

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
        private windowObj: Nip07Host = globalThis as Nip07Host,
        private console: Pick<Console, "error"> = globalThis.console,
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

        let nostr: Nip07Extension | undefined;
        try {
            nostr = options.signal
                ? await this.waitNostrFn(maxWaitMs, options)
                : await this.waitNostrFn(maxWaitMs);
        } catch {
            return false;
        }
        if (nostr) {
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
        const nostr = this.capturedNostr;
        if (!nostr) {
            return { success: false, error: 'nip07_not_available' };
        }

        let timeoutId: ReturnType<typeof setTimeout> | undefined;

        try {
            const readPromise = Promise.resolve().then(
                () => nostr.getPublicKey(),
            );
            const timeoutMs = options.timeoutMs;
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

            if (!rawPubkey) {
                return { success: false, error: 'nip07_no_pubkey' };
            }
            // The extension is outside our trust boundary: only a 64-hex key
            // may become an account identity.
            if (!isHex64(rawPubkey)) {
                return { success: false, error: 'nip07_invalid_pubkey' };
            }
            const pubkeyHex = rawPubkey.toLowerCase();

            const { npub, nprofile } = createPublicKeyFormats(pubkeyHex);

            return {
                success: true,
                pubkeyHex,
                pubkeyData: { hex: pubkeyHex, npub, nprofile },
            };
        } catch (error) {
            if (typeof options.timeoutMs !== 'number' || options.timeoutMs <= 0) {
                this.console.error('NIP-07認証エラー:', error);
            }
            return { success: false, error: 'nip07_auth_error' };
        } finally {
            if (timeoutId !== undefined) {
                clearTimeout(timeoutId);
            }
        }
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
}

function isNip07Extension(value: unknown): value is Nip07Extension {
    return typeof value === "object"
        && value !== null
        && "getPublicKey" in value
        && typeof value.getPublicKey === "function"
        && "signEvent" in value
        && typeof value.signEvent === "function";
}
