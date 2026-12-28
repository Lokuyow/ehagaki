# keytten-core 最小クライアント

`keytten-core` を eHagaki 以外の Nostr クライアントとして使う例です。eHagaki のアプリコード（`src/`）は import せず、パッケージとその peerDependencies だけでログイン、署名、投稿を組み立てます。ログインの流れは `loginSession` の `createLoginSession` に任せ、この例では方式ごとの部品を渡します。投稿の入力欄には Host-owned Composer Lite を使います。

検証結果は [ログイン処理の構成と切り出し方針](../../docs/AUTH_ARCHITECTURE.md#最小クライアントでの検証) にまとめています。GitHub Pages には載せていません。

## できること

- nsec でのログイン。保存のしかたは 4 通りです。
  - 暗号化せずに保存（`KeyStorage`）
  - パスワードで暗号化して保存（NIP-49。`createInlineNip49Codec`）
  - パスキーで保護して保存（`createPasskeyUnlock`。パスワードは使わない）
  - 保存しない（ページを閉じるとログアウト）
- ブラウザ拡張機能（NIP-07。`Nip07AuthService`）でのログイン
- リモートサイナー（NIP-46。`Nip46Service`）でのログイン（`bunker://` URL と `nostrconnect://` URI）。クライアント鍵はブラウザに残る鍵で暗号化し（`createBrowserClientKeyProtection`）、権限は公開鍵の読み取りと kind 1 の署名だけを求めます（`permissions`）
- Nosskey（`createNosskeyService`）でのログイン。承認には nosskey.app の iframe をオーバーレイとして表示します
- 再読み込み後のセッション復元（暗号化した鍵はパスワード、パスキーで保護した鍵はパスキーで解除）
- ログアウト（端末に保存した鍵、パスキーの記録、NIP-46 セッションを削除し、NIP-46 を切断）
- Lite から受け取った `{ content, tags }` で kind 1 を作り、`NostrAuthService` で署名して nostr-tools の `SimplePool` でリレーに送信

ログ出力先にはどの部品にも同じ `logger`（`console`）を渡しています。Nosskey の iframe はテーマを渡していないため明るい表示です。

返信や引用（Lite の `context`）は eHagaki 埋め込み時の親クライアント連携に依存するため、この例では扱いません。

## 動かし方

リポジトリのルートで実行します。Lite の配布物を先にビルドしてから開発サーバーを起動してください。

```
npm run build:web-component
npm run dev:minimal-login-client
```

開発サーバーは `http://localhost:5180/` で開きます（ポートが使われていれば起動しません。別ポートでは別オリジンになり保存データが見えないためです）。eHagaki の開発サーバー（5173）とは別オリジンですが、保存キーと暗号化名が異なるため同じオリジンでも重なりません（[保存するもの](#保存するもの)）。

投稿先のリレーは URL の `?relay=` で指定できます（複数可。既定は `wss://nos.lol/` と `wss://yabu.me/`）。nostrconnect の URI に載せるリレーは `?nip46-relay=` で指定します（既定は `NIP46_DEFAULT_NOSTRCONNECT_RELAYS`）。パスキーでの鍵保護は `localhost` か https のページで使えます。

Nosskey は `http://localhost:5180/` ではログインできても、署名（投稿）が `passkey_connection_security` で失敗します。信頼された証明書の https のページが必要と考えていますが、https で署名できることはこの例では確かめていません（[最小クライアントでの検証](../../docs/AUTH_ARCHITECTURE.md#最小クライアントでの検証)）。

## ファイル

| ファイル | 内容 |
| --- | --- |
| `src/loginClient.ts` | `createLoginSession` に各方式の部品（nsec、NIP-07、NIP-46、Nosskey）を渡す。単一アカウントのため `forgetPreviousAccount` を有効にしている |
| `src/session.ts` | セッション記録のキー、保存キーの接頭辞（`createLoginStorageKeys`）、NIP-46 クライアント鍵の暗号化名、パスキーの鍵導出名 |
| `src/composer.ts` | Lite の読み込みと、kind 1 の署名・送信 |
| `src/secretFields.ts` | nsec とパスワードの入力欄。パスワードマネージャーが両方に同じ値を入れても、それぞれの欄に正しい値だけを残す |
| `src/config.ts` | 投稿先と nostrconnect のリレー（`relayUrl` と `sanitizeNip46NostrConnectRelays` で検証）、リモートサイナーに求める権限 |
| `src/main.ts` | 画面の接続。NIP-46 と Nosskey のサービス生成、Nosskey の承認オーバーレイ |
| `vite.config.ts` | 開発サーバー（`/lite/` で `dist-web-component/host-owned/` を配信） |

## 保存するもの

この例では接頭辞 `minimal-login-client:` を使って、eHagaki（`nostr-`）と保存データを分けています（`src/session.ts`）。

- `localStorage`: `minimal-login-client:secret-key-<pubkey>`、`minimal-login-client:secret-key-passkey-<pubkey>`、`minimal-login-client:nip46-session-<pubkey>`、セッション記録 `minimal-login-client:session`
- IndexedDB（NIP-46 クライアント鍵の暗号化鍵）: `minimal-login-client-device-keys`（追加データ `minimal-login-client:nip46-client-key:v1`）
- パスキーの HKDF `info`: `minimal-login-client passkey unlock v1`

## テスト

- `test/boundary.test.ts`: `src/` が import するのはパッケージ、peer、例の中のファイルだけであることを検証します。
- `test/loginClient.test.ts`、`test/remoteLogin.test.ts`: 各方式のログイン、復元、ログアウト、署名、送信をブラウザなしで検証します（モックは `test/support.ts`）。
- `test/secretFields.test.ts`: 自動入力で nsec とパスワードが混ざらないこと、消した値が戻らないことを検証します。
- `test/nip46Relay.test.ts`: 本物の `Nip46Service` をメモリ上のリレーとリモートサイナーにつないで、bunker と nostrconnect のログイン、署名、復元を検証します。
- `src/test/e2e/minimalLoginClient.spec.ts`: 模擬リレー（NIP-44 で答えるリモートサイナーつき）、仮想認証器、偽の `window.nostr` と nosskey.app を使い、方式ごとのログインから投稿・復元・ログアウトまでを通します（`desktop-chromium` のみ）。

単体テストはルートの `npm run test:unit` で実行されます。E2E は `npx playwright test minimalLoginClient` です。
