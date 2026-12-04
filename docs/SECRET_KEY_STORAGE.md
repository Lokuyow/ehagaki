---
title: 秘密鍵の保存方式の設計（NIP-49）
description: nsec を平文で localStorage に保存している現状を見直し、ncryptsec の入力、この端末に保存しない選択、NIP-49 で暗号化した保存とロック解除を加えるための設計。
---

# 秘密鍵の保存方式の設計（NIP-49）

nsec でログインしたときの秘密鍵の保存方式を見直す設計メモです。[ログイン処理の構成と切り出し方針](AUTH_ARCHITECTURE.md#この後の手順)の「監査と改善」の1項目にあたります。まだ実装していません。

次の3つを加えます。

1. **ncryptsec の入力**：NIP-49 で暗号化した鍵（`ncryptsec1…`）とパスワードでログインできるようにする。
2. **この端末に保存しない**：鍵をメモリにだけ持ち、タブを閉じたら消す。
3. **暗号化して保存**：鍵を NIP-49 で暗号化して保存し、起動時やアカウント切り替えのときにパスワードでロックを解除する。

## 現状

| 対象 | 保存先 | 形式 |
| --- | --- | --- |
| nsec の秘密鍵 | localStorage の `nostr-secret-key-<pubkey>`（`STORAGE_KEYS.NOSTR_SECRET_KEY_PREFIX`）。古い版の `nostr-secret-key` も読む | 平文の `nsec1…` |
| メモリ上の秘密鍵 | `secretKeyStore`（タブごと） | 平文の `nsec1…`。今のアカウントの1つだけ |
| NIP-46 のクライアント鍵 | localStorage の `nostr-nip46-session-<pubkey>` | 平文の hex |
| Nosskey | 保存しない（パスキーから毎回作る） | — |

- 読み書きは `KeyStorage`（`src/lib/keyManager.svelte.ts`）が受け持つ。`loadFromStorage(pubkey)` は読んだ値を `secretKeyStore` にも入れる。
- 署名のときは [`readSessionSecretKey`](../src/lib/auth/sessionSecretKey.ts) が、メモリの鍵、保存した鍵の順に読み、セッションの pubkey と一致する鍵だけを返す。
- 起動時の復元（`restoreManagedNsecAccount`、`src/lib/authRestoreUtils.ts`）は、鍵がないと `credential-missing`、`nsec1` として読めないと `credential-invalid` を返す。どちらの場合も鍵は消さない。
- アクティブなアカウントが選ばれているときは、そのアカウントだけを復元する。失敗しても選択は消さず、`activeSelectionPreserved` を付けて未ログインになる。NIP-07 の自動ログイン（`nip07AutoLoginBootstrap.ts`、`delayedNip07Recovery.ts`）は、この印があると別のアカウントに切り替えない。
- アカウントの削除、データのリセット、`cleanupLocalNsecAuthData` は `nostr-secret-key-` の接頭辞で探して消す。
- iframe の親への保存の委譲（`embedStorageKeys.ts`）は設定キーの許可リストだけで、秘密鍵は含まない。Web Component は nsec ログインを無効にしている（`localNsecAuthEnabled: false`）。

## 守れるものと守れないもの

暗号化して保存すると、localStorage の中身を読まれても、パスワードがなければ鍵は取り出せません。たとえば次の場合です。

- 端末やブラウザのプロファイルのファイル、バックアップを読まれる。
- ロックしていないブラウザを他人に触られ、開発者ツールで storage を見られる。

次の場合は守れません。

- ロックを解除したあと（鍵はタブのメモリにある）に、ページ内でスクリプトを実行される（XSS、悪意のある拡張機能）。
- パスワードの入力を盗まれる。
- 弱いパスワードを総当たりされる。scrypt で1回ごとの試行を遅くするが、防ぎきれない。

「この端末に保存しない」は、タブを閉じたあとに鍵が残らない点で暗号化より強い一方、毎回 nsec の入力が必要です。

## 手間と初期値

暗号化して保存すると、再読み込みや新しいタブのたびにパスワードを求めます。解除した鍵はタブのメモリにしか置かないためです。再読み込みのあとも解除したままにするには鍵をどこかに残す必要があり、その場所を読まれると鍵が取り出せるので、暗号化の意味が薄れます。

そこで次のようにします。

- nsec でログインするときの保存方式の初期値は「暗号化せずに保存」（今の挙動）にする。暗号化は、手間をかけても鍵を守りたい人が選ぶものにする。初期値を暗号化にすると、ほとんどの利用者が再読み込みのたびにパスワードを求められる。
- 保存方式の選択肢の近くで、暗号化すると再読み込みのたびにパスワードが要ることを示す。
- パスワードの入力を楽にする方法として、パスキー（WebAuthn の PRF 拡張）での解除を選べるようにする（[パスキーでの解除](#パスキーでの解除)）。

採らない方法：

- **解除した鍵を sessionStorage に置き、同じタブの再読み込みでは解除したままにする**：鍵が平文で sessionStorage に入る。ブラウザはタブを復元するために sessionStorage をディスクに書くことがあり、その間は平文で保存しているのとあまり変わらない。

## 保存形式

### 同じキーに ncryptsec を入れる

暗号化した鍵も、同じ `nostr-secret-key-<pubkey>` に入れます。値の先頭が `ncryptsec1` か `nsec1` かで形式を見分けます。

- 削除、リセット、接頭辞での掃除は今のコードのまま暗号化した鍵にも効く。
- 古い版のタブが読むと `isValidNsec` を通らないので `credential-invalid` になり、鍵は消さずに飛ばす（下の[互換性](#古い版との互換性)）。
- アカウントの種類は `'nsec'` のままにする。新しい種類を足すと、古い版がアカウント一覧を読んだときに壊れるおそれがある。保存の状態（平文、暗号化、保存なし）はアカウントの記録には持たせず、保存された値から決める。

### メモリには解除した鍵だけを置く

- `secretKeyStore` と、署名のときに読む鍵は、常に平文の `nsec1…` にする。ncryptsec をメモリの鍵として扱わない。
- `KeyStorage.loadFromStorage` は、値が ncryptsec のとき `null` を返し、`secretKeyStore` にも入れない。これで、ロック中は `readSessionSecretKey` が `null` を返す。
- `readStoredKey` の戻り値に `{ status: 'encrypted'; ncryptsec: string }` を足す。平文は今の `found` のまま（共通の型は `src/lib/auth/storedSecretKey.ts` の `StoredSecretKeyReadResult`）。
- ロックを解除した鍵は、タブのメモリにアカウントごとに持つ（`KeyManager` の `rememberUnlockedKey` / `getUnlockedKey` / `forgetUnlockedKey`）。同じタブでアカウントを切り替えて戻るときは、パスワードを聞き直さない。ログアウト、アカウントの削除、保存方式の変更のときに、そのアカウントの分を消す。再読み込みしたらパスワードが必要になる。

### 暗号化のパラメータ

NIP-49 の値を次のように使います。

| 項目 | 値 | 理由 |
| --- | --- | --- |
| `LOG_N` | 暗号化するときは 16（64 MiB） | NIP-49 の例と同じ。iOS Safari を含む対象の端末で、1秒前後で終わる見込み。実機で測って決める |
| 読み込める `LOG_N` の上限 | 18（256 MiB） | ほかのクライアントで作った ncryptsec に大きな値が入っていると、メモリが足りずにタブが落ちる。復号する前に値を読み、上限を超えたら「この端末では開けません」と出す。実機（Android Chrome、iOS Safari）で確かめ、開けない端末があれば下げる |
| `KEY_SECURITY_BYTE` | eHagaki で暗号化するときは `0x00` | eHagaki は鍵を作らない。暗号化する鍵は、平文の nsec を貼り付けたものか、平文で保存していたもので、NIP-49 の「安全でない扱いを受けたことがある」にあたる |
| 入力された ncryptsec | そのまま保存する | 作った側の `LOG_N` と `KEY_SECURITY_BYTE` を残す。復号は検証のためだけに行う |
| パスワード | NIP-49 どおり NFKC で正規化する（nostr-tools が行う） | 端末ごとの入力方式の違いで解除できなくなるのを防ぐ |

- 復号したら、鍵から導いた pubkey が保存先のアカウントの pubkey と一致するか確かめる。一致しなければ `identity-mismatch` として扱い、使わない。
- パスワードの誤りは XChaCha20-Poly1305 の認証の失敗でわかる。scrypt が遅いので、回数の制限は付けない。

### scrypt を UI スレッドで走らせない

nostr-tools の `nip49.encrypt` / `decrypt` は同期の scrypt を使うので、`LOG_N` 16 では UI が止まります。Worker で nostr-tools の `nip49` を呼ぶ形にします。

- 共通部品は `Nip49Codec` という型だけを持ち、実装は外から受け取る。Worker を作る処理は Vite に依存するので、eHagaki 側のモジュール（`src/lib/appNip49Codec.ts`）に置く。
- Worker が作れない、または読み込めない環境では、同じ nostr-tools の処理を呼び出し元のスレッドで実行する。UI は1秒前後止まるが、`@noble/hashes` は直接の依存ではないので、`scryptAsync` で暗号の処理を書き直すことはしない。
- Worker のファイルが Service Worker のプリキャッシュに入り、オフラインでもロックを解除できることを確かめる。
- Web Component は nsec ログインを無効にしているので、`appNip49Codec` は Host-owned Composer Lite の依存に入れない。`scripts/hostOwnedLiteGraphGate.mjs` の禁止リストに足す。

### NIP-46 のクライアント鍵は今回は暗号化しない

NIP-46 のクライアント鍵は、リモート署名者が許可した範囲でしか使えず、署名者の側で取り消せます。暗号化すると、NIP-46 でも再読み込みのたびにパスワードが要り、NIP-46 を使う利点が薄れます。今回の範囲から外し、Web Component でホストのページから読める保存先に置いている件と合わせて別に検討します。

## パスキーでの解除

暗号化した鍵は、パスワードの代わりにパスキーでも解除できるようにします。設定の「秘密鍵の保存」から登録します。

### 仕組み（`src/lib/auth/passkeyUnlock.ts`）

1. この端末でパスキーを作る。RP ID はページのホスト名、ユーザー名は npub、`userVerification` は `required` にする。ユーザー ID は乱数で、pubkey は入れない。
2. 乱数の32バイトを PRF の入力にして、パスキーから PRF の出力を得る。作成のときに返さない環境が多いので、そのときは続けて `get` で求める。
3. PRF の出力から HKDF-SHA-256 で AES-GCM の鍵を作り、秘密鍵の32バイトを包む。追加データには pubkey を入れ、ほかのアカウントの記録を使い回せないようにする。
4. 包んだ鍵、資格情報の ID、PRF の入力、nonce を `nostr-secret-key-passkey-<pubkey>` に保存する。どれも、それだけでは鍵を取り出せない。

解除するときは、保存した資格情報を指定してパスキーを求め、同じ手順で鍵を取り出します。取り出した鍵から導いた pubkey がアカウントと一致するか確かめてから、パスワードで解除したときと同じくタブに覚えます。

### 決めたこと

- **ncryptsec とパスワードを残す**：パスキーは鍵を包むもう1つの手段で、ncryptsec の代わりにはしない。パスキーをなくしたときや、PRF の出力が変わったとき（iOS 18.0〜18.3 に不具合の報告がある）も、パスワードで解除できる。
- **登録には今のパスワードを求める**：解除したまま離れた端末で、誰かが自分のパスキーを足してパスワードを回り道できないようにする。登録をやめるときは求めない。
- **暗号化して保存しているときだけ使える**：「保護を外す」「この端末に保存しない」に変えたときや、ログアウトしたときは、記録を消す。パスワードを変えても、包んでいる鍵は同じなので残す。
- **記録を消すときはパスキーマネージャーにも伝える**：`PublicKeyCredential.signalUnknownCredential` がある環境では、使わなくなった資格情報を伝える。ない環境では、利用者に管理画面から消すよう案内する。
- **解除はボタンを押したときだけ始める**：Safari はユーザーの操作なしにパスキーを求められないことがあるので、ダイアログを開いたときに自動では始めない。
- **iframe と Web Component では出さない**：ローカルの nsec ログインを使わない環境なので、パスキーでの解除も作らない。

### 対応する環境

PRF に対応するかは、ブラウザ、OS、パスキーの保存先の組み合わせで決まります。2026年12月時点で調べた範囲では次のとおりです。

| 環境 | 状況 |
| --- | --- |
| Android（Google パスワードマネージャー） | 対応 |
| Chrome / Edge（デスクトップ） | 対応。Windows Hello は 2026年2月の更新以降 |
| Firefox（デスクトップ） | 148 以降で対応 |
| Firefox（Android） | 動かないことがある |
| Safari / iOS / iPadOS（iCloud キーチェーン） | 18 以降で対応。18.0〜18.3 には不具合の報告がある |

確かめ方：

- `PublicKeyCredential.getClientCapabilities()` が PRF に非対応と答える環境では、選択肢を出さない。
- 答えない環境では、登録を試す。PRF の出力が得られなかったら作ったパスキーを手放し、「このパスキーでは解除できません」と表示する。

参考：[Corbado: Passkeys & WebAuthn PRF](https://www.corbado.com/blog/passkeys-prf-webauthn)、[Yubico: Developer's Guide to PRF](https://developers.yubico.com/WebAuthn/Concepts/PRF_Extension/Developers_Guide_to_PRF.html)

## 古い版との互換性

| 場面 | 起きること | 対応 |
| --- | --- | --- |
| 古い版のタブが起動時に ncryptsec を読む | `credential-invalid` で飛ばし、鍵は消さない。選択が保持され、未ログインになる | 対応しない。Service Worker の更新の案内で新しい版に移ってもらう |
| 古い版のタブが、平文の鍵をメモリに持ったまま動いている | そのまま投稿できる | 対応しない |
| 古い版のタブの署名処理が ncryptsec を読む | `readSessionSecretKey` のある版は、pubkey を導けないので `null` を返し、鍵がないエラーになる。それより前の版は ncryptsec を受け取って署名に失敗する。どちらも鍵は送られない | 対応しない（エラーになるだけで、外に漏れない） |
| 古い版のタブで同じアカウントに nsec でログインし直す | 平文で上書きされる | 利用者の操作の結果として受け入れる |
| 新しい版から古い版に戻す | 暗号化したアカウントは復元できず、nsec でログインし直す必要がある | 受け入れる。設定画面の説明に書く |

データベースは使わないので、Dexie のバージョンや移行には影響しません。

## 状態の流れ

### 起動時の復元

1. `restoreManagedNsecAccount` で `readStoredKey` が `encrypted`（または `missing`）を返したら、このタブで解除した鍵（`getUnlockedKey`）を探す。あればそれで復元する。
2. なければ、新しい理由 `credential-locked` を返す。`isValidNsec` の前に判定する。
3. アクティブなアカウントがロック中なら、ほかのアカウントには切り替えない。選択を保持したまま未ログインになり（`activeSelectionPreserved`）、ロック解除のダイアログを開く。NIP-07 の自動ログインも、今の仕組みのまま動かない。
4. アクティブなアカウントが選ばれていないときは、ロック中のアカウントを飛ばしてほかを試す。どれも復元できず、ロック中のアカウントがあったときは、最初のロック中のアカウントについてダイアログを開く。
5. ダイアログを閉じたら、未ログインのまま選択を保持する。ログインボタンはそのまま出し、押すとログインダイアログの代わりにロック解除のダイアログを開き直す。ロック解除のダイアログの「別の方法でログイン」から、ログインダイアログに移れる。

### ロック解除

1. パスワードを Worker で復号する。
2. 鍵から導いた pubkey がアカウントと一致するか確かめる。
3. 鍵をこのタブに覚え（`rememberUnlockedKey`）、今の nsec の復元と同じ処理（`restoreAccount` か `switchAccount`）でセッションを作る。復元の処理が `secretKeyStore` に鍵を入れる。
4. 失敗したら理由ごとに表示を分ける：パスワードの誤り、ncryptsec の破損、`LOG_N` が大きすぎる、別のアカウントの鍵、Worker の失敗。

パスワードは保存せず、使い終わったら参照を捨てます。ログ、エラー、トーストにパスワード、nsec、ncryptsec を出しません。

### アカウントの切り替え

- 切り替える前に、切り替え先が nsec で、保存した鍵が ncryptsec で、まだ解除していないかを確かめる。そうなら、プロフィールのダイアログを閉じてから、先にロック解除のダイアログを開く。
- 解除できたら `switchAccount` に進む。キャンセルしたら今のアカウントのまま何もしない。
- 鍵を保存していないアカウント（下の「保存しない」）に切り替えるときは、同じダイアログで nsec の入力を求める。入力した鍵は保存せずにログインする。
- `switchAccount` の中で `credential-locked` が返った場合（別のタブで保存方式が変わったなど）は、今のロールバックの処理で元のアカウントに戻す。

### 「この端末に保存しない」

- 鍵を storage に書かず、このタブで覚えた鍵（`rememberUnlockedKey`）と `secretKeyStore` にだけ置く。
- アカウントの記録は残し、一覧に「鍵を保存していません」と表示する。再読み込みすると、復元は `credential-missing` になり、選択を保持したまま未ログインになる。そのとき、ロック解除と同じダイアログで鍵の入力を求める。
- 平文や暗号化から「保存しない」に変えたときは、保存していた鍵を消す。

## 画面

### ログインダイアログの鍵の入力（`LoginKeyInputSection.svelte`）

| 入力 | 表示する項目 |
| --- | --- |
| `nsec1…` | 保存方式の選択（暗号化せずに保存／暗号化して保存／この端末に保存しない）。初期値は「暗号化せずに保存」。暗号化を選んだら、パスワードと確認の入力 |
| `ncryptsec1…` | パスワードの入力。保存方式の選択（暗号化したまま保存／この端末に保存しない） |
| `npub1…` | 今のまま |

- 「暗号化して保存」と「この端末に保存しない」には、再読み込みのたびにパスワードか nsec が要ることを一言添える。
- `SECRET_KEY_INPUT_PATTERN` を `ncryptsec1` にも合うように広げる。公開鍵だけのログインのときに入力を消す処理と、ダイアログを閉じたときに入力を消す処理が、ncryptsec にも効くようにする。
- パスワードは、新しく設定するときは `autocomplete="new-password"`、解除のときは `current-password` にする。パスワードマネージャーがアカウントごとに覚えられるよう、npub を値に持つ見えない `autocomplete="username"` の入力を置く。
- パスワードは8文字以上を求め、文字の種類は問わない。忘れると取り戻せないこと（nsec を別に控えておく必要があること）を、設定するときに必ず表示する。
- 表示と非表示を切り替えるボタンを付ける。幅 360px で、入力欄とボタンが重ならず、横にスクロールしないようにする。

### ロック解除のダイアログ（新規）

- `dialogStore` に `showUnlockDialogStore` を足し、`isAnyDialogOpen` の対象にする。
- アカウントの名前（プロフィールのキャッシュから）と短い npub、パスワードの入力、解除ボタン、「別の方法でログイン」、閉じるボタンを置く。
- 「パスワードを忘れた場合」として、nsec で入り直すか、このアカウントをこの端末から削除する案内を出す。
- 鍵を保存していないアカウントのときは、パスワードの代わりに nsec の入力を出す。アカウントと違う鍵は、送る前に「このアカウントの秘密鍵ではありません」と表示する。ncryptsec で入り直すときは、「別の方法でログイン」からログインダイアログを使う。
- パスキーを登録したアカウントで、このブラウザが使えそうなときは、パスワードの入力の上に「パスキーで解除」を出す。パスキーで解除できなかったときは理由を表示し、パスワードの入力はそのまま使える。
- 「ほかのアカウントでログイン」に、保存しているほかのアカウントを並べる。選ぶとロック中のアカウントをあきらめてそのアカウントに切り替え、そのアカウントもロック中ならそのアカウントのロック解除のダイアログを開く。Nosskey のアカウントは承認の手順が別にあるので並べず、プロフィールから切り替える。

### 設定画面

設定の「Nostr」に「秘密鍵の保存」を置きます（`SettingsSecretKeySection.svelte`）。ログイン中のアカウントが nsec のときだけ表示し、保存方式と、今の方式で使える操作を出します。どれも鍵がメモリにある（解除済みの）ときだけ使えます。

| 今の方式 | 操作 |
| --- | --- |
| 暗号化せずに保存 | パスワードで保護する（平文 → 暗号化）、この端末に保存しない |
| 暗号化して保存 | パスワードを変更する（今のパスワードを確認し、`KEY_SECURITY_BYTE` は元の値を引き継ぐ）、保護を外す（暗号化 → 平文。今のパスワードを確認する）、この端末に保存しない |
| 保存していない | パスワードで保護する、暗号化せずに保存する |

暗号化して保存しているときは、ほかに「パスキーで解除できるようにする」（今のパスワードを確認する）か、登録済みなら「パスキーでの解除をやめる」を出します（[パスキーでの解除](#パスキーでの解除)）。

- 「この端末に保存しない」は、保存していた鍵を消す。鍵はメモリにあるので、今のパスワードは求めない。nsec を控えているか確かめる案内を出す。
- パスワードの入力欄には、ログインダイアログと同じく `autocomplete`（`new-password` / `current-password`）と、npub を値に持つ見えない username の入力を付ける。
- 変更した後と、取り消した後は、入力したパスワードを消す。

### アカウント一覧

nsec のアカウントの表示の横に、暗号化したアカウントには「暗号化して保存」を、鍵を保存していないアカウントには「鍵を保存していません」を表示します。

## 共通部品の API

共通部品（`src/lib/auth/`）には、Worker や画面に依存しない部分だけを置きます。

```ts
interface Nip49Codec {
    encrypt(secretKey: Uint8Array, password: string, options: { logN: number; keySecurityByte: 0 | 1 | 2 }): Promise<string>;
    decrypt(ncryptsec: string, password: string): Promise<Uint8Array>;
}

/** scrypt を走らせずに ncryptsec の見出しを読む。壊れていたら null。 */
function readNcryptsecParams(ncryptsec: string): { logN: number; keySecurityByte: number } | null;

type StoredSecretKeyReadResult =
    | { status: 'found'; secretKey: string }
    | { status: 'encrypted'; ncryptsec: string }
    | { status: 'missing' }
    | { status: 'error' };

type SecretKeyStorageMode = 'encrypted' | 'plain' | 'none';
```

`AuthService` に次を足します。`Nip49Codec` は `AuthServiceDependencies.nip49Codec` で受け取り、ないときは暗号化と ncryptsec を使う操作を `nip49_unavailable` で断ります。`LOG_N` の上限は定数 `NIP49_MAX_LOG_N`（18）です。

- `authenticateWithNsec(nsec, { storage: SecretKeyStorageMode; password?: string })`：今の引数1つの呼び出しは `storage: 'plain'` と同じにする。
- `authenticateWithNcryptsec(ncryptsec, password, { storage: 'encrypted' | 'none' })`
- `unlockAccount(pubkey, password)`：復号した鍵をこのタブに覚えるだけで、セッションは変えない。そのあと復元か切り替えをすると、その鍵でログインする。
- `changeSecretKeyStorage(pubkey, { storage, password?, currentPassword? })`：保護する、変更する、外す、保存しないをまとめる。

失敗の理由（`AuthResult.error`）は、`wrong_password`、`invalid_ncryptsec`、`ncryptsec_cost_too_high`、`identity_mismatch`、`nip49_failed`、`nip49_unavailable`、`password_too_short`、`secret_key_unavailable`、`not_locked`、`error_saving` です。

## 段階

| PR | 内容 |
| --- | --- |
| 1（実装済み） | 保存形式、`Nip49Codec` と Worker、`readStoredKey` / `loadFromStorage` の変更、`credential-locked` と復元の流れ、`AuthService` の API、単体テスト。画面はまだ出さないので、利用者から見た挙動は変わらない |
| 2（実装済み） | ログインダイアログの保存方式と ncryptsec の入力、ロック解除のダイアログ、「保存しない」、アカウント一覧の表示、切り替えの前のロック解除、i18n |
| 3（実装済み） | 設定画面の操作（保護する、変更する、外す、保存しない） |
| 4（実装済み） | パスキー（WebAuthn の PRF 拡張）でのロック解除。PRF の出力から鍵を包む鍵を作り、ncryptsec とは別に包んだ鍵を保存する。パスワードでの解除も残す（[パスキーでの解除](#パスキーでの解除)） |
| 後で | ncryptsec の書き出し（バックアップ用）、一定時間でロックし直す機能 |

## テスト

- **単体**
  - 暗号化と復号の往復。テストでは `LOG_N` を小さくし、`LOG_N` 16 は1件だけにする。
  - パスワードの誤り、壊れた ncryptsec、`LOG_N` の上限超え、別のアカウントの鍵。
  - `loadFromStorage` が ncryptsec を `secretKeyStore` に入れないこと。ロック中に `readSessionSecretKey` が `null` を返すこと。
  - 復元：アクティブなアカウントがロック中なら、ほかに切り替えず、選択を保持し、鍵を消さないこと。NIP-07 の自動ログインが動かないこと。アクティブなアカウントがないときにロック中のアカウントを飛ばすこと。
  - 古い版の判定（`isValidNsec`）が ncryptsec を通さないこと。
  - 切り替え：ロック中のアカウントへ切り替えるときにダイアログを先に開くこと。キャンセルで今のアカウントのままになること。
  - ログ、エラー、トーストにパスワード、nsec、ncryptsec が入らないこと。
  - Lite の依存の検査で `appNip49Codec` が入らないこと。
- **E2E**（Chromium と Firefox、幅 360px と 1280px）
  - 暗号化してログイン → 再読み込み → ロック解除 → 投稿。
  - ncryptsec でログイン。
  - 「保存しない」でログイン → 再読み込み → 鍵の入力。
  - 暗号化したアカウントと別のアカウントの切り替え。
  - オフラインでのロック解除。
- **実機**：Android Chrome と iOS Safari で、`LOG_N` 16 の時間とメモリを測る。

## 決めたこと

| 項目 | 決定 | 理由 |
| --- | --- | --- |
| nsec でログインするときの保存方式の初期値 | 暗号化せずに保存（今の挙動） | 暗号化すると再読み込みのたびにパスワードが要る（[手間と初期値](#手間と初期値)） |
| アクティブなアカウントがロック中のときの起動 | ほかに切り替えずロック解除を待つ | 気づかないうちに別のアカウントで投稿するのを防ぐ |
| 「保存しない」アカウントを一覧に残すか | 残して「鍵を保存していません」と出す | 記録しないと、今のアカウントの記録を前提にしている処理を変える必要がある |
| 読み込める `LOG_N` の上限 | 18（256 MiB） | 多くのスマートフォンで開ける見込み。実機で確かめる |
| 解除した鍵をタブに持つ範囲 | 解除したアカウントすべて | 切り替えのたびのパスワード入力を避ける |
| パスキーの登録に今のパスワードを求めるか | 求める | 解除したまま離れた端末で、パスワードを回り道する手段を足されないようにする |
