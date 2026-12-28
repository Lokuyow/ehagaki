# keytten-core

[English](README.md)

keytten は key と eHagaki のマスコット「きってん（kit-ten）」を合わせた名前の Nostr ログインライブラリです。`keytten-core` はその UI なしの部分（画面つきは [`keytten`](../keytten/README.ja.md)）で、eHagaki のログイン処理のうちほかの Nostr クライアントでも使える部品を集めています。UI、Svelte、IndexedDB の掃除、iframe の親ページとの連携は含みません。

構成と切り出しの方針は [ログイン処理の構成と切り出し方針](../../docs/AUTH_ARCHITECTURE.md) にあります。

バージョンごとの変更は[変更履歴](../keytten/CHANGELOG.ja.md)にあります。セキュリティの問題を見つけたら、[非公開で知らせてください](../../SECURITY.md#セキュリティの問題の知らせ方)。

## 使い方

`nostr-tools`（2.25.2 以上。サイト側のバージョンが古いと npm が止まります）と、使う方式の依存（[依存](#依存)）を一緒に入れます。

```
npm install keytten-core nostr-tools
```

初期バージョン（0.x）のため、マイナーバージョンが上がるときに API が変わることがあります。npm で配るのはビルド済みの JavaScript と型定義です（[公開用のビルド](#公開用のビルド)）。このリポジトリ内では npm workspaces からビルドせずに `.ts` のソースを直接 import しますが、サブパスは同じです。

1 つにまとめて再エクスポートしていないため、モジュールごとのサブパスで import します。使わないモジュール（NIP-46 など）は読み込まれません。

```ts
import { resolveSessionSigner } from "keytten-core/sessionSigner";
import { readSessionSecretKey } from "keytten-core/sessionSecretKey";
```

eHagaki 以外のクライアントとして部品を組み立てた例は [`examples/minimal-login-client/`](../../examples/minimal-login-client/README.md) にあります。

## モジュール

| サブパス | 内容 |
| --- | --- |
| `loginSession` | セッション管理層 `createLoginSession`（各方式のログイン、復元、ロック解除、ログアウト、`changeSecretKeyStorage`、`cancelLogin`、`renewConnection`、`authContext`）。記録用の `createStorageLoginSessionRecord` も提供。`npub: true` で読み取り専用の `loginWithNpub` が有効になる |
| `loginAccounts` | 複数アカウントの記録 `createStorageLoginAccountRecord`。アカウント一覧（方式と公開鍵のみ）、現在のアカウント、タブごとのアカウントを保存する（[複数アカウント](#複数アカウント)） |
| `sessionSigner` | ログイン方式ごとに署名者を選ぶ `resolveSessionSigner`。方式ごとの取得処理は `providers` で渡し、使わない方式は省略できる。Nosskey にはセッション同一性を見る `isActive` を渡す |
| `secretKeySigner` | nsec で署名と NIP-44 の暗号化・復号を行う既定の署名者 `createSecretKeySigner` |
| `nip44` | `Nip44Cipher`、`Nip44Error`、`isNip44Payload`。`NostrAuthService.getEventSigner()` が返す署名者は、対応方式なら `nip44` を持つ（`nip44` のない拡張機能と自前の署名者を除く） |
| `sessionSecretKey` | セッションのアカウントと一致する nsec だけを返す `readSessionSecretKey` |
| `sessionLiveness` | 処理中にセッションが変わっていないかの確認。読み取り専用のログインで署名者を求めると `ReadOnlySessionError`（`code: "read_only"`）、署名者が別のアカウントの鍵で答えると `SignerMismatchError`（`code: "identity_mismatch"`）を投げる |
| `signedEventResult` | 署名済みイベントが要求内容とセッションの公開鍵に一致するかの検証。失敗は `SignedEventError` の `code` で見分けられる |
| `keys` | nsec 形式の確認、公開鍵（hex / npub / nprofile）の導出、新しい nsec の生成（`generateNsec`。保存は呼び出し側の責務） |
| `session` | 認証状態の型 `SessionAuthSnapshot` |
| `authSessionSink` | ログインで決まったセッションを書き込む先の型 `AuthSessionSink` |
| `storedSecretKey` | 保存した秘密鍵の読み出し結果と保存方式の型 |
| `passkeyErrorDetail` | パスキーのエラーコードに失敗段階を添える書式と分解ヘルパー |
| `logger` | ログ出力先の型 `LoginLogger`（`debug`、`warn`、`error`）。`console` をそのまま渡せる |
| `nip49` | NIP-49（ncryptsec）の判定・暗号化・復号（`Nip49Codec`、`createInlineNip49Codec`）。保存済みや貼り付けの値を解くときは、scrypt 前にコスト上限を確認する `decryptNcryptsec` を使う |
| `secretKeyExport` | 保存した秘密鍵を書き出す `exportNcryptsec` と `exportNsec`（保存方式に応じた本人確認が必要。平文で保存した鍵は確認なし）。結果は本人だけに見せ、保存もログ出力もしない |
| `passkeyUnlock` | パスキー（WebAuthn PRF）で秘密鍵を包んで保存する `createPasskeyUnlock` |
| `passkeyUnlockStorage` | アカウントのパスキー記録の読み書き・削除、保存方式を判定する `readSecretKeyStorageMode`、`readSavedSecretKey`、記録なしと読み取り失敗を分ける `readStoredPasskeyUnlockRecord` |
| `keyStorage` | 秘密鍵の保存と読み出しを担う `KeyStorage`。ncryptsec は `saveEncryptedToStorage` で保存する（メモリ上の鍵は変えない） |
| `storageKeys` | クライアント指定の接頭辞から `localStorage` のキーを作る `createLoginStorageKeys` |
| `nip07Types` | NIP-07 の型（`Nip07Extension`、`Nip07Host`、`Nip07AuthResult`、`Nip07AuthError`） |
| `nip07AuthService` | 遅延注入の待機、公開鍵確認（既定 60 秒タイムアウト）、署名・暗号化を行う `Nip07AuthService` |
| `nosskey/nosskeyService` | 承認 iframe（`nosskey-iframe`）を初回要求時に開く `createNosskeyService`。UI は持たず、`onStateChange` などのコールバックで状態を知らせる |
| `nosskey/nosskeyErrors` | `NosskeyError` とエラーコード（`message` は翻訳キーに使える `nosskey.<コード>`） |
| `relayUrl` | 外部入力のリレー URL の検証・正規化、サービス終了リレーの一覧 |
| `nip46Service` | NIP-46（`bunker://` と `nostrconnect://`）の入口 `Nip46Service` と `BUNKER_REGEX`。プロトコル本体は初回接続時に読み込む |
| `nip46/types` | `Nip46ServiceOptions`、`Nip46ClientMetadata`、`Nip46SessionData`、`Nip46PendingNostrConnectSession` などの型 |
| `nip46/constants` | タイムアウト値と、`nostrconnect://` の既定リレー `NIP46_DEFAULT_NOSTRCONNECT_RELAYS` |
| `nip46/relayUrls` | リレーの絞り込み `sanitizeNip46NostrConnectRelays` と最終リレーの確認 `normalizeSupportedNip46FinalRelay` |
| `nip46/clientKeyProtection` | クライアント鍵の保護（`createBrowserClientKeyProtection`、`createDeviceBoundClientKeyProtection`） |
| `nip46/sessionStorage` | 保存したセッションの読み書き・削除（`clearNip46Session`、`cancelPendingNip46SessionWrites`） |
| `nip46ErrorMessages` | NIP-46 の失敗を表す `Nip46Error`（`code` で判別）。リモートサイナー自身が返したエラーはそのまま渡す |
| `nostrAuthService` | セッションでの署名と NIP-98 認可ヘッダーを担う `NostrAuthService`（`signal` による中断と `expectedPubkey` の検証に対応） |
| `nip42` | rx-nostr 向けの `createNip42Authenticator` と `validateAuthEvent`（`id` / `sig` の暗号署名は別途検証する）。`waitForDemand` で認証要求まで署名を待てる |

import できるのは上の表のモジュールだけです（`package.json` の `exports` に並べたもの。`test/packageBuild.test.ts` が表と合っているかを確かめます）。NIP-46 の内部構成は [NIP-46 の構成](../../docs/AUTH_ARCHITECTURE.md#nip-46-の構成)、セッション管理層の設計は [セッション管理の層](../../docs/AUTH_ARCHITECTURE.md#セッション管理の層) にあります。

eHagaki のログインの指揮役（`src/lib/authService.ts`）はこのパッケージに含みません。`AuthService` が利用している部品と境界は [eHagaki の `AuthService` との関係](../../docs/AUTH_ARCHITECTURE.md#ehagaki-の-authservice-との関係) にあります。

## 複数アカウント

一覧を持つ記録を渡し、`forgetPreviousAccount` は渡さないでください（両方渡すと `TypeError`）。ログインするとアカウントが追加され、ほかのアカウントの鍵やセッションは端末に残ります。

```ts
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";

const login = createLoginSession({
  // …
  record: createStorageLoginAccountRecord({
    storage: localStorage,
    // それまで使っていたキー。ログインがそのまま引き継がれる
    sessionKey: "my-client:session",
    accountsKey: "my-client:accounts",
    // タブごとに今のアカウントを持ち、別のタブでのログアウトを受け取る
    tab: { storage: sessionStorage, key: "my-client:tab-account" },
    events: window,
  }),
  // 同じアカウントに別の方式でログインして、保存した秘密鍵が消える前に聞く
  confirmKeyRemoval: async (pubkey) => confirm("…"),
});
```

- `login.accounts` は `value` と `subscribe` を持ちます。各アカウントは `method`、`pubkey`、`kept` を持ち、`kept` が `false` になるのは保存していない nsec でログイン中のときだけです（離れると一覧から消えます）。鍵やセッションがないアカウントや、渡していない方式のアカウントは出ません。
- `switchAccount(pubkey)` の結果は `restore` と同じ形です。成功するまで今のセッションは変わりません。`locked` の場合は `unlockWithPassword` か `unlockWithPasskey` で切り替わり、`cancelLogin` でやめると今のアカウントのままです。メモリに置く秘密鍵は現在の 1 つだけのため、戻るたびに解除が要ります。
- 拡張機能と Nosskey は相手側で使うアカウントが決まるため、違うアカウントが選ばれていると `identity_mismatch` で失敗し、今のセッションは変わりません。
- `logout()` は今のアカウントだけ、`removeAccount(pubkey)` は選んだアカウントだけをログアウトして保存データを消します。残りのアカウントへ自動で切り替わることはありません。
- タブごとにアカウントを保持するため、別タブの切り替えはこのタブに影響しません。別タブがログアウトしたアカウントや別方式でログインし直したアカウントを使っていた場合は、このタブもログアウトします。メモリだけの鍵（`none`）のログアウトはこのタブだけに効きます。監視をやめるときは `stopWatching()` を呼びます。
- 同じページのスクリプトは一覧を読めるため、どのアカウントが同じ人のものかが分かります。

## 保存のしかたを変える

nsec でログイン中のアカウントの鍵を別の方法で保存し直します。パスワード変更にも使えます。

```ts
const result = await login.changeSecretKeyStorage("passkey", { currentPassword });
```

- 先に本人確認を行います。今の保存がパスワードなら `currentPassword`、保存していないなら `nsec` が要ります。パスキーならパスキーを求め、平文なら確認はありません。
- `encrypted` には新しい `password` が要ります。`none` は保存した鍵を消すため、控えがあるかを先に確認してもらってください。
- 新しい形式で保存できてから古い方を消します。失敗、`cancelLogin`、ログアウトのときは前の保存が残ります。保存先を読めないときは何も変えずに `storage` で失敗し、待機中に別タブが鍵を保存し直していたり別方式でログインしていたりすると `changed_elsewhere` で失敗します。
- セッションは変わりません。`none` にしたときと `none` から変えたときは `accounts` の `kept` が変わります。

## 使う側が渡すものと注意点

パッケージは使う側の store を読まず、保存先の `Storage` も自分では選びません。必要な依存は引数で渡します（例外として、iframe 判定やローカルネットワーク判定、既定の `createBrowserClientKeyProtection`、`Nip07AuthService` の既定の `Nip07Host`、`createNosskeyService` の既定の `environment`、既定の `logger` である `console` は `globalThis` から読みます）。eHagaki 側で何を渡しているかは [ログイン処理の構成と切り出し方針](../../docs/AUTH_ARCHITECTURE.md) を参照してください。

- ログの出し先は各部品の `logger`（`LoginLogger`）で差し替えられます。ログには段階・結果・件数・捕まえたエラーだけを含め、鍵・トークン・要求本文は入れません。
- パッケージは画面文言を持たず、エラーコード（`NosskeyError` の `nosskey.<コード>`、`Nip46Error` の `code`、ログイン結果の `error`）を返します。`cause` はログ用でリモートサイナーの返した文を含むことがあるため、画面に出さないでください。
- スマートフォンで他アプリを開いて戻ったとき（`visibilitychange`）は、`createLoginSession` または `Nip46Service` の `renewConnection()` を呼ぶとリレーへ再接続して返事を受け取れます（イベントを数分残さないリレーでは再承認が要ります）。
- リモートサイナーや `bunker://` URL が端末内のリレー（`ws://127.0.0.1:4869` など）を指定すると、Chrome（147 以降）が他アプリへのアクセス許可を確認することがあります。ブロックされた場合は他リレーを使い、ほかなければ `final_local_relay_unreachable`（`bunker://` では `relay_connection_failed`）で失敗します。
- `Nip46Service` に `onApprovalNeeded` を渡すと、`auth_url`（ユーザー名のない `https:` のみ）を `{ url, signal, cancel }` で受け取り、最大 5 分待ちます。URL には秘密が含まれる場合があるため、`new URL(url).host` だけを表示し、利用者が押したときだけ `noopener` で開いてください（読み込み・保存・ログ出力は禁止）。`onApprovalNeeded` がない場合、ログインはすぐ、署名と暗号化は 60 秒後に `auth_challenge` で失敗します。
- `createNosskeyService` の既定クライアントは `iframeUrl` に `https:`（開発用の loopback `http:` を除く）以外や認証情報付きの URL を渡すと `TypeError` で拒みます。信頼できる Nosskey のオリジンだけを渡してください。
- `Nip46Service` に `clientKeyProtection` を渡さないと、保存するクライアント鍵は暗号化されません。渡しても、IndexedDB と WebCrypto（https）が使えないブラウザでは暗号化せずに保存します。
- `Nip46Service` の `permissions` に `nip44_encrypt` / `nip44_decrypt` を含めない場合、リモートサイナーが毎回確認するか断ることがあります（許可はログイン時に求めます）。
- リレー URL の検証（`relayUrl`）は弱体化を防ぐため差し替えできません。

## 保存データの名前

次の名前はパッケージに既定値がなく、使う側が必ず渡します。変えるとそれまでに保存したデータを開けなくなるため、一度決めたら変えないでください。同じオリジンに複数のクライアントを置くときはそれぞれ別の名前にします。

- `localStorage` のキー接頭辞（`createLoginStorageKeys(prefix)`）: `<prefix>secret-key-<pubkey>`、`<prefix>secret-key-passkey-<pubkey>`、`<prefix>nip46-session-<pubkey>` を生成します。接頭辞に `secret-key` や `nip46-` は含められません（`TypeError`）。`KeyStorage`、`Nip46Service`、`createLoginSession` に渡し、接頭辞が食い違うと生成時に `TypeError` で止まります。
- NIP-46 のクライアント鍵の暗号化鍵を置く IndexedDB 名と、AES-GCM の追加データ（`createBrowserClientKeyProtection` / `createDeviceBoundClientKeyProtection` の `databaseName` と `additionalData`）。
- パスキーで包む鍵を導く HKDF の `info`（`createPasskeyUnlock` の `hkdfInfo`）。

eHagaki は接頭辞 `nostr-`（`src/lib/appLoginStorageKeys.ts`）と、`ehagaki-device-keys` / `ehagaki:nip46-client-key:v1` / `ehagaki passkey unlock v1`（`src/lib/appKeyProtectionNames.ts`）を渡しています。

## 依存

`peerDependencies` は `nostr-tools`、`rx-nostr`、`nosskey-iframe` です。`nostr-tools` 以外は方式ごとの依存のため `peerDependenciesMeta` で optional にしており、使わない方式の依存は不要です。

- `nosskey-iframe`（`^0.2.1`）: `nosskey/nosskeyService` が承認 iframe を開くのに使います（初回要求時に読み込み）。
- `rx-nostr`: `nip42` の `Authenticator` の型だけに使います。

各モジュールが自分に関係ない optional peer に依存しないことは `packageBoundary.test.ts` で検証しています。

## 公開用のビルド

リポジトリのルートで実行すると、`packages/keytten-core/dist/` に公開用ファイル一式（ESM の JavaScript、型定義、ソースマップ、`package.json`、README、LICENSE）ができます。

```
npm run build:keytten-core
```

公開するのは `dist/` フォルダです。元の `package.json` は `private` のままなので、ソースのまま公開されることはありません。手順は [パッケージを npm に公開する手順](../../docs/PACKAGE_RELEASE.md) にあります。

型定義は DOM の型を使います。`nip42` を使うときは、`rx-nostr` の型定義のために TypeScript の `lib` に `ESNext` が要ることがあります。

## テスト

`packages/keytten-core/test/` にあり、リポジトリのルートで `npm test` を実行すると一緒に走ります。`packageBoundary.test.ts` はパッケージ内ファイルと `peerDependencies` 以外を import しないことを、`packageBuild.test.ts` は公開用ビルドと Node での直接読み込みを検証します。
