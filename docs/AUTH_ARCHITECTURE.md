---
title: ログイン処理の構成と切り出し方針
description: eHagaki のログイン方式・署名者選択の境界と、他クライアントで再利用できる部品にするための方針。
---

# ログイン処理の構成と切り出し方針

eHagaki のログイン処理を、将来ほかの Nostr クライアントでも使える部品にするための設計メモです。現在の構成、署名者を選ぶ境界、共通部品にする範囲と eHagaki に残す範囲、この後の手順をまとめます。

この文書は内部構成の説明です。埋め込みの公開契約は [埋め込み・統合ガイド](EMBEDDING.md)、[iframe詳細ガイド](IFRAME_EMBEDDING.md)、[Web Component APIリファレンス](WEB_COMPONENT.md) を参照してください。

## 方針

- 共通部品の中心は、UI を持たない TypeScript ライブラリにする。UI、Web Component、iframe 版は、その外側にかぶせる任意の層とする。
- 署名者の型は NIP-07 互換（`getPublicKey` / `signEvent`）に合わせる。こうすると、rx-nostr の signer や既存ライブラリの signer と差し替えられる。
- すべてを自作しない。署名者とアカウント管理の設計は既存ライブラリを参考にし、eHagaki にしかない部分だけを部品にする。
- parentClient（iframe の親ページに署名を任せる方式）は共通部品に入れない。ログイン機能を持つクライアントには不要なので、eHagaki の埋め込み層に残す。

## 現在のログイン方式

