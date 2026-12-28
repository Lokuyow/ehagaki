# keytten

[English](README.md)

Nostr クライアントに組み込むログイン画面です。ログインの処理は [`keytten-core`](../keytten-core/README.ja.md) が受け持ち、このパッケージは画面と組み立てを足します。自分で画面を作るときは `keytten-core` だけを使えます。

Svelte で書いていますが、npm で配る形では、使う側に Svelte は要りません。

まだ初期の版（0.x）で、マイナーの版が上がるときに API が変わることがあります。使う前に[確かめていないこと](#確かめていないこと)も見てください。

版ごとの変更は[変更履歴](../keytten/CHANGELOG.ja.md)にあります。セキュリティの問題を見つけたら、[非公開で知らせてください](../../SECURITY.md#セキュリティの問題の知らせ方)。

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

バンドラーを使わないページでは、npm のパッケージに入っている `keytten.min.js` を読み込みます。オプションは `data-*` 属性で渡し、できたものは `window.keytten` に入ります。前回のログインは自動で戻します。

```html
<script src="https://cdn.jsdelivr.net/npm/keytten@0.5.1/keytten.min.js"
  data-app-name="My Client" data-methods="nip07,nip46"></script>
<script>
  loginButton.onclick = () => window.keytten.open();
</script>
```

秘密鍵を扱うスクリプトなので、版はいつも最後の桁まで書きます。npm のパッケージからファイルを取り出し、自分のサーバーに置いてもかまいません。

`data-account-button` を足すと、ログイン中に[隅のボタン](#隅にボタンを出す)も出ます。`data-account-button-target="#account"` なら、[ページの好きな場所](#ボタンを好きな場所に置く)に出ます。

- 属性の名前は、下のオプションを `data-app-name`、`data-storage-prefix`、`data-window-nostr` のように書き換えたものです。関数の `getProfile` と `onAccountCreated`、それに `logger` は渡せません。
- `methods`、`permissions`、`relays`、`profileRelays` は、カンマか空白で区切ります。`data-profile-relays="false"` で、[名前と画像](#名前と画像を出す)をリレーに聞かなくなります。`data-publish-new-account` は、リレーの一覧か、`"true"`（属性だけでも同じ）、`"false"` です（[説明](#新しいアカウントの公開)）。この 2 つのリレーは、`wss://` から（この端末のリレーなら `ws://` から）書きます。ほかの書き方はエラーになります。`windowNostr` と `allowPlainStorage` は、属性だけか `"true"` で有効、`"false"` で無効です。ほかの値は間違いとしてエラーになり、keytten は動きません。`accountButton` は、属性だけか `"true"`、`"false"`、または `data-account-button="top-left"` のように場所を書きます。`accountButton` の `target` と `showName` は、`data-account-button-target="#account"` と `data-account-button-show-name` で渡します。どちらかを書けば、`data-account-button` は省けます。
- アカウントを 1 つだけにするには `data-multiple-accounts="false"` と書きます。ほかに書けるのは `"true"` だけで、書かないときと同じです。
- `data-app-name` を省くと、ページのタイトルを使います。
- `window.keytten` や `window.nostr` を使うスクリプトより前に置きます。`async` と `type="module"` は付けません。
- すべての方式が 1 つのファイルに入るので、gzip で約 120 KB あります。バンドラーがあるなら、`import` のほうが最初の読み込みは軽くなります（画面や方式ごとの部品を、使うときに読むため）。

| メソッド | 動き |
| --- | --- |
| `restore()` | 前回のログインを戻す。2 回目からは最初の結果を返す。`{ status: "locked" }` は、保存した鍵の解除を待っている状態で、`open()` で解除の画面が出る |
| `open()` | ログインか解除の画面を出し、結果を返す。閉じられたら `{ ok: false, error: "cancelled" }`。開いている間に呼ぶと、同じ Promise を返す |
| `openAccount()` | アカウントの画面を出す。今のアカウントの確認、ログアウト、[ほかのアカウント](#複数のアカウント)への切り替えと追加ができる。ログインしていないときとロック中は、`open()` と同じ画面を出す。画面が閉じたら終わる |
| `accounts` | この端末のアカウントの一覧（`value` と `subscribe`）。0.3.0 から（[下の説明](#複数のアカウント)） |
| `switchAccount(pubkey)` | 一覧のアカウントに切り替え、`open()` と同じ形の結果を返す。鍵がロック中なら、解除の画面を出す。0.3.0 から |
| `removeAccount(pubkey)` | 一覧のアカウントを 1 つだけログアウトし、保存した鍵も消す。確認はしない。0.3.0 から |
| `close()` | 画面を閉じる。進行中のログインもやめる |
| `getPublicKey()`、`signEvent(event)` | 前回のログインが戻るのを待ってから答える。ログインしていなければ `not_logged_in` で失敗する。[見るだけのログイン](#見るだけのログインnpub)では、`signEvent` が `read_only` で失敗する |
| `nip44.encrypt(pubkey, text)`、`nip44.decrypt(pubkey, payload)` | NIP-44 で暗号化、復号する（[下の説明](#暗号化と復号)） |
| `logout()` | 今のアカウントをログアウトし、この端末に保存した鍵も消す。ほかのアカウントには自動で切り替わらない |
| `destroy()` | 画面を閉じ、使うのをやめる。保存したログインは残る |
| `session`、`core` | 今のセッションと、`keytten-core` のセッション管理 |

ログイン中の表示と、`open()` や `openAccount()` を呼ぶボタンは、使う側が作ります。アカウントの画面を開くボタンは、keytten に出させることもできます。

### 複数のアカウント

0.3.0 からは、ログインしたアカウントが、ログアウトするまで端末に残ります。アカウントの画面で切り替え、追加、1 つずつのログアウトができ、ログアウト中はログインの画面に一覧が出ます。使う側の準備は要りません。

自分のページに一覧を出すときは、次のように書けます。

```ts
keytten.accounts.subscribe((accounts) => {
  // accounts は { pubkey, method, current, kept } の配列
});

const result = await keytten.switchAccount(pubkey);
if (!result.ok && result.error === "identity_mismatch") {
  // 拡張機能か Nosskey で、別のアカウントが選ばれている
}
```

- 切り替えが終わるまで、今のアカウントのままです。途中でやめても変わりません。
- パスワードかパスキーで守った鍵は、切り替えるたびに解除が要ります。使っていないアカウントの鍵を、解除したまま持っておかないためです。
- 拡張機能と Nosskey は、そちらで選ばれているアカウントでしか使えません。違うときは切り替わらず、画面で選び直すよう案内します。
- 保存しない秘密鍵のアカウント（`kept: false`）は、切り替えるとログアウトになります。アカウントの画面で先に知らせます。
- 今のアカウントはタブごとです。別のタブで切り替えても変わりません。別のタブでログアウトしたアカウントや、別の方式でログインし直したアカウントは、このタブではログアウトになります。
- 0.2.0 までの版で保存したログインは、そのまま一覧に入ります。
- 前と同じ、アカウント 1 つの動きにするには `multipleAccounts: false` を渡します。使い始めたあとで `false` に変えると、ほかのアカウントの鍵は消えずに端末に残り、画面には出なくなります。変える前に `removeAccount()` で消してください。

### アカウントの新規作成

0.3.0 からは、ログインの画面の下に「アカウントを新しく作る」が出ます（`methods` に `"nsec"` があるとき）。新しい秘密鍵を作り、控えを取ってもらってから、保存の方法を選んでログインします。

- 秘密鍵は、表示のボタンを押すまで伏せてあり、コピーもできます。コピーした鍵は、クリップボードの履歴に残ることがあります。
- 保存の方法を選んでログインするまで、鍵はどこにも保存しません。その前に画面を閉じようとすると、鍵が消えることを確認します。`close()`、`switchAccount()`、`destroy()` で閉じたときは確認しません。
- 0.4.0 からは、ログインのあとに名前（省ける）を聞き、本人が「公開する」を押したときだけ、名前とリレーの一覧を公開します（[下の説明](#新しいアカウントの公開)）。

#### 新しいアカウントの公開

作ったばかりのアカウントは、名前も、投稿を探す先のリレーも、どこにも出ていません。そこで、名前（kind 0）とリレーの一覧（kind 10002、NIP-65）を公開するか、画面で聞きます。公開すると完全には消せないことも、公開の前に書いてあります。

- **公開するのは、この画面で新しく作ったアカウントだけです。** 前からある鍵でのログイン（秘密鍵、拡張機能、署名アプリ、Nosskey、npub）や、解除、切り替えでは、公開しません。上書きになるためです。
- 名前が空なら、リレーの一覧だけを公開します。「公開せずに始める」を押すか、画面を閉じると、何も公開しません。どちらでもログインはできています。
- リレーは、下の候補からでたらめに 4 つ選びます。日本語のブラウザーでは、日本と世界から 2 つずつです。つながらないか、受け取りを断ったリレーは一覧に入れず、別の候補に替えます。
  - 世界：`nos.lol`、`relay.damus.io`、`relay.primal.net`、`nostr.mom`、`offchain.pub`
  - 日本：`yabu.me`、`relay.nostr.wirednet.jp`、`x.kojira.io`
- 名前と一覧は、選んだリレーと、`profileRelays` のリレー（プロフィールを集めているところ）に送ります。`profileRelays: false` なら、選んだリレーだけに送ります。`getProfile` を渡していても同じです。
- 1 つも受け取られなかったときは、画面で知らせ、もう一度試せます。送っている途中で画面を閉じても、続きは裏で送ります。ログアウトするとやめます。

`publishNewAccount` で変えられます。

| 値 | 動き |
| --- | --- |
| `true` | 上のとおり。`onAccountCreated` を渡していなければ、書かなくてもこれになる |
| `["wss://relay.example.com"]` | 候補の代わりに、このリレーをすべて使う（つながらないもの、断ったものは除く） |
| `false` | 聞かず、何も公開しない。`onAccountCreated` を渡すと、書かなくてもこれになる |

`<script>` タグでは `data-publish-new-account="false"` か、`data-publish-new-account="wss://relay.example.com"` です。

`onAccountCreated` を渡すとはじめは公開しないのは、0.3.0 からの作り方で自分で公開しているサイトで、2 回公開したり、上書きしたりしないためです。両方使うなら `publishNewAccount: true` も渡し、`onAccountCreated` の中では名前とリレーの一覧を公開しないでください。

サイトの側で名前を聞いて公開するには、次のように書きます。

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

0.4.0 から使えます。公開鍵（npub）だけでログインし、そのアカウントとしてサイトを見られます。署名と暗号化はできません。はじめは出ないので、使うなら `methods` に `"npub"` を足します。

```ts
const keytten = createKeytten({
  appName: "My Client",
  methods: ["nip07", "nosskey", "nip46", "nsec", "npub"],
});

keytten.session.subscribe(({ isAuthenticated, type }) => {
  const canPost = isAuthenticated && type !== "npub";
});
```

- **本人の確認にはなりません。** だれでも、ほかの人の npub を入れられます。`isAuthenticated` は `true` になるので、会員だけに見せるものの出し分けなどには使わないでください。
- 見るだけかどうかは、`session` の `type` と、`accounts` の `method` が `"npub"` かで分かります。
- `signEvent()` と `nip44` は、いつも `read_only` で失敗します。`window.nostr` では、`getPublicKey()` は答え、`signEvent()` は `read_only` で失敗します。
- 入れられるのは `npub1…` と `nprofile1…` だけです（`nostr:` が付いていてもよい）。16 進数の鍵は、秘密鍵と見分けられないので断ります。秘密鍵（nsec）を入れると、その場で欄から消し、違うことを知らせます。保存もログへの出力もしません。
- 署名できる方法でこの端末にあるアカウントは、見るだけに変えられません（`account_can_sign`）。保存した秘密鍵を消さないためです。`multipleAccounts: false` で別のアカウントの秘密鍵が保存されているときも断ります（`saved_key_exists`）。どちらも、先にログアウトすれば使えます。
- 見るだけのアカウントに、あとから秘密鍵などでログインすると、そちらに置き換わります。
- 0.3.1 までの版に戻すか、古い版のページを別のタブで開いていると、見るだけのアカウントは一覧から消えることがあります。ほかのアカウントと鍵はそのまま残ります。

### 暗号化と復号

0.2.0 から使えます。`nip44` で、ログイン中のアカウントの鍵を使って NIP-44 の暗号化と復号ができます。`pubkey` は相手の公開鍵（小文字の 16 進数 64 文字。npub は使えません）で、自分だけが読むものは自分の公開鍵を渡します。

```ts
const payload = await keytten.nip44.encrypt(otherPubkey, "hello");
const text = await keytten.nip44.decrypt(otherPubkey, payload);
```

| 方式 | 動き |
| --- | --- |
| 秘密鍵 | ページの中で処理する。確認は出ない |
| ブラウザー拡張機能 | 拡張機能が処理する。`nip44` を持たない拡張機能では `nip44_unsupported` で失敗する |
| リモートサイナー | 署名アプリが処理する。先に許可を求めるには、`permissions` に `"nip44_encrypt"` と `"nip44_decrypt"` を足す。許可はログインのときに求めるので、すでにログインしている人には、次のログインから効く。それまでは、そのつど署名アプリが確認するか、断る |
| Nosskey | 暗号化も復号も、1 回ごとに nosskey.app の確認画面が出る。使われるのは Nosskey でそのとき選ばれているアカウントの鍵で、ログイン中のアカウントと同じかは確かめない |

- 失敗はエラーの `message` で見分けられます。`nip44_invalid_pubkey`（公開鍵の形が違う）、`nip44_invalid_plaintext`（文が空）、`nip44_invalid_payload`（NIP-44 の版 2 の形ではない）は、署名する側に頼む前に失敗します。`nip44_invalid_result` は、返ってきたものが暗号文や文の形ではないときです。ほかは、拡張機能や署名アプリのエラーがそのまま届きます。
- NIP-04（古い DM の方式）には対応していません。

### 隅にボタンを出す

`accountButton: true` にすると、ログイン中とロック中に、ページの右下へ丸いボタンを出します。押すと `openAccount()` と同じ画面が開きます。サイトに手を入れなくても、ログアウトとアカウントの切り替えができます。

- 場所は `"bottom-right"`、`"bottom-left"`、`"top-right"`、`"top-left"` から選べます。端からの距離は、CSS 変数の `--keytten-button-offset`（既定は `16px`）で変えます。横と縦を分けるときは、`--keytten-button-offset-x` と `--keytten-button-offset-y` を使います（0.4.0 から）。端に付けるときも、`0` ではなく `0px` と単位を付けます（単位がないと、その向きの位置の指定が無効になります）。
- 前回のログインは、`restore()` を呼ばなくても自動で戻します。
- ログアウト中は出しません。ログインの入口は、使う側が `open()` を呼ぶか、[`window.nostr`](#windownostr-として使う) の呼び出しで作ります。
- ボタンを出すときに、画面の部品を先に読み込みます（gzip で約 18 KB）。読み込めなかったときは、間を空けて 3 回まで読み直します。一度失敗した `import` を読み直さないブラウザーでは、ページの読み込み直しが要ります。

### ボタンを好きな場所に置く

0.4.0 からは、`target` で選んだ要素の中に置けます。サイトのヘッダーなどに、空の要素を 1 つ用意してください。

```html
<header>My Client <span id="account"></span></header>
```

```ts
createKeytten({
  appName: "My Client",
  accountButton: { target: "#account", showName: true },
});
```

`<script>` タグなら、`data-account-button-target="#account" data-account-button-show-name` を足します。

- `target` は CSS セレクターか要素です。セレクターなら、最初に合った要素の最後に置きます。その要素があとから作られても、画面の切り替えで作り直されても、出し直します。ない間は出しません。
- `showName: true` で、名前を画像の横に出します（名前がなければ短い npub）。長い名前は途中で切ります。隅のボタンでも、`{ position: "top-right", showName: true }` のように使えます。
- 形と大きさは CSS 変数で変えます。隅のボタンにも効きます。

```css
#account {
  --keytten-button-size: 32px;  /* 既定は 44px */
  --keytten-button-radius: 6px; /* 角の丸み。0 で四角。書かなければ丸 */
}
```

隅のボタンの変数は、`#account` の代わりに `:root` に書きます。指で押しやすいように、スマートフォンでは 44px くらいを勧めます。アカウントの画面の画像も同じ形にするには、[`--keytten-icon-radius`](#見た目を変える) を使います。

### 名前と画像を出す

アカウントの画面とボタンには、プロフィールの名前と画像が出ます（ボタンの名前は、`showName` がなければ読み上げ用だけ）。取りに行っている間は灰色の形を、見つからないときは短い npub を出します（アカウントの画面では、npub はいつも読めます）。0.4.0 からは、何も設定しなくても、プロフィールを集めている次の公開リレーから取ります。0.3.1 までは、下の `getProfile` で渡したときだけです。

`wss://directory.yabu.me/`、`wss://purplepag.es/`、`wss://indexer.coracle.social/`、`wss://user.kindpag.es/`、`wss://profiles.nostr1.com/`

**聞いたリレーには、ログイン中のアカウントの公開鍵と、使う人の IP アドレスが伝わります。** 困るときは、リレーを変えるか、`false` でやめてください。`false` なら npub だけを出します。

```ts
createKeytten({
  appName: "My Client",
  profileRelays: ["wss://relay.example.com"], // または false
});
```

- 聞くのは、ログイン中のアカウントを画面かボタンに出すときだけです。ボタンを使わず、アカウントの画面も開かなければ、聞きません。
- ログインしていない人、ロック中のアカウント、一覧にあるだけのアカウントのことは聞きません。まとめて聞くと、同じ人のアカウントだとリレーに分かってしまうためです。ログインしたときに見つけた名前と画像を、この端末（`localStorage`）に残しておいて出します。ログアウトすると消えます。
- それでも、続けて使ったアカウントは、同じ IP アドレスから聞くことになるので、リレーに推測されることはあります。
- 一度見つけたら、1 時間は聞き直しません（アカウントの画面を開いたときは 1 分）。名前を変えても、すぐには変わらないことがあります。
- 署名を確かめ、一番新しいものを使います。画像は `https:` だけです。画像の配信元にも、画像を読むときに IP アドレスが伝わります。
- `relays`（リモートサイナー用）とは別の設定です。

サイトがもうプロフィールを持っているなら、`getProfile` で渡せます。渡したときはそれだけを使い、keytten はリレーに聞きません。本人が[公開した新しいアカウント](#新しいアカウントの公開)は、`profileRelays` にも送ります。これも止めるなら `profileRelays: false` を渡してください。

```ts
createKeytten({
  appName: "My Client",
  getProfile: async (pubkey) => {
    const profile = await myProfiles.get(pubkey);
    return profile && { name: profile.display_name || profile.name, picture: profile.picture };
  },
});
```

画面を開くたびに、出すアカウントごとに呼びます。ボタンのアカウントが変わったときにも呼びます。待っている間は灰色の形を出し、8 秒を過ぎたとき、失敗したとき、見つからないとき（`null`）は npub を出します。前に見つけた名前と画像があれば、それを出したままにします。画面を開いたときに見つかった名前と画像は、ボタンにも出します。プロフィールをまだ取りに行っている途中なら、`null` ではなく、届くまで待つ Promise を返してください。届きしだいボタンに出ます。画像は `https:`、`data:image/`、`blob:` だけを使います。

## オプション

| 名前 | 既定 | 内容 |
| --- | --- | --- |
| `appName` | （必須） | リモートサイナーとパスキーの管理画面に出す名前 |
| `methods` | `["nip07", "nosskey", "nip46", "nsec"]` | 出す方式と順番。ブラウザー拡張機能、Nosskey、リモートサイナー、秘密鍵。[見るだけ](#見るだけのログインnpub)の `"npub"` は、書いたときだけ出す（0.4.0 から） |
| `multipleAccounts` | `true` | `false` で、アカウントを 1 つだけにする。0.3.0 から（[上の説明](#複数のアカウント)） |
| `permissions` | なし | リモートサイナーに先に求める許可。例：`["sign_event:1", "nip44_encrypt"]`。公開鍵の読み取りはいつも求める。求めなかったことは、そのつど署名アプリが確認する |
| `relays` | 公開リレー数件 | リモートサイナーと待ち合わせるリレー（`wss://`。開発用に、同じ端末の中の `ws://localhost` なども使える） |
| `storagePrefix` | `"keytten:"` | 保存する名前の接頭辞。同じオリジンに複数のクライアントを置くときは、それぞれ別にする。**あとで変えると、保存したログインが失われる** |
| `windowNostr` | `false` | `window.nostr` としても使えるようにする（[下の説明](#windownostr-として使う)） |
| `locale` | ブラウザーの言語 | `"ja"` か `"en"` |
| `theme` | `"auto"` | `"light"`、`"dark"`、OS に合わせる `"auto"` |
| `colors` | keytten の色 | 背景色とアクセントカラー。0.5.0 から（[下の説明](#見た目を変える)） |
| `allowPlainStorage` | `false` | nsec を暗号化せずに保存する選択肢も出す |
| `accountButton` | `false` | アカウントの画面を開くボタンを出す。`true` か場所の名前で[ページの隅](#隅にボタンを出す)に、`{ target }` で[好きな場所](#ボタンを好きな場所に置く)に出す |
| `profileRelays` | [公開リレー 5 件](#名前と画像を出す) | ログイン中のアカウントの名前と画像を聞くリレー。`false` で聞かない。0.4.0 から |
| `getProfile` | なし | アカウントの画面とボタンに出す名前と画像を返す関数。渡すと、名前と画像を `profileRelays` に聞かない（[上の説明](#名前と画像を出す)） |
| `publishNewAccount` | `true`（`onAccountCreated` を渡すと `false`） | 画面で新しく作ったアカウントの名前とリレーの一覧を、本人に聞いてから公開する。リレーの一覧も渡せる。0.4.0 から（[上の説明](#新しいアカウントの公開)） |
| `onAccountCreated` | なし | 画面で作ったアカウントのログインが終わり、画面が閉じたときに、公開鍵を渡して 1 回呼ぶ。0.3.0 から（[上の説明](#アカウントの新規作成)） |
| `logger` | `console` | ログの出し先 |

## 秘密鍵の扱い

- 保存のしかたは使う人が選びます。最初に選ばれているのは、パスキーが使えるならパスキー、使えなければパスワード（NIP-49）です。
- パスキーかパスワードをなくすと、保存した鍵は取り戻せません。
- 0.3.0 からは、鍵をアカウントごとに保存します。同じアカウントに別の方法でログインすると、保存した鍵は消えるので、画面で先に確認します（`core` を直接呼んだログインでは確認しません）。`multipleAccounts: false` のときと 0.2.0 までは、別のアカウントでログインしたときも消えます。該当するときは、方式の一覧で先に知らせます。
- アカウントの一覧に入るのは、方式と公開鍵だけです。リレーで見つけた名前と画像は、その隣に残します。同じオリジンのほかのスクリプトからは、どの公開鍵でログインしているかが読めます。
- 0.5.0 からは、アカウントの画面から、保存のしかたをあとから変えられます（パスワードを変えることもできます）。その前に、書き出しと同じように、今のパスワードかパスキーで確かめます。保存していない鍵は、nsec を入れ直すと保存できます。途中で失敗したとき、やめたとき、ページを閉じたときは、前の保存が残ります。サイトの `accounts` では `kept` が変わり、`session` は変わりません。
- ログアウトすると、そのアカウントの保存した鍵も消えます。アカウントの画面とロック解除の画面では、消す前に確認します。`logout()` は確認しません。
- 0.4.0 からは、アカウントの画面から秘密鍵を書き出せます。パスワードで暗号化した形（ncryptsec、NIP-49）か、元の nsec を選びます。その前に、保存のしかたに合わせて、今のパスワードかパスキーで確かめます。暗号化せずに保存した鍵は、確かめずに書き出せます。保存していない鍵は書き出せず、ボタンも出ません。書き出したものは、「表示」を押すまで伏せてあります。サイトのコードから書き出す方法や、書き出したことの知らせはありません。
- 0.4.0 からは、ncryptsec とそのパスワードでもログインできます。はじめに選ばれているのは、ncryptsec をそのまま保存する方法です。暗号化しない保存は選べません。開くのに要る計算が多すぎるもの（scrypt の `LOG_N` が 18 を超えるもの）は断ります。
- nsec でログインしている間は、鍵がページのメモリにあります。同じページで動くほかのスクリプトから守るものではありません。

## リモートサイナーと Nosskey

- リモートサイナーは、QR コードか、同じ端末の署名アプリを開くリンクでつなぎます。`bunker://` の URL も使えます。つないだあとの秘密は、このブラウザーだけにある鍵で暗号化して保存します。`http` のサイトや、ブラウザーの保存機能（IndexedDB）が使えないときなど、それができないときは、暗号化せずに保存します。
- 同じスマートフォンの署名アプリを開いている間、ページの接続は切れます。keytten はページに戻ったときにつなぎ直し、リレーが残していれば、その間の承認を受け取ります。残っていなければ、もう一度承認してもらいます。ログインなら同じリンクをもう一度使え、署名なら戻ってから 2 分以内に失敗になるので、ページの側からもう一度頼めます。
- 署名アプリが Web ページでの承認を求めたとき（`auth_url`。Web で動く署名アプリなど）は、0.4.0 から、そのページのドメインと、開くボタンを出します。勝手には開きません。利用者がそのページで許可すると、ログイン、署名、暗号化がそのまま続きます。5 分たつか、利用者がやめると失敗します。開くのは `https:` のページだけです。0.3.1 までは開けず、失敗します。
- 再読み込みのあとに、保存したログインを裏で確かめているときは、このページを出しません。確かめられないと署名に失敗するので、もう一度ログインしてもらいます。
- リモートサイナーのアカウントをログアウトすると、保存した接続を消してから、署名アプリにも知らせます。届かないこともあるので、署名アプリの一覧に接続が残ることがあります。
- Chrome（147 以降）は「このデバイス上の他のアプリやサービスへのアクセスを要求しています」と確認することがあります。署名アプリか `bunker://` の URL が、端末の中で動くリレー（`ws://127.0.0.1:4869` など）を指定していて、keytten がそこへつなぐときに出ます。keytten がほかのアプリを探すことはありません。許可すると、そのリレーも使います。ブロックしても、署名アプリが指定したほかのリレーにつながれば、ログインと署名はそのまま使えます。端末の中のリレーしか指定されていなければ、ブロックするとログインに失敗します。答えるのに 5 秒以上かかったときも失敗することがあり、許可したあとでもう一度ログインすれば使えます。
- Nosskey は、ログインのときだけでなく、署名、暗号化、復号のたびに nosskey.app の確認画面を出します。画面は keytten がページに置くので、使う側の準備は要りません。
- Nosskey は、パスキー対応のブラウザーと https が要ります。使えないときは、方式の一覧に理由を出します。`http://localhost` では、ログインできても署名はできません（ブラウザーが iframe の中のパスキーを止めるため）。

## `window.nostr` として使う

`windowNostr: true` にすると、拡張機能（NIP-07）を前提に書いたコードが、そのまま keytten のログインを使えます。

```ts
createKeytten({ appName: "My Client", windowNostr: true });

const pubkey = await window.nostr.getPublicKey(); // ログインしていなければ画面を出す
```

- 使えるのは `getPublicKey()` と `signEvent()` だけです。`nip04` と `nip44` は付けないので、あるかどうかで機能を分けられます。暗号化は [`keytten.nip44`](#暗号化と復号) を使います。`window.nostr` に付けると、秘密鍵でログインしている間、ページのどのスクリプトも確認なしで DM などを読めてしまうためです。
- ログインしていないときに呼ばれると、画面を出します。閉じられたら `not_logged_in` で失敗します。同時に何度呼ばれても、画面は 1 つです。ページを開いてすぐ呼ぶコードがあると、すぐ画面が出ます。
- 本物の拡張機能は別に取っておき、「ブラウザー拡張機能」のログインで使います。あとから入る拡張機能も見つけます。ただし、`window.nostr` を定義し直す拡張機能からは奪い返さないので、そのときは拡張機能が直接答えます。すでに `window.nostr` があると入らない作りの拡張機能は、見つけられません。
- **アカウントが変わっても、`window.nostr` を使うコードには伝わりません**（NIP-07 に通知がないため）。前の公開鍵を持ったまま、新しいアカウントで署名することがあります。`session.subscribe` で変化を受け取り、表示を直すか、ページを読み込み直してください。読み込み直すなら、次のように書けます。書きかけの内容は消え、パスワードやパスキーで守った鍵は、もう一度解除が要ります。保存しない秘密鍵のログインは終わります。

  ```js
  let last = "";
  keytten.session.subscribe(({ pubkey }) => {
    if (last && last !== pubkey) location.reload();
    last = pubkey;
  });
  ```
- **秘密鍵でログインしている間は、同じページのどのスクリプトも、確認なしで署名を頼めます。** 信頼できないスクリプトを読み込むページでは使わないでください。

## 見た目を変える

0.5.0 からは、背景色とアクセントカラー（ボタンとリンク）を渡すだけで、残りの色が決まります。文字、枠線、ボタンの文字などは、その 2 色の上で読める色になります。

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
- `dark` は、暗い表示のときの色です。書かなかった色は、明るい表示と同じものを使います。
- 渡した 2 色は、そのまま使います。アクセントカラーが背景の上で読みにくいときは、リンクの文字だけを読める色に寄せます。ボタンが背景にまぎれるときは、枠を付けます。
- `<script>` で入れるときは、`data-colors-background`、`data-colors-accent`、`data-colors-dark-background`、`data-colors-dark-accent` に書きます。

### CSS 変数

ページの CSS は画面に届きません（Shadow DOM の中にあるため）。次の CSS 変数だけが届きます。`colors` より優先します。

```css
:root {
  --keytten-accent: #7a3fb5;
  --keytten-on-accent: #fff;
  --keytten-radius: 12px;
  --keytten-icon-radius: 8px; /* 0.5.1 から */
}
```

色と形に使えるのは `--keytten-accent`（ボタン）、`-on-accent`（ボタンの文字）、`-accent-text`（文字リンクと枠の強調）、`-surface`、`-surface-raised`、`-text`、`-text-soft`、`-line`、`-danger`、`-radius`、`-font` です。0.5.1 からは、`--keytten-icon-radius` で、アカウントの画面とボタンの画像の角の丸みを変えられます。`0px` で四角、書かなければ丸です。アカウントのボタンには、ほかに `--keytten-button-size`、ボタンだけの角の丸みの `-button-radius` と、隅からの距離の `-button-offset`、`-button-offset-x`、`-button-offset-y` があります。色は明るい表示と暗い表示の両方に効くので、分けたいときはページ側で切り替えます。CSS 変数で変えた色から、ほかの色を決めることはしません。

### CSP

CSP を使うページでは、次の指定が要ります。

- `style-src` に `'unsafe-inline'`（画面のスタイルを `<style>` で入れるため）
- リモートサイナーを使うなら、`connect-src` に `wss:`（リレーは署名アプリの側が決めることもあるため）
- 名前をリレーから取るなら、`connect-src` にそのリレー（上の `wss:` があれば足ります）。なければ npub を出します
- 新しいアカウントの公開を使うなら、`connect-src` に候補のリレーと `profileRelays` のリレー（`wss:` があれば足ります）。なければ、公開できなかったと画面に出ます
- 画像も出すなら、`img-src` に `https:`（リレーから取る画像の配信元は、人によって違うため）。`getProfile` で渡すなら、その画像の配信元だけで足ります
- Nosskey を使うなら、`frame-src` に `https://nosskey.app`
- `keytten.min.js` を jsDelivr から読むなら、`script-src` に `https://cdn.jsdelivr.net`

## インストールで気をつけること

`keytten` のほかに `keytten-core` もサイトの依存に直接書くと、サイトの `nostr-tools` が 2.25.2 より古い場合に、npm が止まります。`keytten` だけを入れるか、`nostr-tools` を上げてください。`keytten` だけなら、npm が自分用の版を別に入れます（そのぶんバンドルは大きくなります）。

## 確かめていないこと

- iPhone の署名アプリ。
- Web ページでの承認（`auth_url`）を求める、本物の署名アプリ。
- iPhone での、アカウントの新規作成。
- スマートフォンでの、秘密鍵の書き出しと ncryptsec でのログイン。
- 秘密鍵の保存のしかたを、あとから変えること（実機で）。
- `getProfile` を渡さずに、本物のリレーから名前と画像を取ること。
- iPhone で、入力中にキーボードで欄が隠れないか。
- Bitwarden のほかのパスワードマネージャーの自動入力。Shadow DOM の中の入力欄に対応していないものがあります。

拡張機能、署名アプリ、Nosskey、パスキーで保護した鍵は、2026年12月に PC、Android、iPhone の実機で試しました。暗号化と復号も、本物の拡張機能、署名アプリ、Nosskey で試しました（[試したこと](../../docs/PACKAGE_RELEASE.md#010-で試したこと)）。自動テストでは、拡張機能、署名アプリ、nosskey.app を偽物に置き換えています。

## 開発

```
npm run dev:keytten-demo
```

`http://localhost:5181/` で [デモ](../../examples/keytten-demo/) が開きます。画面で選んだ設定はアドレスに入り、`?theme=dark&single` のように直接書いても試せます。`?name=…&picture=…` と `?relay=wss://…` は、アドレスからだけ指定できます。テストは `packages/keytten/test/` と `src/test/e2e/keytten.spec.ts` です。

公開用の形は `npm run build:keytten` が `packages/keytten/dist/` に作ります。npm への公開の手順は [パッケージを npm に公開する手順](../../docs/PACKAGE_RELEASE.md) にあります。
