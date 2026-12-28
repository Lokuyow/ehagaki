<p align="center">
  <a href="https://lokuyow.github.io/ehagaki/">
    <img src="https://lokuyow.github.io/ehagaki/ehagaki_ogp.webp" alt="eHagaki OGP" width="50%" />
  </a>
</p>

# eHagaki

https://lokuyow.github.io/ehagaki/

eHagaki（えはがき）は、画像・動画の圧縮機能を備えた投稿専用のNostrクライアントです。画像や動画を端末上で自動圧縮してから、Nostrへ効率よく投稿できます。

- 本番版: https://lokuyow.github.io/ehagaki/ （GitHub Pages）
- テスト版: https://ehagaki-test.vercel.app/ （Vercel）
  - ホーム画面では「eHagaki Test」の名前と `TEST` 入りのアイコンで表示され、起動後もヘッダーに `TEST` が表示されます。
  - すでにホーム画面へ追加済みの場合、名前やアイコンが反映される時期はブラウザやOSによって異なります。
- 埋め込みPlayground: https://lokuyow.github.io/ehagaki/playground/

> **Looking for the npm packages `keytten` or `keytten-core`?** This repository is the home of eHagaki, a Nostr client, and also holds these login packages: [keytten](packages/keytten/README.md) (login dialog), [keytten-core](packages/keytten-core/README.md) (login without UI), [live demo](https://keytten-demo.vercel.app/).
>
> npmの `keytten` / `keytten-core` から来た方は、[npmパッケージ](#npmパッケージ)をご覧ください。

## 目次

- [主な特徴](#主な特徴)
- [対応NIP](#対応nip)
- [ログイン](#ログイン)
- [投稿機能](#投稿機能)
- [URLクエリ](#urlクエリ)
- [埋め込み](#埋め込み)
- [npmパッケージ](#npmパッケージ)
- [ドキュメント](#ドキュメント)
- [開発](#開発)
- [技術スタック](#技術スタック)
- [License](#license)

## 主な特徴

- **Nostr投稿専用**: 投稿機能に絞った、シンプルで使いやすいUI
- **画像・動画圧縮**: アップロード前に自動で圧縮し、通信量を削減します（圧縮レベルは調整可能）。ただし、次の形式は圧縮・リサイズせず、原本をそのまま送信します。
  - GIF（静止画・アニメーション）: 通常投稿・リアクションで利用可能
  - アニメーションWebP（`image/webp`）: 通常投稿・リアクションで利用可能。圧縮設定にかかわらず原本を送信（静止WebPは通常の画像処理を使用）
  - AVIF（`image/avif`、静止画・アニメーション）: 通常投稿・画像リアクションで利用可能。圧縮設定にかかわらず原本を送信
- **音声ファイル**: mp3 / m4a / aac / ogg / opus / wav / flac などを添付・投稿できます。圧縮や再エンコードはせずに原本を送信し、エディターやギャラリー上で再生して確認できます。なお、ホストが受け渡すアップロード（host-owned upload）を使う埋め込み構成では、従来どおり画像・動画のみに対応します。
- **アップロード先の選択**: Blossom（NIP-B7）、NIP-96、カスタムHTTPのアップロード先に対応。アップロードしたメディアには `imeta` タグ（NIP-92）を付与します
- **見たまま編集できるリッチエディター**: プレビューと入力画面を分けず、画像・動画・リンク・カスタム絵文字・ハッシュタグなどを実際の投稿に近い見た目のまま編集できます。ハッシュタグは個別にピン留め（保持）して、連続投稿に使えます
- **多彩なログイン・アカウント管理**: 秘密鍵（nsec / NIP-49 ncryptsec）、ブラウザ拡張（NIP-07）、リモート署名（NIP-46）、Nosskey、親クライアント連携でのログインに対応。複数アカウントの切り替えにも対応
- **リプライ・引用・リポスト・チャンネル投稿**: URLクエリや `nostr:` URI を使ったリプライ・引用（NIP-10、NIP-18）、リポスト（NIP-18）、パブリックチャット（NIP-28）のチャンネルへの投稿、コメント（NIP-22）への投稿に対応
- **アンケート**: NIP-88 のアンケート（kind `1068`）の作成・引用・集計表示・投票に対応（詳しくは[アンケート](#アンケート)を参照）
- **リアクション・Zap**: 投稿へのリアクション（NIP-25、カスタム絵文字を含む）と、WebLN / LNURL経由のZap（NIP-57）送信に対応。受け取ったZapは通知と投稿カードで確認できます
- **メンション・通知**: フォロー相手を検索してメンションでき、受け取ったメンション・リプライ・引用・リポスト・リアクション・Zapを通知ダイアログで確認できます
- **投稿履歴・削除**: 自分の投稿履歴を閲覧・検索でき、削除要求（NIP-09）を送信できます
- **Content Warning (CW)**: 標準のNIP-36に加え、本文をkind `36` のpayloadへ分離するeHagaki独自の実験的形式も選べます。この形式でも元の投稿kind（`1` / `42` / `1111`）は維持されます。wire仕様の詳細は[公開仕様書](docs/SENSITIVE_CONTENT.md)を参照してください。
- **ドラフト機能**: 最大100件まで下書きを保存し、後から編集・投稿できます。上限に達したときは、確認のうえ最も古い下書きを削除して保存します
- **PWA・共有インテント対応**: モバイル・デスクトップの両方に対応。Androidでは、ほかのアプリの共有ボタンから直接メディアをアップロードできます
  - 対応ブラウザーでは、設定の一番上のボタンからインストールできます。iPhone・iPadでは、同じ場所に「ホーム画面に追加」の手順を表示します
- **埋め込み**: iframe、Full Web Component、Host-owned Composer Lite Web Componentの3方式を提供
- **多言語対応**: 日本語・英語に対応（ブラウザの設定から自動判定）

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
| [NIP-19](https://github.com/nostr-protocol/nips/blob/master/19.md) | bech32-encoded entities | `npub` / `nsec` / `note` / `nevent` / `nprofile` と、プロフィールを指す `naddr` の入出力 |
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

秘密鍵（nsec / ncryptsec）、ブラウザ拡張（NIP-07）、リモート署名（NIP-46）、Nosskey、親クライアント連携でログインできます。秘密鍵の保存方式については[秘密鍵の保存方式の設計](docs/SECRET_KEY_STORAGE.md)を参照してください。

### Nosskey

通常のWeb版とPWAでは、ログイン画面で「Nosskey でログイン」を選べます。

1. [nosskey.app](https://nosskey.app/) でパスキーを作成し、必要に応じてストレージアクセスと接続を許可します。
2. nosskey.app で使用するアカウントを選択します。
3. eHagakiでログイン、アカウントの切り替え、または再接続を行います。

利用時の注意:

- 投稿、添付、アップロード済みメディアの取得時に、署名の承認を求められることがあります。承認画面が閉じないときは、画面上部の「Nosskeyの承認画面を閉じる」からeHagakiに戻れます。
- 認証必須リレー（NIP-42）も使えます。承認を求めるのはリレーが認証を要求したときだけで、リレーごとに承認します。認証を求めないリレーでは承認画面は表示されません。
- 埋め込み版はNosskeyログインに対応していません。別の方式で登録済みの公開鍵は、既存のアカウントから利用してください。

開発時にChromeで実際のパスキーを使って署名を確認する場合は、有効な証明書のあるHTTPSプレビューを使ってください。`http://localhost` や `http://127.0.0.1` で開いていると、Chromeは別オリジンのNosskey iframeからのパスキー認証をブロックします。

### ログイン後の準備

通常版/PWAとiframe版では、認証に成功すると仮プロフィールまたは保存済みプロフィールを表示し、すぐに本文を入力できます。投稿は、対象アカウントのリレー設定とNostr sessionが確定した時点で可能になり、プロフィールのネットワーク取得はバックグラウンドで続きます。この動作は、秘密鍵、NIP-07、NIP-46、親クライアント連携のすべてで共通です。

プロフィール情報や画像の取得中は、デフォルトのユーザーアイコンがゆっくり明滅します。画像の読み込みが完了したとき、画像がないとき、取得に失敗したときに明滅は止まります。明滅中も入力・投稿は続けられます。端末で「動きを減らす」を設定している場合、明滅は使いません。

保存済みのリレーがない場合は、kind 10002とkind 3を並行して取得し、kind 10002を優先します。どちらも応答しない場合は最大約3秒待ってから、既定のfallbackを使用します。なお、Web Component Fullの初回の `whenReady()` / `ehagaki-ready` は、引き続きプロフィールを含む既存の初期化完了条件を待ちます。

## 投稿機能

### メンション

投稿欄で `@` または `＠` に続けて文字を入力すると、保存済みのフォロー相手を `name`、`display_name`、プロフィールに記載された NIP-05 で検索できます。フォローリストが未取得の場合は、バックグラウンドで取得します。フォローリストと候補のプロフィールは、設定の Nostr 項目から更新できます。

「宛先を指定」からは、`npub`・`nprofile` や、プロフィールを指す `naddr` を入れると、最新のプロフィールを確認して、メンションを挿入できます。プロフィールのイベント（kind 0）が見つかれば、そのまま引用・リアクション・リポスト・Zapもできます。プロフィールは更新のたびにイベントIDが変わるため、引用は `naddr`（`0:<公開鍵>:`）で行います。本文に貼り付けた有効な `nostr:npub…`・`nostr:nprofile…` も通知対象になります。これらは投稿履歴ではプロフィールへのリンクとして表示され、受け取ったメンションは通知ダイアログで確認できます。

### リプライ・引用

- リプライ: NIP-10準拠の `e` / `p` タグを自動で構築します（スレッドrootの引き継ぎに対応）
- 引用: NIP-18準拠の `q` タグを自動で構築し、投稿時に引用イベントとして処理します
- URLクエリで指定した参照イベントは、プレビューが表示されます
- 「宛先を指定」では、返信に対応していない種類のイベントも引用できます（センシティブ投稿の本文 kind `36` を除く）
- 本文に `nostr:nevent1...` または `nostr:note1...` を含めた場合も、引用として処理します
  - 本文中に複数の `nostr:` URI がある場合は、出現順に処理します
  - 本文中の `nostr:` URI による引用では、プレビューは表示されません
- ×ボタンでリプライ/引用を取り消し、通常の投稿に戻れます
- Sensitive Content Payload形式のkind、NIP-22 topology、wire仕様は[公開仕様書](docs/SENSITIVE_CONTENT.md)を参照してください。

### リポスト

投稿履歴と「宛先を指定」の右側メニューからリポストできます。元投稿のkindに応じて、次のイベントを送信します。

| 元投稿 | 送信するイベント |
| --- | --- |
| kind 1 | kind 6 |
| プロフィール（kind 0）、チャンネル（kind 40）、kind 6 / 7 / 16 / 42 / 1111、アンケート（kind 1068）、Zap レシート（kind 9735） | kind 16 |

その他のkindや、`a` 参照だけによるGeneric Repostには対応していません。

**イベントの構成**

- contentは常に空文字です。
- 元投稿は `e` / `p` タグと取得元のリレーヒントで参照します。kind 16には、対象のkindを示す `k` タグも付けます。
- 置換可能なプロフィール（kind 0）には、座標（`0:<pubkey>:`）を示す `a` タグも付けます。

**送信時の動作**

- 検証済みの元投稿とリレーヒントがあれば、ネットワーク上の削除確認を待たずに署名・送信します。
- ローカルで把握している有効な削除要求がある元投稿は送信しません。
- 削除要求のバックグラウンド取得は既存の関連target resolverが担当し、未取得やtimeoutを送信の失敗理由にはしません。
- 履歴への保存に失敗したRepostは、その後の送信結果にかかわらず「再保存」を利用できます。

**履歴での保存と表示**

- 署名・参照・対応kindを検証した元投稿は、Repost履歴に関連付けてローカルに保存し、本文・media・CW・channel情報の表示と検索に利用します。
- 外部のkind 6 / 16のcontentは、元投稿の取得元や検索対象にはしません。
- 参照の不整合や未対応のtargetがあっても、外側（outer）の署名済みeventと管理操作は保持します。
- kind 16の `k` タグは欠けていても許容します。存在する場合は、0〜65535の正規な10進数文字列であり、実際のtarget kindと一致することを確認します。
- kind 16を含まない旧relay coverage／同期状態は、新しい同期の証拠として流用しません。旧閲覧範囲とCitrine復元範囲だけを、閲覧の継続に使用します。

**JSONLの出力とインポート**

- RepostのJSONL出力には、署名済みのouter eventだけを含めます。元投稿のsnapshotは別行に出力しません。
- そのため、新しいDBへインポートした場合は、参照情報から元投稿を再取得します。取得できない元投稿は未解決の状態で表示され、再試行できます。

### アンケート

NIP-88 のアンケート（kind `1068`）を作成し、本文に引用として挿入できます。

- **作成**: 単一選択/複数選択と期限を設定できます。作成したアンケートは端末にも保存されるため、プレビューではリレーから取り直さずに表示できます。
- **エディター上の表示**: 質問・選択肢・期限を表示するカードとして、見たまま編集・移動できます。投稿時は `nostr:nevent` として引用します。
- **貼り付け**: アンケートの `nevent` を1行で貼り付けてもカードになります。カードからはIDをコピーできます。
- **プレビュー**: 投稿履歴・通知・宛先指定などのプレビューで、引用したアンケートの選択肢・回答形式・期限を表示します。回答（kind `1018`）をNIP-88の規則（1人1票）で集計し、途中経過・結果と選択肢ごとの投票者も表示します。
- **投票**: 締め切り前のアンケートには、プレビューから投票できます（kind `1018` を自分の書き込みリレーと、アンケートの relay タグのリレーへ送信）。投票の変更もできます。
- **宛先を指定**: アンケートの `nevent` / `note` を入れると、アンケートそのものへの返信（NIP-22 のコメント kind `1111`）・引用・リアクション・リポスト（kind `16`）・Zap ができます。アンケートへのリアクション・リポスト・Zap レシートを入れた場合は、元のアンケートも表示します。
- **削除**: 自分のアンケートは、プレビューのメニューから削除要求（NIP-09）を送信できます。

## URLクエリ

### 本文の事前入力

`?content=` を付けてアクセスすると、エディターにテキストを入力した状態で起動します。

```
https://lokuyow.github.io/ehagaki/?content={url-encoded-text-here}
```

### リプライ・引用

`?reply=` / `?quote=` で、リプライや引用の対象を指定できます。`nevent1...` と `note1...` のどちらの形式（NIP-19）にも対応しています。

```
# リプライ
https://lokuyow.github.io/ehagaki/?reply=nevent1...
https://lokuyow.github.io/ehagaki/?reply=note1...

# 引用
https://lokuyow.github.io/ehagaki/?quote=nevent1...
https://lokuyow.github.io/ehagaki/?quote=note1...
```

### 宛先の指定

`?target=` にIDを付けてアクセスすると、そのIDを「宛先を指定」に入れた状態で起動します。プレビューの取得後、開いた人は、イベントIDなら返信・引用・リアクションなどを、プロフィールならメンションの挿入を選べます。`note1...` / `nevent1...` / `npub1...` / `nprofile1...` と、プロフィールを指す `naddr1...` 形式に対応し、先頭に `nostr:` が付いていても受け付けます。

```
https://lokuyow.github.io/ehagaki/?target=nevent1...

# nostr: 付きでも可
https://lokuyow.github.io/ehagaki/?target=nostr:nevent1...
```

- `reply` / `quote` / `channel` と同時に指定した場合、それらの値が書式として有効であればそちらを優先し、`target` による「宛先を指定」は開きません（チャンネルの取得に失敗した場合も `target` は使いません）。
- 初回の案内など、ほかのダイアログが開いているときは、それを閉じたあとに「宛先を指定」を開きます。
- 「宛先を指定」に上の形式のIDを入れると、右上のメニューから、そのIDで開くリンクをコピー・共有できます。共有は、ブラウザーが対応している場合だけ表示します。

## 埋め込み

iframe、Full Web Component、Host-owned Composer Lite Web Componentの方式の選び方と最小例は、公式の入口である [docs/EMBEDDING.md](docs/EMBEDDING.md) を参照してください。

- iframeの詳細仕様: [docs/IFRAME_EMBEDDING.md](docs/IFRAME_EMBEDDING.md)
- Web Component APIの詳細: [docs/WEB_COMPONENT.md](docs/WEB_COMPONENT.md)
- Playground（iframe / Full / Liteを実際に試せるページ）: [lokuyow.github.io/ehagaki/playground/](https://lokuyow.github.io/ehagaki/playground/)

方式選びの目安:

| 方式 | 向いているケース |
| --- | --- |
| Host-owned Lite | 既存のNostrクライアントがaccount、signer、event構築、publishを担う |
| Full | eHagakiにself-publishまで任せる |
| iframe | origin境界やparent-client連携が必要 |

iframe・Web Componentのどちらでも、host側からAccent/Base themeを指定できます。優先順位とAPIの詳細は各ガイドを参照してください。

Web Componentの注意点:

- iframeのparent-client auth/RPCや `postMessage` は使いません。
- ホストと同じWindow realm / originで動作するため、ローカルのnsec認証には対応していません。
- NIP-07はhostの `window.nostr` を直接利用し、NIP-46は埋め込まれたeHagakiのUIから利用します。
- 通常版/PWAとiframe版では、従来どおりnsec認証を利用できます。

## npmパッケージ

eHagakiのログイン処理をもとにした、Nostrクライアント向けのログインパッケージです。このリポジトリの `packages/` で開発しています。どちらも0.xの初期バージョンで、APIは変わることがあります。

| パッケージ | 内容 | README | npm |
| --- | --- | --- | --- |
| `keytten` | 画面つきのログイン | [日本語](packages/keytten/README.ja.md) / [English](packages/keytten/README.md) | [keytten](https://www.npmjs.com/package/keytten) |
| `keytten-core` | 画面なしのログイン処理。自分で画面を作るとき用 | [日本語](packages/keytten-core/README.ja.md) / [English](packages/keytten-core/README.md) | [keytten-core](https://www.npmjs.com/package/keytten-core) |

デモ: https://keytten-demo.vercel.app/

バージョンごとの変更: [変更履歴](packages/keytten/CHANGELOG.ja.md)

セキュリティの問題を見つけたとき: [SECURITY.md](SECURITY.md#セキュリティの問題の知らせ方)（eHagakiも同じ窓口です）

## ドキュメント

### 仕様・利用者向け

- Sensitive Content Payload形式（実験的仕様）: [docs/SENSITIVE_CONTENT.md](docs/SENSITIVE_CONTENT.md)
- 埋め込み・統合ガイド: [docs/EMBEDDING.md](docs/EMBEDDING.md)
- iframe詳細仕様: [docs/IFRAME_EMBEDDING.md](docs/IFRAME_EMBEDDING.md)
- Web Component API詳細: [docs/WEB_COMPONENT.md](docs/WEB_COMPONENT.md)
- Citrine local relay live syncと実機確認: [docs/LOCAL_RELAY.md](docs/LOCAL_RELAY.md)

### 設計・開発者向け

- ログイン処理の構成と切り出し方針: [docs/AUTH_ARCHITECTURE.md](docs/AUTH_ARCHITECTURE.md)
- パッケージを npm に公開する手順: [docs/PACKAGE_RELEASE.md](docs/PACKAGE_RELEASE.md)
- 秘密鍵の保存方式の設計（NIP-49）: [docs/SECRET_KEY_STORAGE.md](docs/SECRET_KEY_STORAGE.md)
- Sensitive Content Payload方式の設計メモ: [docs/SENSITIVE_CONTENT_PAYLOAD_DESIGN.md](docs/SENSITIVE_CONTENT_PAYLOAD_DESIGN.md)
- リレー待機ポリシー: [docs/RELAY_OPERATIONS.md](docs/RELAY_OPERATIONS.md)
- アップロード先とリレーの同期: [docs/UPLOAD_RELAY_SYNC.md](docs/UPLOAD_RELAY_SYNC.md)
- 依存関係の更新: [docs/DEPENDENCY_UPDATES.md](docs/DEPENDENCY_UPDATES.md)
- rx-nostr v3 パッチ: [docs/RX_NOSTR_PATCH.md](docs/RX_NOSTR_PATCH.md)
- Windows Chromium loopback TCP パッチ: [docs/PLAYWRIGHT_WINDOWS_TCP_PATCH.md](docs/PLAYWRIGHT_WINDOWS_TCP_PATCH.md)
- リリースノート: [docs/release-notes/](docs/release-notes/)

## 開発

Node.jsは[.node-version](.node-version)、npmは[package.json](package.json)の`packageManager`で指定したバージョンを使用します。CIも同じ指定を参照します。

```sh
npm ci
npm run dev
npm run validate
```

`npm run validate` は、Vitest、型チェック、ビルド、差分チェックを実行します（Playwright は含みません）。GitHub Actions の Test reliability も、PR では Ubuntu 上で Vitest・型チェック・ビルドのみを実行し、Playwright は実行しません。

依存関係を固定している理由と監査警告については、[依存関係の更新](docs/DEPENDENCY_UPDATES.md)を参照してください。

### Vercelの確認用ページ

Vercelには1日100回のデプロイの上限があるため、自動でデプロイするのは `main` と、`preview/` で始まるブランチだけです（[vercel.json](vercel.json)）。PRのブランチへのpushでは作られません。

PRをVercelで見たいときは、そのブランチで次を実行します。eHagakiとkeyttenのデモの確認用ページができ、PRのチェック欄からも開けます。`test` は好きな名前にできます（PRごとに変えます）。見終わったら、`preview/` のブランチは消してかまいません。

```sh
git push origin HEAD:preview/test
```

### デプロイ前のE2E確認

本番の GitHub Pages へ公開する前に、公開対象となる `main` のコミットで次の手順を実行します。

1. クリーンな作業ツリーで `git fetch origin main` を実行し、`git switch --detach origin/main` で公開対象をチェックアウトします。`git rev-parse HEAD` でコミット SHA を記録します。
2. `npm ci` と `npx playwright install chromium firefox webkit` を実行します。
   - Linux でブラウザーのシステム依存関係が必要な場合は、インストール時に `--with-deps` を追加します。
   - 全ブラウザーのプロジェクトを対象にするため、以降のコマンドを実行するシェルで `EHAGAKI_E2E_ALL_BROWSERS=1` を設定します（PowerShell: `$env:EHAGAKI_E2E_ALL_BROWSERS = '1'`、Bash: `export EHAGAKI_E2E_ALL_BROWSERS=1`）。
3. 次のコマンドを順に実行します。失敗・中断・未実行の試験が1つでもあれば公開を保留し、対象の SHA と失敗した試験を記録します。修正後は、新しい SHA で確認し直します。

   ```sh
   npm run test:e2e:agent
   npm run test:e2e:local-relay
   npm run test:e2e:sw
   ```

4. すべて成功したら、もう一度 `git fetch origin main` を実行し、次の2点を確認します。
   - `git rev-parse HEAD origin/main` の出力2行が、どちらも手順1で記録した SHA と一致すること
   - `git status --short` の出力が空であること

   SHA が一致しなければ手順1からやり直します。一致していれば、検証した作業ツリーから公開します。

### デプロイ

GitHub Pages へは、`npm run build` が成功したあとに `npm run deploy` を実行します。このとき公開ブランチに `.nojekyll` を生成し、Vite が生成する先頭が `_` のファイルも配信されるようにします。Jekyll がこれらのファイルを除外すると、Service Worker のインストールが失敗し、旧版から更新できなくなります。

Windowsで公開済みファイルが多いときに発生する`spawn ENAMETOOLONG`を防ぐため、`gh-pages`の削除コマンドを分割する[パッチ](patches/gh-pages+6.3.0.patch)を`npm ci`の実行時に適用します。依存関係を更新したあとは、`npm ci`を実行してから公開してください。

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
- [@mediabunny/aac-encoder](https://mediabunny.dev/guide/extensions/aac-encoder) - ネイティブのAACエンコードに非対応の環境で任意に読み込むAACエンコーダー
- [blurhash](https://github.com/woltapp/blurhash) - 画像プレースホルダー生成
- Google Fonts Icons（Material Icons 相当）の SVG アイコンを使用

### PWA

- [vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa) - Progressive Web App対応

## License

eHagaki のアプリケーション本体のソースコードは、MIT License で公開しています。

ただし、このプロジェクトの配布物には第三者のソフトウェアや素材が含まれており、それらには各権利者のライセンス、著作権表示、商標、利用条件が適用されます。

主な第三者コンポーネント:

- Font Awesome Free SVG Icons
- Mediabunny
- @mediabunny/aac-encoder
- GitHub Mark

詳細は [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) を参照してください。

eHagaki のアプリアイコンと OGP 画像は、このプロジェクトのために作成したオリジナル素材です。