| 方式 | 主なモジュール | 備考 |
| --- | --- | --- |
| nsec（秘密鍵） | `src/lib/keyManager.svelte.ts`, `packages/keytten-core/src/keyStorage.ts`, `packages/keytten-core/src/nip49.ts`, `src/lib/appNip49Codec.ts`, `packages/keytten-core/src/passkeyUnlock.ts`, `src/lib/legacyNsecMigration.ts` | Web Component では使えない（`localNsecAuthEnabled`）。保存とロック解除は[秘密鍵の保存方式の設計](SECRET_KEY_STORAGE.md) |
| NIP-07（拡張機能） | `packages/keytten-core/src/nip07AuthService.ts`, `src/lib/delayedNip07Recovery.ts`, `src/lib/bootstrap/nip07AutoLoginBootstrap.ts` | 拡張機能の検出、注入の待機（`nip07Extension.ts`）、公開鍵の読み取り、署名はパッケージ、起動時の自動ログインと遅れて注入されたときの復元は eHagaki |
| NIP-46（bunker / nostrconnect） | `packages/keytten-core/src/nip46Service.ts`, `packages/keytten-core/src/nip46/`, `src/lib/appNip46Service.ts`, `src/lib/nip46AuthFlowCoordinator.ts` | 通信は nostr-tools の `BunkerSigner`。再接続、復元、権限の扱いはパッケージ側の処理。`nip46/` の内訳は[NIP-46 の構成](#nip-46-の構成) |
| Nosskey | `packages/keytten-core/src/nosskey/nosskeyService.ts`, `packages/keytten-core/src/nosskey/nosskeyErrors.ts`, `src/lib/nosskeyBridge.svelte.ts`, `src/lib/appNosskeyService.svelte.ts` | 単体版と PWA のみ。アプリは `nosskeyBridge.svelte.ts` だけを読み込み、サービス（`appNosskeyService.svelte.ts` とパッケージの `nosskeyService.ts`、`nosskey-iframe`）と承認画面は最初の要求のときに読み込む。iframe とのやり取り、承認の待ち行列、取り消しはパッケージ、画面の状態、モーダルの扱い、使えるかの判定は eHagaki |
| npub（読み取り専用） | `src/lib/authService.ts`, `src/lib/utils/nostrUtils.ts` の `parsePublicKeyLogin` | 署名者を持たない |
| parentClient | `src/lib/parentClientAuthService.ts`, `src/lib/parentClientAuthCoordinator.ts` | iframe 埋め込み専用。[親クライアント連携ログイン](IFRAME_EMBEDDING.md#3-親クライアント連携ログイン) |

方式をまたぐ処理：

- ログイン、ログアウト、復元の入口：`src/lib/authService.ts`, `src/lib/authRestoreUtils.ts`, `src/lib/bootstrap/authBootstrap.ts`
- アカウント一覧と保存：`src/lib/accountManager.ts`, `src/lib/appStorage.ts`, `src/lib/accountDataReset.ts`
- 認証状態：`src/stores/authStore.svelte.ts`（ログイン系サービスとのつなぎ込みは `src/lib/appAuthSession.ts`, `src/lib/appAuthService.ts`, `src/lib/appNostrAuth.ts`）
- UI：`src/components/LoginDialog.svelte`（方式ごとの部分は `src/components/login/`）, `src/components/ProfileComponent.svelte`

## 署名者を選ぶ境界

ログイン方式ごとに署名者を選ぶ処理は `packages/keytten-core/src/sessionSigner.ts` の `resolveSessionSigner` に集めています。投稿、削除要求、リアクション、リポスト、アップロード認証（NIP-98 / Blossom）、NIP-42 AUTH、relay list の公開は、どれもこの関数を通して署名者を受け取ります。

- 返す署名者は `SessionSigner`（`getPublicKey` / `signEvent`、対応していれば `nip44`）で、NIP-07 互換の最小形です。
- store、シングルトン、`window` は import しません。方式ごとの取得処理は呼び出し側が `providers` として渡します。
- NIP-46 だけはリモートの署名者を待つため、結果が Promise になります。取得後には、同じ NIP-46 セッションがまだ有効かを確かめます。それ以外の方式は同期で結果を返します。
- provider の例外は加工せずに投げます。エラーの扱いは各呼び出し側が決めます。
- セッションの生存確認（`packages/keytten-core/src/sessionLiveness.ts`）と、署名結果の検証（`packages/keytten-core/src/signedEventResult.ts`）は呼び出し側の責務です。
- nsec の `getSecretKey` には、`packages/keytten-core/src/sessionSecretKey.ts` の `readSessionSecretKey` を使います。メモリ上の鍵がセッションのアカウントのものならそれを、違えば保存済みの鍵を返し、導出した公開鍵がセッションと一致しない鍵は返しません。すべての呼び出し側がこれを通ることは `src/test/unit/sessionSecretKeyProviders.test.ts` で確かめています。

nip44（暗号化・復号）は、NIP-07 と同じ `nip44.encrypt` / `nip44.decrypt` の形で、対応している署名者だけが持ちます。nsec、NIP-46、Nosskey は対応し、NIP-07 は拡張機能しだいです。eHagaki 自身は使っていません（nsec には `@rx-nostr/crypto` の署名者を渡しているので、`nip44` は付きません）。

- 入力と結果の確認、セッションの生存確認は `NostrAuthService` がします。`resolveSessionSigner` を直接使うと、確認は付きません。
- 暗号化に読める文を返す署名者があっても公開されないように、結果が NIP-44 の形かを確かめます。復号の結果は確かめようがないので、文字列かどうかだけを見ます。
- 暗号文からは、どのアカウントで暗号化したかがわかりません。復号した文も同じです。アカウントが切り替わることのある拡張機能では、暗号化と復号の前に公開鍵を確かめます（確かめたあと、頼むまでの間に切り替わったものはわかりません）。Nosskey は聞くと承認が増えることがあるので確かめません。別のアカウントになっていたら、そのあとの署名が `identity_mismatch` で止まります。
- `keytten` の `window.nostr` には付けません。nsec でログインしている間、ページのどのスクリプトも確認なしで復号できるようになるためです。

## 認証状態を書き込む境界

`AuthService`、`src/lib/authServiceRuntime.ts`、`KeyManager` は、ログインや復元で決まったセッションを `packages/keytten-core/src/authSessionSink.ts` の `AuthSessionSink` に書き込みます。アプリの store は import しません。

- `AuthSessionSink` は、方式ごとのセッションの記録（`setNsecAuth` など）、`clearAuthState`、起動時の復元が終わったことの記録（`markAuthInitialized`）、メモリ上の nsec を持つ `secretKey` からなります。
- eHagaki では `src/lib/appAuthSession.ts` が `authStore` にこのインターフェースをつなぎ、アプリ全体で使う `keyManager` も作ります。`authService` のインスタンスは `src/lib/appAuthService.ts` で作り、NIP-46 と parentClient のサービスもここで渡します。
- `AuthSessionSink` の型はパッケージにありますが、書き込む側の `AuthService`、その runtime、`KeyManager` は eHagaki に残っています。`AuthService` は eHagaki に残し、どのクライアントでも要るセッション管理だけをパッケージに足しました（[足す層：セッション管理](#足す層セッション管理)）。`AuthService` は層そのものではなく、層と同じ判断をする部品を使います（[eHagaki の `AuthService` との関係](#ehagaki-の-authservice-との関係)）。
- 保存先（`localStorage`）と、どの方式を許すかの設定（`serviceWorkerEnabled`、`localNsecAuthEnabled`、`publicKeyAuthEnabled`）も呼び出し側が渡します。eHagaki では `appAuthService.ts` が `getAppStorage()` と `getAppRuntimeEnvironment()` から渡し、`KeyManager` の保存先は `appAuthSession.ts` が渡します。

## 認証状態を読み出す境界

セッションでの署名と NIP-98 の認可を担う `packages/keytten-core/src/nostrAuthService.ts` の `NostrAuthService` と、NIP-42 AUTH に答える `packages/keytten-core/src/nip42.ts` の `createNip42Authenticator` は、`NostrAuthContext` を受け取って動きます。

- `NostrAuthContext` は、今のセッション（`authState`）と、方式ごとの署名者の取得処理（`signerProviders`。`resolveSessionSigner` に渡すもの）からなります。
- `NostrAuthService` が返す署名者は、await のたびにセッション（アカウントと方式）、操作のアカウント（`expectedPubkey`）、中断（`signal`）を確かめ、署名結果を頼んだ内容とセッションの公開鍵に照らします。中断されたときは `AbortError` を投げます。リモートサイナーへの依頼はそこで終わり、承認の画面も閉じます。拡張機能と Nosskey の画面は閉じません。
- `createNip42Authenticator` は、challenge が接続中のリレーに結び付いていることを確かめてから署名し、署名結果も `validateAuthEvent` で確かめます。リレー URL の比較には `relayUrl.ts` の正規化を使います。
- Blossom（BUD-11）の認可ヘッダーは eHagaki のアップロードの仕組みに合わせたものなので、`src/lib/upload/uploadAuthService.ts` の `UploadAuthService` に残しています。`NostrAuthService` を継承し、同じ署名者と確認を使います。
- eHagaki では `src/lib/appNostrAuth.ts` が `authStore`、`keyManager`、`nip46Service`、`parentClientAuthService`、Nosskey をつないだ `appNostrAuthContext` を作り、`createAppNostrAuthService`（`UploadAuthService` を返す）/ `createAppNip42Authenticator` を提供します。アプリ内では `new UploadAuthService` や `new NostrAuthService` を直接呼ばず、これらを使います。
- nsec の `getSecretKey` は、ほかの呼び出し側と同じく `readSessionSecretKey` を使います（[署名者を選ぶ境界](#署名者を選ぶ境界)）。
- NIP-42 AUTH への答え方は、`src/lib/relayAuthDemand.ts` の `relayAuthModeForLogin` がログイン方式から決めます。npub は答えません（`off`）。Nosskey は署名のたびにパスキーの承認が要るので、challenge を受け取っても署名せず、そのリレーが `CLOSED` か `OK` で `auth-required:` を返したときに初めて署名します（`on-demand`）。投稿履歴の全件取得が EOSE の `auth` ヒントで認証を待つときは、`requestRelayAuth` で署名を求めます。ほかの方式は challenge を受け取ったときに署名します（`eager`）。

`src/test/unit/authModuleBoundary.test.ts` で、`AuthService`、その runtime、`KeyManager` が stores、アプリのサービスのインスタンス、アプリの設定（`appRuntimeEnvironment`、`appStorage`、アプリ名）を import していないことを確かめています。パッケージに移した `NostrAuthService` と `nip42.ts` は、`packages/keytten-core/test/packageBoundary.test.ts` が確かめます。

## NIP-46 の構成

`packages/keytten-core/src/nip46Service.ts` の `Nip46Service` は、アプリが起動時から持つ入口です。接続、nostrconnect、セッションの復元のときに初めて `packages/keytten-core/src/nip46/nip46Runtime.ts` の `Nip46Runtime`（と nostr-tools の NIP-46・リレープール）を読み込みます。それまではセッションを持ちようがないので、状態を問い合わせるメソッドは読み込まずに「セッションなし」と答えます。読み込み中に切断されたら、その操作は取り消します。

`Nip46Runtime` が、接続、再接続、復元、identity 不一致の通知、ランタイムの入れ替えを管理します。そのほかの処理は `packages/keytten-core/src/nip46/` に分けています。

| ファイル | 内容 |
| --- | --- |
| `permissions.ts` | 権限を渡さないときに求める権限（`NIP46_DEFAULT_PERMISSIONS`）、渡された権限の確認（`readNip46Permissions`）、権限がないという応答の判定 |
| `identity.ts` | `get_public_key` によるユーザー公開鍵の確認、保存済みセッションの `connect` による再確認、クライアントのメタデータの型（`Nip46ClientMetadata`）。`BunkerSigner` は、どの接続でもここの `createBunkerSigner` で作る。nostr-tools は 2.25.3 から、既定では 30 秒で要求をあきらめる。署名の承認には短いので、この上限を外す。`bunker://` のログインでは、`connect` のあとの `get_public_key` を 40 秒まで聞き直す（URL の合い言葉は 1 回しか使えないことがあるので、`connect` は送り直さない） |
| `nostrConnectLogin.ts` | nostrconnect のログイン 1 回分（`startNostrConnectLogin`）。URI を出して待ち、合い言葉を返した署名アプリの公開鍵を読み、リレーを取り決めて確かめ直すところまで。途中で開いた接続は、どこでやめても閉じる。使い始めるのは `Nip46Runtime` |
| `requestWatch.ts` | どの要求が `auth_url`（署名アプリのページでの承認）を返されたかを見分ける。nostr-tools は要求を示さずに知らせるため、やりとりをここでも読む。同じ要求への 2 回目の `auth_url` は、nostr-tools が失敗として扱う（URL がエラーの文になる）ので、渡さない |
| `approval.ts` | `auth_url` のページを、使う側（`onApprovalNeeded`）に渡す。`https:` で、ユーザー名の部分がない URL だけを通す。1 つの要求に 1 ページで、あとから別の URL が来ても替えない。5 分か、答え、中断で終わる。渡すのは利用者が待っているもの（ログインと、そのあとの署名、暗号化）だけで、復元の確認、`switch_relays`、`logout` では渡さない |
| `relayUrls.ts` | セッションで使えるリレー URL の判定と正規化、ローカル（loopback）リレーに届かないときのヒント |
| `relayTransport.ts` | リレープールへの接続と、`switch_relays` による最終リレーの取り決め。nostrconnect はログインの中で、`bunker://` のログインと復元は、終わったあとに裏で 1 回だけ聞く（失敗しても今のリレーのまま） |
| `relayPool.ts` | 1 つの接続が使うリレープール（`Nip46RelayPool`）。nostr-tools の `SimplePool` を包み、返事を待っている間に接続が切れたら、つなぎ直して購読し直す。購読し直すときは `limit: 0` を外し、直近 15 分の返事も受け取る。待っていなければ接続を手放し、次の要求でつなぐ |
| `sessionStorage.ts` | アカウントごとのセッションの保存、読み込み、削除。`clientKeyProtection` があればクライアント鍵を封をして保存する |
| `clientKeyProtection.ts` | クライアント鍵の封と開封。この端末だけにある鍵で AES-GCM をかける（[NIP-46 のクライアント鍵](SECRET_KEY_STORAGE.md#nip-46-のクライアント鍵)） |
| `signerAdapter.ts` | `BunkerSigner` をアプリの署名者の形に合わせ、入れ替え前の接続が送信済みの要求を終えられるようにする。`auth_url` を返された要求は、`onApprovalNeeded` がなければ、署名アプリでの承認を 60 秒待ち、`auth_challenge` で終わらせる。`switch_relays` で移ったあとの前の接続は、返事を 10 分まで待ってから閉じる |
| `logging.ts` | タイムアウトと、フェーズごとの所要時間のログ（鍵や要求の本文は出さない） |
| `constants.ts`, `types.ts` | 入口と `Nip46Runtime` が共有するタイムアウトの値、nostrconnect の既定のリレー（`NIP46_DEFAULT_NOSTRCONNECT_RELAYS`）と型（保存するセッションの型 `Nip46SessionData` を含む。起動時に読み込んでもプロトコルの処理を引き込まない） |

`nip46Service.ts` は `Nip46Service` と `BUNKER_REGEX` だけを公開し、ほかのモジュールのものは再エクスポートしません。使う側は、型や値をそれぞれのサブパス（`nip46/types`、`nip46/constants`、`nip46/relayUrls` など）から import します。公開するサブパスはパッケージの README の表にあります。パッケージ自身の失敗は `nip46ErrorMessages.ts` の `Nip46Error`（`code` で見分ける。`message` は前と同じ英語の文）で投げ、リモートサイナーが返したエラーはそのまま渡します。`nip46Service.ts` と `nip46/` はパッケージにあり、パッケージの外を import しません（`packages/keytten-core/test/packageBoundary.test.ts`）。

リモートサイナーに名乗るアプリ名、URL、アイコン（`connect` 要求と nostrconnect:// URI に入るもの）は、`new Nip46Service({ clientMetadata })` で渡します。求める権限は `permissions` で渡し、省略すると公開鍵の読み取り（`get_public_key`）だけを求めます。eHagaki は署名する kind の一覧（`src/lib/appNip46Permissions.ts` の `EHAGAKI_NIP46_PERMISSIONS`。前と同じ並び）を渡します。eHagaki のインスタンス（`nip46Service`）と、そのときに渡す値（`EHAGAKI_NIP46_CLIENT_METADATA`）は `src/lib/appNip46Service.ts` にあります。保存するクライアント鍵の守り方も `new Nip46Service({ clientKeyProtection })` で渡し、eHagaki はこのファイルでブラウザの IndexedDB と WebCrypto を使うものを渡しています。

リレー URL の検証は外から渡す形にしていません。差し替えられるようにすると、呼び出し側が検証を弱められるためです。検証（ws:// か wss:// で、ホストがあり、認証情報を含まないこと）と、サービス終了した relay の一覧（`DECOMMISSIONED_RELAYS`）は `packages/keytten-core/src/relayUrl.ts` にあります。eHagaki の `RelayConfigUtils.normalizeExternalRelayUrl` はこれを呼ぶので、アプリと NIP-46 で同じ検証を使います。一覧はどのクライアントにも当てはまる事実なので、アプリの設定にはしていません。

## 共通にするものと eHagaki に残すもの

| 共通部品にするもの | eHagaki に残すもの |
| --- | --- |
| 署名者の型と、方式ごとの署名者の選択 | parentClient の署名者アダプタと postMessage プロトコル |
| nsec / NIP-07 / NIP-46 / Nosskey の各方式の処理 | npub（読み取り専用）のログイン |
| セッション管理（方式の記録、起動時の復元、切り替えの後始末、ログアウト） | アカウント一覧の保存と切り替え、ログインの指揮役（`authService.ts`） |
| 保存先の差し替え口（`appStorage.ts` を一般化したもの） | Dexie の投稿履歴やキャッシュの掃除、ログイン後の relay と profile の取得 |
| | i18n の文言、ログイン画面の見た目、アプリ固有の設定 |

アプリ固有の処理は共通部品に入れず、eHagaki の `AuthService` に残します。`AuthService` はセッション管理の層（`createLoginSession`）そのものは使わず、層と同じ判断をする部品をパッケージから使います（[eHagaki の `AuthService` との関係](#ehagaki-の-authservice-との関係)）。

上の表は目標です。今パッケージ（[共通部品のパッケージ](#共通部品のパッケージ)）にあるのは、署名者の型と選択、セッションの生存確認、署名結果の検証、鍵の導出と nsec の照合、秘密鍵の保存（NIP-49、パスキー）、NIP-07、NIP-46、Nosskey（UI を除く）、NIP-42 の署名、NIP-98 の認可ヘッダー、セッション管理（`loginSession.ts`）です。npub の処理、アカウント一覧（`accountManager.ts`）と起動時の復元（`authRestoreUtils.ts` など）、ログインの指揮役（`authService.ts`）は eHagaki にあります。アカウント一覧と指揮役は eHagaki に残し、指揮役は層と同じ判断をする部品（パスキーの記録、NIP-46 の保存したセッション、鍵の保存のしかたの判定）をパッケージから使います（[eHagaki の `AuthService` との関係](#ehagaki-の-authservice-との関係)）。

## 参考にする既存ライブラリ

| ライブラリ | 参考にする点 |
| --- | --- |
| [applesauce-signers / applesauce-accounts](https://hzrd149.github.io/applesauce/) | NIP-07 互換の署名者クラスと、保存できるアカウント（`toJSON` / `fromJSON`） |
| [welshman](https://welshman.coracle.social/signer) | 保存できるセッションを、方式ごとのハンドラで署名者に作り直す構成 |
| [nostr-signer-connector](https://github.com/jiftechnify/nostr-signer-connector) | 秘密鍵・NIP-07・NIP-46 の署名者を同じ形で扱う軽量な実装 |
| [NDK sessions](https://nostr-dev-kit.github.io/ndk/sessions/index.html) | 複数アカウントのログイン・ログアウト・復元の API |

署名者の型が NIP-07 互換なので、これらのライブラリの署名者を、eHagaki 側の署名者の代わりに使うこともできます。

## 共通部品のパッケージ

共通部品は npm workspaces のパッケージ `keytten-core`（`packages/keytten-core/`）に置きます。eHagaki はこのパッケージを import し、同じコードを使います。2026-12-23 までの名前は `@ehagaki/nostr-login-core`（`packages/nostr-login-core/`）で、古い PR やコミットにはその名前で出てきます。画面つきのパッケージは `keytten`（`packages/keytten/`）で、`keytten-core` の上に重ねています（[画面つきのパッケージ](#画面つきのパッケージ)）。

- リポジトリの中ではビルドしません。`exports` は公開するモジュールの `src/*.ts` を直接指し、eHagaki の Vite、Vitest、svelte-check がソースのまま読みます。npm に公開するときは `npm run build:keytten-core` が作る `dist/`（JavaScript と型定義。同じサブパス）を公開します。手順は [パッケージを npm に公開する手順](PACKAGE_RELEASE.md) にあります。
- import はモジュールごとのサブパスです（例：`keytten-core/sessionSigner`）。入口を1つにまとめないので、遅延読み込みと Lite の依存の検査がモジュール単位で効きます。
- パッケージのソースが import してよいのは、パッケージ内のファイルと `peerDependencies`（今は `nostr-tools`、`rx-nostr`、`nosskey-iframe`）だけです。`nostr-tools` のほかは方式ごとの依存なので、`peerDependenciesMeta` で optional にし、それぞれ方式のモジュールだけが読みます（`rx-nostr` は `nip42.ts`、`nosskey-iframe` は `nosskey/nosskeyService.ts`）。eHagaki の `src/`、Svelte のルーン、`window` を使わないことは `packages/keytten-core/test/packageBoundary.test.ts` で確かめています。
- テストは `packages/keytten-core/test/` に置き、ルートの `npm test` で一緒に走ります。
- 認証状態の型は、パッケージが読む部分だけを `SessionAuthSnapshot`（`session.ts`）として持ちます。eHagaki の `AuthState` はこれを含むので、そのまま渡せます。
- 16 進数の判定（`src/lib/utils/nostrHexUtils.ts`）や npub の表示（`toNpub`）のように、アプリ全体で使う小さな関数は eHagaki に残します。投稿や表示のコードがログインのパッケージに依存しないようにするためです。パッケージが使う判定（`isLowerHex64`、`isHex64`）は、同じものをパッケージの `hex.ts` に置いています。

## 画面つきのパッケージ

`keytten`（`packages/keytten/`）は、組み込むだけでログイン画面を使えるパッケージです。使い方は [README](../packages/keytten/README.ja.md) にあります。eHagaki 本体のログイン画面（`src/components/LoginDialog.svelte`）は、複数アカウントや親クライアント連携など固有の機能が多いので置き換えません。画面が要らないクライアントは `keytten-core` だけを使えます。

- **役割の分け方**：セッションの判断は core の `createLoginSession` が持ち、`keytten` は組み立て（`createKeytten.ts`）と画面（`ui/`）だけを持つ。画面を閉じたときに進行中のログインをやめるため、core に `cancelLogin` を足した。今のセッション、保存したもの、解除を待っている鍵は変えない。
- **画面の入れ替え**：アカウントの画面とログインの画面の間を移るときは、前の画面を残したまま次の画面を用意し、できたところで一度に入れ替える（`createKeytten.ts` の `outgoing`）。先に消すと、暗い背景が途切れてページが一瞬見えるため。次の画面を読み込めなければ、アカウントの画面に戻って知らせる。署名アプリの許可の画面が続くときも同じ。
- **画面**：Svelte 5 で書き、Shadow DOM の中の `<dialog>` に出す。スタイルは、どのコンポーネントも `<svelte:options css="injected" />` で Shadow DOM の中に入れる（ページの `<head>` に置くと届かない）。画面のコードは最初の `open()` で読み込む。
- **アカウントの画面**（`openAccount()`、`ui/AccountDialog.svelte`）：今のアカウント、ログアウト、ほかのアカウントへの切り替えと 1 つだけのログアウト、追加。追加は今あるログイン画面で受ける。秘密鍵を消すログアウトだけ、先に確認する。名前と画像の URL は `profile.ts` が絞る。
- **名前と画像**（`relayProfiles.ts`）：使う側が `getProfile` を渡せばそれだけを使い、なければ `profileRelays`（既定は公開リレー 5 件）に kind 0 を聞く。聞くのは、ログイン中のアカウントを画面かボタンに出すときの、その 1 件だけ。ロック中と一覧のアカウントは、前に見つけて `localStorage` に残したものを出す（まとめて聞くと、同じ人のアカウントだとリレーに分かるため）。接続は 1 件の答えか 8 秒で閉じ、リモートサイナーの接続とは共有しない。最初に届いたものを出し、あとから新しいものが届けば差し替える。保存しないログインのものは、メモリにだけ置く。
- **複数アカウント**（`multipleAccounts`、`ui/AccountList.svelte`。既定でオン）：切り替えと一覧の判断は core が持ち、画面は一覧、ロックの解除、エラーの案内を出す。一覧はアカウントの画面と、ログアウト中のログイン画面で使う。ログイン画面が出ている間だけ、別の方式のログインで保存した鍵が消える前に確認する（core の `confirmKeyRemoval`）。確認の間も、待っているログインの画面は外さずに隠す（外すとログインをやめてしまうため）。オフにすると、0.2.0 までと同じ記録と `forgetPreviousAccount` を使う。
- **アカウントの新規作成**（`ui/CreateAccount.svelte`）：鍵は core の `generateNsec` で作り、控えたと答えてもらってから、秘密鍵のログインと同じ画面（`NsecForm` の `newKey`）と同じ処理で保存する。それまではどこにも保存せず、閉じる前に確認する。鍵の文字は、表示にしている間だけ DOM に置く（コピーに失敗したときも、手で写せるように表示にする。やめるかを聞く画面の後ろにも残る）。保存の途中で閉じようとしたら、保存を止めてから聞く。使う側には `onAccountCreated` で知らせる。
- **新しいアカウントの公開**（`publishAccount.ts`、`ui/PublishAccount.svelte`。`onAccountCreated` を渡すと既定でオフ）：kind 0 と kind 10002 は前のものを置き換えるので、前からある鍵では絶対に公開しない。そのため、入口は「作った鍵を保存してログインした」ところの 1 つだけにし（`LoginDialog` の `finishCreating` から `onCreated`）、署名者もその公開鍵のものに限って取る。`newAccount.test.ts` で、ほかのどのログインでも送らないことを押さえている。
  - リレーは、つないで、名前を受け取ってもらえてから一覧に入れる。一覧そのものを断ったリレーがあれば、替えて、新しい時刻の一覧で置き換える。プロフィールを集めるリレーには、最後に決まった一覧だけを送る。
  - 公開するものなので、画面が出て 0.7 秒は押せず、ボタンにフォーカスも置かない。名前の欄に秘密鍵か 16 進数の鍵が入ったら、その場で消し、公開もしない。
  - 失敗してもログインは終わっている。画面を閉じても送り続け、ログアウトでやめる。
- **アカウントのボタン**（`accountButton.ts`、`ui/AccountButton.svelte`。既定ではオフ）：ページの隅か、使う側が `target` で選んだ要素の中に置く。ログイン中とロック中に出し、アカウントの画面を開く。オンのときは keytten が自分で `restore()` を呼ぶ（初期化の 2 行だけのサイトでは、誰も呼ばないため）。部品は、出す相手が決まったときに初めて読み込む。`target` の要素は、あとから作られたり作り直されたりするので、出している間だけ `MutationObserver` で見て、次の描画の前に 1 回だけ置き直す（`ui/keepInTarget.ts`。すぐに置き直すと、知らない要素を消すページと無限に続くことがある）。形と大きさは CSS 変数で受け取る。
- **版の番号**（`ui/Version.svelte`）：不具合の報告でどの版かわかるように、方法を選ぶ画面とアカウントの画面の一番下にだけ小さく出す。`package.json` から読むので、版を上げるときの書き換えは要らない。
- **色**：`ui/theme.ts` が、Shadow DOM の中のいちばん上の要素に変数で置く。`:host` に置くと、ページの CSS が勝つ。
- **保存の名前**：`names.ts` で、使う側の接頭辞（既定は `keytten:`）から作る。公開したあとで変えると、保存したログインが失われ、パスキーで守った鍵は解除できなくなる。値は `names.test.ts` で固定している。
- **依存の境界**：`src/`（eHagaki）と `svelte-i18n`、`bits-ui` は import しない（`packageBoundary.test.ts`）。
- **Nosskey の承認**：ログイン画面とは別の `<dialog>` に置き、最初の要求で作って、そのあとはページに残す（`nosskey.ts`、`ui/NosskeyApproval.svelte`）。署名でも承認が要るのと、iframe を動かすと読み込み直されるため。
- **署名アプリの許可のページ**（`signerApproval.ts`、`ui/SignerApproval.svelte`）：ログイン中でも、そのあとの署名でも、ほかの画面の上に別の `<dialog>` で出す。行き先はホスト名だけを省略せずに見せる（似た文字は `xn--` の形になる）。一度に 1 つで、出ている間に別の依頼が来ても替えず、順番に出す。急に出るので、最初の 0.7 秒は押せず、ボタンにフォーカスも置かない。リンクにしないのは、押す前にブラウザーが行き先を調べたり読み込んだりすることがあるため。閉じると、同じページを待つ依頼をやめる。
- **`window.nostr` の提供**（`windowNostr.ts`。既定ではオフ）：公開鍵と署名だけに答え、ログインしていなければ画面を出す。`Nip07AuthService` は既定でブラウザーの `window.nostr` を待つので、そのままでは keytten が自分を拡張機能だと思って呼び続ける。本物の拡張機能を別に取っておき、`Nip07Host` で渡す。拡張機能が定義し直した `window.nostr` は奪い返さない。
- **エラーの文言**：core は失敗をコードで返し、コードは方式の間で重なる（`storage`、`identity_mismatch`、`timeout`、`cancelled`）。そのため `i18n/index.ts` は方式ごとの対応表を持つ。リモートサイナーが返した文は `cause` にだけ入り、画面に出さない。
- **画面に戻ったとき**：`visibilitychange` で表示に戻るたびに `core.renewConnection()` を呼ぶ。同じスマートフォンの署名アプリで承認している間に切れた接続をつなぎ直し、ログインと署名の返事を受け取る。eHagaki は 30 秒以上隠れていたときに `ensureConnection()` で接続を作り直して身元も確かめる。返事を待っている署名の接続は、そのときも `Nip46RelayPool` が自分でつなぎ直す。
- **今ある方式**：NIP-07、Nosskey、NIP-46（nostrconnect と bunker）、nsec（パスキー、NIP-49、保存しない。平文は許したときだけ）。
- **公開用のビルド**：`npm run build:keytten`（`packages/keytten/scripts/build.mjs`）が `dist/` に作る。バンドラー向けの ESM は Svelte と画面を含め、npm の依存は import のまま残す。`<script>` 向けの `keytten.min.js`（入口は `script.ts`）はすべてを 1 つに含めるので、含めた依存のライセンスを `THIRD_PARTY_LICENSES.md` に書き出す。画面のアイコン（Google の Material Symbols、Sharp）は依存ではないので、`licenses/material-symbols.txt` をその末尾に足す。型検査、出力先の扱い、`package.json` と README の書き出しは、`keytten-core` のビルドと共通（`scripts/packageBuild.mjs`）。公開は `keytten-core` が先。npm に出る README は英語の `README.md` で、日本語の `README.ja.md` へは GitHub へのリンクにする。

### 実際のサイトでの試用

2026-12-24 に、`npm pack` した 2 つのパッケージで [nos-profile-arekore](https://github.com/TsukemonoGit/nos-profile-arekore)（SolidJS、Vite 6）のログインを手元で置き換えた。元は `@konemono/nostr-login` が `window.nostr` を用意し、サイトは `nip07-awaiter` で待って使う作り。

- 変えたのは、初期化の 2 行（`createKeytten({ appName, windowNostr: true })`）だけ。`<script>` 版では、タグを 1 つ足して元の初期化を消した。公開鍵の取得、署名、閉じたときの失敗、再読み込み後のパスワードでの解除を、どちらの版も Chromium と Firefox で確かめた。ログインは nsec だけで、ほかの方式とリレーへの投稿は試していない。
- 大きさ（gzip）：最初に読み込む JavaScript は、元が 252 KB、ESM 版が 95 KB（ログインなしなら 69 KB）。`<script>` 版は 69 KB と 114 KB。
- **困った点**：サイトの `nip07-awaiter` が 0.3 で、`keytten-core` を直接の依存に入れると peer の版（1.1 以上）と衝突して npm が止まる。`keytten` だけを入れれば、npm が版を分けるので起きない。README に書いた。そのあと 0.4.0 で、`nip07-awaiter` を使うのをやめた。
- **困った点**：サイトにログアウトの操作がないと、別のアカウントに切り替える手段がない。このあと `openAccount()` を足した。開くボタンのないサイトのために、keytten が出す隅のボタン（`accountButton`）も足した。
- **アカウント表示を足したあとの再試用**（2026-12-24）：どちらの版も `accountButton` を足すだけで、切り替え、ロックの解除、ログアウト、再読み込み後の復元が、Chromium と Firefox で動いた。
- **困った点**：サイトは切り替えに気づかない。表示は前の公開鍵のままで、署名は、サイトが前の公開鍵と比べて断った（`check your pubkey`）。公開鍵を取り直しても、比べる相手が古いままなので、ページを読み込み直すまで直らない。別のアカウントで署名してしまうことはなかったが、比べないサイトでは起こりうる。keytten は、書きかけの内容を消さないように自分では読み込み直さず、README に読み込み直すコードを書いた。

## 結論：`authService.ts` を移すか

**`authService.ts` は eHagaki に残し、その下に、どのクライアントでも書くことになるセッション管理を、依存を引数で受け取る薄い層としてパッケージに足します。** 決めた材料は[最小クライアントでの検証](#最小クライアントでの検証)です。

- **セッション管理は自前で書くのがつらかった**：検証の時点の最小クライアントのログインの流れ（`examples/minimal-login-client/src/loginClient.ts`。今はパッケージの層を呼ぶだけ）は、コメントと空行を除いて約 440 行になった。nsec、NIP-07 だけの時点で約 260 行、NIP-46 と Nosskey を足して、方式の切り替え、後始末、遅れて届いた結果の扱いが増えた（競合の扱いだけで約 60 行）。
- **間違えやすかった**：レビューで、保存に失敗したときの例外、起動時の復元とログインの競合、nostrconnect の URI を `ready` の前に読んでいたこと、別のログインのあとに届いた結果でセッションが上書きされること、別のセッションへの署名役のアカウント違いの通知でログアウトしてしまうことが見つかった。どれも、間違えると鍵を消したり、別のアカウントで署名したりする種類の誤り。
- **eHagaki の `AuthService` と同じ判断を書き直した**：保存のしかたの判定（`getSecretKeyStorageMode`）、NIP-46 の保存と復元の手順（`authRestoreUtils.ts`）、署名役のアカウント違いの扱い（`appAccountSessionController.ts`）。

`authService.ts` そのものを移さないのは、残りの大半が eHagaki 独自のものだからです。アカウント一覧（`accountManager.ts`。Dexie の profile と relay 設定も扱う）、アカウントのデータの削除（`accountDataReset.ts`）、旧形式の nsec の移行（`legacyNsecMigration.ts`）、parentClient、npub、Svelte の状態を持つ `KeyManager` は、ほかのクライアントには要らないか、作りが違います。これらをすべてフックにして移すより、共通の部分だけを下の層に切り出すほうが、どちらの側も小さくなります。

### 足す層：セッション管理

最小クライアントの `createLoginClient` を元に、`packages/keytten-core/src/loginSession.ts` の `createLoginSession` を置きました。最小クライアントはこれを使う形に置き換えました。

中は次のファイルに分けています。公開しているのは `loginSession.ts` だけです。

| ファイル | 受け持つこと |
|---|---|
| `loginSession.ts` | 方式ごとのログイン、復元、切り替え、解除、ログアウト。どの操作が最新かの番号（`attempt`）はここだけが持つ |
| `loginSessionTypes.ts` | 受け取るものと返すものの型 |
| `loginSessionStore.ts` | 今のセッションとアカウントの一覧。記録に書き、変化を知らせる。鍵にも接続にも触らない |
| `savedSecretKeys.ts` | nsec の保存と削除（平文、NIP-49、パスキー）。失敗したら前のものに戻す |
| `nip46ConnectionOwner.ts` | `Nip46Service` の 1 つの接続が、今のセッションのものか、途中のログインのものか。やめたログインから接続と保存を取り戻す |
| `decodeNsec.ts` | nsec を鍵のバイト列にする。使ったあとに消すのは呼ぶ側 |
| `readNpub.ts` | 見るだけのログインに入力されたものから、公開鍵を読む |
| `nip07SessionSigner.ts` | 拡張機能の鍵の確認と、セッションの署名者の形 |

- **受け取るもの**：保存先（`Storage`）、セッションの記録（`LoginSessionRecord`。`createStorageLoginSessionRecord` は `Storage` の 1 つのキーに置く）、方式ごとの部品（`nsec`：`KeyStorage` と NIP-49 の codec と `PasskeyUnlock` と nsec の署名者、`nip07`：`Nip07AuthService`、`nip46`：`Nip46Service`、`nosskey`：Nosskey のサービス）、ログの出力先。どれも省略でき、渡した方式だけを使える。渡していない方式のログインは `nsec_unsupported` などで断る。認証状態は層が持ち、変化は `session.subscribe` で知らせる。
- **受け持つこと**
  - 方式ごとのログイン：nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、bunker、nostrconnect（`ready` を待ってから、答えたリレーに絞った URI を返す）、Nosskey。
  - 方式の記録と、再読み込みのあとの復元（`restore`）。暗号化した鍵とパスキーで守った鍵は「ロック中」として返し、解除（`unlockWithPassword`、`unlockWithPasskey`）を受け付ける。
  - 方式やアカウントを切り替えるときの後始末と、ログアウト。
  - 遅れて届いた結果を捨てること（世代の管理）と、使わない NIP-46 の接続を切ること。
  - `resolveSessionSigner` に渡す `providers`（`authContext`）。渡していない方式の取得処理は入れない。
- **複数アカウント**：`record` に、一覧を持つ記録（`loginAccounts.ts` の `createStorageLoginAccountRecord`）を渡したときだけ受け持つ。渡さなければ動きは変わらない。
  - 保存の形：今のアカウントのキー（`sessionKey`）は前と同じ形のまま、一覧（`{ version: 1, accounts: [{ method, pubkey }] }`）とタブごとのアカウントを足す。一覧は、`sessionKey` にあるアカウントを必ず含めて読む。一覧のない版が書いたログインも、これで引き継がれる。
  - 鍵を誤って消さないための決め方：消すのは、ログアウトしたアカウントのものと、同じアカウントで方式を差し替えたときの前の方式のものだけ。一覧にない公開鍵の鍵には触らない。切り替えの解除を待つ鍵（`switchPending`）は、再読み込みで解除を待つ鍵（`pending`）と分けて持ち、ログアウトの対象にしない。やめたログインで消す NIP-46 のセッションも、一覧にあるアカウントのものは残す。
  - 今のアカウントが使えなくなっても（ログアウト、別のタブでの削除、保存していない鍵の再読み込み）、ほかのアカウントへ勝手に切り替えない。
  - NIP-46 の接続は 1 つだけ。別のアカウントのログインをつないだあとでやめると、今のアカウントの接続がなくなるので、次に署名者を求められたときに、保存したセッションからつなぎ直す。ログイン、復元、切り替えのどれも、接続を取ってからセッションになるまでは `Nip46ConnectionOwner` が持ち主を示し、次の操作が始まったら取り返す。保存のやり直しは、別のタブがその間に保存または削除したものには触らない。
- **受け持たないこと**：アカウントのデータの削除、旧形式からの移行、parentClient、画面。eHagaki ではこれらを `AuthService` に残している。
- **見るだけのログイン**（`npub: true` を渡したときだけ。`loginWithNpub`、`readNpub.ts`）：記録の方式は `npub`。鍵がないので、署名者を求めると `ReadOnlySessionError` になる。
  - 署名できるログインの代わりにはしない。同じアカウントが署名できる方法で残っているときと、アカウントが 1 つのクライアントで別のアカウントの秘密鍵が保存されているときは断る。だから、このログインで秘密鍵が消えることはない。
  - 16 進数は、公開鍵か秘密鍵か見分けられないので受け取らない。入力の中身は、エラーにもログにも入れない。
  - 0.3.1 までの版は、一覧の知らない方式を飛ばして読む。書き直すと見るだけのアカウントだけが消え、ほかのアカウントと鍵は残る。
  - eHagaki の npub のログインは `AuthService` にあり、これを使っていない。
- **ncryptsec でのログイン**（`loginWithNcryptsec`）：パスワードで開いて、鍵の持ち主のアカウントにログインする。
  - 既定（`encrypted`）では、受け取った ncryptsec をそのまま保存する。作った側のコストと、鍵の扱いを表す byte を残すため。パスワードの長さは確かめない（すでに決まっているため）。eHagaki と同じ扱い。
  - 形式とコストの上限は、パスワードを試す前に確かめる（`decryptNcryptsec`）。
  - パスキーで守り直すこともできる。開くのに時間がかかる端末では、押したことの有効な時間が過ぎて、ブラウザがパスキーの画面を断ることがある。そのため、keytten の画面ではじめに選ばれているのは「暗号化したまま保存」。平文での保存は、keytten の画面では選べない。
  - eHagaki は `AuthService` の `authenticateWithNcryptsec` を使う。復号（`decryptNcryptsec`）は共通で、保存とセッションはそれぞれの層にある。
- **秘密鍵の書き出し**（`secretKeyExport.ts`）：保存した鍵を、`exportNcryptsec` は ncryptsec、`exportNsec` は元の nsec として返す。keytten のアカウントの画面は両方、eHagaki の `AuthService` は `exportNcryptsec` だけを使う。セッションの層には入れていない。
  - 書き出しを、守っているものの回り道にしない。暗号化した鍵はそのパスワード、パスキーで守った鍵はパスキー、保存していない鍵は nsec の入力し直しを求める。平文で保存した鍵だけは、新しいパスワードだけで書き出せる（同じ端末ですでに読めるため）。
  - 鍵を開けて確かめるのは `openSecretKey.ts` の `withOpenedSecretKey` の 1 か所だけで（次の「保存のしかたを変える」も使う）、パッケージの外からは呼べない。確かめずに鍵を受け取る方法はない。
  - `exportNsec` は、保存していない鍵には使えない（`nsec_not_saved`）。出すために nsec を入力してもらうことになるため。平文で保存した鍵は、確かめずに返す。
  - 部品が投げたエラーの文は渡さない（鍵やパスワードが入っているかもしれないため）。
  - keytten は、画面にだけ渡す（`keyExport.ts`）。`createKeytten` が返すものや `core` からは呼べない。書き出す形は nsec が先で、はじめに選んである。画面を開いただけでは、鍵を取り出さない。書き出したものは画面の部品だけが持ち、押すまでは伏せ、閉じるか、セッションが変わると消える。「秘密鍵を書き出す」は、鍵を保存しているアカウントにだけ出す。保存していない鍵は、書き出すために nsec を入力してもらうことになるため。nsec の入力し直しを使うのは、今は eHagaki だけ。
- **保存のしかたを変える**（`changeSecretKeyStorage`）：ログイン中のアカウントの鍵を、パスワード、パスキー、保存しない、平文のどれかで保存し直す。eHagaki の `AuthService` の `changeSecretKeyStorage` をもとにしていて、次の 2 つが違う。「保存しない」に変えるときも、先に今のパスワードかパスキーで確かめる。パスワードで暗号化したときは、パスキーの記録を残さない（守り方はいつも 1 つ）。
  - 確かめ方は、書き出しと同じ。保存していない鍵は nsec の入力し直しを求める。確かめる相手がない状態から保存できると、離席中の画面で、ほかの人が自分のパスワードで保存し直して鍵を持ち出せるため。
  - 新しい形で書いて読み直してから、古い方を消す。消せなければ、新しい方を取り消して元に戻す。どの書き込みの直後にタブが閉じても、前か後のどちらかのしかたで開ける（テストで、書き込みごとの保存の中身を見ている）。
  - パスキーに変えるとき、作った直後の PRF の出力で包み、もう一度パスキーを求めて開けるかまでは確かめない。ログインのときと同じ。作った直後のパスキーが見つからない環境があるため。
  - 待っている間にログアウト、別のログイン、`cancelLogin` があれば、何も保存しない。別のタブが保存し直すか、別の方式でログインしていたら `changed_elsewhere` で失敗する。書き込みの直前にもう一度読んで比べる。
  - 読み取りの失敗は「ない」とも「書けなかった」とも見なさない（`savedSecretKeys.ts`）。始める前に全部を読めなければ何も変えない。鍵の写しを消すのと、パスキーを `forget` するのは、別の写しを読み直せたあとだけ。
  - セッションは同じものが続くので、途中の署名は止まらない。`accounts` の `kept` だけが変わる。「保存しない」にすると一覧から外れるので、同じアカウントを開いているほかのタブはログアウトする。
- **切り替えのとき**：「動いているものの後始末」と「保存した資格情報の消去」を分けている。
  - 後始末はいつも行う：NIP-46 の接続（次も NIP-46 なら、新しい接続がすでに入れ替わっているので切らない）、Nosskey の承認、メモリ上の nsec、解除を待っている鍵。
  - 保存したもの（保存した鍵とパスキーの記録、NIP-46 の保存したセッション）は、同じアカウントで方式を差し替えたときと、ログアウトのときに消す。利用者がログアウトしたときだけ、消したあとに署名アプリへ `logout` を送る（`Nip46Service.logoutSavedSession`。届かなくてもログアウトは終わっている）。別のアカウントへの切り替えでは、`forgetPreviousAccount` を渡したときだけ消す。アカウントが 1 つの最小クライアントは渡し、eHagaki のように戻れるクライアントは渡さない（`appAccountSessionController.ts` と `cleanupReplacedAuthData` の分け方と同じ）。
- **世代の管理**：ログイン、復元、ロックの解除、ログアウトのたびに世代を進める。前の世代の結果は捨てて `cancelled` を返し、セッションを上書きしない。新しい世代は、nostrconnect の待ちを取り消し、開いている Nosskey の承認を閉じる。復元が NIP-07 の拡張機能や NIP-46 の復元を待つ間にログインが始まれば、復元は `{ status: "cancelled" }` で終わる。遅れてつながった NIP-46 は、今のセッションのものでなければ切る。解除は、待つ間にログアウトか別のログインがあれば鍵を使わずに終わり、解除の前に始まったログインが遅れて届いても解除したセッションを上書きしない。`cancelNostrConnect` は nostrconnect の試行だけを取り消す。

進め方：

1. ~~パッケージにセッション管理の層を足し、最小クライアントをそれに置き換える（最小クライアントが最初の利用者になる）。~~ 済み。
2. ~~eHagaki の `AuthService` の中で、同じ判断をしている部分をこの層に置き換える。挙動は変えない。~~ 済み。層そのものではなく、同じ判断をする部品を共有する形にした（下の [eHagaki の `AuthService` との関係](#ehagaki-の-authservice-との関係)）。
3. ~~[API の問題](#api-の問題)のうち、この層の形に関わるもの（1〜6）は 1 と一緒に直す。~~ 済み（[セッション管理に関わるもの](#セッション管理に関わるもの)）。

### eHagaki の `AuthService` との関係

`AuthService` は `createLoginSession` を使わず、層と同じ判断をする部品をパッケージから使います（2026-12-21 に決めた）。

- **使う部品**：パスキーの記録の読み出し、書き込み、削除（`passkeyUnlockStorage.ts`）、鍵の保存のしかたの判定（同じファイルの `readSecretKeyStorageMode`。層の `restore` は、解除に使う値も返す `readSavedSecretKey` を使う）、NIP-46 の保存したセッションの読み出しと削除（`Nip46Service` の `loadSavedSession` / `clearSavedSession`）。どれも置き換える前と同じ動きをする。
- **層そのものを使わない理由**：`AuthService` は、複数のアカウント（`accountManager.ts` の一覧が記録になる）、アカウントごとの解除済みの鍵（`KeyManager.rememberUnlockedKey`）、アカウントの記録に失敗したときの巻き戻し、画面の側からの取り消し（`AUTH_SUPERSEDED_ERROR`）、parentClient、npub を扱う。層はこれらの多くを持たないので、層に乗せるには層を大きく広げる必要があり、挙動が変わるおそれも大きい。
- **層を広げるのは**：ほかのクライアントで要るとわかったとき。複数アカウントは、`keytten` で使うために足した（2026-12-25）。eHagaki の `AuthService` は、今のまま `accountManager.ts` を使う。

## 最小クライアントでの検証

[`examples/minimal-login-client/`](../examples/minimal-login-client/README.md) に、eHagaki のアプリコード（`src/`）を import しない最小クライアントを置いています（#740、#741）。素の TypeScript と DOM で書き、投稿の入力欄には Host-owned Composer Lite を使います。import してよいのがパッケージ、その peer、例の中のファイルだけであることは、例の `test/boundary.test.ts` で確かめています。

- **確かめた方式**：nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、NIP-46（bunker、nostrconnect）、Nosskey。どれも、ログイン、Lite からの投稿（kind 1 を署名して nostr-tools の `SimplePool` で送る）、再読み込みのあとの復元、ログアウトまで通した（単体テストと、`src/test/e2e/minimalLoginClient.spec.ts`）。
- **使った部品**：`KeyStorage`、`storageKeys`、`nip49`（`createInlineNip49Codec`、`decryptNcryptsec`）、`passkeyUnlock`、`Nip07AuthService`、`Nip46Service` と `createBrowserClientKeyProtection`、`createNosskeyService`、`sessionLiveness`、`readSessionSecretKey`、`NostrAuthService`、`relayUrl`、`logger`（ログの出し先）。部品はどれも状態や保存先を引数で受け取るので、eHagaki のコードなしで組み立てられた。
- **自前で書いたもの**：上の結論に書いたセッション管理のほか、nsec の署名者（`createSecretKeySigner`。nostr-tools の `finalizeEvent`）、Nosskey の承認の覆い（表示の切り替え、背景の `inert`、Escape での中止。約 20 行）。セッション管理と nsec の署名者は、その後パッケージに移した（[足す層：セッション管理](#足す層セッション管理)）。
- **NIP-46 の確かめ方**：E2E と単体テスト（例の `test/nip46Relay.test.ts`）で、テスト側が NIP-44 で答えるリモート署名役を演じた。単体テストはパッケージの本物の `Nip46Service` をメモリ上のリレーにつなぐ。
- **nosskey.app**：実機では、`http://localhost:5180/` からログイン（公開鍵の読み取り）はできたが、投稿の署名は `passkey_connection_security` で失敗した（2026-12-22）。これは、iframe の中でブラウザがパスキーの使用を「TLS 証明書に問題のあるサイトでは使えない」と断ったときの分類。同じ日の `nosskey.app` の応答ヘッダーは、どのオリジンからの埋め込みも許し（`frame-ancestors *`）、パスキーの使用も許している。原因は、親のページが https でないためと推定している（Chromium のソースでは確かめていない）。https のオリジンから署名できることは、この例では確かめていない。`keytten` の https のデモでは、Android と iPhone の実機で署名できた（2026-12-25）。E2E は nosskey.app を、同じ `postMessage` の約束で答える偽のページに置き換えているので、この失敗は見つけられない。
- **Lite**：`configureHostOwned({ submit })` だけで投稿まで通った。返信や引用（`context`）から `e` / `p` / `q` タグを組み立てる処理は使う側の仕事で、例では扱っていない。Lite の配布物は npm で配っていないので、ほかのクライアントは今は手元でビルドするしかない。

## API の問題

最小クライアントで見つかったものと、#738〜#741 のレビューのメモを合わせた一覧です。API そのものの変更は、この一覧をまとめた PR とは別の PR で直しています。1〜6 はセッション管理の層と一緒に直しました。保存のキーや鍵の導出に関わるもの（11、16、24）は、すでに保存されたデータを読めるようにしたまま、名前を引数で受け取る形にしました。

### セッション管理に関わるもの

1. ~~**`resolveSessionSigner` の `providers` がすべて必須**~~：直した。`SessionSignerProviders` のどの取得処理も省略でき、省略した方式は署名者がないものとして扱う。nsec には `getSecretKey` と `createSecretKeySigner` の両方が要る。
2. ~~**nsec の署名者がない**~~：直した。`secretKeySigner.ts` の `createSecretKeySigner`（nostr-tools の `finalizeEvent`）を既定にした。セッション管理の層はこれを使い、`nsec.createSigner` で差し替えられる。eHagaki は今も `@rx-nostr/crypto` の `seckeySigner` を渡している。
3. ~~**`KeyStorage` に ncryptsec を保存する呼び出しがない**~~：直した。`saveEncryptedToStorage(ncryptsec, pubkey)` は ncryptsec だけを受け付け、メモリ上の鍵を変えない。eHagaki は今も `writeStoredKeyForMigration` で書いている。
4. ~~**パスキーの記録の保存が使う側の仕事**~~：直した。`passkeyUnlockStorage.ts` に、記録の読み出し、書き込み（読み直して確かめる）、削除（消えたときだけ `forget` を呼ぶ）を置いた。eHagaki の `AuthService` もこれを使う。
5. ~~**NIP-46 の保存の呼び出しが分かれている**~~：直した。セッション管理の層が、接続のあとの保存、復元（読み出し、`restoreSessionInBackground`、`bindSessionPersistence`）、ログアウトと差し替えのときの切断と削除をまとめて呼ぶ。保存したセッションの読み出しと削除は `Nip46Service` のインスタンスの `loadSavedSession` / `clearSavedSession` にもした。サービスの `clientKeyProtection` を渡し忘れることがない。eHagaki の `AuthService` もアカウントの復元と方式の差し替えでこれを使う。静的な `loadSession` / `clearSession` は、アカウントごとに保存する前の旧形式のセッション（`authRestoreUtils.ts` の `checkLegacyNip46Auth`）のために残している。
6. ~~**nostrconnect の URI は `ready` のあとに読む必要がある**~~：層の `startNostrConnect` は `ready` を待ってから、答えたリレーに絞った URI を返すので、使う側が読む順を間違えない。`ready` が購読を頼んだ時点で解決し、REQ がリレーに届くのはその少しあと、という点は `Nip46Service` のまま変えていない。

### 署名者と方式ごとの部品

7. ~~**Nosskey の署名者がセッションを確かめない**~~：直した。`resolveSessionSigner` は、Nosskey の署名者に渡す `isActive` で、`getCurrentAuth` の今のセッションが始めたときと同じか（ログイン中か、方式、公開鍵と、始めたときに世代があれば Nosskey の世代。`isSameAuthSession` と同じ決まり）も確かめる。読むたびに新しいオブジェクトを返すストアでも動くよう、オブジェクトの同一性ではなく値で比べる。ログアウトして同じアカウントで入り直したときも止めるには、Nosskey のセッションごとに `nosskeySessionGeneration` を変える。eHagaki とパッケージのセッション管理の層はそうしている（セッション管理の層は、この PR から世代を付ける）。ログアウトや切り替えのあとに待っていた署名は、パッケージの側で止まる。eHagaki（`nosskeySignerForSession`）とセッション管理の層が自分でしている `isSameAuthSession` の確認は、そのまま残している。
8. ~~**NIP-07 の部品の形**~~：直した。
   - `Nip07Host` は `object & { nostr?: unknown; getPublicKey?: never; signEvent?: never }` にした。`nostr` を宣言していない `window` もそのまま渡せ、`window` の代わりに拡張機能そのもの（`window.nostr`）を渡すと型の誤りになる。
   - `Nip07AuthService` に `getPublicKey` を足した。`authenticate` と同じく 64 文字の 16 進数かを確かめて小文字で返し、そうでなければ投げる。呼ぶたびに拡張機能に聞くので、拡張機能が確認の画面を出すことがある。答えがなければ `NIP07_GET_PUBLIC_KEY_TIMEOUT_MS`（60 秒。人が確認の画面に答えられる長さ。`timeoutMs` で変えられ、0 なら待ち続ける。負の数や数でない値は上限が黙って外れないよう `TypeError`）で投げる。署名者として渡すと、署名者の `getPublicKey` を聞かれたときに、`NostrAuthService` が拡張機能の公開鍵をセッションの公開鍵と比べる（署名そのものの前には聞かない。署名したイベントの公開鍵は前から確かめている）。
   - `providers.nip07` には、拡張機能そのもの（`window.nostr`）でも `Nip07AuthService` でもよい。公開鍵を確かめる後者を勧める（README）。セッション管理の層は `Nip07AuthService` を渡し、`Nip07Port` に `getPublicKey` を省略できる形で足した（ないときは、署名者はセッションの公開鍵を返す）。port は使う側が書くこともあるので、層は成功と言われた公開鍵も、`Nip07AuthService` と同じく 64 文字の 16 進数かを確かめて小文字にし（違えば、ログインでも復元でも `nip07_invalid_pubkey`。復元では保存した記録を消さない）、port にない `getPublicKey` や `signEvent` は署名者に渡さない（`signEvent` がなければ、署名の前に断る）、公開鍵が読めなかったときは、別のアカウントのときと同じく `AuthenticationRequiredError`（元の失敗は `cause`）にする。eHagaki は今までどおり `window.nostr` を渡す。
   - `Nip07AuthResult` は、成功（`pubkeyHex`、`pubkeyData`）と失敗（`error`。`Nip07AuthError`）で形の違う型にした。
   - `waitForExtension` が見つけたものも `isNip07Extension` で確かめ、形が違えば見つからなかったとする。
9. ~~**NIP-49 の解除の入口が 2 つある**~~：直した。`Nip49Codec.decrypt` は codec を作る側が実装するもので、保存した値を解くときは `decryptNcryptsec` を使う、と JSDoc と README に書いた。同梱の `createInlineNip49Codec` の `decrypt` も、コストが上限を超える値を scrypt の前に拒む。上限は `decrypt` の `options.maxLogN`（既定は `NIP49_MAX_LOG_N`）で、`decryptNcryptsec` は自分の上限をそこへ渡すので、上限を上げればそれが codec まで届く（eHagaki の Worker の codec も渡す）。どちらから解いても、重すぎる値は scrypt に届かない。0〜255 の整数でない上限は、確認が効かなくなるので `TypeError` で拒む。eHagaki は前から `decryptNcryptsec` を同じ上限で使っているので、変わらない。`keySecurityByte` は、`NIP49_KEY_SECURITY_BYTE_SECURE`（0x01）と `_UNKNOWN`（0x02）の定数と、どれを選ぶかの説明を足した。引数は今までどおり必須。
10. ~~**Nosskey の `iframeUrl` を確かめない**~~：直した。既定のクライアントを使うとき、`createNosskeyService` は `iframeUrl` が `https:` でなければ `TypeError` で止まる。開発用に、この端末（`localhost` とそのサブドメイン、127.0.0.0/8、`::1`）の `http:` は許す。ユーザー名やパスワードを含む URL も拒む。空の文字列は、設定がないものとして既定のページを使う。この端末かの判定は、NIP-46 と共通の `loopbackHost.ts`（`isLoopbackHostname`）にある。自分の `createClient` を渡すときは、`iframeUrl` は使わないので確かめない。eHagaki は既定の `https://nosskey.app/#/iframe` を使う。

### NIP-46

11. ~~**クライアント鍵の封の名前が eHagaki のもの**~~：直した。`createBrowserClientKeyProtection(names)` と `createDeviceBoundClientKeyProtection` は、IndexedDB の名前（`databaseName`）と AES-GCM の追加データ（`additionalData`）を必ず受け取る。既定の値はなく、どちらかが空なら `TypeError` で止まるので、渡し忘れたクライアントが eHagaki の名前を使ってしまうことはない。eHagaki は今までと同じ `ehagaki-device-keys` と `ehagaki:nip46-client-key:v1` を渡す（`src/lib/appKeyProtectionNames.ts`）。最小クライアントは自分の名前を渡す。eHagaki の名前だった `NIP46_DEVICE_KEY_DATABASE_NAME` はパッケージから外した。
12. ~~**`NIP46_REQUESTED_PERMISSIONS` が eHagaki の要求**~~：直した。`Nip46Service` は求める権限を `permissions` で受け取り、`connect`、nostrconnect:// の URI、保存したセッションを確かめ直す `connect` のどれにも使う。省略すると `NIP46_DEFAULT_PERMISSIONS`（`get_public_key` だけ）を求める。配列でないもの、空の配列、空の文字列、空白かカンマを含むものは、作った時点で `TypeError` で止まる。重なりは 1 つにし、渡したあとに配列を変えても影響しない。bunker の接続で `get_public_key` を断られたときに kind 1 の署名から公開鍵を読む代わりの方法は、`sign_event:1`（または kind を限らない `sign_event`）を求めたときだけ使う（求めていない署名を頼まない）。eHagaki の一覧は `src/lib/appNip46Permissions.ts`（`EHAGAKI_NIP46_PERMISSIONS`）に移し、前と同じ並びで渡すので、リモートサイナーが受け取る文字列は変わらない。最小クライアントは `get_public_key` と `sign_event:1`（投稿する kind 1）を求める。
13. ~~**NIP-46 の失敗がコードでなくメッセージ**~~：直した。パッケージ自身の失敗は `Nip46Error`（`nip46ErrorMessages.ts`）で投げ、`code`（`Nip46ErrorCode`。`invalid_bunker_url`、`bunker_url_no_relays`、`nostrconnect_relay_required`、`nostrconnect_timeout`、`cancelled`、`relay_connection_failed`、最終リレーの取り決めの失敗、`identity_mismatch`、`signer_closed`、`timeout`、保存したクライアント鍵の `client_key_invalid`、`client_key_protection_unavailable` など）で見分けられる。`message` は前と同じ英語の文なので、メッセージを見ていた使う側も変わらない。リモートサイナーが返したエラー（`connect` を断られたときなど）は、そのまま渡す。eHagaki のログイン画面は、エラーを文字列として画面まで渡す作りなので、メッセージ（`NIP46_ERROR_MESSAGES` の定数）で見分けて翻訳する（`src/lib/nip46ConnectUiUtils.ts` の `resolveNip46BunkerErrorDisplay` と `resolveNip46NostrConnectErrorDisplay`）。英語の画面の文はパッケージのメッセージと同じにしてあり、パッケージのメッセージを変えるときは、この対応と `en.json` も合わせて変える。`createLoginSession` は、`code` を結果の `error` に、投げられたものを `cause` に入れて返す。
14. ~~**nostrconnect の既定のリレーがない**~~：直した。eHagaki の 4 つの候補を `nip46/constants.ts` の `NIP46_DEFAULT_NOSTRCONNECT_RELAYS` に移した。`startNostrConnect` は今までどおりリレーを必ず受け取るので、使う側はこれか自分のリレーを渡す。eHagaki（`src/lib/nip46ConnectUiUtils.ts` の `DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES`）と最小クライアントはこれを使う。候補は同じなので、eHagaki の画面に出る既定のリレーは変わらない。
15. ~~**型と値の再エクスポート**~~：直した。`nip46Service.ts` の再エクスポートをやめ、`Nip46Service` と `BUNKER_REGEX` だけを公開する。型と値は定義したサブパス（`nip46/types`、`nip46/identity`、`nip46/permissions`、`nip46/constants`、`nip46/relayUrls`、`nip46/signerAdapter`、`nip46/clientKeyProtection`、`nip46ErrorMessages`）から import する。公開するサブパスはパッケージの README の表に書き、表にないもの（`nip46/nip46Runtime` など）はパッケージ内の部品とした。その後、npm に公開する前に、`exports` を README の表のものだけに絞った（`nip46/identity`、`nip46/permissions`、`nip46/signerAdapter`、`hex`、`loopbackHost` は外し、`Nip46ClientMetadata` は `nip46/types` から出す）。

### eHagaki の名前と文言が残っているもの

16. ~~**パスキーの鍵の導出の `HKDF_INFO`**~~：直した。`createPasskeyUnlock` の `PasskeyUnlockEnvironment` は `hkdfInfo` を必ず受け取る。11 と同じく既定の値はなく、空なら `TypeError` で止まる。eHagaki は今までと同じ `ehagaki passkey unlock v1` を渡す（`src/lib/appKeyProtectionNames.ts`）。最小クライアントは自分の値を渡す。
17. ~~**日本語のログと警告**~~：直した。パッケージのログ、警告、エラーの文は英語か決まったコードにした（`KeyStorage` は `secret key save failed:` など、`Nip07AuthService` は `NIP-07 authentication failed:`）。`keys.ts` の `derivePublicKeyFromNsec` は、nsec でない値に警告を出さなくなった（空の公開鍵を返すのは前と同じで、壊れた値のときも前から黙って返していた）。画面に出る書式だったパスキーのエラーの「（段階）」は、パッケージから eHagaki（`src/lib/passkeyErrorMessage.ts`）に移した。コメントの外に日本語がないことは `packageBoundary.test.ts` で確かめる。`KeyStorage` が使うのは `error` だけで、型も `Pick<LoginLogger, 'error'>` にしてある。
18. ~~**ログの出し先を渡せない**~~：直した。ログの出し先の型 `LoginLogger`（`debug`、`warn`、`error`。`console` がそのまま当てはまる）を `logger.ts` に置き、ログを出す部品はどれも `logger` を受け取る（`Nip46Service`、`createNip42Authenticator`、`createNosskeyService`、`KeyStorage`、`Nip07AuthService`、`createLoginSession`。`createLoginSession` の `console` は `logger` に名前を変えた）。`KeyStorage` では必須で、ほかは省略すると `globalThis.console` になる。eHagaki は `KeyStorage` と `Nip07AuthService` には今までどおり `console` を渡し、ほかには渡さないので、出るログは前と同じ。パッケージのコードが `console` を直接呼ばないことは `packageBoundary.test.ts` で確かめる。
19. ~~**Nosskey のテーマ**~~：直した。`createNosskeyService` は `theme`（`"neutral-light"` か `"neutral-dark"`、または iframe を開くたびに呼ぶ関数）を受け取る。省略すると `"neutral-light"` で、`<html class="dark">` は見なくなった。eHagaki は今までと同じく、iframe を開くときに `<html>` の `dark` クラスを見る関数を渡す（`src/lib/appNosskeyService.svelte.ts`）。承認の覆いは使う側の仕事のまま。

### 依存を減らす

20. ~~**機能ごとの peer を optional にする**~~：直した。`nip07-awaiter`（NIP-07 だけ）と `nosskey-iframe`（Nosskey だけ）を、`rx-nostr` と同じく `peerDependenciesMeta` で optional にした。どちらも方式のモジュールだけが読むことを `packageBoundary.test.ts` で確かめる。`nip07-awaiter` はそのあと外し、注入の待機を自前にした（`nip07Extension.ts`。決まった間隔で見に行くだけで、`window.nostr` には触らない）。`ipaddr.js` は 22 で使わなくなったので、peer から外した。
21. ~~**`nosskey-iframe` の版の固定**~~：直した。パッケージの peer は `^0.2.1`（0.2 系）にした。eHagaki 自身は今までどおり `0.2.1` に固定している。
22. ~~**最初に読むバンドルの大きさ**~~：直した。`Nip46Service` を使うだけで最初に読むほうに入っていた `ipaddr.js`（約 14 KB）を使わないようにした。`nip46/relayUrls.ts` の loopback の判定（`localhost`、IPv4 の 127.0.0.0/8、IPv6 の `::1`、127.0.0.0/8 の IPv4-mapped）をパッケージの中で書き、IPv6 は URL のパーサーで正規化してから見る。URL が返すホスト名については `ipaddr.js` と同じ答えになることを `nip46LoopbackHost.test.ts` で比べている。URL を通さずに直接呼ぶと、IPv6 を URL のパーサーと同じに読むので、`ipaddr.js` と答えが違う書き方がいくつかある。`ipaddr.js` は `::a.b.c.d` を IPv4-mapped として読んだので、`::127.0.0.1` は loopback、`::0.0.0.1` は loopback でないとしていたが、ここではそれぞれ `::7f00:1`（loopback でない）と `::1`（loopback）になる。URL のパーサーが受け付けない埋め込みの IPv4（`::ffff:0x7f.0.0.1`、`::ffff:127.0.0.01`）は loopback としない。どれも URL を通したときの答えは前と同じで、このパッケージは URL から得たホスト名しか渡さないので、許すリレーは変わらない。最小クライアントの最初に読む JavaScript は、合計 186 KB（gzip で 63 KB）から 174 KB（gzip で 60 KB）になった（`nostr-tools` の暗号の部分が別のチャンクに分かれたが、どれも最初に読む）。大半は `nostr-tools` のまま。eHagaki はほかの URL の確認でも `ipaddr.js` を使うので、eHagaki の依存は変わらない。
23. ~~**ソースのまま配っている**~~：直した。`npm run build:keytten-core` が、公開用の JavaScript と型定義、`package.json` を `packages/keytten-core/dist/` に作る（[共通部品のパッケージ](#共通部品のパッケージ)）。リポジトリの中では今までどおりソースを読む。npm に公開する準備（0.1.0）も済んだ（[手順](PACKAGE_RELEASE.md)）。

### 保存のキー

24. ~~**`localStorage` のキーがクライアントで分かれない**~~：直した。保存のキーは `createLoginStorageKeys(prefix)` で、使う側が決めた接頭辞から作る（`<prefix>secret-key-<pubkey>`、`<prefix>secret-key-passkey-<pubkey>`、`<prefix>nip46-session-<pubkey>` など）。11 と 16 と同じく既定の値はなく、接頭辞が空なら `TypeError` で止まる。`secret-key` か `nip46-` を含む接頭辞も止める。含むと、あるクライアントのキーが別のクライアントのキーの種類の始まり（`nostr-secret-key-`）で始まることがあり、その始まりで探して消す eHagaki のアカウントの削除とリセットに巻き込まれるため。`KeyStorage`、`passkeyUnlockStorage` の関数、`Nip46Service`、`createLoginSession` はこのキーを必ず受け取り、キーなしで作ると最初の保存を待たずに `TypeError` で止まる。`createLoginSession` は `Nip46Service` や `nsec.keyStorage` のキーの接頭辞が違うときも、eHagaki の `AuthService` は `KeyManager`、`Nip46Service`、`AccountManager` のキーの接頭辞が違うときも、作った時点で止まる。eHagaki は今までと同じキーになる `nostr-` を渡す（`src/lib/appLoginStorageKeys.ts`）。最小クライアントは `minimal-login-client:` を渡すので、同じオリジンでも、パッケージが作るキーは eHagaki のものと重ならない。eHagaki の名前だった `SECRET_KEY_STORAGE_KEYS`、`NIP46_STORAGE_KEYS` と、キーを作る関数（`getNsecStorageKey` など）はパッケージから外した。

### 署名の前の確認

25. **NIP-07 の署名の前にアカウントを確かめない**：拡張機能の中でアカウントを切り替えたあとに投稿すると、`NostrAuthService` は拡張機能に署名を頼み、使う人は別のアカウントでの署名の確認画面に答えることになる。署名したイベントは公開鍵が違うので捨てられ、送られはしないが、確認は無駄になる。署名の前に署名者の `getPublicKey` を聞いて比べれば防げるが、拡張機能によっては確認の画面が 1 回増える（#754 のレビューのメモ。前からある問題）。

## この後の手順

1. **eHagaki 内の整理（挙動は変えない）**
   - ~~ログイン関係のサービスから `authStore` の import をなくし、状態の変化はコールバックで知らせる。~~ `AuthService`、その runtime、`KeyManager`、`NostrAuthService` は対応済み（[書き込む境界](#認証状態を書き込む境界)、[読み出す境界](#認証状態を読み出す境界)）。
   - ~~`keyManager`、`nip46Service`、`authService` などのシングルトンをファクトリに変え、アプリの起動時に1つずつ作る。~~ ログイン系のモジュールはインスタンスを受け取る形になり、インスタンスは eHagaki 側のモジュール（`appAuthSession.ts`、`appAuthService.ts`、`appNip46Service.ts`）で作るようにした。作るタイミングは今もモジュールの読み込み時。`parentClientAuthService` は共通部品にしないので、インスタンスは元のモジュールに置いたまま。
   - ~~`RelayConfigUtils`、アプリ名、実行環境の設定を外から渡す形にする。~~ アプリ名（NIP-46 のクライアントのメタデータ）、保存先、方式ごとの許可は外から渡す形にした。`RelayConfigUtils` は検証なので渡さない（[NIP-46 の構成](#nip-46-の構成)）。
   - ~~`nip46Service.ts` を、プロトコル、セッション保存、再接続、権限に分ける。~~ モジュールレベルの処理を `src/lib/nip46/`（今は `packages/keytten-core/src/nip46/`）に分けた（[NIP-46 の構成](#nip-46-の構成)）。接続と再接続を管理するクラスは `nip46/nip46Runtime.ts` の `Nip46Runtime` に移し、`nip46Service.ts` には遅延読み込みの入口を残した。
   - ~~`LoginDialog.svelte` を方式ごとのコンポーネントに分ける。~~ `src/components/login/` に分けた。親クライアント、NIP-07、Nosskey、リモート署名（nostrconnect / bunker）、鍵の入力がそれぞれ入力とエラーを持ち、`LoginDialog.svelte` はダイアログの開閉と並び順を受け持つ。
2. **監査と改善**
   - 秘密鍵と NIP-46 のクライアント鍵の保存方式を見直す。秘密鍵は、ncryptsec の入力、この端末に保存しない選択、NIP-49 で暗号化した保存を加える設計を [秘密鍵の保存方式の設計](SECRET_KEY_STORAGE.md) にまとめた。NIP-46 のクライアント鍵は、この端末だけにある鍵で暗号化して保存するようにした（[NIP-46 のクライアント鍵](SECRET_KEY_STORAGE.md#nip-46-のクライアント鍵)）。
   - ~~nsec の秘密鍵の照合をそろえる。~~ 投稿、削除要求、リアクション、リポスト、アップロード認証、NIP-42 AUTH のすべてで `readSessionSecretKey` を使うようにした。
   - ~~NIP-46 と Nosskey の処理を、使うときに読み込むようにする。~~ NIP-46 は `Nip46Runtime`（[NIP-46 の構成](#nip-46-の構成)）、Nosskey はサービス（今は `appNosskeyService.svelte.ts` とパッケージの `nosskey/nosskeyService.ts`）と承認画面を、最初に使うときに読み込むようにした。
3. **パッケージ化（済み）**：~~npm workspaces を導入し、同じリポジトリの `packages/` に共通部品を移す。~~ `authService.ts` より下の層を `keytten-core` に移した。npm には 0.x の版として公開する（手順は [パッケージを npm に公開する手順](PACKAGE_RELEASE.md)）。
   - 署名者の選択、セッションの生存確認、署名結果の検証、nsec の照合、鍵の導出、認証状態を書き込む型を `packages/keytten-core/` に移した。
   - NIP-49（`nip49.ts`）、パスキーでの鍵の保護（`passkeyUnlock.ts`）、秘密鍵の保存（`keyStorage.ts` の `KeyStorage`）と保存キー（`storageKeys.ts`）を移した。NIP-49 を Worker で動かす部分（`appNip49Codec.ts`、`nip49Worker.ts`）と、Svelte の状態を持つ `KeyManager` は eHagaki に残した。
   - NIP-46（`nip46Service.ts`、`nip46/`、`nip46ErrorMessages.ts`）と、NIP-46 の保存キー、外部の入力のリレー URL の検証（`relayUrl.ts`）を移した。インスタンスと eHagaki のメタデータ（`appNip46Service.ts`）、接続の画面の流れ（`nip46AuthFlowCoordinator.ts` など）は eHagaki に残した。
   - NIP-42 の署名（`nip42.ts`）と、セッションでの署名と NIP-98 の `NostrAuthService`（`nostrAuthService.ts`）を移した。Blossom の認可ヘッダー（`upload/uploadAuthService.ts`）と、依存をつなぐ所（`appNostrAuth.ts`）は eHagaki に残した。
   - 手順 4 の準備として、NIP-07（`nip07AuthService.ts`）を移した。起動時の自動ログイン（`bootstrap/nip07AutoLoginBootstrap.ts`）と、遅れて注入されたときの復元（`delayedNip07Recovery.ts`）は eHagaki に残した。
   - Nosskey の UI 以外（`nosskey/nosskeyService.ts`、`nosskey/nosskeyErrors.ts`）を移した。インスタンスと画面の状態（`appNosskeyService.svelte.ts`）、使えるかの判定と遅延読み込み（`nosskeyBridge.svelte.ts`）、承認画面とお知らせのコンポーネントは eHagaki に残した。
   - `authService.ts`（ログインの指揮役）は移さず、セッション管理だけを足すと決めた（[結論：`authService.ts` を移すか](#結論authservicets-を移すか)）。
4. **検証（済み）**：~~eHagaki のアプリコードを import しない最小クライアントを、Host-owned Composer Lite と組み合わせて作り、ログイン、署名、投稿まで通るか確かめる。~~ [`examples/minimal-login-client/`](../examples/minimal-login-client/README.md) で、nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、NIP-46（bunker、nostrconnect）、Nosskey、Lite での投稿まで通した（[最小クライアントでの検証](#最小クライアントでの検証)）。nosskey.app は `http://localhost` からのログインは受け付けたが、署名はできなかった。
5. **セッション管理の層と API の整理**：[足す層：セッション管理](#足す層セッション管理)の進め方で、パッケージにセッション管理を足し、最小クライアント、eHagaki の `AuthService` の順に使う。パッケージへの追加と最小クライアントの置き換え、API の問題 1〜6 は済んだ。eHagaki の `AuthService` は、同じ判断をする部品をパッケージから使う形にした。保存データに関わる 11、16、24 も、名前を引数で受け取る形にして済んだ。依存を減らす 20〜22、ログとテーマの 17〜19（#753）、署名者と方式ごとの部品の 7〜10（#754）、NIP-46 の 12〜15 も済んだ。23 は公開用のビルドを足して済んだ。[API の問題](#api-の問題)の残り（25）は別の PR で直す。
6. **画面つきのパッケージ（最初の版は済み）**：`keytten` を作り、公開用のビルドと[実際のサイトでの試用](#実際のサイトでの試用)まで済んだ（[画面つきのパッケージ](#画面つきのパッケージ)）。公開した版は [npm への公開の手順](PACKAGE_RELEASE.md) にある。0.3.0 で、複数アカウントと、鍵の新規作成を足した。
7. **必要になったら**：NIP-55（Amber）などの方式を追加する。
