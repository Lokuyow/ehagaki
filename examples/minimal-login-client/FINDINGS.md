# 最小クライアントで見つかったこと

`@ehagaki/nostr-login-core` を eHagaki 以外のクライアントの立場で組み立ててみて、わかったことのメモです。計画の PR 5 で `docs/AUTH_ARCHITECTURE.md` に移し、「未決：`authService.ts` を移すか」の結論に使います。API の変更はこの例ではせず、別の PR にします。

確かめた方式：nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、Lite での投稿（PR 3）。NIP-46（bunker、nostrconnect）と Nosskey（PR 4）。

## 組み立てに使った部品

| 部品 | 使い方 |
| --- | --- |
| `keyStorage`（`KeyStorage`） | 平文の nsec の保存と読み出し、メモリ上の鍵 |
| `storageKeys` | `nostr-secret-key-<pubkey>`、`nostr-secret-key-passkey-<pubkey>` のキー |
| `nip49`（`createInlineNip49Codec`、`decryptNcryptsec`） | パスワードでの暗号化と解除 |
| `passkeyUnlock`（`createPasskeyUnlock`、記録の `serialize` / `parse`） | パスキーで鍵を包む、解く、手放す |
| `nip07AuthService`（`Nip07AuthService`） | 拡張機能の検出と公開鍵の読み取り。署名者としても渡す |
| `nip46Service`（`Nip46Service`）と `nip46/clientKeyProtection`（`createBrowserClientKeyProtection`） | bunker と nostrconnect の接続、セッションの保存と復元（クライアント鍵は封をして保存）、切断、署名者 |
| `nosskey/nosskeyService`（`createNosskeyService`）と `nosskey/nosskeyErrors` | Nosskey の iframe、承認の表示状態、公開鍵の読み取り、署名者 |
| `sessionLiveness`（`isSameAuthSession`） | Nosskey の署名者が、始めたときのセッションのままかを確かめる |
| `sessionSecretKey`（`readSessionSecretKey`） | セッションのアカウントの nsec だけを返す |
| `nostrAuthService`（`NostrAuthService`）と `sessionSigner` | セッションに結び付いた署名者。中断とアカウントの確認つき |
| `session`（`SessionAuthSnapshot`）、`keys`、`hex`、`relayUrl` | 状態の型、nsec の確認と公開鍵の導出、リレー URL の確認 |

部品はどれも使う側の状態や保存先を引数で受け取るので、eHagaki のコードなしで組み立てられました（`test/boundary.test.ts` で確かめています）。

## 自前で書いたこと

ログインの流れ（`src/loginClient.ts`）は、パッケージに部品がなく、ほぼ自前で書きました。eHagaki では `authService.ts` が受け持っている部分です。コメントと空行を除いて、PR 3 の時点で約 260 行、NIP-46 と Nosskey を足して約 440 行です（競合の扱いだけで約 60 行）。

- **方式の切り替え**：どの方式でログインしたかをセッションの記録として保存し、再読み込みのあとにそれを見て復元の手順を選ぶ。
- **前のセッションの後始末**：別の方式やアカウントでログインするとき、NIP-46 の接続と保存したセッション、Nosskey の承認、メモリ上の nsec を片付ける。片付け忘れると、前のアカウントのリモート署名の接続が残る。
- **遅れて届いた結果を捨てる**：拡張機能、bunker、nostrconnect、Nosskey の応答が、ほかのログインやログアウトのあとに届いたら使わない。NIP-46 のサービスは応答を返す前に接続を持ってしまうので、使わない接続は切る。新しいログインを始めたら、待っている nostrconnect は取り消す。
- **署名役のアカウント違いの扱い**：`setIdentityMismatchHandler` が知らせるのは保存したセッションのアカウントなので、それがまだ今のセッションのときだけログアウトする（eHagaki の `appAccountSessionController.ts` と同じ）。
- **保存のしかたの判定**：保存した値が nsec か ncryptsec か、何もなくパスキーの記録だけがあるかで、平文・暗号化・パスキー・保存しないのどれかを判断する。eHagaki の `AuthService.getSecretKeyStorageMode` と同じ判断を書き直した。
- **ロック中の状態**：暗号化した鍵やパスキーで守った鍵は、解除するまで「ロック中」としてどのアカウントの何を待っているかを持つ。
- **ログアウト**：保存した鍵、パスキーの記録（`forget` も呼ぶ）、メモリ上の鍵、セッションの記録を消す。
- **保存し直し**：同じアカウントで別の保存のしかたを選んだとき、前の保存を消してから新しい形で保存する。

