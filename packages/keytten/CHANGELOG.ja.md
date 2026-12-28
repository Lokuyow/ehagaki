# 変更履歴

[English](CHANGELOG.md)

`keytten` と [`keytten-core`](../keytten-core/README.ja.md) の変更のうち、入れているサイトに関係するものを版ごとに書きます。2 つの番号はいつも同じです。`keytten-core` を直接使うコードだけに関係するものは「keytten-core」に分けています。日付は日本時間です。

**上げる前に確かめること**には、サイトの側で直す必要があるかもしれないものを書きます。

## 0.5.1（2026-12-28）

ダイアログの中のアカウントの画像を、アカウントのボタンと同じ形にできるようにしました。0.5.0 までに保存したログインは、そのまま使えます。

### 変更

- `:root` に書いた `--keytten-button-radius` が、アカウントの画面の画像にも効く（これまではいつも丸）。すでに `:root` に書いているサイトでは、ダイアログの中も同じ形になる。書いていなければ丸のままで、ボタンを置く要素に書いたときはボタンだけに効く。

## 0.5.0（2026-12-28）

新しい機能と、不具合の修正です。0.4.0 までに保存したログインは、そのまま使えます。

### 上げる前に確かめること

- **オプションの値：** `theme` に決まった 3 つ以外の値を渡しているか、`getProfile` と一緒に、使えるリレーのない `profileRelays` を渡していると、`createKeytten` が `TypeError` になる（下の「変更」）。

### 追加

- `colors`：背景色とアクセントカラーを渡すと、文字や枠線などの残りの色が、読める色に決まる。暗い表示の色は `dark` で分けられる。`--keytten-*` で指定した色が優先。`<script>` では `data-colors-background`、`data-colors-accent`、`data-colors-dark-background`、`data-colors-dark-accent`。
- アカウントの画面から、秘密鍵の保存のしかた（パスキー、パスワード、保存しない）をあとから変えられる。パスワードも変えられる。先に、今のパスワードかパスキーで確かめる。

### 変更

- `theme` が `auto`、`light`、`dark` のどれでもないときと、`getProfile` を渡していても `profileRelays` に使えるリレーが 1 つもないときは、`TypeError` にする。

### 修正

- 秘密鍵を保存し直す途中で、ブラウザーの保存先の読み書きに失敗しても、鍵が失われないようにした。
- 「アカウントを追加」のすぐあとにログアウトするか、アカウントを切り替えたときに、ログインの画面を出さない。
- `windowNostr` を使うページで、`window.nostr` を読むと例外になるときも動く。
- パスワードの欄は、パスワードマネージャーが入れた `nostr:` で始まる秘密鍵も受け取らない。
- ログインの画面で、新しいパスワードの入力を始めたあとに、保存の仕方の選択がパスキーに変わらない。
- 別のタブで秘密鍵を保存し直すか消したときに、書き出しのボタンの有無も合わせる。
- サイトが `createAuthService(signal)` で頼んだ署名や暗号化を中断したら、リモートサイナーへのその依頼も終わる。あとから承認を求められても画面を出さず、出ている画面は閉じる。

### keytten-core

- `createLoginSession` に `changeSecretKeyStorage` を追加。ログイン中のアカウントの秘密鍵を、別のしかたで保存し直す。
- `loginWithNsec` の `plain` は、保存できたかを読み直して確かめ、できていなければ `storage` で失敗する。
- 保存してある鍵やパスキーの記録を読めないとき、`loginWithNsec` と `loginWithNcryptsec` は、何も変えずに `storage` で失敗する。鍵を保存しない `none` ではログインできる。
- 拡張機能を待っている間に `cancelLogin` を呼ぶと、待つのをすぐにやめる。
- `NostrAuthService` に渡した `signal` を中断すると、リモートサイナーへの依頼も終わる。
- `keytten-core/passkeyUnlockStorage` に `readStoredPasskeyUnlockRecord` を追加。パスキーの記録がないことと、読めなかったことを分けて返す。

## 0.4.0（2026-12-27）

新しい機能と、不具合の修正です。0.3.1 までに保存したログインは、そのまま使えます。

### 上げる前に確かめること

