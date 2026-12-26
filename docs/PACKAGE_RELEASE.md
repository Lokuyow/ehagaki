---
title: パッケージを npm に公開する手順
description: keytten-core と keytten を npm に公開するときの、版の決め方、公開の前の確認、公開、公開のあとの確認、間違えたときの対応。
---

# パッケージを npm に公開する手順

`keytten-core` と `keytten` を npm に公開する手順です。eHagaki 本体の公開（GitHub Pages）とは別の作業で、互いに影響しません。コマンドはどれもリポジトリのルートで実行します。

公開した版は取り替えられません。同じ番号は、取り下げても二度と使えないので、[公開の前の確認](#公開の前の確認)を済ませてから公開します。

## 版の決め方

- 2 つのパッケージは同じ番号にそろえます。
- 0.x の間は、使う側の書き換えが要る変更や、新しい機能を足すときに 2 つ目の数字を上げ（0.1.0 から 0.2.0）、不具合の修正だけなら 3 つ目を上げます（0.1.0 から 0.1.1）。小さな修正だけで急がないものは、次の機能と一緒に公開します。`^0.1.0` は 0.2.0 を含まないので、使う側に勝手に入りません。
- **保存の名前（`packages/keytten/src/names.ts`）は、番号を上げても変えません。** 変えると、使っている人の保存したログインが失われ、パスキーで守った鍵は解除できなくなります。

番号は次の 4 か所にあります。そろっていないと `packageBuild.test.ts` が失敗します。

- `packages/keytten-core/package.json` と `packages/keytten/package.json` の `version`
- `package-lock.json` の、同じ 2 つのパッケージの `version`
- `packages/keytten/README.md` と `README.ja.md` の `<script>` の URL（`keytten@` のあとの番号）

## 変更履歴の書き方

2 つのパッケージの変更は、[CHANGELOG.md](../packages/keytten/CHANGELOG.md)（英語）と [CHANGELOG.ja.md](../packages/keytten/CHANGELOG.ja.md)（日本語）にまとめて書きます。npm のパッケージには入れず、README からリンクします。

- 入れているサイトに関係する変更は、その変更の PR で、両方の「Unreleased」「未公開」に足します。見出しがなければ、一番上に作ります。テスト、文書、リファクタリングだけの変更は書きません。
- 使う側で何が変わるかを書きます。中の作りは書きません。`keytten-core` を直接使うコードだけに関係するものは「keytten-core」に入れます。
- サイトの側で直す必要があるかもしれないものは、「Before you upgrade」「上げる前に確かめること」に書きます。
- **弱点の修正は、何が直ったかだけを書きます。** 再現の手順や、直っていない版で何ができるかは、変更履歴にも、公開の PR とコミットにも書きません。

## 公開の前の確認

1. 版を上げる PR のブランチで、次の 3 つをします。
   - 変更履歴の「Unreleased」「未公開」の見出しを、`0.2.0 (2026-12-25)`、`0.2.0（2026-12-25）` の形で新しい番号と公開する日に変え、その下のコメントと「Not on npm yet.」「まだ npm にはありません。」を消します。前の版からの PR と見比べ、抜けているものを足します。
   - 依存の新しい版を確かめます。使う側には、`package.json` の範囲（`^2.25.2` など）で一番新しい版が入り、このリポジトリで試した版とは限りません。次のコマンドに出たものは、変更履歴を読み、使っている部分の動きが変わっていないかを見ます。

     ```
     npm outdated nostr-tools nip07-awaiter nosskey-iframe qrcode rx-nostr
     ```

   - [実機で試すこと](#実機で試すこと)のうち、前の版から変えた所に関わるものを試します。
2. 問題がなければ、PR を `main` にマージし、そのコミットの Test reliability が成功していることを確かめます。README は新しい版を案内しているので、マージしたら間を空けずに次へ進みます。
3. 手元を、そのコミットに合わせます。`git status` に変更が残っていない状態にします（ビルドは手元のファイルを読むため）。`npm ci` の前に、手元の開発サーバーを止めます（Windows では、使用中のファイルを消せずに `EPERM` で失敗するため）。

   ```
   git switch main
   git pull
   npm ci
   git status
   ```

4. 前の版から変えた所に関わる E2E だけを実行します。E2E は CI では動かず、手元では時間がかかるためです。

   変えた所は、前の版のタグとの差分で見ます（番号は前の版のものにします）。

   ```
   git diff --stat keytten-v0.1.0 -- packages
   ```

   - 変わったのが版の番号と文書だけのときや、関わる E2E が最後の変更のあとの `main` で成功しているときは、実行しません。
   - ほかのときは、関わるテストを `-g` で名前から選びます。例えば、リモートサイナーならこうします。

     ```
     npx playwright test keytten minimalLoginClient -g "a bunker|a signer that|a nostrconnect" --project=desktop-chromium --project=desktop-firefox
     ```

   - 画面やログイン全体に関わる変更で選びきれないときは、`-g` を付けずに、2 つのファイルを通しで実行します。

5. 公開するものを作り、中身の一覧を見ます。`--dry-run` は何も送りません。

   ```
   npm run build:keytten-core
   npm run build:keytten
   npm publish --dry-run ./packages/keytten-core/dist
   npm publish --dry-run ./packages/keytten/dist
   ```

   `keytten-core` には `src/` と同じ構成の `.js`、`.d.ts`、`.js.map`、`keytten` には `index.js`、`chunks/`、型定義、`keytten.min.js`、`THIRD_PARTY_LICENSES.md` が入ります。どちらにも `package.json`、`README.md`、`LICENSE` が入り、`src/` の `.ts` とテストは入りません。

## 公開

npm のアカウントには 2 段階認証が要ります。`npm login` の有効時間は 2 時間で、公開のたびに 2 段階認証の確認が出ます。

`keytten` は `keytten-core` に依存するので、`keytten-core` を先に公開します。

```
npm login
npm publish ./packages/keytten-core/dist
npm publish ./packages/keytten/dist
```

渡すのは `dist` です。元のフォルダ（`./packages/keytten`）を渡しても、`private` なので npm が公開を断ります（`--dry-run` では断られません）。

### 承認待ちになったとき

0.1.0 では、`npm publish` のあと、2 つとも承認待ち（[staged publishing](https://docs.npmjs.com/staged-publishing/)）になりました。承認するまで公開は終わっていません。2 回目からの公開でも承認待ちになるかは、確かめていません。

公開した番号が、次のコマンドの一覧にあれば公開済みです。なければ、`npm stage list` で承認待ちを見ます。

```
npm view keytten-core versions
npm view keytten versions
```

初めて公開するパッケージには、npm が `0.0.0-stage` という中身のない仮の版を置きます。承認が済むまでは `npm install keytten` でこれが入るので、公開の知らせは承認のあとにします。

承認は、次のどちらかでします。どちらも 2 段階認証が要ります。`keytten-core` を先に承認します。

- **npmjs.com**：ログインして「Staged Packages」のタブを開き、「Approve」を押します。
- **コマンド**：一覧で ID を見て、1 つずつ承認します。`ID` は一覧に出たものに置き換えます。

  ```
  npm stage list
  npm stage approve ID
  ```

承認待ちがなくなると、`npm stage list` は「No staged packages found.」と表示します。0.1.0 の承認のあとも `0.0.0-stage` は版の一覧に残りましたが、`npm install keytten` では 0.1.0 が入りました。

## 公開のあとの確認

1. 空のフォルダで、公開したものを入れて読み込めることを確かめます。

   ```
   npm init -y
   npm install keytten
   node --input-type=module -e "console.log(typeof (await import('keytten')).createKeytten)"
   ```

   `function` と出れば読み込めています。

2. `https://cdn.jsdelivr.net/npm/keytten@<版>/keytten.min.js` が開けることを確かめます。
3. 初めて公開したときだけ、npmjs.com の 2 つのパッケージの設定（Settings の Publishing access）で、2 段階認証を必須にし、トークンでの公開を禁じる項目を選びます。トークンが漏れても公開されなくなります。
4. 公開したコミットにタグを付けます。eHagaki 本体のタグ（`v1.37.0` など）と分けるため、`keytten-v0.1.0` の形にします。

   ```
   git tag keytten-v0.1.0
   git push origin keytten-v0.1.0
   ```

## 間違えたとき

- **直せるもの**：直して、次の番号で公開します。古い版には `npm deprecate keytten@0.1.0 "Use 0.1.1"` のように、入れた人への知らせを付けられます。
- **取り下げ**：公開から 72 時間以内で、npm のほかのパッケージが依存していなければ、`npm unpublish keytten@0.1.0` で取り下げられます。`keytten-core` は `keytten` が依存しているので、`keytten` を先に取り下げます。番号は二度と使えず、すべての版を取り下げると、同じ名前では 24 時間公開できません（[npm の決まり](https://docs.npmjs.com/policies/unpublish/)）。

## 実機で試すこと

自動テストでは、拡張機能、署名アプリ、nosskey.app を偽物に置き換えています。次のことは、デモを実機で開いて試します。使う鍵は、試すためだけに作ったものにします。

デモはこう作ります。パスキーと Nosskey の署名には https が要るので、できた `examples/keytten-demo/dist/` を、https で開ける場所に置きます。PC の拡張機能だけなら、`npm run dev:keytten-demo` の `http://localhost:5181/` でも試せます。

```
npx vite build --config examples/keytten-demo/vite.config.ts
```

どの方式でも、ログイン、「テストの署名をする」、「テストの文を暗号化する」、ページの再読み込み（ログインが戻るか、ロックの解除を求められる）、もう一度署名、ログアウトまでを通します。

| 端末 | 試すこと |
| --- | --- |
| PC の Chrome か Firefox | 本物の拡張機能（Alby、nos2x など）でのログインと署名。`?window-nostr` を付けても同じように動くこと |
| Android の Chrome | 署名アプリ（Amber など）を「この端末の署名アプリを開く」リンクから開き、承認して戻ると、ログインが終わること。署名も、署名アプリで承認して戻ると届くこと。署名の承認に 30 秒より長くかけても、署名が届くこと。パスキーで守った nsec の保存と解除。Nosskey の署名 |
| iPhone の Safari | 画面の表示と、入力中にキーボードで隠れないこと。パスキーで守った nsec の保存と解除。Nosskey の署名。同じ iPhone の署名アプリで承認して戻ると、リモートサイナーのログインと署名が終わること。1 分ほど別のアプリを開いて戻ったあとも、署名できること |
| PC とスマートフォン | PC に出した QR コードを、スマートフォンの署名アプリで読み取ってログインすること |
| PC | Web で動く署名アプリ（nsec.app など）でのログインと署名。許可のページのドメインとボタンが出て、開いて許可すると、そのまま続くこと |
| パスワードマネージャーを使う端末 | パスワードで守った nsec の保存と解除で、自動入力が妨げにならないこと |

試して問題がなかったものは、2 つのパッケージの `README.md` と `packages/keytten/README.ja.md` の「確かめていないこと」（Not tested yet）から外します。

### 0.1.0 で試したこと

2026-12-25 に、https に置いたデモで試しました。

| 端末 | 問題がなかったこと | 試していないこと |
| --- | --- | --- |
| PC | 拡張機能でのログインと署名（`?window-nostr` を付けたときも） | なし |
| Android | 署名アプリでのログインと署名（1 分ほど離れたあとも）。再読み込み。パスキーで守った nsec。Nosskey の署名 | なし |
| iPhone | 拡張機能、Nosskey、nsec（パスワードで守ったものと、パスキーで守ったものも） | 署名アプリ（試せるアプリがなかった）。入力中にキーボードで欄が隠れないか |
| PC とスマートフォン | QR コードを署名アプリで読み取ってのログイン | なし |
| Bitwarden | パスワードの自動入力で、nsec の欄が上書きされないこと | 保存した nsec の自動入力が、パスワードの欄に入らないこと（見つかったので直したが、直したあとは試していない） |

iPhone では、パスキーの保存先に初めは Bitwarden しか出ませんでした。Apple の「パスワード」アプリを使うよう設定を変えたあとで、保護と解除ができました。iPhone の Bitwarden に保存したパスキーで守れるかは、確かめていません。

実機で使った `nostr-tools` は 2.25.2 です。2026-12-25 に出た 2.27.0 では、CI のテストだけで確かめました。実機では試していません。

### 0.2.0 で試したこと

0.1.1 は公開していません。0.1.0 のあとの変更は、まとめて 0.2.0 で公開します。

- **NIP-44 の暗号化と復号**：2026-12-25 に、デモの「テストの文を暗号化する」を、本物の拡張機能、署名アプリ、Nosskey で試し、3 つとも問題がなかった。関わる E2E も、同じ日に Chromium で成功した。
- **リモートサイナーのログイン**：保存が終わってから完了にした。0.1.0 では、ログインの直後に再読み込みすると、ログインが残らないことがあった。関わる E2E（QR コードと bunker の URL でのログイン）は、2026-12-25 に `main` で成功した（`keytten` は Chromium と Firefox、`minimal-login-client` は Chromium）。ログインの直後の再読み込みは、実機では試していない。

### 0.3.0 で試したこと

複数アカウントと、アカウントの新規作成を足しました。2026-12-25 に、マージ前の確認用のデモ（https）で試しました。

| 端末 | 問題がなかったこと |
| --- | --- |
| PC | 秘密鍵と拡張機能のアカウントを切り替えて、それぞれ署名と暗号化をすること。そのあと、片方だけログアウトすること |
| Android | アカウントを作り、秘密鍵をコピーし、パスキーで保護して、再読み込みのあとに解除すること |

次のことは、まだ実機で確かめていません。自動テストには入っています。

- iPhone での新規作成。
- 0.2.0 のデモで保存したログインが、一覧に入ること。
- 秘密鍵のアカウント 2 つの行き来。
- 拡張機能で別のアカウントを選んでいるときに、切り替わらずに案内が出ること。

このあとに直した 2 つ（新しい鍵を隠したときの見た目と、鍵を捨てる確認で Escape を続けて押したときの動き）も、実機では試していません。

### 0.3.1 で試すこと

不具合の修正だけの版です。保存の名前と形は変えていないので、0.3.0 までのログインはそのまま使えます。

変えた所のうち、自動テストでは偽物に置き換えているものを、公開の前に試します。

- リモートサイナー：マージ前の確認用のデモ（https）で、PC の画面の QR コードを署名アプリで読み取ってログインし、署名する。
- 0.3.0 までのログインの引き継ぎ：マージの前に、公開のデモでログインしておく。マージのあと、デモが新しくなってから再読み込みし、ログインが戻ることを見る（確認用のデモはアドレスが違うので、引き継がない）。
