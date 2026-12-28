---
title: ログイン処理の構成と切り出し方針
description: eHagaki のログイン方式・署名者選択の境界と、keytten-core / keytten パッケージへの切り出し構成。
---

# ログイン処理の構成と切り出し方針

eHagaki のログイン処理を、ほかの Nostr クライアントでも使えるパッケージ（`keytten-core` / `keytten`）として切り出した現在の構成をまとめます。署名者を選ぶ境界、共通パッケージと eHagaki に残す範囲、セッション管理層の設計、残っている課題を記載します。

この文書は内部構成の説明です。埋め込みの公開契約は [埋め込み・統合ガイド](EMBEDDING.md)、[iframe詳細ガイド](IFRAME_EMBEDDING.md)、[Web Component APIリファレンス](WEB_COMPONENT.md) を参照してください。

## 方針

- 共通部品の中心は UI を持たない TypeScript ライブラリ（`keytten-core`）にします。ログイン画面（`keytten`）、Web Component、iframe 版は、その外側にかぶせる任意の層です。
- 署名者の型は NIP-07 互換（`getPublicKey` / `signEvent`）に合わせ、rx-nostr の signer や既存ライブラリの signer と差し替えられるようにします。
- すべてを自作せず、既存ライブラリの設計を参考に eHagaki にしかない部分だけを部品にします。
- parentClient（iframe の親ページに署名を任せる方式）は eHagaki の埋め込み層に残し、共通部品には入れません。

## 現在のログイン方式

