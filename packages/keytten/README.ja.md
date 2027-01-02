# keytten

[English](README.md)

自分の Nostr サイトにログイン画面を組み込む、JavaScript ライブラリです。

- ブラウザー拡張機能（NIP-07）、リモートサイナー（NIP-46）、Nosskey、秘密鍵（nsec）でのログインに、短いコードで対応できます。
- どの方法でログインしても、同じ書き方で署名できます。
- 秘密鍵の保護、アカウントの切り替えと新規作成の画面も付いています。

ログイン処理は [`keytten-core`](../keytten-core/README.ja.md) が受け持ち、このパッケージは画面と組み立てを担当します。自分で画面を作るときは `keytten-core` だけを使えます。

Svelte で書いていますが、npm で配る形では使う側に Svelte は要りません。

初期バージョン（0.x）のため、マイナーバージョンが上がるときに API が変わることがあります。使う前に[確かめていないこと](#確かめていないこと)も確認してください。

バージョンごとの変更は[変更履歴](../keytten/CHANGELOG.ja.md)にあります。セキュリティの問題を見つけたら、[非公開で知らせてください](../../SECURITY.md#セキュリティの問題の知らせ方)。

## 使い方

```
npm install keytten
```

```ts
import { createKeytten } from "keytten";

const keytten = createKeytten({ appName: "My Client" });

// 前回のログインを戻す。画面は出さない
await keytten.restore();

keytten.session.subscribe((session) => {
  // session.isAuthenticated と session.pubkey で表示を変える
});

loginButton.onclick = async () => {
  const result = await keytten.open();
  if (result.ok) console.log(result.pubkey);
};

const event = await keytten.signEvent({ kind: 1, content: "hello", tags: [], created_at: Math.floor(Date.now() / 1000) });
```

ページごとに 1 つ、ブラウザーで作ります。サーバー側の描画では呼べません（import するだけなら動きます）。

### `<script>` 1 本で使う

バンドラーを使わないページでは、npm のパッケージに入っている `keytten.min.js` を読み込みます。オプションは `data-*` 属性で渡し、作成したインスタンスは `window.keytten` に入ります。前回のログインは自動で戻ります。

```html
<script src="https://cdn.jsdelivr.net/npm/keytten@0.6.0/keytten.min.js"
  data-app-name="My Client" data-methods="nip07,nip46"></script>
<script>
  loginButton.onclick = () => window.keytten.open();
</script>
```

秘密鍵を扱うスクリプトのため、バージョンはいつも最後の桁まで指定してください。npm のパッケージからファイルを取り出して自分のサーバーに置いても構いません。

- 属性の名前は下の[オプション](#オプション)を `data-app-name`、`data-storage-prefix`、`data-window-nostr` のようにケバブケースへ書き換えたものです。`getProfile`、`onAccountCreated`、`logger` は渡せません。
- `methods`、`permissions`、`signerRelays`、`profileRelays` はカンマか空白で区切ります。`data-profile-relays="false"` にすると[名前と画像](#名前と画像を出す)をリレーに聞かなくなります。
- `data-publish-new-account` はリレーの一覧、`"true"`（属性だけでも同じ）、`"false"` を受け付けます（[説明](#新しいアカウントの公開)）。`profileRelays` と `publishNewAccount` のリレーは `wss://`（この端末のリレーなら `ws://`）で始めてください。ほかの書き方はエラーになります。
- `windowNostr` と `allowPlainStorage` は属性だけか `"true"` で有効、`"false"` で無効です。ほかの値ではエラーになり、keytten は動きません。
- `accountButton` は属性だけか `"true"`、`"false"`、または `data-account-button="top-left"` のように場所を指定します。`target` と `showName` は `data-account-button-target="#account"` と `data-account-button-show-name` で渡し、どちらかを書けば `data-account-button` を省けます（[隅にボタンを出す](#隅にボタンを出す)・[ボタンを好きな場所に置く](#ボタンを好きな場所に置く)）。
- アカウントを 1 つだけにするには `data-multiple-accounts="false"` と書きます。ほかに書けるのは `"true"` だけで、省いたときと同じです。
- `data-app-name` を省くとページのタイトルを使います。
- `window.keytten` や `window.nostr` を使うスクリプトより前に置き、`async` と `type="module"` は付けません。
- すべての方式が 1 つのファイルに入るため、gzip で約 120 KB あります。バンドラーがあるなら、`import` のほうが画面や方式ごとの部品を使うときに読むため最初の読み込みが軽くなります。

## メソッド

| メソッド | 動き |
| --- | --- |
| `restore()` | 前回のログインを戻す。2 回目からは最初の結果を返す。`{ status: "locked" }` は保存した鍵の解除待ちで、`open()` で解除画面が出る |
| `open()` | ログインか解除の画面を出して結果を返す。閉じられると `{ ok: false, error: "cancelled" }`。開いている間に呼ぶと同じ Promise を返す |
| `open({ startWith: "createAccount" })` | アカウントを新しく作る画面から始める（[アカウントの新規作成](#アカウントの新規作成)） |
| `openAccount()` | アカウント画面を出す（今のアカウントの確認、ログアウト、[ほかのアカウント](#複数のアカウント)への切り替えと追加）。未ログイン時とロック中は `open()` と同じ画面を出す。閉じると終わる |
| `accounts` | この端末のアカウント一覧（`value` と `subscribe`）。詳しくは[複数のアカウント](#複数のアカウント) |
| `switchAccount(pubkey)` | 一覧のアカウントに切り替え、`open()` と同じ形の結果を返す。鍵がロック中なら解除画面を出す |
| `removeAccount(pubkey)` | 一覧のアカウントを 1 つだけログアウトし、保存した鍵も消す。確認はしない |
| `close()` | 画面を閉じ、進行中のログインもやめる |
| `getPublicKey()`、`signEvent(event)` | 前回のログインが戻るのを待ってから答える。未ログインなら `not_logged_in` で失敗する。[見るだけのログイン](#見るだけのログインnpub)では `signEvent` が `read_only` で失敗する |
| `signEvent(event, { signal })` | `AbortSignal` で署名を途中でやめられる。やめると `AbortError` で失敗し、ページに出ている Nosskey とリモートサイナーの承認画面も閉じる。拡張機能や署名アプリが自分で出した画面は閉じない |
| `nip44.encrypt(pubkey, text)`、`nip44.decrypt(pubkey, payload)` | NIP-44 で暗号化・復号する（[暗号化と復号](#暗号化と復号)） |
| `logout()` | 今のアカウントをログアウトし、この端末に保存した鍵も消す。ほかのアカウントには自動で切り替わらない |
| `setLocale(locale)`、`setTheme(theme)` | 画面の言語（`"ja"`、`"en"`）と明るさ（`"auto"`、`"light"`、`"dark"`）をあとから変える。開いている画面とアカウントボタンもすぐ変わり、入力中のものは残る |
| `destroy()` | 画面を閉じ、使うのをやめる。保存したログインは残る |
| `session` | 今のログイン状態（`value` と `subscribe`）。中身は `{ isAuthenticated, pubkey, method, canSign }`。未ログインなら `pubkey` は空、`method` は `null` |
| `core` | `keytten-core` のセッション管理 |

ログイン中の表示と、`open()` や `openAccount()` を呼ぶボタンは使う側が作ります。アカウント画面を開くボタンは keytten に出させることもできます。

### 失敗の見分け方

`getPublicKey()`、`signEvent()`、`nip44`、`window.nostr` の失敗は `KeyttenError` で、理由は `code` で分かります。

```ts
import { KeyttenError } from "keytten";

try {
  await keytten.signEvent(event);
} catch (error) {
  if (error instanceof KeyttenError && error.code === "identity_mismatch") {
    // 拡張機能か Nosskey で別のアカウントが選ばれている
  }
}
```

| `code` | 意味 |
| --- | --- |
| `not_logged_in` | ログインしていないか、途中でログアウトした |
| `session_changed` | 途中でログインし直したか、アカウントを切り替えた |
| `read_only` | [見るだけのログイン](#見るだけのログインnpub)のため、署名も暗号化もできない |
| `identity_mismatch` | 拡張機能、署名アプリ、Nosskey が別のアカウントで答えた |
| `signer_unavailable` | 拡張機能か署名アプリを使えない |
| `invalid_event`、`invalid_result` | 渡したイベントか、返ってきたものの形が正しくない |
| `nip44_…` | [暗号化と復号](#暗号化と復号)を参照 |
| `destroyed` | `destroy()` のあとに呼んだ。`open()`、`openAccount()`、`switchAccount()` もこれで失敗する |

- リモートサイナーと Nosskey のほかの失敗は、ログイン結果の `error` と同じ `code` です（`timeout`、`declined` など）。
- 拡張機能や署名アプリ自身のエラーはそのまま届きます（`KeyttenError` ではありません）。
- `<script>` タグで使うときは、`instanceof` の代わりに `error.name === "KeyttenError"` で確かめます。

### 複数のアカウント

ログインしたアカウントはログアウトするまで端末に残ります。アカウント画面で切り替え、追加、1 つずつのログアウトができ、ログアウト中はログイン画面に一覧が出ます。使う側の準備は要りません。

自分のページに一覧を出すときは次のように書きます。

```ts
keytten.accounts.subscribe((accounts) => {
  // accounts は { pubkey, method, current, kept } の配列
});

const result = await keytten.switchAccount(pubkey);
if (!result.ok && result.error === "identity_mismatch") {
  // 拡張機能か Nosskey で別のアカウントが選ばれている
}
```

- 切り替えが終わるまで今のアカウントのままです。途中でやめても変わりません。
- パスワードかパスキーで保護した鍵は切り替えるたびに解除が要ります。使っていないアカウントの鍵を解除したまま保持しないためです。
- 拡張機能と Nosskey はそちらで選ばれているアカウントでしか使えません。違うときは切り替わらず、画面で選び直すよう案内します。
- 保存しない秘密鍵のアカウント（`kept: false`）は切り替えるとログアウトになります。アカウント画面で先に知らせます。
- 今のアカウントはタブごとです。別のタブで切り替えても変わりません。別のタブでログアウトしたアカウントや別の方式でログインし直したアカウントは、このタブではログアウトになります。
- 0.2.0 までに保存したログインはそのまま一覧に入ります。
- アカウントを 1 つだけにするには `multipleAccounts: false` を渡します。使い始めたあとで `false` に変えると、ほかのアカウントの鍵は消えずに端末に残り、画面に出なくなります。変える前に `removeAccount()` で消してください。

### アカウントの新規作成

`methods` に `"nsec"` があるとき、ログイン画面の下に「アカウントを新しく作る」が出ます。新しい秘密鍵を作って控えを取ってもらってから、保存方法を選んでログインします。

- 秘密鍵は表示ボタンを押すまで伏せてあり、コピーもできます。コピーした鍵はクリップボードの履歴に残ることがあります。
- 保存方法を選んでログインするまで鍵はどこにも保存しません。その前に画面を閉じようとすると鍵が消えることを確認します。「戻る」では鍵を一度でも表示かコピーしたときだけ確認します。`close()`、`switchAccount()`、`destroy()` で閉じたときは確認しません。
- ログイン後に名前（省略可）を聞き、本人が「公開する」を押したときだけ名前とリレー一覧を公開します（[新しいアカウントの公開](#新しいアカウントの公開)）。

はじめての人が多いサイトでは、この画面から直接始められます。画面の「戻る」でログイン画面に移れます。

```ts
startButton.onclick = () => keytten.open({ startWith: "createAccount" });
```

次のときは `open()` と同じ画面から始めます。

- 保存した鍵が解除を待っている
- `multipleAccounts: false` で、作ると消える鍵がこの端末に保存されている
- `methods` に `"nsec"` がない

#### 新しいアカウントの公開

作ったばかりのアカウントは名前も投稿を探す先のリレーも公開されていないため、名前（kind 0）とリレー一覧（kind 10002、NIP-65）を公開するか画面で聞きます。公開すると完全には消せないことも事前に表示します。

- **公開するのはこの画面で新しく作ったアカウントだけです。** 前からある鍵でのログイン（秘密鍵、拡張機能、署名アプリ、Nosskey、npub）や解除、切り替えでは上書きになるため公開しません。
- 名前が空ならリレー一覧だけを公開します。「公開せずに始める」を押すか画面を閉じると何も公開しません。どちらでもログインはできています。
- リレーは次の候補からランダムに 4 つ選びます（日本語のブラウザーでは日本と世界から 2 つずつ）。つながらないか受け取りを断ったリレーは一覧に入れず、別の候補に替えます。
  - 世界: `nos.lol`、`relay.damus.io`、`relay.primal.net`、`nostr.mom`、`offchain.pub`
  - 日本: `yabu.me`、`relay.nostr.wirednet.jp`、`x.kojira.io`
- 名前と一覧は選んだリレーと `profileRelays`（プロフィールを集めているリレー）に送ります。`profileRelays: false` なら選んだリレーだけに送ります（`getProfile` を渡していても同じ）。
- 1 つも受け取られなかったときは画面で知らせ、もう一度試せます。送信途中で画面を閉じても裏で送り続けます。ログアウトするとやめます。

`publishNewAccount` で動作を変えられます。

| 値 | 動き |
| --- | --- |
| `true` | 上のとおり。`onAccountCreated` を渡していなければ既定 |
| `["wss://relay.example.com"]` | 候補の代わりにこのリレーをすべて使う（つながらないもの、断ったものは除く） |
| `false` | 聞かず、何も公開しない。`onAccountCreated` を渡すと既定 |

`<script>` タグでは `data-publish-new-account="false"` か `data-publish-new-account="wss://relay.example.com"` と書きます。

`onAccountCreated` を渡したときに既定でオフになるのは、自前で公開しているサイトで二重に公開したり上書きしたりしないためです。両方使うなら `publishNewAccount: true` も渡し、`onAccountCreated` の中では名前とリレー一覧を公開しないでください。

サイト側で名前を聞いて公開するときは次のように書きます。

```ts
const keytten = createKeytten({
  appName: "My Client",
  onAccountCreated: async (pubkey) => {
    const name = await askName(); // サイトの画面で聞く
    const event = await keytten.signEvent({
      kind: 0,
      content: JSON.stringify({ name }),
      tags: [],
      created_at: Math.floor(Date.now() / 1000),
    });
    await publish(event); // サイトのリレーへ送る
  },
});
```

### 見るだけのログイン（npub）

公開鍵（npub）だけでログインし、そのアカウントとしてサイトを見られます。署名と暗号化はできません。はじめは出ないため、使うなら `methods` に `"npub"` を足します。

```ts
const keytten = createKeytten({
  appName: "My Client",
  methods: ["nip07", "nosskey", "nip46", "nsec", "npub"],
});

keytten.session.subscribe(({ canSign }) => {
  postButton.hidden = !canSign;
});
```

- **本人の確認にはなりません。** だれでもほかの人の npub を入れられます。`isAuthenticated` は `true` になるため、会員だけに見せるものの出し分けなどには使わないでください。
- 見るだけのログインでは、`session` と `accounts` の `method` が `"npub"`、`session` の `canSign` が `false` です。
- `signEvent()` と `nip44` はいつも `read_only` で失敗します。`window.nostr` では `getPublicKey()` は答え、`signEvent()` は `read_only` で失敗します。
- 入力できるのは `npub1…` と `nprofile1…` だけです（`nostr:` が付いていても可）。16 進数の鍵は秘密鍵と見分けられないため断ります。秘密鍵（nsec）を入れるとその場で欄から消して知らせ、保存もログ出力もしません。
- 署名できる方法でこの端末にあるアカウントは見るだけに変えられません（`account_can_sign`）。保存した秘密鍵を消さないためです。`multipleAccounts: false` で別のアカウントの秘密鍵が保存されているときも断ります（`saved_key_exists`）。どちらも先にログアウトすれば使えます。
- 見るだけのアカウントにあとから秘密鍵などでログインすると、そちらに置き換わります。
- 0.3.1 までのバージョンに戻すか古いバージョンのページを別のタブで開いていると、見るだけのアカウントが一覧から消えることがあります。ほかのアカウントと鍵は残ります。

### 暗号化と復号

`nip44` でログイン中のアカウントの鍵を使って NIP-44 の暗号化と復号ができます。`pubkey` は相手の公開鍵（小文字の 16 進数 64 文字。npub は不可）で、自分だけが読むものは自分の公開鍵を渡します。

```ts
const payload = await keytten.nip44.encrypt(otherPubkey, "hello");
const text = await keytten.nip44.decrypt(otherPubkey, payload);
```

| 方式 | 動き |
| --- | --- |
| 秘密鍵 | ページ内で処理する。確認は出ない |
| ブラウザー拡張機能 | 拡張機能が処理する。`nip44` を持たない拡張機能では `nip44_unsupported` で失敗する |
| リモートサイナー | 署名アプリが処理する。先に許可を求めるには `permissions` に `"nip44_encrypt"` と `"nip44_decrypt"` を足す。許可はログイン時に求めるため、すでにログイン中の人には次のログインから効く。それまではそのつど署名アプリが確認するか断る |
| Nosskey | 暗号化も復号も毎回 nosskey.app の確認画面が出る。使われるのは Nosskey でそのとき選ばれているアカウントの鍵で、ログイン中のアカウントと同じかは確かめない |

- 失敗は[エラーの `code`](#失敗の見分け方) で見分けられます。`nip44_invalid_pubkey`（公開鍵の形式が不正）、`nip44_invalid_plaintext`（文が空）、`nip44_invalid_payload`（NIP-44 バージョン 2 の形式ではない）は署名側に頼む前に失敗します。`nip44_invalid_result` は返ってきたものが暗号文や文の形ではないときです。ほかは拡張機能や署名アプリのエラーがそのまま届きます。
- NIP-04（古い DM 方式）には対応していません。

### 隅にボタンを出す

`accountButton: true` にすると、ログイン中とロック中にページの右下へ丸いボタンを出します。押すと `openAccount()` と同じ画面が開きます。サイトに手を入れなくてもログアウトとアカウント切り替えができます。

- 場所は `"bottom-right"`、`"bottom-left"`、`"top-right"`、`"top-left"` から選べます。端からの距離は CSS 変数の `--keytten-button-offset`（既定は `16px`）で変えます。横と縦を分けるときは `--keytten-button-offset-x` と `--keytten-button-offset-y` を使います。端に付けるときも `0` ではなく `0px` と単位を付けてください（単位がないと無効になります）。
- 前回のログインは `restore()` を呼ばなくても自動で戻します。
- ログアウト中は出しません。ログイン画面は使う側が `open()` を呼ぶか、[`window.nostr`](#windownostr-として使う) の呼び出しで開きます。
- ボタンを出すときに画面の部品を先に読み込みます（gzip で約 18 KB）。読み込めなかったときは間を空けて 3 回まで読み直します。一度失敗した `import` を読み直さないブラウザーではページの再読み込みが要ります。

### ボタンを好きな場所に置く

`target` で選んだ要素の中に置けます。サイトのヘッダーなどに空の要素を 1 つ用意してください。

```html
<header>My Client <span id="account"></span></header>
```

```ts
createKeytten({
  appName: "My Client",
  accountButton: { target: "#account", showName: true },
});
```

`<script>` タグなら `data-account-button-target="#account" data-account-button-show-name` を足します。

- `target` は CSS セレクターか要素です。セレクターなら最初に合った要素の最後に置きます。要素があとから作られても画面の切り替えで作り直されても出し直し、存在しない間は出しません。
- `showName: true` で名前を画像の横に出します（名前がなければ短い npub）。長い名前は途中で切ります。隅のボタンでも `{ position: "top-right", showName: true }` のように使えます。
- 形と大きさは CSS 変数で変えます。隅のボタンにも効きます。

```css
#account {
  --keytten-button-size: 32px;  /* 既定は 44px */
  --keytten-button-radius: 6px; /* 角の丸み。0 で四角。書かなければ丸 */
}
```

隅のボタンの変数は `#account` の代わりに `:root` に書きます。`:root` に書いた `--keytten-button-radius` はダイアログ内のアカウント画像にも効きます（`#account` に書くとボタンだけに効きます）。指で押しやすいように、スマートフォンでは 44px くらいを勧めます。

### 名前と画像を出す

アカウント画面とボタンにはプロフィールの名前と画像が出ます（ボタンの名前は `showName` がなければ読み上げ用のみ）。取得中は灰色の形を、見つからないときは短い npub を出します（アカウント画面では npub を常に読めます）。何も設定しなくても、プロフィールを集めている次の公開リレーから取得します。

`wss://directory.yabu.me/`、`wss://purplepag.es/`、`wss://indexer.coracle.social/`、`wss://user.kindpag.es/`、`wss://profiles.nostr1.com/`

**問い合わせたリレーには、ログイン中のアカウントの公開鍵と利用者の IP アドレスが伝わります。** 困るときはリレーを変えるか `false` で止めてください（`false` では npub だけを表示します）。

```ts
createKeytten({
  appName: "My Client",
  profileRelays: ["wss://relay.example.com"], // または false
});
```

- 問い合わせるのはログイン中のアカウントを画面かボタンに出すときだけです。ボタンを使わずアカウント画面も開かなければ問い合わせません。
- 未ログインの人、ロック中のアカウント、一覧にあるだけのアカウントについては問い合わせません。まとめて問い合わせると同じ人のアカウントだとリレーに分かるためです。ログインしたときに見つけた名前と画像を `localStorage` に残して表示し、ログアウトすると消します。
- ただし続けて使ったアカウントは同じ IP アドレスから問い合わせるため、リレーに推測されることはあります。
- 一度見つけると 1 時間は問い合わせ直しません（アカウント画面を開いたときは 1 分）。名前を変えてもすぐには反映されないことがあります。
- 署名を確かめ、一番新しいものを使います。画像は `https:` だけです。画像の配信元にも読み込み時に IP アドレスが伝わります。
- `signerRelays`（リモートサイナー用）とは別の設定です。

サイトがすでにプロフィールを持っているなら `getProfile` を渡せます。渡したときはそれだけを使い、名前と画像をリレーに問い合わせません。本人が[公開した新しいアカウント](#新しいアカウントの公開)は `profileRelays` にも送ります。これも止めるなら `profileRelays: false` を渡してください。

```ts
createKeytten({
  appName: "My Client",
  getProfile: async (pubkey) => {
    const profile = await myProfiles.get(pubkey);
    return profile && { name: profile.display_name || profile.name, picture: profile.picture };
  },
});
```

画面を開くたびに表示するアカウントごとに呼ばれ、ボタンのアカウントが変わったときにも呼ばれます。待機中は灰色の形を出し、8 秒を過ぎたとき、失敗したとき、`null` が返ったときは npub を出します（前に見つけた名前と画像があれば残します）。画面で取得した名前と画像はボタンにも反映されます。プロフィールをまだ取得中なら `null` ではなく、届くまで待つ Promise を返してください。画像は `https:`、`data:image/`、`blob:` だけを使います。

## オプション

| 名前 | 既定 | 内容 |
| --- | --- | --- |
| `appName` | （必須） | リモートサイナーとパスキー管理画面に出す名前 |
| `methods` | `["nip07", "nosskey", "nip46", "nsec"]` | 出す方式と順番。順に拡張機能、Nosskey、リモートサイナー、秘密鍵。[見るだけ](#見るだけのログインnpub)の `"npub"` は書いたときだけ出す |
| `multipleAccounts` | `true` | `false` でアカウントを 1 つだけにする（[複数のアカウント](#複数のアカウント)） |
| `permissions` | なし | リモートサイナーに先に求める許可（例: `["sign_event:1", "nip44_encrypt"]`）。公開鍵の読み取りはいつも求める |
| `signerRelays` | 公開リレー数件 | リモートサイナーと待ち合わせるリレー（`wss://`。開発時は同一端末の `ws://localhost` なども可） |
| `storagePrefix` | `"keytten:"` | 保存キーの接頭辞。同一オリジンに複数置く場合は別にする。**あとで変えると保存したログインが失われる** |
| `windowNostr` | `false` | `window.nostr` としても使えるようにする（[`window.nostr` として使う](#windownostr-として使う)） |
| `locale` | ブラウザーの言語 | `"ja"` か `"en"` |
| `theme` | `"auto"` | `"light"`、`"dark"`、OS に合わせる `"auto"` |
| `colors` | keytten の色 | 背景色とアクセントカラー（[見た目を変える](#見た目を変える)） |
| `allowPlainStorage` | `false` | nsec を暗号化せずに保存する選択肢も出す |
| `accountButton` | `false` | `true` や場所名で[ページの隅](#隅にボタンを出す)に、`{ target }` で[好きな場所](#ボタンを好きな場所に置く)にボタンを出す |
| `profileRelays` | [公開リレー 5 件](#名前と画像を出す) | ログイン中のアカウントの名前と画像を聞くリレー。`false` で聞かない |
| `getProfile` | なし | 名前と画像を返す関数。渡すと `profileRelays` に聞かない（[名前と画像を出す](#名前と画像を出す)） |
| `publishNewAccount` | `true`（`onAccountCreated` を渡すと `false`） | 新規作成アカウントの名前とリレー一覧を本人に聞いてから公開する。リレー配列も渡せる（[新しいアカウントの公開](#新しいアカウントの公開)） |
| `onAccountCreated` | なし | 画面で作ったアカウントのログインが終わり、画面が閉じたときに公開鍵を渡して 1 回呼ぶ（[アカウントの新規作成](#アカウントの新規作成)） |
| `logger` | `console` | ログの出し先 |

## 秘密鍵の扱い

- 保存のしかたは使う人が選びます。最初に選ばれているのは、パスキーが使えるならパスキー、使えなければパスワード（NIP-49）です。
- パスキーかパスワードをなくすと保存した鍵は取り戻せません。
- 鍵はアカウントごとに保存します。同じアカウントに別の方法でログインすると保存した鍵は消えるため、画面で先に確認します（`core` を直接呼んだログインでは確認しません）。`multipleAccounts: false` のときは別のアカウントでログインしたときも消えます。該当するときは方式の一覧で先に知らせます。
- アカウント一覧に入るのは方式と公開鍵だけです。リレーで見つけた名前と画像はその隣に残します。同じオリジンのほかのスクリプトからどの公開鍵でログインしているかが読めます。
- アカウントの画面から、保存のしかたをあとから変えられます（パスワードを変えることもできます）。先に書き出しと同じように今のパスワードかパスキーで確かめます。保存していない鍵は nsec を入れ直すと保存できます。途中で失敗・中止したりページを閉じたりしたときは前の保存が残ります。サイトの `accounts` では `kept` が変わり、`session` は変わりません。
- ログアウトするとそのアカウントの保存した鍵も消えます。アカウント画面とロック解除画面では消す前に確認しますが、`logout()` は確認しません。
- アカウント画面から秘密鍵を書き出せます。パスワードで暗号化した形（ncryptsec、NIP-49）か元の nsec を選び、先に保存方法に合わせて今のパスワードかパスキーで確かめます（暗号化せず保存した鍵は確認なし）。保存していない鍵は書き出せず、ボタンも出ません。書き出したものは「表示」を押すまで伏せてあります。サイトのコードから書き出す方法や、書き出したことの通知はありません。
- ncryptsec とそのパスワードでもログインできます。はじめに選ばれているのは ncryptsec をそのまま保存する方法で、暗号化しない保存は選べません。開く計算量が大きすぎるもの（scrypt の `LOG_N` が 18 を超えるもの）は断ります。
- nsec でログインしている間は鍵がページのメモリにあります。同じページで動くほかのスクリプトから守るものではありません。

## リモートサイナーと Nosskey

- リモートサイナーは QR コードか、同じ端末の署名アプリを開くリンクでつなぎます。`bunker://` の URL も使えます。接続後の秘密はこのブラウザーだけにある鍵で暗号化して保存しますが、`http` サイトや IndexedDB が使えないときなどは暗号化せずに保存します。
- 同じスマートフォンの署名アプリを開いている間、ページの接続は切れます。keytten はページに戻ったときにつなぎ直し、リレーが残していれば承認を受け取ります。残っていなければもう一度承認してもらいます。ログインなら同じリンクをもう一度使え、署名なら戻ってから 2 分以内に失敗するのでページ側から再試行できます。
- 署名アプリが Web ページでの承認を求めたとき（`auth_url`）、そのページのドメインと開くボタンを出します。勝手には開きません。利用者がそのページで許可するとログイン、署名、暗号化がそのまま続きます。5 分たつか利用者がやめると失敗します。開くのは `https:` のページだけです。
- 再読み込み後に保存したログインを裏で確かめているときは、この承認ページを出しません。確かめられないと署名に失敗するため、もう一度ログインしてもらいます。
- リモートサイナーのアカウントをログアウトすると保存した接続を消してから署名アプリにも知らせます。届かないこともあるため、署名アプリの一覧に接続が残ることがあります。
- Chrome（147 以降）は「このデバイス上の他のアプリやサービスへのアクセスを要求しています」と確認することがあります。署名アプリか `bunker://` の URL が端末内のリレー（`ws://127.0.0.1:4869` など）を指定し、keytten がそこへつなぐときに出ます。keytten がほかのアプリを探すことはありません。ブロックしても署名アプリが指定したほかのリレーにつながればログインと署名は使えます。端末内のリレーしか指定されていなければブロックや 5 秒以上の応答待ちで失敗することがあり、許可後にもう一度ログインすれば使えます。
- Nosskey はログイン、署名、暗号化、復号のたびに nosskey.app の確認画面を出します。画面は keytten がページに置くため、使う側の準備は要りません。
- Nosskey はパスキー対応のブラウザーと https が必要です。使えないときは方式の一覧に理由を出します。`http://localhost` ではログインできても署名はできません（ブラウザーが iframe 内のパスキーを止めるため）。

## `window.nostr` として使う

`windowNostr: true` にすると、拡張機能（NIP-07）を前提に書いたコードがそのまま keytten のログインを使えます。

```ts
createKeytten({ appName: "My Client", windowNostr: true });

const pubkey = await window.nostr.getPublicKey(); // ログインしていなければ画面を出す
```

- 使えるのは `getPublicKey()` と `signEvent()` だけです。`nip04` と `nip44` は付けないので、あるかどうかで機能を分けられます。暗号化は [`keytten.nip44`](#暗号化と復号) を使ってください。`window.nostr` に付けると、秘密鍵ログイン中にページのどのスクリプトも確認なしで DM などを読めてしまうためです。
- ログインしていないときに呼ばれると画面を出します。閉じられると `not_logged_in` で失敗します。同時に何度呼ばれても画面は 1 つです。ページを開いてすぐ呼ぶコードがあるとすぐ画面が出ます。
- 本物の拡張機能は別に退避して「ブラウザー拡張機能」のログインで使います。あとから入る拡張機能も見つけますが、`window.nostr` を定義し直す拡張機能からは奪い返しません（そのときは拡張機能が直接答えます）。すでに `window.nostr` があると入らない作りの拡張機能は見つけられません。
- **アカウントが変わっても `window.nostr` を使うコードには伝わりません**（NIP-07 に通知がないため）。前の公開鍵を持ったまま新しいアカウントで署名することがあります。`session.subscribe` で変化を受け取って表示を直すか、ページを読み込み直してください。読み込み直すなら次のように書けます。書きかけの内容は消え、パスワードやパスキーで保護した鍵は再解除が必要になり、保存しない秘密鍵のログインは終わります。

  ```js
  let last = "";
  keytten.session.subscribe(({ pubkey }) => {
    if (last && last !== pubkey) location.reload();
    last = pubkey;
  });
  ```
- **秘密鍵でログインしている間は、同じページのどのスクリプトも確認なしで署名を頼めます。** 信頼できないスクリプトを読み込むページでは使わないでください。

## 見た目を変える

背景色とアクセントカラー（ボタンとリンク）を渡すだけで、文字、枠線、ボタンの文字などがその 2 色の上で読める色に決まります。

```ts
createKeytten({
  appName: "My Client",
  colors: {
    background: "#fff8f0",
    accent: "#7a3fb5",
    dark: { background: "#1d1a24", accent: "#b48ae0" },
  },
});
```

- 色は `#rgb` か `#rrggbb` で書きます。片方だけでも使えます。
- `dark` は暗い表示のときの色です。書かなかった色は明るい表示と同じものを使います。
- 渡した 2 色はそのまま使います。アクセントカラーが背景の上で読みにくいときはリンクの文字だけを読める色に寄せ、ボタンが背景にまぎれるときは枠を付けます。
- `<script>` で入れるときは `data-colors-background`、`data-colors-accent`、`data-colors-dark-background`、`data-colors-dark-accent` に書きます。

### CSS 変数

ページの CSS は画面に届きません（Shadow DOM の中にあるため）。次の CSS 変数だけが届き、`colors` より優先されます。

```css
:root {
  --keytten-accent: #7a3fb5;
  --keytten-on-accent: #fff;
  --keytten-radius: 12px;
}
```

色と形に使えるのは `--keytten-accent`（ボタン）、`-on-accent`（ボタンの文字）、`-accent-text`（文字リンクと枠の強調）、`-surface`、`-surface-raised`、`-text`、`-text-soft`、`-line`、`-danger`、`-radius`、`-font` です。アカウントボタンには `--keytten-button-size`、`-button-radius` と、隅からの距離の `-button-offset`、`-button-offset-x`、`-button-offset-y` があります。色は明るい表示と暗い表示の両方に効くので、分けたいときはページ側で切り替えます。CSS 変数で変えた色からほかの色を決めることはしません。

### CSP

CSP を使うページでは次の指定が必要です。

- `style-src` に `'unsafe-inline'`（画面のスタイルを `<style>` で入れるため）
- リモートサイナーを使うなら `connect-src` に `wss:`（リレーは署名アプリ側が決めることもあるため）
- 名前をリレーから取るなら `connect-src` にそのリレー（上の `wss:` があれば足ります）。なければ npub を出します
- 新しいアカウントの公開を使うなら `connect-src` に候補リレーと `profileRelays` のリレー（`wss:` があれば足ります）。なければ公開できなかったと表示します
- 画像も出すなら `img-src` に `https:`（リレーから取る画像の配信元は人によって違うため）。`getProfile` で渡すならその配信元だけで足ります
- Nosskey を使うなら `frame-src` に `https://nosskey.app`
- `keytten.min.js` を jsDelivr から読むなら `script-src` に `https://cdn.jsdelivr.net`

## インストールで気をつけること

`keytten` のほかに `keytten-core` もサイトの依存に直接書くと、サイトの `nostr-tools` が 2.25.2 より古い場合に npm が止まります。`keytten` だけを入れるか `nostr-tools` を上げてください。`keytten` だけなら npm が自分用のバージョンを別に入れます（そのぶんバンドルは大きくなります）。

## 確かめていないこと

- iPhone の署名アプリ。
- Web ページでの承認（`auth_url`）を求める本物の署名アプリ。
- iPhone でのアカウントの新規作成。
- スマートフォンでの秘密鍵の書き出しと ncryptsec でのログイン。
- 秘密鍵の保存のしかたをあとから変えること（実機）。
- `getProfile` を渡さずに本物のリレーから名前と画像を取ること。
- iPhone で入力中にキーボードで欄が隠れないか。
- Bitwarden 以外のパスワードマネージャーの自動入力（Shadow DOM 内の入力欄に対応していないものがあります）。

拡張機能、署名アプリ、Nosskey、パスキーで保護した鍵は 2026年12月に PC、Android、iPhone の実機で試しました。暗号化と復号も本物の拡張機能、署名アプリ、Nosskey で試しています（[実機で確認した記録](../../docs/PACKAGE_RELEASE.md#実機で確認した記録)）。自動テストでは拡張機能、署名アプリ、nosskey.app を偽物に置き換えています。

## 開発

```
npm run dev:keytten-demo
```

`http://localhost:5181/` で [デモ](../../examples/keytten-demo/) が開きます。画面で選んだ設定はアドレスに入り、`?theme=dark&single` のように直接書いても試せます。`?name=…&picture=…` と `?relay=wss://…` はアドレスからだけ指定できます。テストは `packages/keytten/test/` と `src/test/e2e/keytten.spec.ts` です。

公開用のファイルは `npm run build:keytten` が `packages/keytten/dist/` に作ります。npm への公開手順は [パッケージを npm に公開する手順](../../docs/PACKAGE_RELEASE.md) にあります。