- **新しいアカウントの公開：** `onAccountCreated` を渡していないサイトでは、画面でアカウントを新しく作ったあとに、名前とリレーの一覧を公開するか聞くようになる。聞かないようにするには `publishNewAccount: false` を渡す。`onAccountCreated` を渡しているサイトは、今までと同じ。
- **公開鍵がリレーに伝わる：** `getProfile` を渡していないサイトでは、ログイン中のアカウントの名前と画像を、5 つの公開リレーから取るようになる。そのリレーに、公開鍵と利用者の IP アドレスが伝わる。困るなら `profileRelays` でリレーを変えるか、`false` を渡す。
- **CSP：** 名前と画像をリレーから取るなら、`connect-src` にそのリレー、`img-src` に `https:` が要る。なければ、今までどおり npub を出す。
- **TypeScript：** `KeyttenMethod` に `"npub"` が加わった。`Record<KeyttenMethod, string>` のように全部の方式を並べた表には、その分を足す。

### 追加

- `accountButton` で、アカウントのボタンをページの好きな要素の中に置き（`target`）、画像の横に名前を出せる（`showName`）。`<script>` では `data-account-button-target` と `data-account-button-show-name`。
- アカウントのボタンの CSS 変数：`--keytten-button-size`、`--keytten-button-radius`、`--keytten-button-offset-x`、`--keytten-button-offset-y`。
- ログイン方式の一覧とアカウントの画面の下に、keytten の版を小さく出す。
- `profileRelays`：プロフィールの名前と画像を取るリレー。`false` で取らない。`<script>` では `data-profile-relays`。
- 署名アプリが Web ページでの承認を求めたとき、そのドメインと、開くボタンを出す。利用者が許可すると、ログイン、署名、暗号化が続く。
- 新しく作ったアカウントの名前（kind 0）と、リレー 4 つの一覧（kind 10002）を、本人に聞いてから公開できる。リレーは `publishNewAccount` で変えられる。`<script>` では `data-publish-new-account`。前からある鍵でのログインでは、公開しない。
- 見るだけのログイン：`methods` に `"npub"` を足すと、公開鍵だけでログインできる。署名と暗号化は `read_only` で失敗する。本人の確認にはならない。足さなければ出ない。
- 保存した秘密鍵でログインしているとき、アカウントの画面から秘密鍵を書き出せる。パスワードで暗号化した形（ncryptsec、NIP-49）か、元の nsec を選ぶ。サイトのコードには渡さない。
- 秘密鍵のログインで、ncryptsec とそのパスワードを受け取る。
- 「アカウントを追加」で開いた画面から、アカウントの画面に戻るボタン。
- 秘密鍵のアカウントに、保存の仕方（「パスキーで保護」など）を出す。
- 名前と画像を取りに行っている間、灰色の形を出す。

### 変更

- `secret` のある `bunker://` の URL を署名アプリが断ったか、返事をしないとき、一度使った接続は使えないことがあると知らせ、新しい接続を作るよう案内する。
- `getProfile` を渡さないとき、アカウントの画面とボタンに、npub だけでなく、リレーから取った名前と画像も出す。
- 秘密鍵のログインの名前を、方法の一覧では「秘密鍵（nsec / ncryptsec）」、ほかの画面では「秘密鍵」にした。
- 画面の注意書きを減らし、短くした。
- 既定の背景、枠、文字の色を、緑の混ざらない灰色にした。`--keytten-*` で指定した色は変わらない。
- アイコンを、Google の Material Symbols（Sharp）にした。外から読み込むものは増えない。ライセンス（Apache 2.0）は `THIRD_PARTY_LICENSES.md` に入っている。
- `nip07-awaiter` への依存を外した。拡張機能を待つ処理は `keytten-core` の中にある。拡張機能でのログインの手順は変わらない。
- リモートサイナーのアカウントをログアウトすると、署名アプリにも知らせる。同じアカウントを別のタブで開いていると、署名アプリがそのタブの署名も断ることがある。
- `bunker://` のログインと再読み込みのあとに、使うリレーを署名アプリに聞く。そのリレーで返事があれば移る。

### 修正

