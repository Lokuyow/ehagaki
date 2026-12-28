---
title: パッケージを npm に公開する手順
description: keytten-core と keytten を npm に公開するときの、バージョンの決め方、公開前の確認、公開、公開後の確認、問題が起きたときの対応。
---

# パッケージを npm に公開する手順

`keytten-core` と `keytten` を npm に公開する手順です。eHagaki 本体の公開（GitHub Pages）とは別の作業で、互いに影響しません。コマンドはすべてリポジトリのルートで実行します。

公開したバージョンは取り替えられません。同じバージョン番号は取り下げても二度と使えないため、[公開前の確認](#公開前の確認)を済ませてから公開します。

## バージョンの決め方

- 2 つのパッケージは同じバージョン番号にそろえます。
- 0.x の間は、使う側の書き換えが要る変更や新しい機能を追加するときにマイナー番号を上げ（例: 0.1.0 → 0.2.0）、不具合の修正だけならパッチ番号を上げます（例: 0.1.0 → 0.1.1）。急がない小さな修正は次の機能と一緒に公開します。`^0.1.0` は 0.2.0 を含まないため、使う側へ自動では入りません。
- 保存の名前（`packages/keytten/src/names.ts`）は、バージョンを上げても変えません。変えると、使っている人の保存したログインが失われ、パスキーで守った鍵は解除できなくなります。

バージョン番号は次の 4 か所にあります。そろっていないと `packageBuild.test.ts` が失敗します。

- `packages/keytten-core/package.json` と `packages/keytten/package.json` の `version`
- `package-lock.json` の同じ 2 つのパッケージの `version`
- `packages/keytten/README.md` と `README.ja.md` の `<script>` の URL（`keytten@` のあとの番号）

## 変更履歴の書き方

2 つのパッケージの変更は [CHANGELOG.md](../packages/keytten/CHANGELOG.md)（英語）と [CHANGELOG.ja.md](../packages/keytten/CHANGELOG.ja.md)（日本語）にまとめて書きます。npm のパッケージには入れず、README からリンクします。

- 導入しているサイトに関係する変更は、その変更の PR で両方の「Unreleased」「未公開」に追加します。見出しがなければ一番上に作ります。テスト、文書、リファクタリングだけの変更は書きません。
- 使う側で何が変わるかを書き、内部の作りは書きません。`keytten-core` を直接使うコードだけに関係するものは「keytten-core」に入れます。
- サイトの側で対応が必要になる可能性があるものは「Before you upgrade」「上げる前に確かめること」に書きます。
- 弱点の修正は何が直ったかだけを書きます。再現手順や、修正前のバージョンで何ができるかは、変更履歴にも公開 PR やコミットにも書きません。

## 公開前の確認

1. バージョンを上げる PR のブランチで次の 3 つを行います。
   - 変更履歴の「Unreleased」「未公開」の見出しを `0.2.0 (2026-12-25)`、`0.2.0（2026-12-25）` の形で新しいバージョンと公開日に変え、その下のコメントと「Not on npm yet.」「まだ npm にはありません。」を消します。前のバージョンからの PR と見比べ、抜けているものを追加します。
   - 依存の新しいバージョンを確認します。使う側には `package.json` の範囲（`^2.25.2` など）で一番新しいバージョンが入るため、このリポジトリで試したバージョンとは限りません。次のコマンドに出たものは変更履歴を読み、使っている部分の動きが変わっていないかを確認します。

     ```
     npm outdated nostr-tools nosskey-iframe qrcode rx-nostr
     ```

   - [実機で試すこと](#実機で試すこと)のうち、前のバージョンから変えた箇所に関わるものを試します。
2. 問題がなければ PR を `main` にマージし、そのコミットの Test reliability が成功していることを確認します。README は新しいバージョンを案内しているため、マージしたら間を空けずに次へ進みます。
3. 手元の作業ツリーをそのコミットに合わせます。`git status` に変更が残っていない状態にしてください（ビルドは手元のファイルを読むため）。`npm ci` の前に手元の開発サーバーを止めてください（Windows では使用中のファイルを消せずに `EPERM` で失敗するため）。

   ```
   git switch main
   git pull
   npm ci
   git status
   ```

4. 前のバージョンから変えた箇所に関わる E2E だけを実行します。E2E は CI では動かず、手元では時間がかかるためです。

   変更箇所は前のバージョンのタグとの差分で確認します（番号は前のバージョンのものにします）。

   ```
   git diff --stat keytten-v0.1.0 -- packages
   ```

   - 変わったのがバージョン番号と文書だけのときや、関わる E2E が最後の変更後の `main` で成功しているときは実行しません。
   - それ以外のときは関わるテストを `-g` で名前から選びます。たとえばリモートサイナーなら次のように実行します。

     ```
     npx playwright test keytten minimalLoginClient -g "a bunker|a signer that|a nostrconnect" --project=desktop-chromium --project=desktop-firefox
     ```

   - 画面やログイン全体に関わる変更で選びきれないときは、`-g` を付けずに 2 つのファイルを通しで実行します。

5. 公開するものを作り、中身の一覧を確認します。`--dry-run` は何も送りません。

   ```
   npm run build:keytten-core
   npm run build:keytten
   npm publish --dry-run ./packages/keytten-core/dist
   npm publish --dry-run ./packages/keytten/dist
   ```

   `keytten-core` には `src/` と同じ構成の `.js`、`.d.ts`、`.js.map`、`keytten` には `index.js`、`chunks/`、型定義、`keytten.min.js`、`THIRD_PARTY_LICENSES.md` が入ります。どちらにも `package.json`、`README.md`、`LICENSE` が入り、`src/` の `.ts` とテストは入りません。

## 公開

npm のアカウントには 2 段階認証が必要です。`npm login` の有効時間は 2 時間で、公開のたびに 2 段階認証の確認が出ます。

`keytten` は `keytten-core` に依存するため、`keytten-core` を先に公開します。

```
npm login
npm publish ./packages/keytten-core/dist
npm publish ./packages/keytten/dist
```

渡すのは `dist` です。元のフォルダ（`./packages/keytten`）を渡しても `private` なので npm が公開を断ります（`--dry-run` では断られません）。

次の 2 つの一覧に公開した番号が出ていれば公開済みです。

```
npm view keytten-core versions
npm view keytten versions
```

## 公開後の確認

1. 空のフォルダで公開したパッケージを入れ、読み込めることを確認します。

   ```
   npm init -y
   npm install keytten
   node --input-type=module -e "console.log(typeof (await import('keytten')).createKeytten)"
   ```

   `function` と出れば読み込めています。

2. `https://cdn.jsdelivr.net/npm/keytten@<バージョン>/keytten.min.js` が開けることを確認します。
3. 初めて公開したときだけ、npmjs.com の 2 つのパッケージの設定（Settings の Publishing access）で、2 段階認証を必須にしトークンでの公開を禁じる項目を選びます。トークンが漏れても公開されなくなります。
4. 公開したコミットにタグを付けます。eHagaki 本体のタグ（`v1.37.0` など）と分けるため、`keytten-v0.1.0` の形にします。

   ```
   git tag keytten-v0.1.0
   git push origin keytten-v0.1.0
   ```

## 問題が起きたとき

- 直せるもの: 修正して次のバージョンで公開します。古いバージョンには `npm deprecate keytten@0.1.0 "Use 0.1.1"` のように、導入者への知らせを付けられます。
- 取り下げ: 公開から 72 時間以内で npm のほかのパッケージが依存していなければ、`npm unpublish keytten@0.1.0` で取り下げられます。`keytten-core` は `keytten` が依存しているため `keytten` を先に取り下げます。番号は二度と使えず、すべてのバージョンを取り下げると同じ名前では 24 時間公開できません（[npm の決まり](https://docs.npmjs.com/policies/unpublish/)）。

## 実機で試すこと

自動テストでは拡張機能、署名アプリ、nosskey.app を偽物に置き換えています。次のことはデモを実機で開いて試します。使う鍵は試すためだけに作ったものにしてください。

デモは次のようにビルドします。パスキーと Nosskey の署名には https が必要なため、できた `examples/keytten-demo/dist/` を https で開ける場所に置きます。PC の拡張機能だけなら、`npm run dev:keytten-demo` の `http://localhost:5181/` でも試せます。

```
npx vite build --config examples/keytten-demo/vite.config.ts
```

どの方式でも、ログイン、「テストの署名をする」、「テストの文を暗号化する」、ページの再読み込み（ログインが戻るかロックの解除を求められる）、再度の署名、ログアウトまでを通します。

| 端末 | 試すこと |
| --- | --- |
| PC の Chrome か Firefox | 本物の拡張機能（Alby、nos2x など）でのログインと署名。`?window-nostr` を付けても同じように動くこと |
| Android の Chrome | 署名アプリ（Amber など）を「この端末の署名アプリを開く」リンクから開き、承認して戻るとログインが終わること。署名も承認して戻ると届くこと（承認に 30 秒以上かかっても届くこと）。パスキーで保護した nsec の保存と解除。Nosskey の署名 |
| iPhone の Safari | 画面の表示と、入力中にキーボードで隠れないこと。パスキーで保護した nsec の保存と解除。Nosskey の署名。同じ iPhone の署名アプリで承認して戻ると、リモートサイナーのログインと署名が終わること。1 分ほど別のアプリを開いて戻ったあとも署名できること |
| PC とスマートフォン | PC に出した QR コードをスマートフォンの署名アプリで読み取ってログインすること |
| PC | Web で動く署名アプリでのログインと署名。許可ページのドメインとボタンが出て、開いて許可するとそのまま続くこと |
| パスワードマネージャーを使う端末 | パスワードで保護した nsec の保存と解除で、自動入力が妨げにならないこと |

問題がなかった項目は、2 つのパッケージの `README.md` と `packages/keytten/README.ja.md` の「確かめていないこと」（Not tested yet）から外します。

### 実機で確認した記録

| バージョン | 確認日 | 確認できたこと |
| --- | --- | --- |
| 0.1.0 | 2026-12-25 | https デモで、PC（拡張機能、`?window-nostr`）、Android（署名アプリ、1 分離脱後の復帰、再読み込み、パスキー保護 nsec、Nosskey 署名）、iPhone（拡張機能、Nosskey、パスワード/パスキー保護 nsec）、PC とスマホの QR コードログイン、Bitwarden での nsec 上書き防止を確認。検証時の `nostr-tools` は 2.25.2 |
| 0.2.0 | 2026-12-25 | デモで NIP-44 の暗号化・復号を実機の拡張機能、署名アプリ、Nosskey で確認。リモートサイナーの保存完了待ち（QR コード・`bunker://` ログイン）は E2E（Chromium / Firefox）で確認 |
| 0.3.0 | 2026-12-25 | https デモで、PC の秘密鍵・拡張機能アカウント切り替えと片方のログアウト、Android のアカウント新規作成・コピー・パスキー保護・再読み込み後の解除を確認 |
| 0.3.1 | 2026-12-26 | PC 画面の QR コードを署名アプリで読み取ったログインと署名を確認 |
| 0.4.0 | 2026-12-26〜27 | PC デモで新規アカウント作成・公開、Amber（Android）でのログイン・署名（使用中の `bunker://` 再ログイン失敗時に既存アカウントで署名継続できること）、拡張機能ログイン、「アカウントを追加」時のちらつき解消を確認。関連 E2E（Chromium）も成功 |
| 0.5.0 | 2026-12-28 | 自動テスト（保存先の読み書き・削除を 1 か所ずつ失敗させた復旧試験）と、PC ブラウザー上のデモで保存方式変更画面・`colors` の見た目を確認。関連 E2E も成功 |

- iPhone では、パスキーの保存先に最初は Bitwarden しか出ませんでした。Apple の「パスワード」アプリを使う設定に変更したあとで、保護と解除ができました。iPhone の Bitwarden に保存したパスキーで保護できるかは未確認です。
- 0.4.0 と 0.5.0 では依存範囲内の新しいバージョンである `nostr-tools` 2.27.0 でも `keytten-core` の主なテストが成功しています（CI は 2.25.2）。
- まだ実機で確認していない項目は [`packages/keytten/README.ja.md#確かめていないこと`](../packages/keytten/README.ja.md#確かめていないこと) にまとめています。