部品を組み合わせることはできましたが、どのクライアントも同じことを書くことになりそうです。とくに「保存のしかたの判定」「ロック中の状態」「前のセッションの後始末」は、間違えると鍵を消したり、古い鍵や別のアカウントで署名したりするので、パッケージにあるとよい部分です。

NIP-46 と Nosskey を足しても、増えたのは方式ごとのログインと復元が中心で、切り替えと後始末の判断が方式の数だけ複雑になりました。この「セッションの管理」（方式の記録、復元の分岐、後始末、ログアウト）が、`authService.ts` を移すかどうかの判断の材料です。結論は PR 5 で出します。

## API の問題

API の変更は別の PR で行います。

1. **`resolveSessionSigner` の `providers` がすべて必須**：使わない `nip46`、`parentClient`、`nosskey` にも `() => null` を渡す必要がある。省略できるとよい。
2. **nsec の署名者がない**：`createSecretKeySigner` は使う側が用意する（eHagaki は `@rx-nostr/crypto` の `seckeySigner`、この例は nostr-tools の `finalizeEvent`）。パッケージに既定の実装があってもよい。
3. **`KeyStorage` に ncryptsec を保存する呼び出しがない**：`saveToStorage` は保存した文字列をメモリ上の鍵にもするので、ncryptsec を渡すとメモリ上の鍵が ncryptsec になる。この例は `localStorage` に直接書いた。
4. **`KeyStorage` のログが日本語**：「鍵の保存に失敗」など。`keys.ts` の警告文（レビューのメモにあるもの）と同じく、ほかのクライアントでは英語かコードがよい。コンストラクターは `Console` 全体を求めるが、使うのは `error` だけ。
5. **NIP-49 の解除の入口が 2 つある**：`Nip49Codec.decrypt` と `decryptNcryptsec`（形式の確認と scrypt のコストの上限つき）。保存した値を解くなら後者を使うべきだが、名前からはわかりにくい。`keySecurityByte` もどれを選ぶべきか使う側にはわからない（この例は eHagaki と同じ `NIP49_KEY_SECURITY_BYTE_INSECURE`）。
6. **パスキーの記録の保存が使う側の仕事**：`serializePasskeyUnlockRecord` / `parsePasskeyUnlockRecord` と保存キーはあるが、読み書きと `forget` の呼び出しは使う側が組み合わせる。
7. **`Nip07Host` が「弱い型」**：プロパティがすべて省略可能なので、`Window` に `nostr` を宣言していないクライアントが `window` を渡すと TypeScript が TS2559 で拒む（`interface Nip07Host { nostr?: unknown }` に `window` を渡す小さな例で確かめた）。この例は eHagaki と同じ TypeScript のプログラムで型を確かめているため、eHagaki の `Window.nostr` の宣言で通ってしまう。
8. **`Nip07AuthService` に `getPublicKey` がない**：署名者として渡すと `bindSigner` がセッションの公開鍵で補う。動くが、拡張機能の公開鍵を確かめる機会がない。
9. **NIP-46 の保存は呼び出しが分かれている**：接続のあとに `saveSession(storage, pubkey)`、復元は静的な `Nip46Service.loadSession(storage, pubkey, service.clientKeyProtection)` のあとに `restoreSessionInBackground` と `bindSessionPersistence`、ログアウトは `disconnect` と静的な `Nip46Service.clearSession`。どれかを忘れると、復元できないか、セッションが残る。eHagaki の `authRestoreUtils.ts` と同じ手順を書き直した。
10. **NIP-46 の失敗がコードでなくメッセージ**：`connect` や nostrconnect は `Error` のメッセージ（"Invalid bunker URL" など）で失敗を伝える。Nosskey は `NosskeyError` のコードを返すので、そろっていない。eHagaki は `nip46ErrorMessages` でメッセージを見分けている。
11. **nostrconnect の既定のリレーがない**：URI に載せるリレーの候補は eHagaki のアプリ（`src/lib/nip46ConnectUiUtils.ts`）にあり、パッケージにない。この例はその 4 つを写した。
12. **クライアント鍵の封の保存先が eHagaki の名前**：`createBrowserClientKeyProtection` は IndexedDB の `ehagaki-device-keys` を使う。同じオリジンの別のクライアントと鍵を共有してしまう（レビューのメモにあるもの）。
13. **Nosskey の署名者がセッションを確かめない**：`providers.nosskey(auth, isActive)` で受けた `isActive` だけでは、ログアウトや切り替えのあとの署名を止められない。この例は eHagaki と同じく `isSameAuthSession(session.value, auth)` を足した。パッケージの側で確かめてもよい。
14. **Nosskey の承認の画面は使う側の仕事**：パッケージは表示するかどうか（`state.visible`）を伝えるだけで、覆い、背景の `inert`、Escape での中止は使う側が書く（この例は約 20 行。eHagaki の `NosskeyApprovalLayer.svelte` はフォーカスの戻し先まで扱う）。テーマは `<html class="dark">` で決まり、ほかのクライアントの書き方に合わない（レビューのメモにあるもの）。
15. **nostrconnect の URI は `ready` のあとに読む必要がある**：`startNostrConnect` はリレーにつなぐ前に返り、`connectionUri` は答えたリレーだけに絞った URI に `ready` のあとで変わる（getter）。先に読むと、つながらないリレーを含む URI を見せ、購読の前に署名アプリが答えると応答を取りこぼす（NIP-46 の応答は保存されない）。最初の版のこの例はこれを間違え、レビューで直した。`ready` を待ってから URI を返す形のほうが間違えにくい。また `ready` は購読を頼んだ時点で解決し、REQ がリレーに届くのはその少しあと。