- `bunker://` のログインで、署名アプリが公開鍵を返すのを、聞き直しながら 40 秒まで待つ。前は 1 回、5 秒だけだった。
- リモートサイナーのログインやアカウントの切り替えに失敗したときと、途中でやめたときに、使っている接続と保存したログインが元のまま残る場合を増やした。
- 選び直した方法で鍵を保存できないときは、ログインが `storage` で失敗し、前に保存したものが残る。
- アカウントの画面から「アカウントを追加」を押したときに、背景が一瞬明るくならない。
- ロック解除のパスワードの欄は、パスワードマネージャーが入れた秘密鍵を受け取らない。
- ロック解除を待っているアカウントがほかの場所でログアウトしたら、解除の画面を閉じる。
- `relay.damus.io` を、閉鎖したリレーとして外していたのをやめた。`relays` に書いたときと、署名アプリがこのリレーを使うときに、つながるようになる。

### keytten-core

- `Nip46Service` に `onApprovalNeeded` を追加。リモートサイナーが Web ページでの承認（`auth_url`）を求めたときに、そのページを受け取る。渡さなければ、ログインは今までどおり `auth_challenge` で失敗する。署名と暗号化は 60 秒待ってから同じコードで失敗する（前は終わらなかった）。
- `Nip46Service.logoutSavedSession` を追加。保存したセッションを消してから、署名アプリに知らせる。利用者がログアウトしたときに、`clearSavedSession` の代わりに使う。`createLoginSession` は自分で使う。
- `Nip46Service` で新しくログインしても、`saveSession` を呼ぶまで、保存してあるセッションは変わらない。
- `Nip46Service.reconnect` は、あとから始まったログインが代わりに入ると `cancelled` で失敗する。
- 見るだけのログインを追加。`createLoginSession` に `npub: true` を渡し、`loginWithNpub` を呼ぶ。このログインで署名者を求めると `ReadOnlySessionError`（`code` は `read_only`。`AuthenticationRequiredError` の一種）になる。
- `keytten-core/secretKeyExport` を追加。保存のしかたに合わせて確かめてから、保存した鍵を `exportNcryptsec` は ncryptsec、`exportNsec` は nsec として返す。
- `createLoginSession` に `loginWithNcryptsec` を追加。既定では、受け取った ncryptsec をそのまま保存する。
- `loginWithNsec` は、形は正しくても鍵にならない nsec に、例外でなく `invalid_nsec` を返す。
- `nostrconnect://` のログインで、署名アプリが選んだリレーに移るときに承認が得られなければ、`final_relay_verification_failed` でなく `auth_challenge` で失敗する。
- `nip07-awaiter` を peer の依存から外した。拡張機能のログインのために入れていたなら、もう要らない。
- `Nip07AuthService.waitForExtension` は、`waitNostrFn` を渡さなければ、コンストラクターに渡した `host` の `nostr` を待つ（前はいつもブラウザの `window.nostr`）。`window` を渡しているなら変わらない。始める前に中止された `signal` を渡すと、すぐ終わる。
- 署名者と保存した鍵が、使っているアカウントのものかを、より厳しく確かめる。

## 0.3.1（2026-12-26）

不具合の修正です。0.3.0 までに保存したログインは、そのまま使えます。

### 上げる前に確かめること

- **`<script>` タグ：** `data-window-nostr`、`data-allow-plain-storage`、`data-multiple-accounts` に書けるのは、`"true"`、`"false"`、値なしだけ。`data-window-nostr="1"` のようなほかの値では、エラーになって keytten が始まらない。
- **リモートサイナー：** QR コードかリンクでのログインには、NIP-46 のとおり、署名アプリがリンクの合い言葉（secret）を返すことが要る。`ack` とだけ返すアプリでは、この方法でログインできなくなった。
- **keytten-core：** `Nip46Service.connect` が受け取るのは `bunker://` の URL だけ。NIP-05 の名前は受け取らない。
- **keytten-core：** `KeyStorage.saveToStorage` は ncryptsec を断る。`saveEncryptedToStorage` で保存する。
- **keytten-core：** `LoginAccountRecord` を自分で書いているなら、ほかのタブがそのアカウントを使い続けるときに、`clear` に `{ thisTabOnly: true }` が渡る。

