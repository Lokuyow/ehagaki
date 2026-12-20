# nostr-login-core 最小クライアント

`@ehagaki/nostr-login-core` を「eHagaki 以外の Nostr クライアント」の立場で使ってみるための例です。eHagaki のアプリコード（`src/`）は import せず、パッケージとその peerDependencies だけで、ログイン、署名、投稿を組み立てます。投稿の入力欄には Host-owned Composer Lite を使います。

検証の結果は [FINDINGS.md](FINDINGS.md) にまとめています。GitHub Pages には載せていません。

## できること

- nsec でのログイン。保存のしかたは 4 通りです。
  - 暗号化せずに保存（`KeyStorage`）
  - パスワードで暗号化して保存（NIP-49。`createInlineNip49Codec`）
  - パスキーで保護して保存（`createPasskeyUnlock`。パスワードは使わない）
  - 保存しない（ページを閉じるとログアウト）
- ブラウザ拡張機能（NIP-07。`Nip07AuthService`）でのログイン
- 再読み込みのあとのセッションの復元（暗号化した鍵はパスワード、パスキーで守った鍵はパスキーで解除）
- ログアウト（この端末に保存した鍵とパスキーの記録も消す）
- Lite から受け取った `{ content, tags }` で kind 1 を作り、セッションの署名者（`NostrAuthService`）で署名して、nostr-tools の `SimplePool` でリレーに送る

返信や引用（Lite の `context`）、NIP-46、Nosskey はまだ扱いません。NIP-46 と Nosskey は計画の次の PR で足します。

## 動かし方

リポジトリのルートで実行します。Lite の配布物を先に作り、そのあと例の開発サーバーを起動します。

```
npm run build:web-component
npm run dev:minimal-login-client
```

投稿先のリレーは、ページの URL の `?relay=` で指定します（複数可）。指定がなければ `wss://relay.damus.io/` と `wss://nos.lol/` に送ります。パスキーは `localhost` か https のページでしか使えません。

## ファイル

| ファイル | 内容 |
| --- | --- |
| `src/loginClient.ts` | ログインの流れ。方式ごとのログイン、保存、再読み込みのあとの復元、ログアウト、署名者の作成 |
| `src/session.ts` | クライアントの認証状態（パッケージの `SessionAuthSnapshot`）と、再読み込みをまたいで残すセッションの記録（鍵は含まない） |
| `src/secretKeySigner.ts` | nsec で署名する署名者（パッケージが使う側に求める `createSecretKeySigner`） |
| `src/composer.ts` | Lite の読み込みと、kind 1 の署名と送信 |
| `src/config.ts` | 投稿先のリレー（パッケージの `relayUrl` で確かめる） |
| `src/main.ts` | 画面のつなぎ込み |
| `vite.config.ts` | 開発サーバー。`/lite/` で `dist-web-component/host-owned/` を配る |

## 保存するもの

鍵の保存はパッケージの保存キー（`nostr-secret-key-<pubkey>`、`nostr-secret-key-passkey-<pubkey>`）をそのまま使います。同じオリジンで eHagaki を開くと、同じ場所を読み書きします。セッションの記録は、この例だけのキー `minimal-login-client:session` に置きます。

## テスト

- `test/boundary.test.ts`：`src/` が import するのは、パッケージ、パッケージの peer、例の中のファイルだけであることを確かめます（`ts.preProcessFile` を使います）。
- `test/loginClient.test.ts`：方式ごとのログイン、復元、ログアウト、署名、送信を、ブラウザなしで確かめます。
- `src/test/e2e/minimalLoginClient.spec.ts`（リポジトリの E2E）：例をビルドして配り、偽のリレー、仮想認証器、偽の `window.nostr` で、方式ごとにログイン、投稿、届いた EVENT の検証、再読み込みのあとの復元、ログアウトまでを通します。desktop-chromium だけで動きます。

どちらの単体テストもルートの `npm run test:unit` で走ります。E2E は `npx playwright test minimalLoginClient` です。