| 方式 | 主なモジュール | 備考 |
| --- | --- | --- |
| nsec（秘密鍵） | `src/lib/keyManager.svelte.ts`, `packages/keytten-core/src/keyStorage.ts`, `packages/keytten-core/src/nip49.ts`, `src/lib/appNip49Codec.ts`, `packages/keytten-core/src/passkeyUnlock.ts`, `src/lib/legacyNsecMigration.ts` | Web Component では無効（`localNsecAuthEnabled`）。保存とロック解除は [秘密鍵の保存方式の設計](SECRET_KEY_STORAGE.md) |
| NIP-07（拡張機能） | `packages/keytten-core/src/nip07AuthService.ts`, `src/lib/delayedNip07Recovery.ts`, `src/lib/bootstrap/nip07AutoLoginBootstrap.ts` | 拡張機能の検出・注入待機（`nip07Extension.ts`）・公開鍵の読み取り・署名はパッケージ、起動時の自動ログインと遅延注入時の復元は eHagaki |
| NIP-46（bunker / nostrconnect） | `packages/keytten-core/src/nip46Service.ts`, `packages/keytten-core/src/nip46/`, `src/lib/appNip46Service.ts`, `src/lib/nip46AuthFlowCoordinator.ts` | 通信は nostr-tools の `BunkerSigner`。再接続・復元・権限の扱いはパッケージ側。`nip46/` の内訳は [NIP-46 の構成](#nip-46-の構成) |
| Nosskey | `packages/keytten-core/src/nosskey/nosskeyService.ts`, `packages/keytten-core/src/nosskey/nosskeyErrors.ts`, `src/lib/nosskeyBridge.svelte.ts`, `src/lib/appNosskeyService.svelte.ts` | 単体版と PWA のみ。初回は `nosskeyBridge.svelte.ts` だけを読み込み、サービスと承認画面は最初の要求時に読み込む。iframe 連携・承認の待ち行列・取り消しはパッケージ、画面状態・モーダル・利用可否判定は eHagaki |
| npub（読み取り専用） | `src/lib/authService.ts`, `src/lib/utils/nostrUtils.ts`（`parsePublicKeyLogin`） | 署名者を持たない |
| parentClient | `src/lib/parentClientAuthService.ts`, `src/lib/parentClientAuthCoordinator.ts` | iframe 埋め込み専用。[親クライアント連携ログイン](IFRAME_EMBEDDING.md#3-親クライアント連携ログイン) |

方式をまたぐ処理は次のモジュールに分かれています。

- ログイン・ログアウト・復元の処理は `src/lib/authService.ts`, `src/lib/authRestoreUtils.ts`, `src/lib/bootstrap/authBootstrap.ts` が受け持ちます。
- アカウント一覧と保存は `src/lib/accountManager.ts`, `src/lib/appStorage.ts`, `src/lib/accountDataReset.ts` です。
- 認証状態は `src/stores/authStore.svelte.ts` が持ち、サービスとの接続は `src/lib/appAuthSession.ts`, `src/lib/appAuthService.ts`, `src/lib/appNostrAuth.ts` が担当します。
- UI は `src/components/LoginDialog.svelte`（方式別コンポーネントは `src/components/login/`）と `src/components/ProfileComponent.svelte` です。

## 署名者を選ぶ境界

ログイン方式ごとの署名者の選択は `packages/keytten-core/src/sessionSigner.ts` の `resolveSessionSigner` に集約しています。投稿、削除要求、リアクション、リポスト、アップロード認証（NIP-98 / Blossom）、NIP-42 AUTH、relay list の公開はいずれもこの関数を通して署名者を受け取ります。

- 返す署名者は `SessionSigner`（`getPublicKey` / `signEvent`、対応していれば `nip44`）で、NIP-07 互換の最小形です。
- store、シングルトン、`window` は import せず、方式ごとの取得処理は呼び出し側が `providers` として渡します。
- NIP-46 だけはリモートの署名者を待つため Promise を返し、取得後に同じ NIP-46 セッションが有効かを確認します。ほかの方式は同期で返します。
- provider の例外は加工せずそのまま投げます。エラー処理は呼び出し側の責務です。
- セッションの生存確認（`packages/keytten-core/src/sessionLiveness.ts`）と署名結果の検証（`packages/keytten-core/src/signedEventResult.ts`）も呼び出し側の責務です。
- nsec の `getSecretKey` には `packages/keytten-core/src/sessionSecretKey.ts` の `readSessionSecretKey` を使います。メモリ上の鍵がセッションのアカウントのものならそれを、違えば保存済みの鍵を返し、公開鍵がセッションと一致しない鍵は返しません。すべての呼び出し側がこれを通ることは `src/test/unit/sessionSecretKeyProviders.test.ts` で検証しています。

`nip44`（暗号化・復号）は NIP-07 と同じ `nip44.encrypt` / `nip44.decrypt` の形で、対応している署名者（nsec、NIP-46、Nosskey、および対応した NIP-07 拡張機能）だけが持ちます。eHagaki 自身は使っていません（nsec に `@rx-nostr/crypto` の署名者を渡しているため `nip44` は付きません）。

- 入力と結果の確認、セッションの生存確認は `NostrAuthService` が行います。`resolveSessionSigner` を直接使うと確認は付きません。
- 暗号化で読める文を返す署名者があっても公開されないよう、結果が NIP-44 の形かを確認します。復号結果は形式を判定できないため、文字列かどうかだけを見ます。
- アカウントが切り替わりうる拡張機能では、暗号化と復号の前に公開鍵を確認します（確認後から要求までの切り替えは防げません）。Nosskey は公開鍵の問い合わせで承認回数が増える場合があるため確認せず、別アカウントであれば後続の署名が `identity_mismatch` で止まります。
- `keytten` の `window.nostr` には `nip44` を付けません。nsec ログイン中にページの任意のスクリプトが確認なしで復号できるのを防ぐためです。

## 認証状態を書き込む境界

`AuthService`、`src/lib/authServiceRuntime.ts`、`KeyManager` は、ログインや復元で決まったセッションを `packages/keytten-core/src/authSessionSink.ts` の `AuthSessionSink` に書き込みます。アプリの store は import しません。

- `AuthSessionSink` は方式ごとのセッション記録（`setNsecAuth` など）、`clearAuthState`、起動時の復元完了の記録（`markAuthInitialized`）、メモリ上の nsec を持つ `secretKey` で構成されます。
- eHagaki では `src/lib/appAuthSession.ts` が `authStore` に `AuthSessionSink` を接続し、`keyManager` を生成します。`authService` のインスタンスは `src/lib/appAuthService.ts` で生成し、NIP-46 と parentClient のサービスもここで渡します。
- 保存先（`localStorage`）と方式の許可設定（`serviceWorkerEnabled`、`localNsecAuthEnabled`、`publicKeyAuthEnabled`）も呼び出し側が渡します。eHagaki では `appAuthService.ts` が `getAppStorage()` と `getAppRuntimeEnvironment()` から渡し、`KeyManager` の保存先は `appAuthSession.ts` が渡します。
- `AuthService` は eHagaki に残し、共通のセッション管理層（`createLoginSession`）は使わずに、同じ判断を行う部品をパッケージから利用します（[eHagaki の `AuthService` との関係](#ehagaki-の-authservice-との関係)）。

## 認証状態を読み出す境界

セッションでの署名と NIP-98 の認可を担う `packages/keytten-core/src/nostrAuthService.ts` の `NostrAuthService` と、NIP-42 AUTH に応答する `packages/keytten-core/src/nip42.ts` の `createNip42Authenticator` は、`NostrAuthContext` を受け取って動作します。

- `NostrAuthContext` は現在のセッション（`authState`）と方式ごとの署名者取得処理（`signerProviders`）で構成されます。
- `NostrAuthService` が返す署名者は `await` のたびにセッション（アカウントと方式）、操作対象のアカウント（`expectedPubkey`）、中断（`signal`）を確認し、署名結果を要求内容とセッションの公開鍵に照合します。中断時は `AbortError` を投げます。リモートサイナーへの依頼もそこで終了し承認画面も閉じますが、拡張機能と Nosskey の画面は閉じません。
- `createNip42Authenticator` は challenge が接続中のリレーに結び付いていることを確認してから署名し、署名結果も `validateAuthEvent` で検証します。リレー URL の比較には `relayUrl.ts` の正規化を使います。
- Blossom（BUD-11）の認可ヘッダーは eHagaki のアップロード機構に合わせたもののため、`NostrAuthService` を継承した `src/lib/upload/uploadAuthService.ts` の `UploadAuthService` に残しています。
- eHagaki では `src/lib/appNostrAuth.ts` が `appNostrAuthContext` を組み立て、`createAppNostrAuthService` / `createAppNip42Authenticator` を提供します。アプリ内では `new UploadAuthService` や `new NostrAuthService` を直接呼ばず、これらを使います。
- NIP-42 AUTH への応答方式は `src/lib/relayAuthDemand.ts` の `relayAuthModeForLogin` が決めます。npub は応答せず（`off`）、Nosskey は署名のたびにパスキーの承認が必要なため `CLOSED` や `OK` の `auth-required:` を受けたときだけ署名します（`on-demand`）。投稿履歴の全件取得が EOSE の `auth` ヒントで認証を待つ場合は `requestRelayAuth` で署名を求めます。ほかの方式は challenge 受信時に署名します（`eager`）。

境界はテストで守っています。`AuthService`、その runtime、`KeyManager` が stores やアプリ固有のサービス・設定を import しないことは `src/test/unit/authModuleBoundary.test.ts` で、パッケージに移した `NostrAuthService` と `nip42.ts` は `packages/keytten-core/test/packageBoundary.test.ts` で検証しています。

## NIP-46 の構成

`packages/keytten-core/src/nip46Service.ts` の `Nip46Service` はアプリが起動時から保持するクラスで、接続・nostrconnect・セッション復元のときに初めて `packages/keytten-core/src/nip46/nip46Runtime.ts` の `Nip46Runtime`（と nostr-tools の NIP-46・リレープール）を読み込みます。読み込み前は状態問い合わせに「セッションなし」と答え、読み込み中に切断されたらその操作を取り消します。

`Nip46Runtime` は接続、再接続、復元、identity 不一致の通知、ランタイムの入れ替えを管理します。そのほかの処理は `packages/keytten-core/src/nip46/` に分割しています。

| ファイル | 内容 |
| --- | --- |
| `permissions.ts` | 既定の要求権限（`NIP46_DEFAULT_PERMISSIONS`）、渡された権限の検証（`readNip46Permissions`）、権限不足応答の判定 |
| `identity.ts` | `get_public_key` による公開鍵確認、`connect` による再確認、`Nip46ClientMetadata`。`createBunkerSigner` では nostr-tools 2.25.3 以降の既定 30 秒タイムアウトを外す。`bunker://` ログイン時は `connect` 後の `get_public_key` を 40 秒まで再試行する（`connect` 自体は送り直さない） |
| `nostrConnectLogin.ts` | nostrconnect ログイン 1 回分（`startNostrConnectLogin`）。URI の発行から署名アプリの公開鍵取得、リレー交渉・再確認までを担当し、途中終了時は開いた接続をすべて閉じる |
| `requestWatch.ts` | どの要求に `auth_url` が返されたかを判定する（nostr-tools は要求 ID を付けずに通知するため）。同じ要求への 2 回目の `auth_url` は nostr-tools がエラー扱いするため渡さない |
| `approval.ts` | `auth_url` を `onApprovalNeeded` に渡す。ユーザー名なしの `https:` URL だけを通し、1 要求 1 URL を維持する。5 分・応答・中断で終了する。対象はログインと後続の署名・暗号化のみで、復元確認・`switch_relays`・`logout` では渡さない |
| `relayUrls.ts` | セッションで使えるリレー URL の判定・正規化、ローカル（loopback）リレーに接続できないときのヒント |
| `relayTransport.ts` | リレープール接続と `switch_relays` による最終リレーの取り決め。nostrconnect はログイン中に、`bunker://` ログインと復元は完了後にバックグラウンドで 1 回だけ確認する |
| `relayPool.ts` | 1 接続用の `Nip46RelayPool`。返事待ちの間に切断されたら再接続して再購読する（`limit: 0` を外し直近 15 分の返事を受信）。待機中でなければ接続を手放し、次の要求でつなぐ |
| `sessionStorage.ts` | アカウントごとのセッション保存・読み込み・削除。`clientKeyProtection` があればクライアント鍵を暗号化して保存する |
| `clientKeyProtection.ts` | クライアント鍵の暗号化と復号。端末固有の鍵で AES-GCM を適用する（[NIP-46 のクライアント鍵](SECRET_KEY_STORAGE.md#nip-46-のクライアント鍵)） |
| `signerAdapter.ts` | `BunkerSigner` をアプリの署名者形式に合わせる。`onApprovalNeeded` がない場合、`auth_url` が返った要求は 60 秒待って `auth_challenge` で終わらせる。`switch_relays` 後の旧接続は最大 10 分待ってから閉じる |
| `logging.ts` | タイムアウトとフェーズごとの所要時間ログ（鍵や要求本文は出力しない） |
| `constants.ts`, `types.ts` | 入口と `Nip46Runtime` が共有するタイムアウト値、既定リレー（`NIP46_DEFAULT_NOSTRCONNECT_RELAYS`）、型（`Nip46SessionData` など。プロトコル本体を引き込まずに読める） |

`nip46Service.ts` が公開するのは `Nip46Service` と `BUNKER_REGEX` のみです。ほかの型や値は各サブパス（`nip46/types`, `nip46/constants`, `nip46/relayUrls` など）から import します。パッケージ自身の失敗は `nip46ErrorMessages.ts` の `Nip46Error`（`code` で判別）で投げ、リモートサイナーが返したエラーはそのまま渡します。

`clientMetadata`、`permissions`（省略時は `get_public_key` のみ）、`clientKeyProtection`、`storageKeys` は `new Nip46Service(...)` の引数で渡します。eHagaki のインスタンス（`nip46Service`）は `src/lib/appNip46Service.ts`、権限一覧（`EHAGAKI_NIP46_PERMISSIONS`）は `src/lib/appNip46Permissions.ts` にあります。

リレー URL の検証（`packages/keytten-core/src/relayUrl.ts`）は、検証の弱体化を防ぐため差し替え不可にしています。`ws://` または `wss://` でホストがあり認証情報を含まないことの確認と、サービス終了リレー一覧（`DECOMMISSIONED_RELAYS`）を eHagaki の `RelayConfigUtils.normalizeExternalRelayUrl` と共有します。

## 共通にするものと eHagaki に残すもの

| 共通部品（`keytten-core`） | eHagaki に残すもの |
| --- | --- |
| 署名者の型と方式ごとの選択 | parentClient の署名者アダプタと postMessage プロトコル |
| nsec / NIP-07 / NIP-46 / Nosskey（UI なし）の処理 | eHagaki 独自の npub ログイン（`AuthService` 内） |
| セッション管理（`loginSession.ts`）、鍵の保存（NIP-49 / パスキー） | アカウント一覧（`accountManager.ts`）、起動時の復元調整、ログインの指揮役（`authService.ts`） |
| NIP-42 AUTH / NIP-98 認可ヘッダー、リレー URL 検証 | Dexie の投稿履歴・キャッシュ削除、Blossom 認可ヘッダー、ログイン後の relay / profile 取得 |
| | i18n 文言、eHagaki のログイン画面、アプリ固有の設定 |

`keytten-core` には上記の共通部品をすべて移行済みです。各サブパスと外部依存の詳細は [`packages/keytten-core/README.ja.md`](../packages/keytten-core/README.ja.md) を参照してください。eHagaki の `AuthService` は `loginSession.ts` を使わず、判断の共通化に必要な部品だけをパッケージから利用しています（[eHagaki の `AuthService` との関係](#ehagaki-の-authservice-との関係)）。

## 参考にする既存ライブラリ

| ライブラリ | 参考にする点 |
| --- | --- |
| [applesauce-signers / applesauce-accounts](https://hzrd149.github.io/applesauce/) | NIP-07 互換の署名者クラスと、保存できるアカウント（`toJSON` / `fromJSON`） |
| [welshman](https://welshman.coracle.social/signer) | 保存できるセッションを、方式ごとのハンドラで署名者に作り直す構成 |
| [nostr-signer-connector](https://github.com/jiftechnify/nostr-signer-connector) | 秘密鍵・NIP-07・NIP-46 の署名者を同じ形で扱う軽量な実装 |
| [NDK sessions](https://nostr-dev-kit.github.io/ndk/sessions/index.html) | 複数アカウントのログイン・ログアウト・復元の API |

署名者の型が NIP-07 互換なので、これらのライブラリの署名者を eHagaki 側の署名者の代わりに使うこともできます。

## 共通部品のパッケージ

共通部品は npm workspaces のパッケージ `keytten-core`（`packages/keytten-core/`）に置いています。2026-12-23 までの名前は `@ehagaki/nostr-login-core`（`packages/nostr-login-core/`）で、古い PR やコミットにはその名前で出てきます。画面つきのパッケージは `keytten`（`packages/keytten/`）で、`keytten-core` の上に重ねています（[画面つきのパッケージ](#画面つきのパッケージ)）。

- リポジトリ内ではビルドせず、`exports` が `src/*.ts` を直接指します。eHagaki の Vite、Vitest、svelte-check はソースのまま読み込みます。npm 公開時は `npm run build:keytten-core` が生成する `dist/` を公開します（手順は [パッケージを npm に公開する手順](PACKAGE_RELEASE.md)）。
- import はモジュールごとのサブパス（例: `keytten-core/sessionSigner`）で、遅延読み込みと Lite の依存検査がモジュール単位で効きます。
- ソースが import できるのはパッケージ内ファイルと `peerDependencies`（`nostr-tools`、`rx-nostr`、`nosskey-iframe`）だけです。optional peer（`rx-nostr` は `nip42.ts`、`nosskey-iframe` は `nosskey/nosskeyService.ts`）は対応するモジュールだけが読み込み、eHagaki の `src/`、Svelte ルーン、`window` を使わないことを `packages/keytten-core/test/packageBoundary.test.ts` で検証しています。
- テストは `packages/keytten-core/test/` にあり、ルートの `npm test` で実行されます。
- 認証状態の型はパッケージが読む部分だけを `SessionAuthSnapshot`（`session.ts`）として持ちます。eHagaki の `AuthState` はこれを含むためそのまま渡せます。
- 16 進数の判定（`src/lib/utils/nostrHexUtils.ts`）や npub 表示（`toNpub`）のようにアプリ全体で使う小さな関数は、投稿や表示のコードがパッケージに依存しないよう eHagaki に残しています。パッケージ側の `isLowerHex64` / `isHex64` は `hex.ts` に置いています。

## 画面つきのパッケージ

`keytten`（`packages/keytten/`）は、組み込むだけでログイン画面を使えるパッケージです。利用方法は [README](../packages/keytten/README.ja.md) を参照してください。eHagaki 本体のログイン画面（`src/components/LoginDialog.svelte`）は複数アカウントや親クライアント連携など固有の要件が多いため、置き換えていません。

設計上の不変条件と内部構成は次のとおりです。

- 役割分担: セッション判断は core の `createLoginSession` が持ち、`keytten` は組み立て（`createKeytten.ts`）と画面（`ui/`）だけを持ちます。ダイアログを閉じたときに進行中のログインだけを取り消せるよう、core に `cancelLogin` を置いています。
- 画面の入れ替え: アカウント画面とログイン画面を行き来するときは、前の画面を残したまま次の画面を用意し、準備ができたら一度に入れ替えます（`createKeytten.ts` の `outgoing`）。先に消すと背景が一瞬透けて見えるためです。次の画面を読み込めなければ元の画面に戻って知らせます。
- Shadow DOM: Svelte 5 で書き、Shadow DOM 内の `<dialog>` に描画します。すべてのコンポーネントで `<svelte:options css="injected" />` を指定し、スタイルを Shadow DOM 内に入れます。画面コードは最初の `open()` で読み込みます。
- 名前と画像の取得（`relayProfiles.ts`）: `getProfile` が渡されたときはそれだけを使い、ないときは `profileRelays` に kind 0 を問い合わせます。問い合わせ対象は表示中のログイン済みアカウント 1 件のみで、ロック中と一覧のみのアカウントは `localStorage` のキャッシュを使います（まとめて問い合わせると同一人物と知られるため）。接続は 1 件の応答か 8 秒で閉じ、リモートサイナーの接続とは共有しません。
- 複数アカウント（`ui/AccountList.svelte`）: 切り替え・一覧の判断は core が持ちます。別の方式でのログインで保存済みの鍵が消える前の確認（`confirmKeyRemoval`）の間も、進行中のログイン画面は外さずに隠します。
- アカウントの新規作成（`ui/CreateAccount.svelte`）と公開（`publishAccount.ts`, `ui/PublishAccount.svelte`）: 鍵の生成は `generateNsec` で行い、保存方法を選んでログインするまで、どこにも保存しません。kind 0 / 10002 の公開の経路は「作成した鍵を保存してログインした」場合（`LoginDialog` の `finishCreating` → `onCreated`）の 1 か所だけに限定し、既存鍵では公開しないことを `newAccount.test.ts` で検証しています。公開画面は誤操作を防ぐため表示後 0.7 秒はボタンを押せず、フォーカスも置きません。
- アカウントボタン（`accountButton.ts`, `ui/AccountButton.svelte`, `ui/keepInTarget.ts`）: オンのときは keytten 自身が `restore()` を呼びます。`target` 指定時は表示中だけ `MutationObserver` で監視し、次の描画前に 1 回だけ置き直します（即座に置き直すと未知要素を消すページと無限ループになりうるため）。
- 版表示（`ui/Version.svelte`）: `package.json` から読み込みます。
- 色（`ui/theme.ts`）: Shadow DOM 内の最上位要素に CSS 変数を置きます（`:host` に置くとページ側の CSS が優先されるため）。
- 保存名（`names.ts`）: 接頭辞（既定 `keytten:`）から生成します。変更すると既存ログインとパスキー保護鍵を失うため、`names.test.ts` で固定しています。
- 依存境界: eHagaki の `src/`、`svelte-i18n`、`bits-ui` を import しないことを `packageBoundary.test.ts` で検証しています。
- Nosskey の承認（`nosskey.ts`, `ui/NosskeyApproval.svelte`）: iframe を移動すると再読み込みされるため、ログイン画面とは別の `<dialog>` に初回要求時だけ作成して残します。
- 署名アプリの許可ページ（`signerApproval.ts`, `ui/SignerApproval.svelte`）: 別の `<dialog>` で順番に出し、URL 全体ではなくホスト名だけを表示します。リンクにしないのは、クリック前にブラウザが先読みするのを防ぐためです。表示後 0.7 秒間は操作できず、フォーカスも置きません。
- `window.nostr`（`windowNostr.ts`）: 本物の拡張機能を別に退避して `Nip07Host` として渡し、keytten が自分自身を拡張機能として呼び続けないようにします。拡張機能が `window.nostr` を定義し直した場合は奪い返しません。
- エラー文言（`i18n/index.ts`）: core が返すコードは方式間で重複するため、方式ごとの対応表で翻訳します。リモートサイナーが返した文言は `cause` だけに入れ、画面には出しません。
- 画面復帰時の再接続: `visibilitychange` で表示に戻るたびに `core.renewConnection()` を呼びます（eHagaki は 30 秒以上隠れていたときに `ensureConnection()` で接続を作り直して身元も確かめます）。
- ビルド（`packages/keytten/scripts/build.mjs`）: `npm run build:keytten` が `dist/` を生成します。バンドラー向け ESM は npm 依存を外部に残し、`<script>` 向け `keytten.min.js` は全依存を同梱してライセンスを `THIRD_PARTY_LICENSES.md` に書き出します（Material Symbols は `licenses/material-symbols.txt` を末尾に追加）。共通処理は `scripts/packageBuild.mjs` にあります。

## 結論：`authService.ts` を移すか

`authService.ts` は eHagaki に残し、その下の共通セッション管理層だけをパッケージ（`packages/keytten-core/src/loginSession.ts`）に置きます。判断材料は [最小クライアントでの検証](#最小クライアントでの検証) です。

- セッション管理を自前で書くと肥大化しやすい（検証時の最小クライアントで約 440 行、うち競合の扱いが約 60 行）。
- 復元とログインの競合、保存失敗時の例外、`ready` 前の nostrconnect URI 読み取り、遅延応答によるセッション上書き、別セッションのアカウント違い通知による誤ログアウトなど、鍵の消失や誤署名につながる不具合が混入しやすい。
- `authService.ts` 本体の大半は eHagaki 独自（`accountManager.ts`、`accountDataReset.ts`、`legacyNsecMigration.ts`、parentClient、npub、Svelte 状態を持つ `KeyManager`）のため、無理に移すより共通部分だけを切り出すほうが両側とも小さくなる。

### セッション管理の層

`packages/keytten-core/src/loginSession.ts` の `createLoginSession` を中心に、内部を次のモジュールに分けています（公開しているのは `loginSession.ts` のみです）。

| ファイル | 役割 |
| --- | --- |
| `loginSession.ts` | 方式ごとのログイン、復元、切り替え、解除、ログアウト。操作の世代番号（`attempt`）はここだけで管理 |
| `loginSessionTypes.ts` | 入出力の型定義 |
| `loginSessionStore.ts` | 現在のセッションとアカウント一覧。記録の読み書きと通知のみで、鍵や接続には触れない |
| `savedSecretKeys.ts` | nsec の保存・削除（平文、NIP-49、パスキー）。失敗時は前の状態を保持・復元し、読み取り失敗を「記録なし」扱いしない |
| `nip46ConnectionOwner.ts` | 1 つだけの `Nip46Service` 接続の所有権管理。中断したログインから接続と保存を取り戻す |
| `decodeNsec.ts` | nsec から鍵のバイト列への変換（ゼロ消去は呼び出し側の責務） |
| `readNpub.ts` | 読み取り専用ログインの入力から公開鍵を読み取る |
| `nip07SessionSigner.ts` | 拡張機能の鍵の確認とセッション署名者への変換 |

設計上の重要なルールは次のとおりです。

- 世代管理: ログイン、復元、ロック解除、ログアウトのたびに世代を進め、前の世代の遅れて届いた結果は `cancelled` として捨てます。新しい世代は nostrconnect 待機を取り消し、開いている Nosskey 承認画面を閉じます。
- 後始末と資格情報削除の分離: 実行中リソース（NIP-46 接続、Nosskey 承認、メモリ上の nsec、解除待ちの鍵）の後始末は毎回行います。保存済み資格情報の削除は、同一アカウントでの方式差し替え・ログアウト時（および `forgetPreviousAccount` 指定時のアカウント切り替え）だけに行います。利用者によるログアウト時のみ `Nip46Service.logoutSavedSession` で署名アプリにも通知します。
- 複数アカウント（`loginAccounts.ts` の `createStorageLoginAccountRecord` を渡したとき）: `{ version: 1, accounts: [{ method, pubkey }] }` の一覧は `accountsKey` に、タブ別のアカウントは `tab` で渡した保存先に保存します。今のアカウントを置く `sessionKey` の形は変わりません。削除対象はログアウトしたアカウントと方式差し替え時の旧方式のものに限定し、切り替え時の解除待ち（`switchPending`）は復元時の解除待ち（`pending`）と分けて管理します。
- 読み取り専用ログイン（`npub: true` のとき）: 署名者要求は `ReadOnlySessionError` を投げます。署名可能な方式で保存済みの同一アカウントを上書きせず、単一アカウント構成で別アカウントの秘密鍵が保存されている場合も拒否します。
- ncryptsec ログイン（`loginWithNcryptsec`）: 既定の `encrypted` では元の `LOG_N` と `KEY_SECURITY_BYTE` を保つため ncryptsec をそのまま保存します。形式とコスト上限は復号前に `decryptNcryptsec` で確認します。
- 秘密鍵の書き出し（`secretKeyExport.ts`）: 鍵の開封・検証はパッケージ内部の `openSecretKey.ts`（`withOpenedSecretKey`）に集約しています。`exportNcryptsec` と `exportNsec` は保存方式に応じてパスワード・パスキー・nsec で確認します。平文で保存した鍵だけは確認なしで書き出せ、保存していない鍵は `exportNsec` では書き出せません。エラーメッセージに鍵やパスワードが混入しないよう内部エラーの文言は外へ渡しません。`keytten` では `createKeytten` の公開 API には出さず、画面層（`keyExport.ts`）にだけ渡します。
- 保存方式の変更（`changeSecretKeyStorage`）: 変更前の確認は書き出しと同じ規則を使います。新しい形式で保存・再読み込みできてから古い形式を削除し、削除できなければロールバックします。開始前に読めない場合や別タブで変更されていた場合は何も変えずに失敗します。

### eHagaki の `AuthService` との関係

`AuthService` は `createLoginSession` を直接使わず、同じ判断を行う部品をパッケージから利用しています（2026-12-21 決定）。

- 利用している部品: パスキー記録の読み書き・削除（`passkeyUnlockStorage.ts`）、鍵の保存方式判定（`readSecretKeyStorageMode`）、NIP-46 セッションの読み込み・削除（`Nip46Service` の `loadSavedSession` / `clearSavedSession`）。
- 層をそのまま使わない理由: `AuthService` は `accountManager.ts` のアカウント一覧、アカウントごとの解除済み鍵（`KeyManager.rememberUnlockedKey`）、記録失敗時のロールバック、`AUTH_SUPERSEDED_ERROR` による画面側からの取り消し、parentClient、eHagaki 独自の npub ログインを扱うため、層に乗せると責務が広がり挙動変更のリスクが大きくなります。
- その後、`keytten` 向けに複数アカウント対応を `loginSession` に追加しました（2026-12-25）が、eHagaki の `AuthService` は引き続き `accountManager.ts` を使います。

## 最小クライアントでの検証

[`examples/minimal-login-client/`](../examples/minimal-login-client/README.md) は、eHagaki の `src/` を import せずに `keytten-core` と Host-owned Composer Lite だけでログイン・署名・投稿まで通す検証用のクライアントです。import 境界は `test/boundary.test.ts` で検証しています。

- nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、NIP-46（bunker、nostrconnect）、Nosskey の各方式について、ログイン・Lite からの投稿・再読み込み後の復元・ログアウトを単体テストと E2E（`src/test/e2e/minimalLoginClient.spec.ts`）で確認しました。
- NIP-46 はテスト側の NIP-44 対応リモートサイナー（単体テストはメモリ上のリレー、E2E は模擬リレー）で検証しています。
- `nosskey.app` は `http://localhost:5180/` からのログインには成功しましたが、署名は `passkey_connection_security` で失敗しました（2026-12-22）。親ページが https でないことが原因と推定しています。`keytten` の https デモでは Android と iPhone の実機で署名できました（2026-12-25）。E2E は偽のページを使うため、この制約は検出できません。
- Host-owned Composer Lite は `configureHostOwned({ submit })` だけで投稿まで通ります。返信や引用（`context`）からのタグ組み立ては呼び出し側の担当で、例では扱っていません。Lite は npm 未公開のため、手元でのビルドが必要です。

## この後の手順

`keytten-core` のパッケージ化、最小クライアントでの検証、API 整理（保存キー・封の分離、依存削減、エラーコード化、ログ出力先注入、テーマ、ビルドパイプライン）、`keytten` パッケージの作成は完了しています。残っている項目は次のとおりです。

1. NIP-07 の署名前にアカウントを確認する（未対応）: 拡張機能内でアカウントを切り替えたあとに投稿すると、別アカウントでの確認画面が出たあとで署名が破棄されます。署名前に `getPublicKey` で比較すれば防げますが、拡張機能によっては確認画面が 1 回増えるため、対応方法を検討して直します（旧 API 問題 #25）。
2. 秘密鍵の保存方式の今後の改善: [秘密鍵の保存方式の設計](SECRET_KEY_STORAGE.md#段階) を参照してください。
3. 必要になったら NIP-55（Amber）などのログイン方式を追加します。
