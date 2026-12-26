# Security policy

[日本語](#セキュリティの問題の知らせ方)

This covers everything in this repository: eHagaki and the npm packages [`keytten`](packages/keytten/README.md) and [`keytten-core`](packages/keytten-core/README.md).

## Reporting a vulnerability

Please do not write about it in a public issue, pull request or discussion. Report it privately on GitHub:

**[Report a vulnerability](https://github.com/Lokuyow/ehagaki/security/advisories/new)** (or the button of the same name on the repository's Security page)

Only you and the maintainer can read it, unless it is published after a fix. If the form does not open, make an issue that only asks for a private way to report, without any details.

Please include:

- what is affected: eHagaki, `keytten` or `keytten-core`, and its version
- what an attacker could do, and what they need for it
- the steps to reproduce it, with the browser and device
- a fix, if you have an idea

Never put a real secret key (nsec), password or `bunker://` URL in a report. Use a key made only for the test.

Problems in a browser extension, a signer app or nosskey.app itself are best reported to their own developers.

## Supported versions

Fixes go into the newest version only.

| | Supported |
| --- | --- |
| `keytten`, `keytten-core` | the newest version on npm |
| eHagaki | the version now at https://lokuyow.github.io/ehagaki/ |

A fixed problem in the packages is noted in the [changelog](packages/keytten/CHANGELOG.md).

---

# セキュリティの問題の知らせ方

このリポジトリにあるもの全体（eHagaki と、npm のパッケージ [`keytten`](packages/keytten/README.ja.md)、[`keytten-core`](packages/keytten-core/README.ja.md)）が対象です。

## 弱点を見つけたとき

公開の Issue、プルリクエスト、Discussion には書かず、GitHub の非公開の報告で知らせてください。

**[非公開で報告する](https://github.com/Lokuyow/ehagaki/security/advisories/new)**（リポジトリの Security のページの「Report a vulnerability」からも開けます）

直したあとに公開しない限り、報告を読めるのは、報告した人と開発者だけです。フォームが開けないときは、中身を書かずに「非公開で知らせたいことがある」とだけ書いた Issue を立ててください。

書いてほしいこと：

- 対象（eHagaki、`keytten`、`keytten-core` のどれか）と、その版
- 攻撃する人に何ができるか、そのために何が要るか
- 再現の手順と、ブラウザ、端末
- 直し方の案（あれば）

本物の秘密鍵（nsec）、パスワード、`bunker://` の URL は書かないでください。試すためだけに作った鍵を使ってください。

拡張機能、署名アプリ、nosskey.app そのものの問題は、それぞれの開発元に知らせてください。

## 直す対象の版

直すのは、一番新しい版だけです。

| | 対象 |
| --- | --- |
| `keytten`、`keytten-core` | npm で一番新しい版 |
| eHagaki | https://lokuyow.github.io/ehagaki/ で今公開している版 |

パッケージで直した問題は、[変更履歴](packages/keytten/CHANGELOG.ja.md)に書きます。
