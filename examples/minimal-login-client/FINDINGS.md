# 最小クライアントで見つかったこと

`@ehagaki/nostr-login-core` を eHagaki 以外のクライアントの立場で組み立ててみて、わかったことのメモです。計画の PR 5 で `docs/AUTH_ARCHITECTURE.md` に移し、「未決：`authService.ts` を移すか」の結論に使います。API の変更はこの例ではせず、別の PR にします。

この PR（PR 3）で確かめた方式：nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、Lite での投稿。NIP-46 と Nosskey は PR 4 で足します。

## 組み立てに使った部品

| 部品 | 使い方 |
| --- | --- |
| `keyStorage`（`KeyStorage`） | 平文の nsec の保存と読み出し、メモリ上の鍵 |
| `storageKeys` | `nostr-secret-key-<pubkey>`、`nostr-secret-key-passkey-<pubkey>` のキー |
| `nip49`（`createInlineNip49Codec`、`decryptNcryptsec`） | パスワードでの暗号化と解除 |
| `passkeyUnlock`（`createPasskeyUnlock`、記録の `serialize` / `parse`） | パスキーで鍵を包む、解く、手放す |
| `nip07AuthService`（`Nip07AuthService`） | 拡張機能の検出と公開鍵の読み取り。署名者としても渡す |
| `sessionSecretKey`（`readSessionSecretKey`） | セッションのアカウントの nsec だけを返す |
| `nostrAuthService`（`NostrAuthService`）と `sessionSigner` | セッションに結び付いた署名者。中断とアカウントの確認つき |
| `session`（`SessionAuthSnapshot`）、`keys`、`hex`、`relayUrl` | 状態の型、nsec の確認と公開鍵の導出、リレー URL の確認 |

部品はどれも使う側の状態や保存先を引数で受け取るので、eHagaki のコードなしで組み立てられました（`test/boundary.test.ts` で確かめています）。

## 自前で書いたこと

ログインの流れ（`src/loginClient.ts`、約 270 行）は、パッケージに部品がなく、ほぼ自前で書きました。eHagaki では `authService.ts` が受け持っている部分です。

- **方式の切り替え**：nsec と NIP-07 のどちらでログインしたかをセッションの記録として保存し、再読み込みのあとにそれを見て復元の手順を選ぶ。
- **保存のしかたの判定**：保存した値が nsec か ncryptsec か、何もなくパスキーの記録だけがあるかで、平文・暗号化・パスキー・保存しないのどれかを判断する。eHagaki の `AuthService.getSecretKeyStorageMode` と同じ判断を書き直した。
- **ロック中の状態**：暗号化した鍵やパスキーで守った鍵は、解除するまで「ロック中」としてどのアカウントの何を待っているかを持つ。
- **ログアウト**：保存した鍵、パスキーの記録（`forget` も呼ぶ）、メモリ上の鍵、セッションの記録を消す。
- **保存し直し**：同じアカウントで別の保存のしかたを選んだとき、前の保存を消してから新しい形で保存する。

部品を組み合わせることはできましたが、どのクライアントも同じことを書くことになりそうです。とくに「保存のしかたの判定」と「ロック中の状態」は、間違えると鍵を消したり古い鍵で署名したりするので、パッケージにあるとよい部分です。結論は PR 4（NIP-46 の復元と切断、Nosskey）を足してから出します。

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

## 依存の重さ

ユーザーと決めたとおり、依存を減らす作業はせず、気づいたことを PR 5 の一覧に入れます。

- **peerDependencies**：`nostr-tools`（必須）、`rx-nostr`（optional。NIP-42 の型だけ）、`ipaddr.js`（NIP-46 のリレーの確認だけ）、`nip07-awaiter`（NIP-07 だけ）、`nosskey-iframe`（Nosskey だけ。`0.2.1` に固定）。
- **インストール**：npm 7 以降は optional でない peer を自動で入れるので、NIP-07 や Nosskey を使わないクライアントにも `ipaddr.js`（84 KB）、`nip07-awaiter`（92 KB）、`nosskey-iframe`（260 KB）が入る。どれも小さいが、機能ごとの peer は `peerDependenciesMeta` で optional にできる。`nosskey-iframe` の版の固定は、ほかのクライアントの版とぶつかりやすい。
- **バンドル**：サブパスごとの import なので、使わない部品はバンドルに入らない。この例のビルドでは、`ipaddr.js` と `nosskey-iframe` は入らず、NIP-49（scrypt）は最初に使うときに読み込まれた。最初に読む JavaScript は 144 KB（gzip で 50 KB）で、大半は nostr-tools（署名、`SimplePool`）。
- **型**：パッケージの `.ts` をそのまま読むので、使う側は TypeScript をそのまま変換できるバンドラーが要る（README のとおり）。

## Lite

- `configureHostOwned({ submit })` だけで投稿まで通った。受け取る `{ content, tags }` から kind 1 を作るのはわかりやすかった。
- 返信や引用（`context`）から `e` / `p` / `q` タグを組み立てる処理は、使う側が書く必要がある。この例では扱っていない。
- Lite の配布物はリポジトリでビルドしたもの（`dist-web-component/host-owned/`）を使う。npm で配っていないので、ほかのクライアントは今は手元でビルドするしかない。
