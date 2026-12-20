<p align="center">
  <a href="https://lokuyow.github.io/ehagaki/">
    <img src="https://lokuyow.github.io/ehagaki/ehagaki_ogp.webp" alt="eHagaki OGP" width="50%" />
  </a>
</p>

# eHagaki

https://lokuyow.github.io/ehagaki/

eHagaki（えはがき）は、画像・動画圧縮機能付きの投稿専用Nostrクライアントです。  
デバイス上で画像や動画を自動圧縮し、効率的にNostrへ投稿できます。

- 本番版: https://lokuyow.github.io/ehagaki/ （GitHub Pages）
- テスト版: https://ehagaki-test.vercel.app/ （Vercel。ホーム画面では「eHagaki Test」と `TEST` 入りのアイコンで表示され、起動後もヘッダーに `TEST` が表示されます。すでに追加済みの場合、名前やアイコンの反映時期はブラウザやOSによって異なります）
- 埋め込みPlayground: https://lokuyow.github.io/ehagaki/playground/

## 目次

- [主な特徴](#主な特徴)
- [対応NIP](#対応nip)
- [ログイン](#ログイン)
- [投稿機能](#投稿機能)
- [URLクエリ](#urlクエリ)
- [埋め込み](#埋め込み)
- [ドキュメント](#ドキュメント)
- [開発](#開発)
- [技術スタック](#技術スタック)
- [License](#license)

## 主な特徴

- **Nostr投稿専用**: 投稿機能に特化し、シンプルなUIで快適な利用体験を提供
- **画像・動画圧縮**: 画像・動画はアップロード前に自動で圧縮され、通信量を削減（圧縮レベル調整可能）。GIFは静止画・アニメーションとも圧縮・リサイズせず原本を送信し、通常投稿・リアクションで利用可能。アニメーションWebP（`image/webp`）も通常投稿・リアクションで利用でき、圧縮設定にかかわらず原本を送信します。静止WebPは従来の画像処理を使用します。AVIF（`image/avif`）は通常投稿・画像リアクションで利用でき、静止画・アニメーションとも圧縮設定にかかわらず原本を送信します。
- **音声ファイル**: 音声ファイル（mp3 / m4a / aac / ogg / opus / wav / flac など）も添付・投稿可能。圧縮や再エンコードはせず原本を送信し、エディター・ギャラリー上で再生確認できます（ホストが受け渡すアップロード（host-owned upload）を使う埋め込み構成では従来どおり画像・動画のみ）。
- **アップロード先の選択**: Blossom（NIP-B7）、NIP-96、カスタムHTTPのアップロード先に対応。アップロードしたメディアには `imeta` タグ（NIP-92）を付与します
- **見たまま編集できるリッチエディター**: プレビュー画面と入力画面が分かれておらず、画像・動画・リンク・カスタム絵文字・ハッシュタグなどを実際の投稿に近い見た目で直接編集可能。エディター内のハッシュタグごとにピン留め（保持）して連続投稿することも可能
- **多彩なログイン・アカウント管理**: 秘密鍵（nsec / NIP-49 ncryptsec）、ブラウザ拡張（NIP-07）、リモート署名（NIP-46）、Nosskey（パスキー）、親クライアント連携でのログインに対応。複数アカウントの切り替えも可能
- **リプライ・引用・リポスト・チャンネル投稿**: URLクエリや `nostr:` URI を通じたリプライ・引用投稿（NIP-10、NIP-18）、リポスト（NIP-18）、パブリックチャット（NIP-28）のチャンネルやコメント（NIP-22）への投稿に対応
- **アンケート**: NIP-88 のアンケート（kind `1068`）を作成し、本文に引用を挿入できます。エディター上では質問・選択肢・期限を表示するカードとして見たまま編集・移動でき、投稿時は `nostr:nevent` として引用します。アンケートの `nevent` を 1 行で貼り付けてもカードになり、カードからは ID をコピーできます。投稿履歴・通知・宛先指定などのプレビューでも、引用したアンケートの選択肢・回答形式・期限と、回答（kind `1018`）を NIP-88 の規則（1 人 1 票）で集計した途中経過・結果と、選択肢ごとの投票者を表示し、締め切り前のアンケートにはプレビューから投票（kind `1018` を自分の書き込みリレーとアンケートの relay タグへ送信）できます。作成したアンケートは端末にも保存され、プレビューがリレーから取り直さずに表示できます（単一/複数選択、期限設定、投票の変更）。「宛先を指定」にアンケートの `nevent` / `note` を入れると、アンケートそのものへの返信（NIP-22 のコメント kind `1111`）・引用・リアクション・リポスト（kind `16`）・Zap もでき、アンケートへのリアクション・リポスト・Zap レシートを入れたときは元のアンケートも表示します
- **リアクション・Zap**: 投稿へのリアクション（NIP-25、カスタム絵文字含む）と、WebLN / LNURL経由のZap（NIP-57）送信に対応。受け取ったZapは通知と投稿カードで確認できます
- **メンション・通知**: フォロー相手を検索してメンションでき、受け取ったメンション・リプライ・引用・リポスト・リアクション・Zapを通知ダイアログで確認できます
- **投稿履歴・削除**: 自分の投稿履歴を閲覧・検索でき、削除要求（NIP-09）を送信できます
- **Content Warning (CW)**: 標準NIP-36に加え、本文をkind `36` payloadへ分けるeHagaki独自の実験的形式を選択できます。元の投稿kind `1` / `42` / `1111` を維持します。詳細なwire仕様は[公開仕様書](docs/SENSITIVE_CONTENT.md)を参照してください。
- **ドラフト機能**: 投稿内容を最大100件まで下書きとして保存し、後から編集・投稿が可能。上限に達した場合は、確認後に最も古い下書きを削除して保存
- **PWA・共有インテント対応**: モバイル・デスクトップ両対応。Androidは外部アプリの共有ボタンから直接メディアアップロード可能
- **埋め込み**: iframe、Full Web Component、Host-owned Composer Lite Web Componentの3方式を提供
- **多言語対応**: 日本語・英語に対応（ブラウザ設定から自動判定）

## 対応NIP

| NIP | 内容 | eHagakiでの用途 |
| --- | --- | --- |
| [NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md) | Basic protocol flow description | イベントの署名・検証、リレーとの通信、プロフィール（kind 0） |
| [NIP-02](https://github.com/nostr-protocol/nips/blob/master/02.md) | Follow List | フォローリスト（kind 3）をメンション候補とリレー探索の fallback に利用 |
| [NIP-05](https://github.com/nostr-protocol/nips/blob/master/05.md) | Mapping Nostr keys to DNS-based internet identifiers | プロフィールの NIP-05 表示とメンション候補の検索 |
| [NIP-07](https://github.com/nostr-protocol/nips/blob/master/07.md) | `window.nostr` capability for web browsers | ブラウザ拡張でのログイン・署名 |
| [NIP-09](https://github.com/nostr-protocol/nips/blob/master/09.md) | Event Deletion Request | 投稿の削除要求（kind 5） |
| [NIP-10](https://github.com/nostr-protocol/nips/blob/master/10.md) | Text Notes and Threads | テキスト投稿（kind 1）とリプライの `e` / `p` タグ（スレッド root 引き継ぎ） |
| [NIP-11](https://github.com/nostr-protocol/nips/blob/master/11.md) | Relay Information Document | 投稿履歴取得時にリレーの `max_limit` を参照 |
| [NIP-18](https://github.com/nostr-protocol/nips/blob/master/18.md) | Reposts | 引用（`q` タグ）、リポスト（kind 6 / kind 16） |
| [NIP-19](https://github.com/nostr-protocol/nips/blob/master/19.md) | bech32-encoded entities | `npub` / `nsec` / `note` / `nevent` / `nprofile` の入出力 |
| [NIP-21](https://github.com/nostr-protocol/nips/blob/master/21.md) | `nostr:` URI scheme | 本文中の `nostr:` URI による引用・メンション |
| [NIP-22](https://github.com/nostr-protocol/nips/blob/master/22.md) | Comment | コメント（kind 1111）への投稿・返信 |
| [NIP-25](https://github.com/nostr-protocol/nips/blob/master/25.md) | Reactions | リアクション（kind 7）の送信・表示 |
| [NIP-28](https://github.com/nostr-protocol/nips/blob/master/28.md) | Public Chat | チャンネルへの投稿（kind 42） |
| [NIP-30](https://github.com/nostr-protocol/nips/blob/master/30.md) | Custom Emoji | 本文・リアクションでのカスタム絵文字 |
| [NIP-36](https://github.com/nostr-protocol/nips/blob/master/36.md) | Sensitive Content / Content Warning | CW の付与（独自の実験的形式は[公開仕様書](docs/SENSITIVE_CONTENT.md)） |
| [NIP-42](https://github.com/nostr-protocol/nips/blob/master/42.md) | Authentication of clients to relays | 認証必須リレーへの AUTH 応答 |
| [NIP-44](https://github.com/nostr-protocol/nips/blob/master/44.md) | Encrypted Payloads (Versioned) | NIP-46 通信の暗号化 |
| [NIP-46](https://github.com/nostr-protocol/nips/blob/master/46.md) | Nostr Remote Signing | リモート署名でのログイン・署名 |
| [NIP-49](https://github.com/nostr-protocol/nips/blob/master/49.md) | Private Key Encryption | `ncryptsec` でのログインと、パスワードによる秘密鍵の暗号化保存 |
| [NIP-51](https://github.com/nostr-protocol/nips/blob/master/51.md) | Lists | 絵文字リスト（kind 10030）と絵文字セット（kind 30030）の読み込み |
| [NIP-57](https://github.com/nostr-protocol/nips/blob/master/57.md) | Lightning Zaps | Zap の送信と Zap レシート（kind 9735）の表示・通知 |
| [NIP-65](https://github.com/nostr-protocol/nips/blob/master/65.md) | Relay List Metadata | リレーリスト（kind 10002）による読み書きリレーと送信先の決定 |
| [NIP-77](https://github.com/nostr-protocol/nips/blob/master/77.md) | Negentropy Syncing | 投稿履歴のリレー全件スキャン |
| [NIP-88](https://github.com/nostr-protocol/nips/blob/master/88.md) | Polls | アンケート（kind `1068`）の作成と本文からの引用、回答（kind `1018`）の集計表示と投票、「宛先を指定」からの返信（kind `1111`）・引用・リアクション・リポスト・Zap |
| [NIP-89](https://github.com/nostr-protocol/nips/blob/master/89.md) | Recommended Application Handlers | `client` タグの付与（設定で無効化可能） |
| [NIP-92](https://github.com/nostr-protocol/nips/blob/master/92.md) | Media Attachments | アップロードしたメディアの `imeta` タグ |
| [NIP-94](https://github.com/nostr-protocol/nips/blob/master/94.md) | File Metadata | アップロード結果のファイルメタデータ |
| [NIP-96](https://github.com/nostr-protocol/nips/blob/master/96.md) | HTTP File Storage Integration | NIP-96 サーバーへのアップロード・管理 |
| [NIP-98](https://github.com/nostr-protocol/nips/blob/master/98.md) | HTTP Auth | NIP-96 アップロードの認証 |
| [NIP-B7](https://github.com/nostr-protocol/nips/blob/master/B7.md) | Blossom media | Blossom サーバーへのアップロード・管理、サーバーリスト（kind 10063） |

## ログイン

秘密鍵（nsec / ncryptsec）、ブラウザ拡張（NIP-07）、リモート署名（NIP-46）、Nosskey（パスキー）、親クライアント連携でログインできます。秘密鍵の保存方式は[秘密鍵の保存方式の設計](docs/SECRET_KEY_STORAGE.md)を参照してください。

### Nosskey（パスキー）

通常Web版とPWAのログイン画面で「Nosskey でログイン」を選べます。最初に [nosskey.app](https://nosskey.app/) でパスキーを作成し、必要に応じてストレージアクセスと接続を許可してください。nosskey.app で対象のアカウントを選択してから、eHagakiでログイン、切り替え、または再接続を行います。

投稿や添付、アップロード済みメディアの取得では署名の承認を求められる場合があります。承認画面が閉じないときは、画面上部の「Nosskeyの承認画面を閉じる」からeHagakiに戻れます。

認証必須リレー（NIP-42）も使えます。リレーが認証を求めたときだけ、リレーごとに承認を求めます。認証を求めないリレーでは承認画面は出ません。

埋め込み版のNosskeyログインは対象外です。別方式で登録済みの公開鍵は、既存のアカウントから利用してください。

開発時にChromeで実際のパスキーを使って署名を確認する場合は、有効な証明書のあるHTTPSプレビューを使ってください。Chromeは、`http://localhost` や `http://127.0.0.1` を開いていると、別オリジンのNosskey iframeからのパスキー認証をブロックします。

### ログイン後の準備

通常版/PWAとiframe版では、認証成功後に仮プロフィールまたは保存済みプロフィールを表示し、本文入力を先に利用できます。投稿は対象アカウントのリレー設定とNostr sessionが確定した時点で有効になり、プロフィールのネットワーク取得はバックグラウンドで続きます。秘密鍵、NIP-07、NIP-46、親クライアント連携に共通する動作です。

プロフィール情報や画像の取得中は、デフォルトのユーザーアイコンがゆっくり明滅します。画像の読み込み完了、画像なし、取得失敗で明滅は止まり、この表示中も入力・投稿を続けられます。端末の「動きを減らす」設定では明滅を使いません。

保存済みリレーがない場合はkind 10002とkind 3を並行して取得し、kind 10002を優先します。両方が無応答の場合の探索待ちは最大約3秒で、その後に既定のfallbackを使用します。Web Component Fullの初回 `whenReady()` / `ehagaki-ready` は、引き続きプロフィールを含む既存の初期化完了条件を待ちます。

## 投稿機能

### メンション

投稿欄で `@` または `＠` に続けて検索文字を入力すると、保存済みのフォロー相手を `name`、`display_name`、プロフィールに記載された NIP-05 で検索できます。フォローリストは未取得のときにバックグラウンドで取得します。設定の Nostr 項目から、フォローリストと候補のプロフィールを更新できます。

「宛先を指定」からは `npub`・`nprofile` でメンションを挿入できます。本文に貼り付けた有効な `nostr:npub…`・`nostr:nprofile…` も通知対象です。投稿履歴ではプロフィールへのリンクとして表示され、受け取ったメンションは通知ダイアログで確認できます。

### リプライ・引用

- リプライ: NIP-10準拠の `e` / `p` タグを自動構築（スレッドroot引き継ぎ対応）
- 引用: NIP-18準拠の `q` タグを自動構築し、投稿時に引用イベントとして処理されます
- Sensitive Content Payload形式のkind、NIP-22 topology、wire仕様は[公開仕様書](docs/SENSITIVE_CONTENT.md)を参照してください。
- URLクエリ由来の参照イベントはプレビュー表示されます
- エディタ本文に `nostr:nevent1...` または `nostr:note1...` を含めた場合も引用として処理されます
- 本文中の複数の `nostr:` URI は出現順に処理されます
- 本文中の `nostr:` URI からの引用ではプレビューは表示されません
- ×ボタンでリプライ/引用をキャンセルし、通常投稿に戻れます

### リポスト

- 投稿履歴と「宛先を指定」の右側メニューから、kind 1投稿はkind 6、kind 42／1111投稿とアンケート（kind 1068）はkind 16を送信できます。作成contentは常に空文字で、元投稿はe/pタグと取得元リレーヒントから参照し、kind 16にはtarget kindを示すkタグも付けます。署名・参照・対応kindを検証した元投稿はRepost履歴に関連付けてローカル保存し、本文・media・CW・channel情報の表示と検索に利用します。その他のkindやa参照によるGeneric Repostは対象外です。
- RepostのJSONL出力は署名済みouter eventだけを含みます。元投稿snapshotは別行に出力しないため、新規DBへimportした場合は参照情報から再取得します。取得できない元投稿は未解決状態で表示し、再試行できます。
- Repostは検証済みの元投稿とリレーヒントがあれば、ネットワーク削除確認を待たずに署名・送信します。既にローカルで把握している有効な削除要求がある元投稿は送信しません。削除要求の背景取得は既存の関連target resolverが扱い、未取得やtimeoutを送信の失敗理由にしません。履歴保存に失敗したRepostの「再保存」は、その後の送信結果にかかわらず利用できます。
- 外部kind 6／16のcontentは元投稿の取得元や検索対象にしません。参照不整合や未対応targetでもouterの署名済みeventと管理操作は保持します。kind 16のkタグは欠損を許容し、存在する場合は0〜65535の正規10進文字列と実target kindとの一致を確認します。kind 16を含まない旧relay coverage／同期状態は新しい同期証拠に流用せず、旧閲覧範囲とCitrine復元範囲だけを閲覧継続に使用します。

## URLクエリ

アクセス時にエディターへテキストを事前入力できます：

```
https://lokuyow.github.io/ehagaki/?content={url-encoded-text-here}
```

URLクエリパラメータでリプライや引用投稿を指定できます。`nevent1...` または `note1...` 形式（NIP-19）に対応しています。

```
# リプライ
https://lokuyow.github.io/ehagaki/?reply=nevent1...

# note1形式でも可
https://lokuyow.github.io/ehagaki/?reply=note1...

# 引用
https://lokuyow.github.io/ehagaki/?quote=nevent1...

# note1形式でも可
https://lokuyow.github.io/ehagaki/?quote=note1...
```

`?target=` クエリにIDを付けてアクセスすると、そのIDを「宛先を指定」に入れた状態で起動します。プレビューを取得したあと、イベントIDなら返信・引用・リアクションなどを、プロフィールならメンションの挿入を、開いた人が選べます。`note1...` / `nevent1...` / `npub1...` / `nprofile1...` 形式に対応し、`nostr:` が付いていても受け付けます。

```
https://lokuyow.github.io/ehagaki/?target=nevent1...

# nostr: 付きでも可
https://lokuyow.github.io/ehagaki/?target=nostr:nevent1...
```

`reply` / `quote` / `channel` と同時に指定した場合は、それらが書式として有効な値なら優先し（チャンネルの取得に失敗した場合も `target` は使いません）、`target` では「宛先を指定」を開きません。初回の案内など、ほかのダイアログが開いているときは、閉じたあとに開きます。

## 埋め込み

iframe、Full Web Component、Host-owned Composer Lite Web Componentの方式選択と最小例は、公式入口の [docs/EMBEDDING.md](docs/EMBEDDING.md) を参照してください。

- iframeの詳細仕様: [docs/IFRAME_EMBEDDING.md](docs/IFRAME_EMBEDDING.md)
- Web Component API詳細: [docs/WEB_COMPONENT.md](docs/WEB_COMPONENT.md)
- Playground（iframe / Full / Liteを実際に試せるページ）: [lokuyow.github.io/ehagaki/playground/](https://lokuyow.github.io/ehagaki/playground/)

既存のNostrクライアントがaccount、signer、event構築、publishを所有している場合はHost-owned Lite、eHagakiにself-publishまで所有させる場合はFull、origin境界やparent-client連携が必要な場合はiframeが候補です。iframe/Web Componentともhost側からAccent/Base themeを指定できます。優先順位とAPIの詳細は各ガイドを参照してください。

Web Componentではiframeのparent-client auth/RPCや `postMessage` を使いません。ホストと同じWindow realm / originで動作するためローカルnsec認証には対応せず、NIP-07はhostの `window.nostr` を直接利用し、NIP-46は埋め込まれたeHagakiのUIから利用します。通常版/PWAとiframe版では従来どおりnsec認証を利用できます。

## ドキュメント

### 仕様・利用者向け

- Sensitive Content Payload形式（実験的仕様）: [docs/SENSITIVE_CONTENT.md](docs/SENSITIVE_CONTENT.md)
- 埋め込み・統合ガイド: [docs/EMBEDDING.md](docs/EMBEDDING.md)
- iframe詳細仕様: [docs/IFRAME_EMBEDDING.md](docs/IFRAME_EMBEDDING.md)
- Web Component API詳細: [docs/WEB_COMPONENT.md](docs/WEB_COMPONENT.md)
- Citrine local relay live syncと実機確認: [docs/LOCAL_RELAY.md](docs/LOCAL_RELAY.md)

### 設計・開発者向け

- ログイン処理の構成と切り出し方針: [docs/AUTH_ARCHITECTURE.md](docs/AUTH_ARCHITECTURE.md)
- ログインの共通部品（パッケージ）: [packages/nostr-login-core/README.md](packages/nostr-login-core/README.md)
- 秘密鍵の保存方式の設計（NIP-49）: [docs/SECRET_KEY_STORAGE.md](docs/SECRET_KEY_STORAGE.md)
- Sensitive Content Payload方式の設計メモ: [docs/SENSITIVE_CONTENT_PAYLOAD_DESIGN.md](docs/SENSITIVE_CONTENT_PAYLOAD_DESIGN.md)
- リレー待機ポリシー: [docs/RELAY_OPERATIONS.md](docs/RELAY_OPERATIONS.md)
- アップロード先とリレーの同期: [docs/UPLOAD_RELAY_SYNC.md](docs/UPLOAD_RELAY_SYNC.md)
- 依存関係の更新: [docs/DEPENDENCY_UPDATES.md](docs/DEPENDENCY_UPDATES.md)
- rx-nostr v3 パッチ: [docs/RX_NOSTR_PATCH.md](docs/RX_NOSTR_PATCH.md)
- Windows Chromium loopback TCP パッチ: [docs/PLAYWRIGHT_WINDOWS_TCP_PATCH.md](docs/PLAYWRIGHT_WINDOWS_TCP_PATCH.md)
- リリースノート: [docs/release-notes/](docs/release-notes/)

## 開発

Node.jsは[.node-version](.node-version)、npmは[package.json](package.json)の`packageManager`に指定したバージョンを使用します。CIも同じ指定を参照します。

```sh
npm ci
npm run dev
npm run validate
```

`npm run validate` は Vitest、型チェック、ビルド、差分チェックを実行します。Playwright は含みません。GitHub Actions の Test reliability は PR では Ubuntu の Vitest・型チェック・ビルドを実行し、Playwright は実行しません。

依存関係の固定理由と監査警告は[依存関係の更新](docs/DEPENDENCY_UPDATES.md)を参照してください。

### デプロイ前のE2E確認

本番の GitHub Pages へ公開する前に、公開対象の `main` のコミットで以下を実行します。

1. クリーンな作業ツリーで `git fetch origin main` を実行し、`git switch --detach origin/main` で公開対象をチェックアウトします。`git rev-parse HEAD` でコミット SHA を記録します。
2. `npm ci` と `npx playwright install chromium firefox webkit` を実行します。Linux でブラウザーのシステム依存関係が必要なら、インストールに `--with-deps` を追加します。全ブラウザープロジェクトを選ぶため、以下のコマンドを実行するシェルに `EHAGAKI_E2E_ALL_BROWSERS=1` を設定します（PowerShell: `$env:EHAGAKI_E2E_ALL_BROWSERS = '1'`、Bash: `export EHAGAKI_E2E_ALL_BROWSERS=1`）。
3. 以下を順に実行します。失敗・中断・未実行の試験があれば公開を保留し、対象 SHA と失敗した試験を記録します。修正後は新しい SHA で確認し直します。

   ```sh
   npm run test:e2e:agent
   npm run test:e2e:local-relay
   npm run test:e2e:sw
   ```

4. すべて成功したら、再度 `git fetch origin main` を実行し、`git rev-parse HEAD origin/main` の2行が手順1で記録した SHA と一致し、`git status --short` が空であることを確認します。SHA が一致しなければ手順1からやり直し、一致していれば検証した作業ツリーから公開します。

### デプロイ

GitHub Pages へは `npm run build` の成功後に `npm run deploy` を実行します。公開ブランチに `.nojekyll` を生成し、Vite が生成する先頭 `_` のファイルも配信します。Jekyll がこれらを除外すると、Service Worker のインストールが失敗して旧版から更新できなくなります。

Windowsで公開済みファイルが多い場合の`spawn ENAMETOOLONG`を防ぐため、`gh-pages`の削除コマンドを分割する[パッチ](patches/gh-pages+6.3.0.patch)を`npm ci`時に適用します。依存の更新後は`npm ci`を実行してから公開してください。

## 技術スタック

### フロントエンド
- [Svelte 5](https://svelte.dev/) + [Vite](https://vitejs.dev/) - UI フレームワーク
- [bits-ui](https://www.bits-ui.com/) - Svelte UI コンポーネント
- [Tiptap v3](https://tiptap.dev/) - リッチテキストエディター
- [svelte-tiptap](https://github.com/sibiraj-s/svelte-tiptap) - Svelte向けTiptap統合
- [svelte-i18n](https://github.com/kaisermann/svelte-i18n) - 多言語対応
- [Dexie](https://dexie.org/) - IndexedDB（下書き・投稿履歴・キャッシュ）

### Nostr
- [rx-nostr](https://penpenpng.github.io/rx-nostr/) - リレー管理とイベントストリーミング
- [nostr-tools](https://github.com/nbd-wtf/nostr-tools) - Nostrプロトコル実装
- [applesauce-relay](https://github.com/hzrd149/applesauce) - Negentropy同期（NIP-77）

### メディア処理
- [mediabunny](https://mediabunny.dev/) - 動画圧縮（WebCodecs API）
- [@mediabunny/aac-encoder](https://mediabunny.dev/guide/extensions/aac-encoder) - ネイティブAACエンコード非対応時の任意ロードAAC encoder
- [blurhash](https://github.com/woltapp/blurhash) - 画像プレースホルダー生成
- Google Fonts Icons（Material Icons 相当）の SVG アイコンを使用

### PWA
- [vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa) - Progressive Web App対応

## License

eHagaki のアプリケーション本体のソースコードは MIT License で公開しています。

ただし、このプロジェクトの配布物には第三者のソフトウェアおよび素材が含まれます。
それらには各権利者のライセンス、著作権表示、商標、利用条件が適用されます。

主な第三者コンポーネント:

- Font Awesome Free SVG Icons
- Mediabunny
- @mediabunny/aac-encoder
- GitHub Mark

詳細は [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) を参照してください。

eHagaki のアプリアイコンおよび OGP 画像は、このプロジェクト用に作成したオリジナル素材です。
