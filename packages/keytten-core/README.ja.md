# keytten-core

[English](README.md)

keytten は、key と、eHagaki のマスコット「きってん（kit-ten）」を合わせた名前の、Nostr のログインライブラリです。`keytten-core` はその UI なしの部分（画面つきは [`keytten`](../keytten/README.ja.md)）で、eHagaki のログイン処理のうち、ほかの Nostr クライアントでも使える部品を集めています。UI、Svelte、IndexedDB の掃除、iframe の親ページとの連携は含みません。

構成と切り出しの方針は [ログイン処理の構成と切り出し方針](../../docs/AUTH_ARCHITECTURE.md) にあります。

版ごとの変更は[変更履歴](../keytten/CHANGELOG.ja.md)にあります。セキュリティの問題を見つけたら、[非公開で知らせてください](../../SECURITY.md#セキュリティの問題の知らせ方)。

## 使い方

`nostr-tools`（2.25.2 以上。サイトの版が古いと npm が止まります）と、使う方式の依存（[依存](#依存)）を一緒に入れます。

```
npm install keytten-core nostr-tools
```

まだ初期の版（0.x）で、マイナーの版が上がるときに API が変わることがあります。npm で配るのは、ビルドした JavaScript と型定義です（[公開用のビルド](#公開用のビルド)）。同じリポジトリの中では npm workspaces から使い、ビルドせずに `.ts` のソースをそのまま import します。どちらもサブパスは同じです。

モジュールごとにサブパスで import します。入口を1つにまとめていないので、使わないモジュール（NIP-46 など）は読み込まれません。

```ts
import { resolveSessionSigner } from "keytten-core/sessionSigner";
import { readSessionSecretKey } from "keytten-core/sessionSecretKey";
```

eHagaki 以外のクライアントとして部品を組み立てた例は [`examples/minimal-login-client/`](../../examples/minimal-login-client/README.md) にあります。

## モジュール

| サブパス | 内容 |
| --- | --- |
| `loginSession` | セッション管理の層 `createLoginSession`。方式ごとのログイン（nsec、ncryptsec（`loginWithNcryptsec`。0.4.0 から。既定では、受け取った ncryptsec をそのまま保存する）、NIP-07、bunker、nostrconnect、Nosskey、`npub: true` を渡したときだけ、公開鍵で見るだけの `loginWithNpub`）、セッションの記録と再読み込みのあとの復元（暗号化した鍵とパスキーで守った鍵は「ロック中」として返し、解除を受け付ける）、方式やアカウントを切り替えるときの後始末、ログアウト、保存した秘密鍵の保存のしかたを変える `changeSecretKeyStorage`（0.5.0 から。使い方は [保存のしかたを変える](#保存のしかたを変える)）、進行中のログインだけをやめる `cancelLogin`、画面に戻ったときにリモートサイナーへつなぎ直す `renewConnection`、署名者の取得処理（`authContext`）。遅れて届いた結果は捨てる。記録は `createStorageLoginSessionRecord` で `Storage` の 1 つのキーに置ける |
| `loginAccounts` | 複数アカウントの記録 `createStorageLoginAccountRecord`。アカウントの一覧（方式と公開鍵だけで、鍵は持たない）、今のアカウント、タブごとのアカウントを保存する。`createLoginSession` の `record` に渡すと、`accounts`（一覧と変化の通知）、`switchAccount`（切り替え）、`removeAccount`（1 つだけのログアウト）が使える。`createStorageLoginSessionRecord` と同じ `sessionKey` を渡せば、それまでのログインを引き継ぐ。使い方は [複数アカウント](#複数アカウント) |
| `sessionSigner` | ログイン方式ごとに署名者を選ぶ `resolveSessionSigner`。方式ごとの取得処理は `providers` として渡す。使わない方式は省略できる。Nosskey の署名者には、今のセッションが始めたときと違うもの（ログアウト、別の方式やアカウント、別の `nosskeySessionGeneration`）になると false になる `isActive` を渡す |
| `secretKeySigner` | nsec で署名と NIP-44 の暗号化、復号をする既定の署名者 `createSecretKeySigner`（nostr-tools の `finalizeEvent` と `nip44`） |
| `nip44` | 署名者の `nip44` の型 `Nip44Cipher`（`encrypt(pubkey, 文)`、`decrypt(pubkey, 暗号文)`）、エラー `Nip44Error`、NIP-44 の版 2 の形かを見る `isNip44Payload`。`NostrAuthService.getEventSigner()` の署名者は、ログインの方式が対応していれば `nip44` を持つ。持たないのは、`nip44` のない拡張機能と、使う側が渡した `nip44` のない署名者だけ。公開鍵、文、暗号文の形は署名者に頼む前に、返ってきたものは渡す前に確かめ、セッションが変わったあとに届いた結果は捨てる。拡張機能では、暗号化と復号の前にアカウントが同じかも確かめる。リモートサイナーに先に許可を求めるには、`permissions` に `nip44_encrypt` と `nip44_decrypt` を足す（ログインのときに求めるので、ログイン中の人には次のログインから効く） |
| `sessionSecretKey` | セッションのアカウントのものだけを返す nsec の読み出し `readSessionSecretKey` |
| `sessionLiveness` | 処理の途中でセッションが変わっていないかの確認。見るだけのログインで署名者を求めると `ReadOnlySessionError`（`code` は `read_only`。`AuthenticationRequiredError` の一種）になる |
| `signedEventResult` | 署名者が返したイベントが、頼んだ内容とセッションの公開鍵に合っているかの検証 |
| `keys` | nsec の形式の確認、公開鍵（hex / npub / nprofile）の導出、新しい nsec の作成（`generateNsec`。0.3.0 から。どこにも保存しないので、控えと保存は呼ぶ側が受け持つ） |
| `session` | パッケージが読む認証状態の型 `SessionAuthSnapshot` |
| `authSessionSink` | ログインで決まったセッションを書き込む先の型 |
| `storedSecretKey` | 保存した秘密鍵の読み出し結果と保存方式の型 |
| `passkeyErrorDetail` | パスキーのエラーコードに、失敗した段階を添える書式と、コードと段階への分け方。画面にどう並べるかは使う側が決める（eHagaki は `src/lib/passkeyErrorMessage.ts`） |
| `logger` | ログの出し先の型 `LoginLogger`（`debug`、`warn`、`error`）。`console` がそのまま当てはまる |
| `nip49` | NIP-49（ncryptsec）の判定、パラメーターの読み取り、暗号化と復号の `Nip49Codec`。保存した値や貼り付けた値を解くときは `decryptNcryptsec(codec, …)` を使う（形式とコストの上限を scrypt の前に確かめる）。`Nip49Codec.decrypt` は codec を作る側が実装するもの。`createInlineNip49Codec` は同じスレッドで scrypt を動かし、その `decrypt` もコストが上限（`options.maxLogN`。既定は `NIP49_MAX_LOG_N`。`decryptNcryptsec` は自分の上限を渡す）を超える値を拒む。鍵の扱いを表す byte は `NIP49_KEY_SECURITY_BYTE_INSECURE`（平文で表示、貼り付け、保存したことがある鍵）、`_SECURE`（このクライアントのメモリの外で平文になったことがない鍵）、`_UNKNOWN`（わからない）から選ぶ |
| `secretKeyExport` | 0.4.0 から。保存した秘密鍵を、控えのために暗号化して返す `exportNcryptsec` と、元の nsec を返す `exportNsec`。先に、保存の仕方に応じてパスワード、パスキー、nsec で確かめる（`exportNsec` は、保存していない鍵には使えない）。保存は変えない。結果は本人だけに見せ、保存もログへの記録もしない。ncryptsec はパスワードを当てられれば手元で開け、nsec は知られたらアカウントを取り戻せない |
| `passkeyUnlock` | パスキー（WebAuthn PRF）で秘密鍵を包んで保存する仕組み。WebAuthn と WebCrypto は `PasskeyUnlockEnvironment` として渡す |
| `passkeyUnlockStorage` | アカウントのパスキーの記録の読み書きと削除。書いたあと、消したあとに読み直して確かめ、消したときはパスキーの管理側に `forget` で知らせる。保存した鍵とパスキーの記録から、鍵の保存のしかた（平文、暗号化、パスキーだけ、保存しない）を決める `readSecretKeyStorageMode` と、解除に使う値も返す `readSavedSecretKey`。記録がないことと読めなかったことを分ける `readStoredPasskeyUnlockRecord`（0.5.0 から） |
| `keyStorage` | 秘密鍵の保存と読み出し `KeyStorage`。保存先の Storage と、メモリ上の鍵の置き場を渡す。ncryptsec は `saveEncryptedToStorage` で保存する（メモリ上の鍵は変えない） |
| `storageKeys` | 秘密鍵、パスキーの記録、NIP-46 のセッションを保存する `localStorage` のキーを、使う側が決めた接頭辞から作る `createLoginStorageKeys` |
| `nip07Types` | NIP-07 の型（`Nip07Extension`、`Nip07Host`、`Nip07AuthResult`、`Nip07AuthError`）。型だけが要るモジュールはこちらを使う |
| `nip07AuthService` | NIP-07（ブラウザ拡張機能）の `Nip07AuthService`。ページより後に注入される拡張機能も待ち、公開鍵（64 文字の 16 進数だけ）の読み取りと署名をする。`authenticate` の結果は成功（`pubkeyHex`、`pubkeyData`）と失敗（`error`）で形が違う。`getPublicKey` も同じ確認をした公開鍵を返す（呼ぶたびに拡張機能に聞くので確認の画面が出ることがあり、答えがなければ既定で 60 秒で投げる）ので、`providers.nip07` に渡すと署名者の公開鍵をセッションの公開鍵と比べられる（拡張機能そのもの、`window.nostr` を渡してもよい）。拡張機能を探す場所（ページでは `window`）を `Nip07Host` として渡す。`nostr` を宣言していない `window` も渡せ、拡張機能そのものを渡すと型の誤りになる |
| `nosskey/nosskeyService` | Nosskey（nosskey.app のパスキー署名）の `createNosskeyService`。承認の iframe（`nosskey-iframe`。最初の要求のときに読み込む）を開き、公開鍵の読み取りと署名を1件ずつ順に頼む。承認の取り消し（`dismissApproval`）、署名結果の検証、エラーの分類をする。画面はもたず、表示の状態は `onStateChange` などのコールバックで知らせる |
| `nosskey/nosskeyErrors` | Nosskey のエラー `NosskeyError` とエラーコード。`message` は `nosskey.<コード>` で、画面側の翻訳のキーに使える |
| `relayUrl` | 外部の入力のリレー URL の検証と正規化、サービス終了した relay の一覧 |
| `nip46Service` | NIP-46（bunker:// と nostrconnect://）の入口 `Nip46Service` と、bunker:// の形の `BUNKER_REGEX`。プロトコルの処理（`nip46/nip46Runtime`）は最初の接続のときに読み込む。アプリ名などは `clientMetadata`、リモートサイナーに求める権限は `permissions`、保存するクライアント鍵の守り方は `clientKeyProtection` で渡す。ほかのモジュールのものは再エクスポートしないので、下の `nip46/` のサブパスから import する |
| `nip46/types` | `Nip46ServiceOptions`、リモートサイナーに名乗る `Nip46ClientMetadata`、保存するセッションの `Nip46SessionData`、nostrconnect の途中の `Nip46PendingNostrConnectSession` などの型 |
| `nip46/constants` | 待ち時間の値と、nostrconnect:// の URI に載せられる既定のリレー `NIP46_DEFAULT_NOSTRCONNECT_RELAYS`（`startNostrConnect` には、これか自分のリレーを渡す） |
| `nip46/relayUrls` | nostrconnect のリレーの絞り込み `sanitizeNip46NostrConnectRelays` と、リモートサイナーが選んだリレーの確認 `normalizeSupportedNip46FinalRelay` |
| `nip46/clientKeyProtection` | 保存するクライアント鍵の守り方 `createBrowserClientKeyProtection`（ブラウザの IndexedDB と WebCrypto）と `createDeviceBoundClientKeyProtection` |
| `nip46/sessionStorage` | 保存したセッションの読み書きと削除。`Nip46Service` を作らずに消すときに使う（`clearNip46Session`、書き込み待ちを取り消す `cancelPendingNip46SessionWrites`） |
| `nip46ErrorMessages` | NIP-46 の失敗 `Nip46Error`。`code`（`Nip46ErrorCode`。`invalid_bunker_url`、`nostrconnect_timeout`、`cancelled`、`relay_connection_failed` など）で見分ける。ログインのあとの署名や暗号化で、リモートサイナーが Web ページでの承認（`auth_url`）を求めたときは、`Nip46Service` に `onApprovalNeeded` を渡していなければ、60 秒待っても答えがないと `auth_challenge` で終わる（ログインはすぐに終わる）。`message` は前と同じ英語の文で、多くは `NIP46_ERROR_MESSAGES` の定数（`timeout` は待っていた要求ごとの文）。翻訳するときは `code` で見分けられる（エラーを文字列でしか渡せない画面は、`NIP46_ERROR_MESSAGES` の文で見分けてもよい。eHagaki のログイン画面はそうしている）。リモートサイナー自身が返したエラーは、そのまま渡す |
| `nostrAuthService` | セッションでの署名と NIP-98 の認可ヘッダー `NostrAuthService`。今のセッションと方式ごとの署名者の取得処理を `NostrAuthContext` として渡す。`signal` で中断でき（リモートサイナーへの依頼も終わる）、`expectedPubkey` で操作をアカウントに結び付ける |
| `nip42` | NIP-42 AUTH に答える rx-nostr の `Authenticator` を作る `createNip42Authenticator` と、AUTH イベントが relay・challenge・公開鍵に結び付いているかの確認 `validateAuthEvent`（暗号署名の `id` / `sig` は確かめないので、別に検証する）。`waitForDemand` で、リレーが認証を求めるまで署名を待てる |

import できるのは、上の表のモジュールだけです（`package.json` の `exports` に並べたもの。`test/packageBuild.test.ts` が表と合っているかを確かめます）。ほかのファイル（`nip46/nip46Runtime`、`nip46/relayTransport` など）は、パッケージ内で使うための部品です。あとから足すのは簡単ですが、公開したあとに外すと使う側が壊れるので、要るものだけを並べます。NIP-46 の構成は [NIP-46 の構成](../../docs/AUTH_ARCHITECTURE.md#nip-46-の構成) にあります。

eHagaki のログインの指揮役（複数のアカウント、アカウントのデータの削除、旧形式の移行、parentClient、eHagaki の npub のログインを含む）は `src/lib/authService.ts` にあり、このパッケージには入っていません。どのクライアントでも要るセッション管理（方式の記録、復元、切り替えの後始末、ログアウト）は `loginSession` にあります（[足す層：セッション管理](../../docs/AUTH_ARCHITECTURE.md#足す層セッション管理)）。

## 複数アカウント

0.3.0 から使えます。一覧を持つ記録を渡し、`forgetPreviousAccount` は渡しません（両方渡すと `TypeError`）。ログインするとアカウントが足され、ほかのアカウントの鍵やセッションは端末に残ります。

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

- **一覧**：`login.accounts` は `value` と `subscribe` を持つ。各アカウントは `method`、`pubkey`、`kept`。`kept` が false なのは、保存していない nsec でログイン中のときだけで、離れると一覧から消える。鍵やセッションがもうないアカウントと、渡していない方式のアカウントは出さない。
- **切り替え**：`switchAccount(pubkey)` の結果は `restore` と同じ形。成功するまで今のセッションは変わらない。`locked` なら、`unlockWithPassword` か `unlockWithPasskey` で解除すると切り替わり、`cancelLogin` でやめると今のアカウントのままになる。メモリーに置く秘密鍵は今のアカウントの 1 つだけなので、戻るたびに解除が要る。
- **拡張機能と Nosskey**：使うアカウントは相手の側で決まる。違うアカウントが選ばれていれば `identity_mismatch` で失敗し、今のセッションは変わらない。
- **ログアウト**：`logout()` は今のアカウントだけを、`removeAccount(pubkey)` は選んだアカウントだけをログアウトし、保存したものを消す。残りのアカウントへ勝手に切り替えることはない。
- **タブ**：別のタブで切り替えても、このタブのアカウントは変わらない。別のタブでログアウトしたアカウントを使っていれば、このタブもログアウトする。同じアカウントに別のタブで別の方式からログインしたときも、このタブはログアウトし、新しいログインの保存には触れない。メモリだけに置いた鍵（`none`）のログアウトも、このタブだけに効く。使うのをやめるときは `stopWatching()` を呼ぶ。
- **一覧が見える範囲**：同じページのスクリプトは一覧を読めるので、どのアカウントが同じ人のものかがわかる。

## 保存のしかたを変える

0.5.0 から。nsec でログイン中のアカウントの鍵を、別のしかたで保存し直します。パスワードを変えるのにも使えます。

```ts
const result = await login.changeSecretKeyStorage("passkey", { currentPassword });
```

- **先に確かめる**：今の保存がパスワードなら `currentPassword`、保存していないなら `nsec` が要る。パスキーなら、パスキーを求める。平文なら、何も要らない。
- **新しい保存**：`encrypted` には新しい `password` が要る。`none` は保存した鍵を消すので、控えがあるかを先に確かめてもらう。
- **途中で終わったとき**：新しい形で保存できてから、古い方を消す。失敗、`cancelLogin`、ログアウトのときは、前の保存が残る。保存先を読めないときは、何も変えずに `storage` で失敗する。待っている間に別のタブが鍵を保存し直すか、同じアカウントで別の方式のログインをしていたら、`changed_elsewhere` で失敗する。
- **セッション**：変わらない。`none` にしたときと `none` から変えたときは、`accounts` の `kept` が変わる。

## 使う側が渡すもの

パッケージは使う側の store を読まず、保存先の `Storage` も自分では選びません。必要なものは使う側が渡します。例外は、iframe の中かどうかと、ローカルネットワークへの接続の許可の判定（`nip46/relayUrls`）と、ブラウザの IndexedDB と WebCrypto を使う既定の `createBrowserClientKeyProtection` と、`Nip07AuthService` の既定の `Nip07Host` と、`createNosskeyService` の既定の `environment` と、ログを出す部品の既定のログの出力先（`console`）で、これらは `globalThis` から読みます。

ログの出し先は、ログを出す部品のどれにも `logger`（`LoginLogger`。部品が使うメソッドだけでもよい）として渡せます。ログの文は英語か決まったコード（`nip46_session_write_failed` など）で、付けるのは段階、結果、件数、捕まえたエラーだけです。鍵、トークン、要求の本文は入れません。画面に出す文言はパッケージに持たず、エラーコード（`NosskeyError` の `nosskey.<コード>`、`Nip46Error` の `code` など）を使う側が翻訳します。`createLoginSession` の失敗の `error` は、どの方式でもコードです（NIP-46 では `Nip46Error` の `code` か、リモートサイナーが断ったときなどの `nip46_connection_failed`）。投げられたものがあれば `cause` に入ります。`cause` はログ用で、リモートサイナーが返した文を含むことがあるので、画面には出さないでください。

スマートフォンは、ほかのアプリを開いている間にページの接続を切ります。ページが表示に戻ったとき（`visibilitychange`）に `createLoginSession` の `renewConnection()`（`Nip46Service` だけを使うなら、その `renewConnection()`）を呼ぶと、リレーにつなぎ直し、切れていた間に届いた返事を受け取ります。NIP-46 のイベントを数分残すリレーなら届き、残さないリレーでは失われるので、もう一度承認してもらいます。

リモートサイナーや `bunker://` の URL は、使う人の端末の中のリレー（`ws://127.0.0.1:4869` など）を指定することがあります。このとき Chrome（147 以降）は「このデバイス上の他のアプリやサービスへのアクセスを要求しています」と確認します。ブロックされたら、リモートサイナーが指定したほかのリレーを使います。ほかになければ、ログインは `final_local_relay_unreachable`（`bunker://` の URL なら `relay_connection_failed`）で失敗します。

| モジュール | 渡すもの | eHagaki で渡している所 |
| --- | --- | --- |
| `loginSession` | `createLoginSession(options)`：保存先の `Storage`、保存のキー（`storageKeys`。必須。NIP-46 のセッションは `Nip46Service` に渡したキーを使うので、同じものを渡す）、セッションの記録（`LoginSessionRecord`）、ログの出力先（`logger`）、方式ごとの部品（`nsec`：`KeyStorage`、NIP-49 の codec、`PasskeyUnlock`、nsec の署名者。`nip07`：`Nip07AuthService`。`nip46`：`Nip46Service`。`nosskey`：Nosskey のサービス）。どれも省略でき、渡した方式だけを使える。別のアカウントへの切り替えで前のアカウントの保存したものも消すかは `forgetPreviousAccount` で決める。状態の変化は `session.subscribe` で受け取る | 使っていない。`AuthService` は同じ判断をする部品（`passkeyUnlockStorage`、`Nip46Service` の `loadSavedSession` / `clearSavedSession`）を使う（[eHagaki の `AuthService` との関係](../../docs/AUTH_ARCHITECTURE.md#ehagaki-の-authservice-との関係)）。使う例は `examples/minimal-login-client/src/loginClient.ts` |
| `sessionSigner` | `resolveSessionSigner` の `providers`（`SessionSignerProviders`）：方式ごとの署名者の取得、nsec の読み出し、nsec から署名者を作る処理。`getCurrentAuth` で今のセッション | `src/lib/appNostrAuth.ts` の `appNostrAuthContext`、`src/lib/postManager.ts` など投稿系のサービス |
| `nostrAuthService`、`nip42` | `NostrAuthContext`：今のセッション（`authState`）と `signerProviders`。`NostrAuthService` には操作ごとに `signal` と `expectedPubkey`、`createNip42Authenticator` には `waitForDemand` とログの出力先（`logger`）も渡せる | `src/lib/appNostrAuth.ts` |
| `sessionSecretKey` | `SessionSecretKeySource`：メモリ上の nsec と、保存した nsec の読み出し | `src/lib/appNostrAuth.ts`、投稿系のサービス（`keyManager` を渡す） |
| `keyStorage` | `new KeyStorage(storage, storageKeys, logger, secretKeyStore)`：保存先の `Storage`、保存のキー（`createLoginStorageKeys`。必須）、ログの出力先、メモリ上の鍵の置き場 | `src/lib/keyManager.svelte.ts`（保存のキーは `src/lib/appLoginStorageKeys.ts`） |
| `nip07AuthService` | `new Nip07AuthService(host, logger, waitNostrFn)`：拡張機能を探す場所（`Nip07Host`。省略すると `globalThis`）、ログの出力先、注入を待つ処理。`waitForExtension` は、`host` に現れるまで間隔を空けて見に行く（`host` には何も書かない）。待ち方を変えるときは `waitNostrFn` を渡す。待って見つかったものも、`getPublicKey` と `signEvent` があるかを確かめる | `src/lib/authServiceRuntime.ts`（`window` を渡す） |
| `nosskey/nosskeyService` | `createNosskeyService(options)`：使えるかの判定（`isAvailable`。省略すると常に使える。既定のクライアントが iframe を作るときにだけ確かめるので、`createClient` を渡すならそちらで確かめる）、WebAuthn の環境（`environment`：安全なコンテキストか、`PublicKeyCredential`、`navigator.credentials`）、承認ページの URL（`iframeUrl`。省略すると `NOSSKEY_IFRAME_URL`。iframe はページのパスキーを使えるので、信頼できる Nosskey のオリジン（`https:`、開発中は localhost）だけを渡し、ユーザーが入力した URL は渡さない。既定のクライアントを使うとき、`https:` でないもの（`localhost`、`*.localhost`、`127.0.0.0/8`、`::1`、`::ffff:127.0.0.0/8` の `http:` を除く）と、ユーザー名やパスワードを含むものは `TypeError` で拒む）、表示とお知らせと状態の変化を受け取るコールバック（`onVisibilityChange`、`onNoticeChange`、`onStateChange`）、iframe のテーマ（`theme`。`"neutral-light"` か `"neutral-dark"`、または iframe を開くたびに呼ぶ関数。省略すると `"neutral-light"`）、ログの出力先（`logger`）。iframe を置く要素は `attach(element)` で渡す | `src/lib/appNosskeyService.svelte.ts`（テーマは `<html>` に `dark` クラスがあるかを関数で渡す。承認画面は `src/components/NosskeyApprovalLayer.svelte`） |
| `passkeyUnlock` | `createPasskeyUnlock(env)` の `PasskeyUnlockEnvironment`：`navigator.credentials`、`crypto`、`PublicKeyCredential`、安全なコンテキストか、`rpId`（ページのホスト名）と `rpName`、鍵の導出に使う HKDF の `info`（`hkdfInfo`。必須。クライアントごとに決めて変えない） | `src/lib/appAuthService.ts`（`hkdfInfo` は `src/lib/appKeyProtectionNames.ts`） |
| `nip49` | 暗号化と復号の `Nip49Codec`。`createInlineNip49Codec` は呼び出し元のスレッドで scrypt を動かす。Worker で動かす実装は使う側が用意する | `src/lib/appNip49Codec.ts`（Worker は `src/lib/nip49Worker.ts`） |
| `nip46Service` | `new Nip46Service({ clientMetadata, permissions, onApprovalNeeded, clientKeyProtection, storageKeys, logger })`：`onApprovalNeeded` は、リモートサイナーが Web ページでの承認（`auth_url`）を求めたときに `{ url, signal, cancel }` で呼ばれ、ログイン、署名、暗号化は 5 分まで待つ。URL はリモートサイナーが決めたもので、中に秘密があることもあるので、行き先（`new URL(url).host`）を見せ、利用者が押したときだけ `noopener` で開き、読み込みも保存もログもしない。渡すのは、ユーザー名の部分がない `https:` だけ。`signal` が中断されたら画面を消し、利用者がやめたら `cancel` を呼ぶ。リモートサイナーに名乗るアプリ名、URL、アイコンと、`connect` と nostrconnect:// の URI で求める権限（`get_public_key`、`sign_event:<kind>` など。省略すると `get_public_key` だけ。空の配列と、空白かカンマを含むものは `TypeError`。`get_public_key` を断られたときに kind 1 の署名で公開鍵を確かめるのは、`sign_event:1`（または kind を限らない `sign_event`）を求めたときだけ。求めた権限を承認の設定に使うリモートサイナーもあれば、見ないものもある）と、保存するクライアント鍵の守り方と、セッションを保存するキー（`createLoginStorageKeys`。必須）と、接続のログの出力先（省略すると `console`）。`bindSessionPersistence(storage, pubkey)` でセッションの保存先。ログインし直したときは、`saveSession` を呼ぶまで、前に保存したものを変えない。保存したセッションの読み出しと削除は `loadSavedSession` / `clearSavedSession` でする（封をしたクライアント鍵は、このサービスの `clientKeyProtection` で開く）。利用者がログアウトしたときは、`clearSavedSession` の代わりに `logoutSavedSession` を使うと、消したあとに署名アプリへ `logout` を送る（届かないこともある） | `src/lib/appNip46Service.ts`（権限は、eHagaki が署名する kind の一覧 `src/lib/appNip46Permissions.ts`。`clientKeyProtection` は `nip46/clientKeyProtection` の `createBrowserClientKeyProtection` に、封の鍵を置く IndexedDB の名前と追加データ（`ClientKeyProtectionNames`。必須）を渡して作る。名前は `src/lib/appKeyProtectionNames.ts`。保存のキーは `src/lib/appLoginStorageKeys.ts`）。保存先は `src/lib/authRestoreUtils.ts` が渡す |

リレー URL の検証（`relayUrl`）は差し替えられません。差し替えられると、使う側が検証を弱められるためです。

## 保存データの名前

次の名前はパッケージに既定の値がなく、使う側が必ず渡します。どれも、変えるとそれまでに保存したデータを開けなくなるので、一度決めたら変えないでください。同じオリジンの 2 つのクライアントが別の名前を渡せば、パッケージが作るキーと封の名前は重なりません。

- `localStorage` の保存のキーの接頭辞（`storageKeys` の `createLoginStorageKeys(prefix)`）。秘密鍵は `<prefix>secret-key-<pubkey>`、パスキーの記録は `<prefix>secret-key-passkey-<pubkey>`、NIP-46 のセッションは `<prefix>nip46-session-<pubkey>` に置く。`KeyStorage`、`passkeyUnlockStorage` の関数、`Nip46Service`（`storageKeys`）、`createLoginSession`（`storageKeys`）に渡す。接頭辞に `secret-key` か `nip46-` を含めることはできない（`TypeError`）。これを含む接頭辞だと、あるクライアントのキーが別のクライアントのキーの種類の始まり（`nostr-secret-key-` など）で始まることがあり、その始まりで探して消す処理（eHagaki のアカウントの削除とリセット）に巻き込まれるためです。含まなければ、接頭辞が違うクライアントどうしで、キーも、キーの種類の始まりも重なりません。`KeyStorage`、`Nip46Service`、`createLoginSession` は、キーがないと作った時点で `TypeError` で止まる（`assertLoginStorageKeys`）。パスキーの記録を読み書きする関数も、キーがなければ「記録なし」と答えずに止まる。`createLoginSession` は、渡した `Nip46Service` や `nsec.keyStorage` のキーの接頭辞が違うときも止まる
- NIP-46 のクライアント鍵を封する鍵の IndexedDB の名前と、封をした鍵に結びつける AES-GCM の追加データ（`createBrowserClientKeyProtection` / `createDeviceBoundClientKeyProtection` の `databaseName` と `additionalData`）
- パスキーで包む鍵を導く HKDF の `info`（`createPasskeyUnlock` の `hkdfInfo`）

eHagaki は今までと同じ値を渡しています。保存のキーの接頭辞は `nostr-`（`src/lib/appLoginStorageKeys.ts`）、封と鍵の導出の名前は `ehagaki-device-keys`、`ehagaki:nip46-client-key:v1`、`ehagaki passkey unlock v1`（`src/lib/appKeyProtectionNames.ts`）です。

## 依存

`nostr-tools`、`rx-nostr`、`nosskey-iframe` を peerDependencies にしています。使う側の1つだけを使います。`nostr-tools` のほかは方式ごとの依存なので、`peerDependenciesMeta` で optional にしています。使わない方式の依存は入れなくてかまいません（npm 7 以降でも、optional の peer は自動では入りません）。

- `nosskey-iframe`：`nosskey/nosskeyService` が承認の iframe を開くのに使う（最初の要求のときに読み込む）。Nosskey を使うときだけ要る。版は `^0.2.1`（0.2 系）で、eHagaki 自身は `0.2.1` に固定している
- `rx-nostr`：`nip42` の `Authenticator` の型だけに使う。`nip42` を使うときだけ要る

どの peer をどのモジュールだけが読むかは、`packageBoundary.test.ts` で確かめています。型だけの import と `import()` もたどり、方式のモジュールどうしも、自分の方式のほかの optional の peer に届かないことを確かめます。そのため、`loginSession` などほかのモジュールは、使わない方式の依存がなくても型チェックまで通ります（`createLoginSession` が受け取る `Nip07Port` と `NosskeyPort` は形だけで書いています）。NIP-46 のリレーが自分の端末（loopback）かの判定は、以前は `ipaddr.js` を使っていましたが、今はパッケージの中で書いています（`loopbackHost.ts`。URL が返すホスト名については、`ipaddr.js` と同じ答えになることを `nip46LoopbackHost.test.ts` で比べています。そのため `ipaddr.js` は、このテストのためだけの devDependencies に残しています）。

## 公開用のビルド

リポジトリのルートで実行すると、`packages/keytten-core/dist/` に公開する一式（ESM の JavaScript、型定義、ソースマップ、`package.json`、README、LICENSE）ができます。

```
npm run build:keytten-core
```

公開するのはこのフォルダです。元の `package.json` は `private` のままなので、ソースのまま公開されることはありません。手順は [パッケージを npm に公開する手順](../../docs/PACKAGE_RELEASE.md) にあります。

型定義は DOM の型を使います。`nip42` を使うときは、`rx-nostr` の型定義のために TypeScript の `lib` に `ESNext` が要ることがあります。

## テスト

`packages/keytten-core/test/` にあり、リポジトリのルートで `npm test` を実行すると一緒に走ります。`packageBoundary.test.ts` は、ソースがパッケージ内のファイルと peerDependencies 以外を import しないことを確かめます。`packageBuild.test.ts` は、公開用のビルドができ、すべてのモジュールを Node がそのまま読み込めることを確かめます。
