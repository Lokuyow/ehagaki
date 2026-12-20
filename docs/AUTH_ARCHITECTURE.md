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
| nsec（秘密鍵） | `src/lib/keyManager.svelte.ts`, `packages/nostr-login-core/src/keyStorage.ts`, `packages/nostr-login-core/src/nip49.ts`, `src/lib/appNip49Codec.ts`, `packages/nostr-login-core/src/passkeyUnlock.ts`, `src/lib/legacyNsecMigration.ts` | Web Component では使えない（`localNsecAuthEnabled`）。保存とロック解除は[秘密鍵の保存方式の設計](SECRET_KEY_STORAGE.md) |
| NIP-07（拡張機能） | `packages/nostr-login-core/src/nip07AuthService.ts`, `src/lib/delayedNip07Recovery.ts`, `src/lib/bootstrap/nip07AutoLoginBootstrap.ts` | `nip07-awaiter` で注入を待つ。拡張機能の検出、公開鍵の読み取り、署名はパッケージ、起動時の自動ログインと遅れて注入されたときの復元は eHagaki |
| NIP-46（bunker / nostrconnect） | `packages/nostr-login-core/src/nip46Service.ts`, `packages/nostr-login-core/src/nip46/`, `src/lib/appNip46Service.ts`, `src/lib/nip46AuthFlowCoordinator.ts` | 通信は nostr-tools の `BunkerSigner`。再接続、復元、権限の扱いはパッケージ側の処理。`nip46/` の内訳は[NIP-46 の構成](#nip-46-の構成) |
| Nosskey（パスキー） | `packages/nostr-login-core/src/nosskey/nosskeyService.ts`, `packages/nostr-login-core/src/nosskey/nosskeyErrors.ts`, `src/lib/nosskeyBridge.svelte.ts`, `src/lib/appNosskeyService.svelte.ts` | 単体版と PWA のみ。アプリは `nosskeyBridge.svelte.ts` だけを読み込み、サービス（`appNosskeyService.svelte.ts` とパッケージの `nosskeyService.ts`、`nosskey-iframe`）と承認画面は最初の要求のときに読み込む。iframe とのやり取り、承認の待ち行列、取り消しはパッケージ、画面の状態、モーダルの扱い、使えるかの判定は eHagaki |
| npub（読み取り専用） | `src/lib/authService.ts`, `src/lib/utils/nostrUtils.ts` の `parsePublicKeyLogin` | 署名者を持たない |
| parentClient | `src/lib/parentClientAuthService.ts`, `src/lib/parentClientAuthCoordinator.ts` | iframe 埋め込み専用。[親クライアント連携ログイン](IFRAME_EMBEDDING.md#3-親クライアント連携ログイン) |

方式をまたぐ処理：

- ログイン、ログアウト、復元の入口：`src/lib/authService.ts`, `src/lib/authRestoreUtils.ts`, `src/lib/bootstrap/authBootstrap.ts`
- アカウント一覧と保存：`src/lib/accountManager.ts`, `src/lib/appStorage.ts`, `src/lib/accountDataReset.ts`
- 認証状態：`src/stores/authStore.svelte.ts`（ログイン系サービスとのつなぎ込みは `src/lib/appAuthSession.ts`, `src/lib/appAuthService.ts`, `src/lib/appNostrAuth.ts`）
- UI：`src/components/LoginDialog.svelte`（方式ごとの部分は `src/components/login/`）, `src/components/ProfileComponent.svelte`

## 署名者を選ぶ境界

ログイン方式ごとに署名者を選ぶ処理は `packages/nostr-login-core/src/sessionSigner.ts` の `resolveSessionSigner` に集めています。投稿、削除要求、リアクション、リポスト、アップロード認証（NIP-98 / Blossom）、NIP-42 AUTH、relay list の公開は、どれもこの関数を通して署名者を受け取ります。

- 返す署名者は `SessionSigner`（`getPublicKey` / `signEvent`）で、NIP-07 互換の最小形です。
- store、シングルトン、`window` は import しません。方式ごとの取得処理は呼び出し側が `providers` として渡します。
- NIP-46 だけはリモートの署名者を待つため、結果が Promise になります。取得後には、同じ NIP-46 セッションがまだ有効かを確かめます。それ以外の方式は同期で結果を返します。
- provider の例外は加工せずに投げます。エラーの扱いは各呼び出し側が決めます。
- セッションの生存確認（`packages/nostr-login-core/src/sessionLiveness.ts`）と、署名結果の検証（`packages/nostr-login-core/src/signedEventResult.ts`）は呼び出し側の責務です。
- nsec の `getSecretKey` には、`packages/nostr-login-core/src/sessionSecretKey.ts` の `readSessionSecretKey` を使います。メモリ上の鍵がセッションのアカウントのものならそれを、違えば保存済みの鍵を返し、導出した公開鍵がセッションと一致しない鍵は返しません。すべての呼び出し側がこれを通ることは `src/test/unit/sessionSecretKeyProviders.test.ts` で確かめています。

nip44（暗号化・復号）は今は署名者の型に含めていません。必要になった時点で、NIP-07 と同じ `nip44.encrypt` / `nip44.decrypt` の形で追加します。

## 認証状態を書き込む境界

`AuthService`、`src/lib/authServiceRuntime.ts`、`KeyManager` は、ログインや復元で決まったセッションを `packages/nostr-login-core/src/authSessionSink.ts` の `AuthSessionSink` に書き込みます。アプリの store は import しません。

- `AuthSessionSink` は、方式ごとのセッションの記録（`setNsecAuth` など）、`clearAuthState`、起動時の復元が終わったことの記録（`markAuthInitialized`）、メモリ上の nsec を持つ `secretKey` からなります。
- eHagaki では `src/lib/appAuthSession.ts` が `authStore` にこのインターフェースをつなぎ、アプリ全体で使う `keyManager` も作ります。`authService` のインスタンスは `src/lib/appAuthService.ts` で作り、NIP-46 と parentClient のサービスもここで渡します。
- `AuthSessionSink` の型はパッケージにありますが、書き込む側の `AuthService`、その runtime、`KeyManager` は eHagaki に残っています。`AuthService` を移すかは決めていません（[未決：`authService.ts` を移すか](#未決authservicets-を移すか)）。移した場合は、別のクライアントが自分の状態管理につないだ `AuthSessionSink` と、NIP-46 / parentClient のサービスを `new AuthService({ session, nip46Service, parentClientAuthService, ... })` に渡す形になります。
- 保存先（`localStorage`）と、どの方式を許すかの設定（`serviceWorkerEnabled`、`localNsecAuthEnabled`、`publicKeyAuthEnabled`）も呼び出し側が渡します。eHagaki では `appAuthService.ts` が `getAppStorage()` と `getAppRuntimeEnvironment()` から渡し、`KeyManager` の保存先は `appAuthSession.ts` が渡します。

## 認証状態を読み出す境界

セッションでの署名と NIP-98 の認可を担う `packages/nostr-login-core/src/nostrAuthService.ts` の `NostrAuthService` と、NIP-42 AUTH に答える `packages/nostr-login-core/src/nip42.ts` の `createNip42Authenticator` は、`NostrAuthContext` を受け取って動きます。

- `NostrAuthContext` は、今のセッション（`authState`）と、方式ごとの署名者の取得処理（`signerProviders`。`resolveSessionSigner` に渡すもの）からなります。
- `NostrAuthService` が返す署名者は、await のたびにセッション、操作のアカウント（`expectedPubkey`）、中断（`signal`）を確かめ、署名結果を頼んだ内容とセッションの公開鍵に照らします。中断されたときは `AbortError` を投げます。
- `createNip42Authenticator` は、challenge が接続中のリレーに結び付いていることを確かめてから署名し、署名結果も `validateAuthEvent` で確かめます。リレー URL の比較には `relayUrl.ts` の正規化を使います。
- Blossom（BUD-11）の認可ヘッダーは eHagaki のアップロードの仕組みに合わせたものなので、`src/lib/upload/uploadAuthService.ts` の `UploadAuthService` に残しています。`NostrAuthService` を継承し、同じ署名者と確認を使います。
- eHagaki では `src/lib/appNostrAuth.ts` が `authStore`、`keyManager`、`nip46Service`、`parentClientAuthService`、Nosskey をつないだ `appNostrAuthContext` を作り、`createAppNostrAuthService`（`UploadAuthService` を返す）/ `createAppNip42Authenticator` を提供します。アプリ内では `new UploadAuthService` や `new NostrAuthService` を直接呼ばず、これらを使います。
- nsec の `getSecretKey` は、ほかの呼び出し側と同じく `readSessionSecretKey` を使います（[署名者を選ぶ境界](#署名者を選ぶ境界)）。
- NIP-42 AUTH への答え方は、`src/lib/relayAuthDemand.ts` の `relayAuthModeForLogin` がログイン方式から決めます。npub は答えません（`off`）。Nosskey は署名のたびにパスキーの承認が要るので、challenge を受け取っても署名せず、そのリレーが `CLOSED` か `OK` で `auth-required:` を返したときに初めて署名します（`on-demand`）。投稿履歴の全件取得が EOSE の `auth` ヒントで認証を待つときは、`requestRelayAuth` で署名を求めます。ほかの方式は challenge を受け取ったときに署名します（`eager`）。

`src/test/unit/authModuleBoundary.test.ts` で、`AuthService`、その runtime、`KeyManager` が stores、アプリのサービスのインスタンス、アプリの設定（`appRuntimeEnvironment`、`appStorage`、アプリ名）を import していないことを確かめています。パッケージに移した `NostrAuthService` と `nip42.ts` は、`packages/nostr-login-core/test/packageBoundary.test.ts` が確かめます。

## NIP-46 の構成

`packages/nostr-login-core/src/nip46Service.ts` の `Nip46Service` は、アプリが起動時から持つ入口です。接続、nostrconnect、セッションの復元のときに初めて `packages/nostr-login-core/src/nip46/nip46Runtime.ts` の `Nip46Runtime`（と nostr-tools の NIP-46・リレープール）を読み込みます。それまではセッションを持ちようがないので、状態を問い合わせるメソッドは読み込まずに「セッションなし」と答えます。読み込み中に切断されたら、その操作は取り消します。

`Nip46Runtime` が、接続、再接続、復元、identity 不一致の通知、ランタイムの入れ替えを管理します。そのほかの処理は `packages/nostr-login-core/src/nip46/` に分けています。

| ファイル | 内容 |
| --- | --- |
| `permissions.ts` | リモートサイナーに要求する権限（`NIP46_REQUESTED_PERMISSIONS`）と、権限がないという応答の判定 |
| `identity.ts` | `get_public_key` によるユーザー公開鍵の確認、保存済みセッションの `connect` による再確認、クライアントのメタデータの型（`Nip46ClientMetadata`） |
| `relayUrls.ts` | セッションで使えるリレー URL の判定と正規化、ローカル（loopback）リレーに届かないときのヒント |
| `relayTransport.ts` | リレープールへの接続と、`switch_relays` による最終リレーの取り決め |
| `sessionStorage.ts` | アカウントごとのセッションの保存、読み込み、削除。`clientKeyProtection` があればクライアント鍵を封をして保存する |
| `clientKeyProtection.ts` | クライアント鍵の封と開封。この端末だけにある鍵で AES-GCM をかける（[NIP-46 のクライアント鍵](SECRET_KEY_STORAGE.md#nip-46-のクライアント鍵)） |
| `signerAdapter.ts` | `BunkerSigner` をアプリの署名者の形に合わせ、入れ替え前の接続が送信済みの要求を終えられるようにする |
| `logging.ts` | タイムアウトと、フェーズごとの所要時間のログ（鍵や要求の本文は出さない） |
| `constants.ts`, `types.ts` | 入口と `Nip46Runtime` が共有するタイムアウトの値と型（保存するセッションの型 `Nip46SessionData` を含む。起動時に読み込んでもプロトコルの処理を引き込まない） |

`nip46Service.ts` は、これまでの公開 API（`NIP46_REQUESTED_PERMISSIONS`、`Nip46SignerAdapter`、`sanitizeNip46NostrConnectRelays` など）を再エクスポートしています。`nip46Service.ts` と `nip46/` はパッケージにあり、パッケージの外を import しません（`packages/nostr-login-core/test/packageBoundary.test.ts`）。

リモートサイナーに名乗るアプリ名、URL、アイコン（`connect` 要求と nostrconnect:// URI に入るもの）は、`new Nip46Service({ clientMetadata })` で渡します。eHagaki のインスタンス（`nip46Service`）と、そのときに渡す値（`EHAGAKI_NIP46_CLIENT_METADATA`）は `src/lib/appNip46Service.ts` にあります。保存するクライアント鍵の守り方も `new Nip46Service({ clientKeyProtection })` で渡し、eHagaki はこのファイルでブラウザの IndexedDB と WebCrypto を使うものを渡しています。

リレー URL の検証は外から渡す形にしていません。差し替えられるようにすると、呼び出し側が検証を弱められるためです。検証（ws:// か wss:// で、ホストがあり、認証情報を含まないこと）と、サービス終了した relay の一覧（`DECOMMISSIONED_RELAYS`）は `packages/nostr-login-core/src/relayUrl.ts` にあります。eHagaki の `RelayConfigUtils.normalizeExternalRelayUrl` はこれを呼ぶので、アプリと NIP-46 で同じ検証を使います。一覧はどのクライアントにも当てはまる事実なので、アプリの設定にはしていません。

## 共通にするものと eHagaki に残すもの

| 共通部品にするもの | eHagaki に残すもの |
| --- | --- |
| 署名者の型と、方式ごとの署名者の選択 | parentClient の署名者アダプタと postMessage プロトコル |
| nsec / NIP-07 / NIP-46 / Nosskey / npub の各方式の処理 | Dexie の投稿履歴やキャッシュの掃除 |
| アカウント一覧の保存と、起動時のセッション復元 | ログイン後の relay と profile の取得 |
| 保存先の差し替え口（`appStorage.ts` を一般化したもの） | i18n の文言、ログイン画面の見た目、アプリ固有の設定 |

アプリ固有の処理は、ログイン、ログアウト、復元のときに呼ばれるフックとして共通部品の外に出します。

上の表は目標です。今パッケージ（[共通部品のパッケージ](#共通部品のパッケージ)）にあるのは、署名者の型と選択、セッションの生存確認、署名結果の検証、鍵の導出と nsec の照合、秘密鍵の保存（NIP-49、パスキー）、NIP-07、NIP-46、Nosskey（UI を除く）、NIP-42 の署名、NIP-98 の認可ヘッダーです。npub の処理、アカウント一覧（`accountManager.ts`）と起動時の復元（`authRestoreUtils.ts` など）、ログインの指揮役（`authService.ts`）は、まだ eHagaki にあります。

## 参考にする既存ライブラリ

| ライブラリ | 参考にする点 |
| --- | --- |
| [applesauce-signers / applesauce-accounts](https://hzrd149.github.io/applesauce/) | NIP-07 互換の署名者クラスと、保存できるアカウント（`toJSON` / `fromJSON`） |
| [welshman](https://welshman.coracle.social/signer) | 保存できるセッションを、方式ごとのハンドラで署名者に作り直す構成 |
| [nostr-signer-connector](https://github.com/jiftechnify/nostr-signer-connector) | 秘密鍵・NIP-07・NIP-46 の署名者を同じ形で扱う軽量な実装 |
| [NDK sessions](https://nostr-dev-kit.github.io/ndk/sessions/index.html) | 複数アカウントのログイン・ログアウト・復元の API |

署名者の型が NIP-07 互換なので、これらのライブラリの署名者を、eHagaki 側の署名者の代わりに使うこともできます。

## 共通部品のパッケージ

共通部品は npm workspaces のパッケージ `@ehagaki/nostr-login-core`（`packages/nostr-login-core/`）に置きます。eHagaki はこのパッケージを import し、同じコードを使います。

- ビルドはしません。`exports` は `src/*.ts` を直接指し、eHagaki の Vite、Vitest、svelte-check がソースのまま読みます。npm に公開するときにビルドを足します。
- import はモジュールごとのサブパスです（例：`@ehagaki/nostr-login-core/sessionSigner`）。入口を1つにまとめないので、遅延読み込みと Lite の依存の検査がモジュール単位で効きます。
- パッケージのソースが import してよいのは、パッケージ内のファイルと `peerDependencies`（今は `nostr-tools`、`ipaddr.js`、`rx-nostr`、`nip07-awaiter`、`nosskey-iframe`）だけです。`rx-nostr` は NIP-42 の `Authenticator` の型だけを使うので、`peerDependenciesMeta` で optional にしています。eHagaki の `src/`、Svelte のルーン、`window` を使わないことは `packages/nostr-login-core/test/packageBoundary.test.ts` で確かめています。
- テストは `packages/nostr-login-core/test/` に置き、ルートの `npm test` で一緒に走ります。
- 認証状態の型は、パッケージが読む部分だけを `SessionAuthSnapshot`（`session.ts`）として持ちます。eHagaki の `AuthState` はこれを含むので、そのまま渡せます。
- 16 進数の判定（`src/lib/utils/nostrHexUtils.ts`）や npub の表示（`toNpub`）のように、アプリ全体で使う小さな関数は eHagaki に残します。投稿や表示のコードがログインのパッケージに依存しないようにするためです。パッケージが使う判定（`isLowerHex64`、`isHex64`）は、同じものをパッケージの `hex.ts` に置いています。

## 未決：`authService.ts` を移すか

ログインの指揮役（`src/lib/authService.ts` の `AuthService` と `src/lib/authServiceRuntime.ts`）は eHagaki に残しています。パッケージに移すかは決めていません。

- store、アプリのサービスのインスタンス、アプリの設定は import していません（`src/test/unit/authModuleBoundary.test.ts`）。セッションは `AuthSessionSink`、保存先や方式ごとの許可は引数で受け取ります。
- ただし、eHagaki に残しているモジュールを直接 import しています。
  - アカウント一覧の保存（`accountManager.ts`。Dexie の profile と relay 設定も扱う）
  - 起動時の復元（`authRestoreUtils.ts` など）と、旧形式の nsec の移行（`legacyNsecMigration.ts`）
  - アカウントのデータの削除（`accountDataReset.ts`。Dexie と画像キャッシュを消す）
  - parentClient のセッションの保存（`parentClientAuthService.ts`）、Nosskey が使えるかの判定（`nosskeyBridge.svelte.ts`）、Svelte の状態を持つ `KeyManager`
  - プロフィールのリレーのヒントの正規化（`relayConfigUtils.ts`）
- 移すなら、これらをフックや引数で渡す形に変えるか、一緒に移す必要があります。
- 決める材料は、[この後の手順](#この後の手順)の 4 で作る最小クライアントです。ほかのクライアントにもログインの指揮役が要るとわかれば、上の依存を外から渡す形にしてから移します。要らなければ eHagaki に残し、パッケージは部品の集まりのままにします。

## この後の手順

1. **eHagaki 内の整理（挙動は変えない）**
   - ~~ログイン関係のサービスから `authStore` の import をなくし、状態の変化はコールバックで知らせる。~~ `AuthService`、その runtime、`KeyManager`、`NostrAuthService` は対応済み（[書き込む境界](#認証状態を書き込む境界)、[読み出す境界](#認証状態を読み出す境界)）。
   - ~~`keyManager`、`nip46Service`、`authService` などのシングルトンをファクトリに変え、アプリの起動時に1つずつ作る。~~ ログイン系のモジュールはインスタンスを受け取る形になり、インスタンスは eHagaki 側のモジュール（`appAuthSession.ts`、`appAuthService.ts`、`appNip46Service.ts`）で作るようにした。作るタイミングは今もモジュールの読み込み時。`parentClientAuthService` は共通部品にしないので、インスタンスは元のモジュールに置いたまま。
   - ~~`RelayConfigUtils`、アプリ名、実行環境の設定を外から渡す形にする。~~ アプリ名（NIP-46 のクライアントのメタデータ）、保存先、方式ごとの許可は外から渡す形にした。`RelayConfigUtils` は検証なので渡さない（[NIP-46 の構成](#nip-46-の構成)）。
   - ~~`nip46Service.ts` を、プロトコル、セッション保存、再接続、権限に分ける。~~ モジュールレベルの処理を `src/lib/nip46/`（今は `packages/nostr-login-core/src/nip46/`）に分けた（[NIP-46 の構成](#nip-46-の構成)）。接続と再接続を管理するクラスは `nip46/nip46Runtime.ts` の `Nip46Runtime` に移し、`nip46Service.ts` には遅延読み込みの入口を残した。
   - ~~`LoginDialog.svelte` を方式ごとのコンポーネントに分ける。~~ `src/components/login/` に分けた。親クライアント、NIP-07、Nosskey、リモート署名（nostrconnect / bunker）、鍵の入力がそれぞれ入力とエラーを持ち、`LoginDialog.svelte` はダイアログの開閉と並び順を受け持つ。
2. **監査と改善**
   - 秘密鍵と NIP-46 のクライアント鍵の保存方式を見直す。秘密鍵は、ncryptsec の入力、この端末に保存しない選択、NIP-49 で暗号化した保存を加える設計を [秘密鍵の保存方式の設計](SECRET_KEY_STORAGE.md) にまとめた。NIP-46 のクライアント鍵は、この端末だけにある鍵で暗号化して保存するようにした（[NIP-46 のクライアント鍵](SECRET_KEY_STORAGE.md#nip-46-のクライアント鍵)）。
   - ~~nsec の秘密鍵の照合をそろえる。~~ 投稿、削除要求、リアクション、リポスト、アップロード認証、NIP-42 AUTH のすべてで `readSessionSecretKey` を使うようにした。
   - ~~NIP-46 と Nosskey の処理を、使うときに読み込むようにする。~~ NIP-46 は `Nip46Runtime`（[NIP-46 の構成](#nip-46-の構成)）、Nosskey はサービス（今は `appNosskeyService.svelte.ts` とパッケージの `nosskey/nosskeyService.ts`）と承認画面を、最初に使うときに読み込むようにした。
3. **パッケージ化（済み）**：~~npm workspaces を導入し、同じリポジトリの `packages/` に共通部品を移す。~~ `authService.ts` より下の層を `@ehagaki/nostr-login-core` に移した。npm への公開は API が固まってから（[共通部品のパッケージ](#共通部品のパッケージ)）。
   - 署名者の選択、セッションの生存確認、署名結果の検証、nsec の照合、鍵の導出、認証状態を書き込む型を `packages/nostr-login-core/` に移した。
   - NIP-49（`nip49.ts`）、パスキーでの鍵の保護（`passkeyUnlock.ts`）、秘密鍵の保存（`keyStorage.ts` の `KeyStorage`）と保存キー（`storageKeys.ts`）を移した。NIP-49 を Worker で動かす部分（`appNip49Codec.ts`、`nip49Worker.ts`）と、Svelte の状態を持つ `KeyManager` は eHagaki に残した。
   - NIP-46（`nip46Service.ts`、`nip46/`、`nip46ErrorMessages.ts`）と、NIP-46 の保存キー、外部の入力のリレー URL の検証（`relayUrl.ts`）を移した。インスタンスと eHagaki のメタデータ（`appNip46Service.ts`）、接続の画面の流れ（`nip46AuthFlowCoordinator.ts` など）は eHagaki に残した。
   - NIP-42 の署名（`nip42.ts`）と、セッションでの署名と NIP-98 の `NostrAuthService`（`nostrAuthService.ts`）を移した。Blossom の認可ヘッダー（`upload/uploadAuthService.ts`）と、依存をつなぐ所（`appNostrAuth.ts`）は eHagaki に残した。
   - 手順 4 の準備として、NIP-07（`nip07AuthService.ts`）を移した。起動時の自動ログイン（`bootstrap/nip07AutoLoginBootstrap.ts`）と、遅れて注入されたときの復元（`delayedNip07Recovery.ts`）は eHagaki に残した。
   - Nosskey の UI 以外（`nosskey/nosskeyService.ts`、`nosskey/nosskeyErrors.ts`）を移した。インスタンスと画面の状態（`appNosskeyService.svelte.ts`）、使えるかの判定と遅延読み込み（`nosskeyBridge.svelte.ts`）、承認画面とお知らせのコンポーネントは eHagaki に残した。
   - `authService.ts`（ログインの指揮役）を移すかは未決（[未決：`authService.ts` を移すか](#未決authservicets-を移すか)）。
4. **検証**：eHagaki のアプリコードを import しない最小クライアントを、Host-owned Composer Lite と組み合わせて作り、ログイン、署名、投稿まで通るか確かめる。
   - 最小クライアントは [`examples/minimal-login-client/`](../examples/minimal-login-client/README.md) にある。nsec（平文、NIP-49、パスキー、保存しない）、NIP-07、NIP-46（bunker、nostrconnect）、Nosskey、Lite での投稿まで通した。nosskey.app がほかのオリジンを受け入れるかは、まだ実機で確かめていない。気づいたことは [FINDINGS.md](../examples/minimal-login-client/FINDINGS.md) にまとめ、終わったらこの文書に移す。
5. **必要になったら**：NIP-55（Amber）などの方式の追加や、ログイン用の Web Component を作る。
