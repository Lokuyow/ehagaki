import type { KeyttenLocale, KeyttenMethod } from "keytten";

/** What the page writes itself. Every fixed text is in index.html. */
const ja = {
    title: "keytten デモ",
    checking: "前回のログインを確認しています…",
    signedOut: "ログインしていません",
    locked: "保存した秘密鍵はロック中です",
    signedIn: (method: string) => `ログイン中（${method}）`,
    methods: { nip07: "ブラウザー拡張機能", nosskey: "Nosskey", nip46: "リモートサイナー", nsec: "秘密鍵", npub: "見るだけ" } as Record<KeyttenMethod, string>,
    loggedIn: "ログインしました",
    created: "アカウントを作りました",
    cancelled: "ログインをやめました",
    notRestored: (code: string) => `前回のログインを戻せませんでした（${code}）`,
    encrypting: "暗号化しています…",
    decrypting: "暗号化しました。元に戻しています…",
    decrypted: (end: string) => `暗号化して、元に戻せました（暗号文の末尾：${end}）`,
    different: "元の文に戻りませんでした",
    windowNostr: "window.nostr から公開鍵を読めました",
    failed: (reason: string) => `失敗しました：${reason}`,
    copied: "コピーしました",
    notCopied: "コピーできませんでした。コードを選んでコピーしてください",
    account: "アカウント",
    accountOf: (name: string) => `アカウント：${name}`,
    applied: "設定を反映しました",
    noProfile: "プロフィールは見つかりませんでした",
};

const en: typeof ja = {
    title: "keytten demo",
    checking: "Checking your last login…",
    signedOut: "Not logged in",
    locked: "The saved secret key is locked",
    signedIn: (method) => `Logged in (${method})`,
    methods: { nip07: "browser extension", nosskey: "Nosskey", nip46: "remote signer", nsec: "secret key", npub: "view only" },
    loggedIn: "Logged in",
    created: "The account was created",
    cancelled: "The login was cancelled",
    notRestored: (code) => `The last login could not be restored (${code})`,
    encrypting: "Encrypting…",
    decrypting: "Encrypted. Decrypting it again…",
    decrypted: (end) => `Encrypted and decrypted again (the encrypted text ends with ${end})`,
    different: "The decrypted text is not the same",
    windowNostr: "Read the public key from window.nostr",
    failed: (reason) => `Failed: ${reason}`,
    copied: "Copied",
    notCopied: "Could not copy. Select the code and copy it",
    account: "Account",
    accountOf: (name) => `Account: ${name}`,
    applied: "The settings are applied",
    noProfile: "No profile was found",
};

export const TEXT: Record<KeyttenLocale, typeof ja> = { ja, en };