## 依存の重さ

ユーザーと決めたとおり、依存を減らす作業はせず、気づいたことを PR 5 の一覧に入れます。

- **peerDependencies**：`nostr-tools`（必須）、`rx-nostr`（optional。NIP-42 の型だけ）、`ipaddr.js`（NIP-46 のリレーの確認だけ）、`nip07-awaiter`（NIP-07 だけ）、`nosskey-iframe`（Nosskey だけ。`0.2.1` に固定）。
- **インストール**：npm 7 以降は optional でない peer を自動で入れるので、NIP-07 や Nosskey を使わないクライアントにも `ipaddr.js`（84 KB）、`nip07-awaiter`（92 KB）、`nosskey-iframe`（260 KB）が入る。どれも小さいが、機能ごとの peer は `peerDependenciesMeta` で optional にできる。`nosskey-iframe` の版の固定は、ほかのクライアントの版とぶつかりやすい。
- **バンドル**：サブパスごとの import なので、使わない部品はバンドルに入らない。PR 3 の時点では `ipaddr.js` と `nosskey-iframe` は入らず、NIP-49（scrypt）は最初に使うときに読み込まれ、最初に読む JavaScript は 144 KB（gzip で 50 KB）だった。大半は nostr-tools（署名、`SimplePool`）。
- **NIP-46 と Nosskey を足したあと**：最初に読む JavaScript は 163 KB（gzip で 56 KB）。NIP-46 の本体（`nip46Runtime`、52 KB）と `nosskey-iframe`（5 KB）は、最初に使うときに読み込まれた。ただし `ipaddr.js`（約 14 KB、gzip で 4 KB）は最初に読むほうに入る。`nip46Service.ts` が保存したセッションの読み書き（`nip46/sessionStorage.ts`）を静的に import し、それが `nip46/relayUrls.ts`（ループバックの判定）経由で `ipaddr.js` を読むため、`Nip46Service` を使うだけで入る。
- **型**：パッケージの `.ts` をそのまま読むので、使う側は TypeScript をそのまま変換できるバンドラーが要る（README のとおり）。

## Lite

- `configureHostOwned({ submit })` だけで投稿まで通った。受け取る `{ content, tags }` から kind 1 を作るのはわかりやすかった。
- 返信や引用（`context`）から `e` / `p` / `q` タグを組み立てる処理は、使う側が書く必要がある。この例では扱っていない。
- Lite の配布物はリポジトリでビルドしたもの（`dist-web-component/host-owned/`）を使う。npm で配っていないので、ほかのクライアントは今は手元でビルドするしかない。

## Nosskey の iframe（nosskey.app）

- 計画では、まず nosskey.app の iframe が eHagaki 以外のオリジンで動くかを確かめることになっていた。この作業の環境からは nosskey.app に接続できず、確かめられていない。ローカルの `npm run dev:minimal-login-client`（`http://localhost:5173/`）で「Nosskey でログイン」を押して確かめる必要がある。
- `nosskey-iframe` の README によると、受け入れる親のオリジンは iframe を配る側（nosskey.app）が決める（`allowedOrigins` と `Content-Security-Policy: frame-ancestors`）。参考実装は、承認したオリジンを「信頼済み」として覚える作りとされている。どのオリジンでも動くかは nosskey.app の設定しだいで、パッケージからは変えられない。
- E2E では nosskey.app を同じ `postMessage` の約束（`nosskey:ready`、`nosskey:request`、`nosskey:response`、`nosskey:visibility`）で答える偽のページに置き換えた。