### 変更

- 別のタブが同じアカウントに別の方式でログインしたら、このタブはログアウトする。
- 拡張機能では、暗号化の前と同じように、復号の前にもアカウントを確かめる。

### 修正

- QR コードかリンクでのログインを待つのは 5 分まで。
- 途中でやめたリモートサイナーのログインが、使っている接続を閉じない。
- ほかのアプリを開いて戻ったあとなどにリモートサイナーへつなぎ直したとき、ブラウザの保存先がいっぱいでも、接続を続ける。
- 署名アプリの時計がこの端末より 1 分まで遅れていても使える。
- 同じアカウントに別の方式でログインし直したあとに届いた、前の署名者の返事は使わない（アカウントを替えたときは前から使わない）。
- 新しい鍵の保存中に画面を閉じようとしたら、ログインを止めてから、離れるかを聞く。
- `destroy()` は、進んでいる復元も止める。
- 空白だけのパスワードを断る。
- `windowNostr` で、ほかのスクリプトが `window.nostr` に別のものを置いていても、拡張機能を待ち続ける。

### keytten-core

- `Nip46Service` の `connect`、`startNostrConnect`、`restoreSessionInBackground` に `claim` を渡せる。新しい接続を、使っている接続と入れ替えてよいかを決める。
- `createNip42Authenticator` と `validateAuthEvent` は、`relay` か `challenge` のタグが 2 つ以上あるイベントを断る。

## 0.3.0（2026-12-25）

複数のアカウントと、アカウントの新規作成です。0.2.0 までに保存したログインは、初めからアカウントの一覧に入ります。

### 上げる前に確かめること

- **複数のアカウントが、何も指定しなくても使える。** 別のアカウントでログインしても、前のアカウントの保存した鍵は消えない。`logout()` がログアウトするのは今のアカウントだけ。前と同じ 1 つだけの動きにするには、`multipleAccounts: false`（`<script>` では `data-multiple-accounts="false"`）にする。
- **ログインの画面に「アカウントを新しく作る」が出る。** `methods` に `"nsec"` があるとき（何も指定しなければある）。

### 追加

- `accounts`、`switchAccount(pubkey)`、`removeAccount(pubkey)`。画面には端末のアカウントが並び、切り替えと、1 つずつのログアウトができる。
- 画面でアカウントを新しく作れる。`onAccountCreated` で公開鍵を受け取り、最初のプロフィールを公開できる。keytten は公開しない。

### 変更

- 同じアカウントに別の方式でログインして、保存した鍵が消えるときは、先に聞く。
- `getProfile` を、今のアカウントだけでなく、画面に出すアカウントごとに呼ぶ。

### keytten-core

- `loginAccounts` と、その `createStorageLoginAccountRecord` を追加。この記録を渡すと、`createLoginSession` が複数のアカウントを持つ（`accounts`、`switchAccount`、`removeAccount`、`stopWatching`）。前からの記録を渡せば、前と同じ 1 つだけ。
- 保存した鍵がログインで消える前に聞く `confirmKeyRemoval` を追加。
- `keys` に `generateNsec` を追加。

## 0.2.0（2026-12-25）

### 追加

- `nip44.encrypt` と `nip44.decrypt`。ログイン中のアカウントで暗号化と復号をする。リモートサイナーに前もって許可を求めるには、`permissions` に `"nip44_encrypt"` と `"nip44_decrypt"` を足す。

### 修正

- リモートサイナーのログインは、保存が終わってから完了する。前は、ログインの直後に再読み込みすると、ログインが残らないことがあった。

### keytten-core

- `getEventSigner()` の署名者は、暗号化できるログインなら `nip44` を持つ。モジュール `nip44` を追加。
- `Nip46Service.saveSession` が Promise を返す。待ってから、ログインを完了にする。
- Nosskey のエラーのコード `cipher_failed` を追加。

## 0.1.0（2026-12-25）

npm での最初の版です。拡張機能（NIP-07）、リモートサイナー（NIP-46）、Nosskey、秘密鍵（nsec）でログインする画面を、パッケージと `<script>` 1 本の形で用意しました。画面なしの同じ処理が `keytten-core` です。
