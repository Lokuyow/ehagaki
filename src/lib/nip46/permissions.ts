/**
 * Permissions eHagaki asks a NIP-46 remote signer for, and how a refusal
 * is recognized.
 */

/**
 * NIP-46 connect時にリモートサイナーへ要求するパーミッション。
 * 要求パーミッションを扱うリモートサイナーでは、
 * クライアントが利用する操作の許可設定に使われる。
 * リモートサイナー実装によっては、この要求を参照しない場合がある。
 * - get_public_key — ログイン完了時のユーザー公開鍵取得
 * - sign_event:1 — ショートテキストノート（投稿）
 * - sign_event:36 — Sensitive Content Payload
 * - sign_event:1111 — NIP-22 comment
 * - sign_event:5 — NIP-09 Event Deletion Request（投稿削除リクエスト）
 * - sign_event:42 — NIP-28 チャンネルメッセージ（パブリックチャット投稿）
 * - sign_event:1068 — NIP-88 Poll（アンケート投稿）
 * - sign_event:1018 — NIP-88 Poll Response（アンケートへの投票）
 * - sign_event:10063 — BUD-03 Blossom server list（アップロード先 publish）
 * - sign_event:10096 — NIP-96 File Server Preference（アップロード先 publish）
 * - sign_event:22242 — NIP-42 Relay Authentication（リレー認証）
 * - sign_event:27235 — NIP-98 HTTP認証（ファイルアップロード）
 * - sign_event:24242 — Blossom / BUD-11 HTTP認証（ファイルアップロード）
 * - sign_event:9734 — NIP-57 Zap request（LNURL callback に渡す。リレーには publish しない）
 */
export const NIP46_REQUESTED_PERMISSIONS = [
    'get_public_key',
    'sign_event:1',
    'sign_event:6',
    'sign_event:7',
    'sign_event:16',
    'sign_event:36',
    'sign_event:1111',
    'sign_event:5',
    'sign_event:42',
    'sign_event:1068',
    'sign_event:1018',
    'sign_event:10063',
    'sign_event:10096',
    'sign_event:22242',
    'sign_event:27235',
    'sign_event:24242',
    'sign_event:9734',
] as const;

export const NIP46_REQUESTED_PERMS = NIP46_REQUESTED_PERMISSIONS.join(',');

export function isNoPermissionError(error: unknown): boolean {
    const message = (
        error instanceof Error
            ? error.message
            : typeof error === 'string'
                ? error
                : ''
    ).trim().toLowerCase();

    if (!message) {
        return false;
    }

    return message.includes('no permission')
        || message.includes('permission denied')
        || message.includes('forbidden')
        || message.includes('not allowed');
}
