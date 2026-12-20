# @ehagaki/nostr-login-core

eHagaki のログイン処理のうち、ほかの Nostr クライアントでも使える部品です。UI、Svelte、IndexedDB の掃除、iframe の親ページとの連携は含みません。

構成と切り出しの方針は [ログイン処理の構成と切り出し方針](../../docs/AUTH_ARCHITECTURE.md) にあります。

## 使い方

まだ npm に公開していません。同じリポジトリの npm workspaces から使います。ビルドはせず、`.ts` のソースをそのまま import します。使う側のバンドラー（Vite など）が TypeScript を変換する前提です。

モジュールごとにサブパスで import します。

```ts
import { resolveSessionSigner } from "@ehagaki/nostr-login-core/sessionSigner";
import { readSessionSecretKey } from "@ehagaki/nostr-login-core/sessionSecretKey";
```

## モジュール

| サブパス | 内容 |
| --- | --- |
| `sessionSigner` | ログイン方式ごとに署名者を選ぶ `resolveSessionSigner`。方式ごとの取得処理は `providers` として渡す |
| `sessionSecretKey` | セッションのアカウントのものだけを返す nsec の読み出し `readSessionSecretKey` |
| `sessionLiveness` | 処理の途中でセッションが変わっていないかの確認 |
| `signedEventResult` | 署名者が返したイベントが、頼んだ内容とセッションの公開鍵に合っているかの検証 |
| `keys` | nsec の形式の確認と、公開鍵（hex / npub / nprofile）の導出 |
| `session` | パッケージが読む認証状態の型 `SessionAuthSnapshot` |
| `authSessionSink` | ログインで決まったセッションを書き込む先の型 |
| `storedSecretKey` | 保存した秘密鍵の読み出し結果と保存方式の型 |
| `passkeyErrorDetail` | パスキーのエラーコードに、失敗した段階を添える書式 |
| `nip49` | NIP-49（ncryptsec）の判定、パラメーターの読み取り、暗号化と復号の `Nip49Codec`。`createInlineNip49Codec` は同じスレッドで scrypt を動かす |
| `passkeyUnlock` | パスキー（WebAuthn PRF）で秘密鍵を包んで保存する仕組み。WebAuthn と WebCrypto は `PasskeyUnlockEnvironment` として渡す |
| `keyStorage` | 秘密鍵の保存と読み出し `KeyStorage`。保存先の Storage と、メモリ上の鍵の置き場を渡す |
| `storageKeys` | 秘密鍵、パスキーの記録、NIP-46 のセッションを保存するキー |
| `relayUrl` | 外部の入力のリレー URL の検証と正規化、サービス終了した relay の一覧 |
| `nip46Service` | NIP-46（bunker:// と nostrconnect://）の入口 `Nip46Service`。プロトコルの処理（`nip46/nip46Runtime`）は最初の接続のときに読み込む。アプリ名などは `clientMetadata`、保存するクライアント鍵の守り方は `clientKeyProtection` で渡す |
| `nip46/*` | NIP-46 の部品（権限、リレー、セッションの保存、クライアント鍵の暗号化など）。構成は [NIP-46 の構成](../../docs/AUTH_ARCHITECTURE.md#nip-46-の構成) |
| `nip46ErrorMessages` | NIP-46 が投げるエラーの文言。画面側の翻訳と共有する |
| `nostrAuthService` | セッションでの署名と NIP-98 の認可ヘッダー `NostrAuthService`。今のセッションと方式ごとの署名者の取得処理を `NostrAuthContext` として渡す。`signal` で中断でき、`expectedPubkey` で操作をアカウントに結び付ける |
| `nip42` | NIP-42 AUTH に答える rx-nostr の `Authenticator` を作る `createNip42Authenticator` と、AUTH イベントが relay・challenge・公開鍵に結び付いているかの確認 `validateAuthEvent`（暗号署名の `id` / `sig` は確かめないので、別に検証する）。`waitForDemand` で、リレーが認証を求めるまで署名を待てる |

## 依存

`nostr-tools`、`ipaddr.js`、`rx-nostr` を peerDependencies にしています。使う側の1つだけを使います。`rx-nostr` は `nip42` の `Authenticator` の型だけに使うので optional です。`nip42` を使わないなら入れなくてかまいません。

## テスト

`packages/nostr-login-core/test/` にあり、リポジトリのルートで `npm test` を実行すると一緒に走ります。`packageBoundary.test.ts` は、ソースがパッケージ内のファイルと peerDependencies 以外を import しないことを確かめます。
