# keytten-core 最小クライアント

`keytten-core` を「eHagaki 以外の Nostr クライアント」の立場で使ってみるための例です。eHagaki のアプリコード（`src/`）は import せず、パッケージとその peerDependencies だけで、ログイン、署名、投稿を組み立てます。ログインの流れはパッケージのセッション管理の層（`loginSession` の `createLoginSession`）に任せ、例は方式ごとの部品を渡すだけです。投稿の入力欄には Host-owned Composer Lite を使います。

検証の結果は [ログイン処理の構成と切り出し方針](../../docs/AUTH_ARCHITECTURE.md#最小クライアントでの検証) にまとめています。GitHub Pages には載せていません。

## できること

- nsec でのログイン。保存のしかたは 4 通りです。
  - 暗号化せずに保存（`KeyStorage`）
  - パスワードで暗号化して保存（NIP-49。`createInlineNip49Codec`）
  - パスキーで保護して保存（`createPasskeyUnlock`。パスワードは使わない）
  - 保存しない（ページを閉じるとログアウト）
- ブラウザ拡張機能（NIP-07。`Nip07AuthService`）でのログイン
- リモート署名（NIP-46。`Nip46Service`）でのログイン。bunker:// の URL と、署名アプリに読ませる nostrconnect:// の URI の 2 通り。保存するセッションのクライアント鍵は、このブラウザに残る鍵で封をします（`createBrowserClientKeyProtection`）。リモート署名役には、公開鍵の読み取りと kind 1 の署名だけを求めます（`permissions`）
- Nosskey（`createNosskeyService`）でのログイン。承認は nosskey.app の iframe を覆いの中に出します
- 再読み込みのあとのセッションの復元（暗号化した鍵はパスワード、パスキーで守った鍵はパスキーで解除）
- ログアウト（この端末に保存した鍵とパスキーの記録、NIP-46 のセッションも消し、NIP-46 は切断する）
- Lite から受け取った `{ content, tags }` で kind 1 を作り、セッションの署名者（`NostrAuthService`）で署名して、nostr-tools の `SimplePool` でリレーに送る

ログの出し先は、パッケージのどの部品にも同じ `logger`（`LoginLogger`）を渡しています。この例ではページの `console` です。Nosskey の iframe は、テーマを渡していないので明るい表示です。

返信や引用（Lite の `context`）は扱いません。eHagaki を埋め込んだときの親クライアントからの受け渡しは eHagaki 独自のものなので、この例には入れていません。

## 動かし方

リポジトリのルートで実行します。Lite の配布物を先に作り、そのあと例の開発サーバーを起動します。

```
npm run build:web-component
npm run dev:minimal-login-client
```

開発サーバーは `http://localhost:5180/` で開きます（ポートが使われていれば起動しません。別のポートでは別のオリジンになり、保存したものが見えないためです）。eHagaki の開発サーバー（5173）とは別のオリジンです。同じオリジンで開いても、保存のキーと封の名前が eHagaki と別なので、パッケージが保存するものは重なりません（[保存するもの](#保存するもの)）。

投稿先のリレーは、ページの URL の `?relay=` で指定します（複数可）。指定がなければ `wss://nos.lol/` と `wss://yabu.me/` に送ります。nostrconnect の URI に載せるリレーは `?nip46-relay=` で指定します（指定がなければパッケージの既定の `NIP46_DEFAULT_NOSTRCONNECT_RELAYS`。eHagaki と同じ 4 つ）。パスキーでの鍵の保護は `localhost` か https のページで使えます。

Nosskey は、この開発サーバー（`http://localhost:5180/`）ではログインできても、署名（投稿）に失敗します（`passkey_connection_security`）。信頼された証明書の https のページが必要と考えていますが、https で署名できることはこの例では確かめていません（[最小クライアントでの検証](../../docs/AUTH_ARCHITECTURE.md#最小クライアントでの検証)）。

## ファイル

| ファイル | 内容 |
| --- | --- |
| `src/loginClient.ts` | パッケージの `createLoginSession` に、この例が使う部品（nsec、NIP-07、NIP-46、Nosskey）を渡す。アカウントは 1 つだけなので、別のアカウントに切り替えると前のアカウントの保存したものも消す（`forgetPreviousAccount`） |
| `src/session.ts` | 再読み込みをまたいで残すセッションの記録のキー（`createStorageLoginSessionRecord` に渡す。鍵は含まない）、パッケージの保存のキーの接頭辞（`createLoginStorageKeys`）、NIP-46 のクライアント鍵の封とパスキーの鍵の導出に使う、この例だけの名前 |
| `src/composer.ts` | Lite の読み込みと、kind 1 の署名と送信 |
| `src/secretFields.ts` | nsec とパスワードの欄。パスワードマネージャーが両方に同じ値を書き込んでも、nsec の欄には nsec、パスワードの欄にはパスワードだけを残す |
| `src/config.ts` | 投稿先と nostrconnect のリレー（パッケージの `relayUrl` と `sanitizeNip46NostrConnectRelays` で確かめる）、リモート署名役に求める権限 |
| `src/main.ts` | 画面のつなぎ込み。NIP-46 と Nosskey のサービスの作成、Nosskey の承認の覆い |
| `vite.config.ts` | 開発サーバー。`/lite/` で `dist-web-component/host-owned/` を配る |

## 保存するもの

鍵の保存は、パッケージの保存のキーに、この例だけの接頭辞 `minimal-login-client:` を付けて使います（`src/session.ts` の `createLoginStorageKeys`）。鍵は `minimal-login-client:secret-key-<pubkey>`、パスキーの記録は `minimal-login-client:secret-key-passkey-<pubkey>`、NIP-46 のセッションは `minimal-login-client:nip46-session-<pubkey>` に置きます。eHagaki は接頭辞 `nostr-` を使うので（`nostr-secret-key-<pubkey>` など）、同じオリジンで開いても、パッケージが保存するキーは重なりません。セッションの記録は、この例だけのキー `minimal-login-client:session` に置きます。

この接頭辞は、パッケージが保存のキーを引数で受け取るようになったとき（#746）から使っています。それより前の版のこの例は、eHagaki と同じ `nostr-secret-key-<pubkey>`、`nostr-secret-key-passkey-<pubkey>`、`nostr-nip46-session-<pubkey>` に保存していて、今の版はそれを読まず、消しもしません。前の版で試したことがあるなら、`http://localhost:5180/` の `localStorage` からこれらのキーを消してください（ブラウザの開発者ツールのストレージの画面で消せます）。平文の nsec が残っていることがあります。

封と鍵の導出の名前も、eHagaki と別のこの例だけのものを渡します（`src/session.ts`）。NIP-46 のクライアント鍵を封する鍵は IndexedDB の `minimal-login-client-device-keys` に置き、追加データは `minimal-login-client:nip46-client-key:v1`、パスキーの HKDF の `info` は `minimal-login-client passkey unlock v1` です。

## テスト

- `test/boundary.test.ts`：`src/` が import するのは、パッケージ、パッケージの peer、例の中のファイルだけであることを確かめます（`ts.preProcessFile` を使います）。
- `test/loginClient.test.ts`、`test/remoteLogin.test.ts`：方式ごとのログイン、復元、ログアウト、署名、送信を、ブラウザなしで確かめます（パスキー、NIP-07、NIP-46、Nosskey は偽物。共通の偽物は `test/support.ts`）。
- `test/secretFields.test.ts`：自動入力で nsec とパスワードが混ざらないことと、消した値が戻らないことを確かめます。
- `test/nip46Relay.test.ts`：パッケージの本物の `Nip46Service` を、リモート署名役のいるメモリ上のリレーにつないで、bunker と nostrconnect のログイン、署名、復元を確かめます。
- `src/test/e2e/minimalLoginClient.spec.ts`（リポジトリの E2E）：例をビルドして配り、偽のリレー（NIP-46 では NIP-44 で答えるリモート署名役つき）、仮想認証器、偽の `window.nostr`、nosskey.app の代わりの偽のページで、方式ごとにログイン、投稿、届いた EVENT の検証、再読み込みのあとの復元、ログアウトまでを通します。desktop-chromium だけで動きます。

単体テストはどれもルートの `npm run test:unit` で走ります。E2E は `npx playwright test minimalLoginClient` です。
