# keytten

[日本語](README.ja.md)

A JavaScript library that adds a login dialog to your Nostr site.

- It offers login with a browser extension (NIP-07), a remote signer (NIP-46), Nosskey or a secret key (nsec), with little code.
- It signs with the same call, however the user logged in.
- It also has the screens to protect a secret key, switch accounts and create a new one.

[`keytten-core`](../keytten-core/README.md) does the login itself; this package adds the dialog and puts the parts together. To draw your own dialog, use `keytten-core` alone.

It is written in Svelte, but the published package needs no framework.

This is an early version (0.x): a minor release may change the API. See [what has not been tested](#not-tested-yet) before you rely on it.

The [changelog](../keytten/CHANGELOG.md) says what each version changed. If you find a security problem, please [report it privately](../../SECURITY.md).

## Install

```
npm install keytten
```

```ts
import { createKeytten } from "keytten";

const keytten = createKeytten({ appName: "My Client" });

// Brings back the last login. Shows nothing.
await keytten.restore();

keytten.session.subscribe((session) => {
  // Update the page from session.isAuthenticated and session.pubkey.
});

loginButton.onclick = async () => {
  const result = await keytten.open();
  if (result.ok) console.log(result.pubkey);
};

const event = await keytten.signEvent({
  kind: 1,
  content: "hello",
  tags: [],
  created_at: Math.floor(Date.now() / 1000),
});
```

Create it once per page, in the browser. It cannot be created while rendering on a server, though importing it there is fine.

### With one `<script>` tag

A page without a bundler can load `keytten.min.js`, which contains everything. Options go in `data-*` attributes, and the result is `window.keytten`. The last login comes back by itself.

```html
<script src="https://cdn.jsdelivr.net/npm/keytten@0.6.0/keytten.min.js"
  data-app-name="My Client" data-methods="nip07,nip46"></script>
<script>
  loginButton.onclick = () => window.keytten.open();
</script>
```

Always name an exact version, since this script handles secret keys. You can also copy the file from the npm package to your own server.

- Attribute names are the [options](#options) below in kebab case, such as `data-app-name`, `data-storage-prefix` and `data-window-nostr`. `getProfile`, `onAccountCreated` and `logger` cannot be given this way.
- Separate the items of `methods`, `permissions`, `signerRelays` and `profileRelays` with commas or spaces. `data-profile-relays="false"` stops asking relays for [names and pictures](#names-and-pictures).
- `data-publish-new-account` takes relays, `"true"` (also the attribute alone) or `"false"` ([see below](#publishing-a-new-account)). In `profileRelays` and `publishNewAccount`, each relay starts with `wss://`, or `ws://` on this device; anything else is an error.
- `windowNostr` and `allowPlainStorage` are on with the attribute alone or `"true"`, and off with `"false"`. Any other value is an error, and keytten does not start.
- `accountButton` takes the attribute alone, `"true"`, `"false"` or a place, as in `data-account-button="top-left"`. `data-account-button-target="#account"` and `data-account-button-show-name` set `target` and `showName` ([a button anywhere](#a-button-anywhere)). With either of them, `data-account-button` can be left out.
- For one account at a time, write `data-multiple-accounts="false"`. The only other value is `"true"`, which is the same as leaving it out.
- Without `data-app-name`, the page's title is used.
- Put the tag before any script that uses `window.keytten` or `window.nostr`, without `async` or `type="module"`.
- The file is about 120 KB with gzip. If you have a bundler, `import` makes the first load lighter, because the dialog and some methods are loaded when they are used.

## Methods

| Method | What it does |
| --- | --- |
| `restore()` | Brings back the last login. Later calls give the first result. `{ status: "locked" }` means a saved key waits to be unlocked; `open()` then shows the unlock screen |
| `open()` | Shows the login or unlock screen and gives the result. Closing it gives `{ ok: false, error: "cancelled" }`. While it is open, further calls give the same promise |
| `open({ startWith: "createAccount" })` | Starts at making a new account ([new accounts](#new-accounts)) |
| `openAccount()` | Shows the account screen: who is logged in, logout, and [other accounts](#several-accounts) to switch to or add. When logged out or locked, it shows the same screen as `open()`. Resolves when the screen closes |
| `accounts` | The accounts on this device, as `value` and `subscribe` ([several accounts](#several-accounts)) |
| `switchAccount(pubkey)` | Switches to one of `accounts` and gives a result like that of `open()`. Shows the unlock screen when the key is locked |
| `removeAccount(pubkey)` | Logs one of `accounts` out and removes its saved key, without asking |
| `close()` | Closes the dialog and gives up a login in progress |
| `getPublicKey()`, `signEvent(event)` | Wait for the last login to come back, then answer. They reject with `not_logged_in` when nobody is logged in. For a [view-only login](#view-only-logins-npub), `signEvent` rejects with `read_only` |
| `signEvent(event, { signal })` | Takes an `AbortSignal` to give the signature up. It then rejects with an `AbortError`, and the approval that Nosskey or a remote signer shows in the page goes away. What an extension or a signer app shows itself stays |
| `nip44.encrypt(pubkey, text)`, `nip44.decrypt(pubkey, payload)` | Encrypt and decrypt with NIP-44 ([encryption](#encryption)) |
| `logout()` | Logs the current account out and removes its key saved on this device. No other account takes its place |
| `setLocale(locale)`, `setTheme(theme)` | Change the language (`"ja"`, `"en"`) and the theme (`"auto"`, `"light"`, `"dark"`) of the screens later. What is open and the account button change at once, and everything typed stays |
| `destroy()` | Closes the dialog and stops using the page. The saved login stays |
| `session` | Who is logged in (`value` and `subscribe`), as `{ isAuthenticated, pubkey, method, canSign }`. While nobody is, `pubkey` is empty and `method` is `null` |
| `core` | The session layer of `keytten-core` |

Your page draws its own login state and the buttons that call `open()` and `openAccount()`. keytten can also show a button that opens the account screen.

### Telling failures apart

What `getPublicKey()`, `signEvent()`, `nip44` and `window.nostr` reject with is a `KeyttenError`, whose `code` says why.

```ts
import { KeyttenError } from "keytten";

try {
  await keytten.signEvent(event);
} catch (error) {
  if (error instanceof KeyttenError && error.code === "identity_mismatch") {
    // Another account is chosen in the extension or in Nosskey.
  }
}
```

| `code` | Meaning |
| --- | --- |
| `not_logged_in` | Nobody is logged in, or the user logged out meanwhile |
| `session_changed` | The user logged in anew or switched accounts meanwhile |
| `read_only` | A [view-only login](#view-only-logins-npub) cannot sign or encrypt |
| `identity_mismatch` | The extension, the signer app or Nosskey answered for another account |
| `signer_unavailable` | The extension or the signer app cannot be reached |
| `invalid_event`, `invalid_result` | The event to sign, or what came back, is not a proper one |
| `nip44_…` | See [encryption](#encryption) |
| `destroyed` | Called after `destroy()`. `open()`, `openAccount()` and `switchAccount()` reject with it too |

- Other failures of remote signers and Nosskey have the same codes as the `error` of a login, such as `timeout` and `declined`.
- An error of the extension or the signer app itself comes as it is, so it is no `KeyttenError`.
- With the `<script>` tag, check `error.name === "KeyttenError"` instead of `instanceof`.

### Several accounts

Every account the user logs in with stays on the device until its logout. The account screen switches between them, adds one and logs them out one by one, and the login dialog lists them while logged out. Your page has nothing to prepare.

To show a list of your own:

```ts
keytten.accounts.subscribe((accounts) => {
  // An array of { pubkey, method, current, kept }.
});

const result = await keytten.switchAccount(pubkey);
if (!result.ok && result.error === "identity_mismatch") {
  // The extension or Nosskey has another account chosen.
}
```

- Until a switch succeeds, the current account stays logged in. Giving it up changes nothing.
- A key protected by a password or passkey is unlocked again on each switch, so that the keys of accounts not in use are not kept unlocked.
- An extension and Nosskey only work with the account chosen there. If it is another one, the switch fails and the dialog says how to choose it.
- An account whose key is not saved (`kept: false`) is logged out by a switch. The account screen says so first.
- Each tab has its own current account, so a switch in another tab changes nothing here. An account that another tab logs out, or signs in to by another method, is logged out here.
- A login saved by 0.2.0 or earlier is in the list from the start.
- `multipleAccounts: false` allows one account at a time. If you change to it later, the keys of the other accounts stay on the device and no screen shows them. Remove them with `removeAccount()` first.

### New accounts

When `methods` includes `"nsec"`, the login dialog shows "Create a new account" below the methods. It makes a secret key, has the user keep a copy, and then asks how to save it and logs in.

- The key is hidden until the user asks to see it, and can be copied. A copied key may stay in the clipboard history.
- The key is saved nowhere until the user has chosen how and logs in. Closing the dialog before that asks first, because the key is lost; going back asks only when the key was shown or copied; `close()`, `switchAccount()` and `destroy()` do not ask.
- After login, it asks for a name (optional) and publishes the name and a list of relays only when the user presses "Publish" ([see below](#publishing-a-new-account)).

A site for newcomers can start right there. "Back" on that screen leads to the login.

```ts
startButton.onclick = () => keytten.open({ startWith: "createAccount" });
```

It starts where `open()` does when:

- a saved key waits to be unlocked
- with `multipleAccounts: false`, a key saved on this device would be removed by the new account
- `methods` does not include `"nsec"`

#### Publishing a new account

Nothing says yet what a new account is called, or on which relays to look for its posts. So the dialog asks whether to publish a name (kind 0) and a list of relays (kind 10002, NIP-65). It says beforehand that they cannot be removed completely.

- **Only an account made in this dialog is published.** A login with a key from before (secret key, extension, signer app, Nosskey or npub), an unlock or a switch never publishes anything, since that would replace what the account has.
- With an empty name, only the list of relays is published. "Start without publishing", or closing the dialog, publishes nothing. The user is logged in either way.
- The account gets four relays at random from these, for a Japanese browser two of each kind. One that cannot be reached, or refuses the events, is left out of the list and another takes its place.
  - World: `nos.lol`, `relay.damus.io`, `relay.primal.net`, `nostr.mom`, `offchain.pub`
  - Japan: `yabu.me`, `relay.nostr.wirednet.jp`, `x.kojira.io`
- The name and the list go to those relays and to `profileRelays`. With `profileRelays: false`, they go to the account's own relays only. This is so with `getProfile` too.
- When no relay takes them, the dialog says so and the user can try again. Closing the dialog while they are sent does not stop it; a logout does.

`publishNewAccount` changes this:

| Value | What it does |
| --- | --- |
| `true` | As above. The default without `onAccountCreated` |
| `["wss://relay.example.com"]` | Uses all of these relays instead, except those that cannot be reached or refuse |
| `false` | Does not ask, and publishes nothing. The default with `onAccountCreated` |

In a `<script>` tag, write `data-publish-new-account="false"` or `data-publish-new-account="wss://relay.example.com"`.

With `onAccountCreated` it is off unless you turn it on, so that a site that already publishes there does not do so twice or replace what was published. To use both, also pass `publishNewAccount: true`, and publish neither the name nor the relays in `onAccountCreated`.

To ask for the name in your page and publish it yourself:

```ts
const keytten = createKeytten({
  appName: "My Client",
  onAccountCreated: async (pubkey) => {
    const name = await askName(); // Your own form.
    const event = await keytten.signEvent({
      kind: 0,
      content: JSON.stringify({ name }),
      tags: [],
      created_at: Math.floor(Date.now() / 1000),
    });
    await publish(event); // To your relays.
  },
});
```

### View-only logins (npub)

The user logs in with a public key (npub) alone and views the site as that account. Nothing can be signed or encrypted. It is not offered by default; add `"npub"` to `methods` to use it.

```ts
const keytten = createKeytten({
  appName: "My Client",
  methods: ["nip07", "nosskey", "nip46", "nsec", "npub"],
});

keytten.session.subscribe(({ canSign }) => {
  postButton.hidden = !canSign;
});
```

- **It proves nothing about who the user is.** Anyone can enter someone else's npub. `isAuthenticated` is `true`, so do not use it to decide who may see something private.
- A view-only login has `"npub"` as its `method` in `session` and `accounts`, and `canSign` in `session` is `false`.
- `signEvent()` and `nip44` always reject with `read_only`. At `window.nostr`, `getPublicKey()` answers and `signEvent()` rejects with `read_only`.
- The field takes `npub1…` and `nprofile1…`, also with `nostr:` in front. A key in hex is refused, because a secret key looks the same. A secret key (nsec) is removed from the field at once and the user is told. It is neither saved nor logged.
- An account that is on this device in a way that can sign cannot be made view-only (`account_can_sign`), so that no saved secret key is lost. With `multipleAccounts: false`, a saved secret key of another account also stops it (`saved_key_exists`). Both work after a logout.
- Logging in later to the same account with a key, or any other way that can sign, takes its place.
- Going back to 0.3.1 or earlier, or having such a page open in another tab, can drop view-only accounts from the list. Other accounts and their keys stay.

### Encryption

`nip44` encrypts and decrypts (NIP-44) with the key of the account that is logged in. `pubkey` is the other side's public key as 64 lowercase hex characters, not an npub. For what only the user should read, pass the account's own key.

```ts
const payload = await keytten.nip44.encrypt(otherPubkey, "hello");
const text = await keytten.nip44.decrypt(otherPubkey, payload);
```

| Method | What happens |
| --- | --- |
| Secret key | Done in the page, without asking |
| Browser extension | Done by the extension. One without `nip44` fails with `nip44_unsupported` |
| Remote signer | Done by the signer app. To ask for it in advance, add `"nip44_encrypt"` and `"nip44_decrypt"` to `permissions`. They are asked for at login, so people who are already logged in get them with their next login. Until then the signer app asks each time, or refuses |
| Nosskey | nosskey.app asks for a confirmation each time, for encrypting and for decrypting. It uses the key of the account chosen there at that moment; keytten does not check that it is the one logged in |

- The error's `code` [tells failures apart](#telling-failures-apart). `nip44_invalid_pubkey` (not a public key), `nip44_invalid_plaintext` (an empty text) and `nip44_invalid_payload` (not a NIP-44 version 2 payload) come before the signer is asked. `nip44_invalid_result` means that the answer cannot be the result. Any other error is the extension's or the signer app's own.
- NIP-04, the older way for direct messages, is not supported.

### A button in the corner

With `accountButton: true`, a round button appears at the bottom right while someone is logged in or their key is locked. It opens the same screen as `openAccount()`, so people can log out and switch accounts on a site that has no such controls.

- The place is `"bottom-right"`, `"bottom-left"`, `"top-right"` or `"top-left"`. The CSS variable `--keytten-button-offset` (default `16px`) sets the distance from the edges, and `--keytten-button-offset-x` and `--keytten-button-offset-y` set one direction only. They need a unit: write `0px`, not `0`, or the position is ignored.
- The last login comes back without a call to `restore()`.
- It is not shown while logged out. Your page calls `open()`, or code calls [`window.nostr`](#as-windownostr), to start a login.
- Showing the button loads the dialog's code early (about 18 KB with gzip). If that fails, it is tried up to three more times. Some browsers do not retry a failed `import` until the page reloads.

### A button anywhere

`target` puts the button inside an element of your page, such as an empty one in the header.

```html
<header>My Client <span id="account"></span></header>
```

```ts
createKeytten({
  appName: "My Client",
  accountButton: { target: "#account", showName: true },
});
```

With a `<script>` tag, add `data-account-button-target="#account" data-account-button-show-name`.

- `target` is a CSS selector or an element. With a selector, the button goes at the end of the first match, also when your page makes that element later or makes it again with each screen. While there is none, the button is not shown.
- `showName: true` shows the name beside the picture, or a short npub when there is no name. A long one is cut short. It works in a corner too: `{ position: "top-right", showName: true }`.
- CSS variables set the shape and size, also of the corner button.

```css
#account {
  --keytten-button-size: 32px;  /* default 44px */
  --keytten-button-radius: 6px; /* the corners: 0 is square, and without this it is round */
}
```

For the corner button, set them on `:root`. On `:root`, `--keytten-button-radius` also shapes the account pictures in the dialog; on `#account`, it changes only the button. About 44px is easier to press on a phone.

### Names and pictures

The account screen and the button show the name and picture of the profile (the button has the name only as its accessible name, unless `showName` is on). A gray shape stands in while they are looked up, and a short npub when there are none. On the account screen the npub can be read all along. By default, keytten reads them from these public relays:

`wss://directory.yabu.me/`, `wss://purplepag.es/`, `wss://indexer.coracle.social/`, `wss://user.kindpag.es/`, `wss://profiles.nostr1.com/`

**The relays learn the public key of the account that is logged in, and the user's IP address.** If that is a problem, name other relays, or turn it off with `false`, which shows only the npub.

```ts
createKeytten({
  appName: "My Client",
  profileRelays: ["wss://relay.example.com"], // or false
});
```

- They are asked only when a screen or the button shows the account that is logged in. Without the button, and until the account screen opens, nothing is asked.
- Nobody is asked about before logging in, and neither is a locked account or one that is only in the list: a relay that is asked about several at once learns that they are one person's. Their names and pictures are the ones found while they were logged in, which stay on this device (`localStorage`) until they log out.
- A relay can still guess it from accounts used one after another, since the questions come from the same IP address.
- What was found is not asked for again for an hour, or for a minute when the account screen opens. A changed name can take that long to show.
- Signatures are checked, and the newest profile is used. Pictures must be `https:`. The host of a picture sees the user's IP address too, when it loads.
- This is separate from `signerRelays`, which are for remote signers.

If your site already has the profiles, pass `getProfile`. keytten then uses only that and asks no relay. A [new account](#publishing-a-new-account) that the user publishes still goes to `profileRelays`; `profileRelays: false` stops that too.

```ts
createKeytten({
  appName: "My Client",
  getProfile: async (pubkey) => {
    const profile = await myProfiles.get(pubkey);
    return profile && { name: profile.display_name || profile.name, picture: profile.picture };
  },
});
```

It is called for each account shown, each time a screen opens, and when the button's account changes. A gray shape is shown while it waits, and the npub when it fails, gives `null` or takes more than 8 seconds. A name and picture found before stay. A profile found for the screen also reaches the button. If you are still fetching the profile, return a promise that waits for it, not `null`. Pictures must be `https:`, `data:image/` or `blob:`.

## Options

| Name | Default | Meaning |
| --- | --- | --- |
| `appName` | (required) | Name shown by a remote signer and in the passkey manager |
| `methods` | `["nip07", "nosskey", "nip46", "nsec"]` | Methods to offer, in order: browser extension, Nosskey, remote signer, secret key. [View-only](#view-only-logins-npub) `"npub"` is offered only when listed |
| `multipleAccounts` | `true` | `false` allows one account at a time ([several accounts](#several-accounts)) |
| `permissions` | none | Permissions to ask a remote signer for in advance, such as `["sign_event:1", "nip44_encrypt"]`. Public key read is always requested |
| `signerRelays` | a few public relays | Relays for remote signers (`wss://`, or `ws://` on the same device for development) |
| `storagePrefix` | `"keytten:"` | Prefix for saved data keys. Use a distinct prefix per client on the same origin. **Changing it later loses saved logins** |
| `windowNostr` | `false` | Also answers at `window.nostr` ([see below](#as-windownostr)) |
| `locale` | the browser's language | `"ja"` or `"en"` |
| `theme` | `"auto"` | `"light"`, `"dark"`, or `"auto"` |
| `colors` | keytten's own | Background and accent colors ([appearance](#appearance)) |
| `allowPlainStorage` | `false` | Also offers saving an nsec without encryption |
| `accountButton` | `false` | `true` or a place for [a corner](#a-button-in-the-corner), or `{ target }` for [anywhere](#a-button-anywhere) |
| `profileRelays` | [five public relays](#names-and-pictures) | Relays to query for the logged-in account's name and picture, or `false` |
| `getProfile` | none | Function returning a profile name and picture, replacing `profileRelays` queries ([names and pictures](#names-and-pictures)) |
| `publishNewAccount` | `true`, or `false` with `onAccountCreated` | Prompts to publish name and relays for new accounts. Accepts a relay list ([publishing a new account](#publishing-a-new-account)) |
| `onAccountCreated` | none | Called once with the public key after a new account is created and the dialog closes ([new accounts](#new-accounts)) |
| `logger` | `console` | Where logs go |

## Secret keys

- The user chooses how a key is saved. The first choice is a passkey where passkeys work, and a password (NIP-49) otherwise.
- Without that passkey or password, the saved key cannot be recovered.
- A key is saved per account. Logging in to the same account another way removes its saved key, so the dialog asks first (a login started through `core` does not ask). With `multipleAccounts: false`, logging in with another account removes the key too; the list of methods says so first.
- The list of accounts holds only their methods and public keys. The names and pictures found on relays are saved beside it. Other scripts of the same origin can read from it which public keys are logged in.
- The account screen can change how the key is saved, or its password. As for an export, the user first gives the current password or uses the passkey. A key that is not saved can be saved by entering the nsec again. After a failure, a cancel or a closed page, what was saved before stays. Your site sees `kept` change in `accounts`, and no change of `session`.
- Logging out removes the account's saved key too. The account and unlock screens ask before they remove it; `logout()` does not.
- The account screen can export the key, encrypted with a password (ncryptsec, NIP-49) or as the nsec itself. The user first gives the current password or uses the passkey, as the key is saved. A key saved without encryption is exported without a check. One that is not saved cannot be exported, and has no button for it. What is exported stays hidden until the user presses the show button. Your site's code cannot start an export and is not told about one.
- The user can also log in with an ncryptsec and its password. The first choice is to save it as it is, and saving it without encryption is not offered. One that takes too much computing to open (a scrypt `LOG_N` above 18) is refused.
- During an nsec login the key is in the page's memory. It is not protected from other scripts in the same page.

## Remote signers and Nosskey

- A remote signer connects with a QR code, or with a link that opens a signer app on the same device. A `bunker://` URL works too. The secret of the connection is saved encrypted, with a key that stays in this browser. Where that is not possible, as on a plain `http` site or when the browser's storage for it (IndexedDB) does not work, it is saved unencrypted.
- A phone cuts the page's connections while the signer app on it is open. keytten connects again when the page is back, and picks up the approval if a relay kept it. If none did, the user approves once more: the same link still works for a login, and a signature fails within two minutes of the return, so that your page can ask again.
- When the signer app wants an approval on a web page (`auth_url`), as signers that run on the web do, keytten shows that page's domain and a button to open it. It never opens the page by itself. Once the user approves there, the login, signature or encryption goes on. It fails after 5 minutes, or when the user gives up. Only `https:` pages are offered.
- This is not offered while a saved login is checked in the background after a reload. If that check needs an approval, signatures fail, and the user has to log in again.
- Logging a remote signer's account out removes the saved connection and then tells the signer app. That may not arrive, so the app can still list the connection.
- Chrome (147 and later) may ask whether the page can access other apps and services on this device. It asks when the signer app, or a `bunker://` URL, names a relay that runs on the device itself, such as `ws://127.0.0.1:4869`, and keytten connects to it. keytten does not look for other apps. If the user allows it, that relay is used too. If the user blocks it, logging in and signing still work over the signer's other relays. If the signer names only relays on the device, blocking makes the login fail, and so can an answer that takes more than about five seconds; after allowing it, the user can log in again.
- Nosskey shows its confirmation from nosskey.app for the login and for each signature, encryption and decryption. keytten puts it in the page, so there is nothing for you to prepare.
- Nosskey needs https and a browser with passkeys. Where it cannot be used, the list of methods says why. On `http://localhost` a login works but signing does not, because the browser refuses passkeys inside the iframe.

## As `window.nostr`

With `windowNostr: true`, code written for a browser extension (NIP-07) uses keytten's login without changes.

```ts
createKeytten({ appName: "My Client", windowNostr: true });

const pubkey = await window.nostr.getPublicKey(); // Shows the dialog when logged out.
```

- Only `getPublicKey()` and `signEvent()` are there. `nip04` and `nip44` are left out, so code can check for them. To encrypt, use [`keytten.nip44`](#encryption): at `window.nostr`, any script in the page could read direct messages without asking during a secret key login.
- A call while logged out shows the dialog, and rejects with `not_logged_in` if it is closed. Calls at the same time share one dialog. Code that calls as soon as the page opens makes the dialog appear at once.
- A real extension is kept aside and used for the "Browser extension" login, also when it arrives late. If an extension redefines `window.nostr`, keytten does not take it back, and the extension answers directly. An extension that does not install itself when `window.nostr` already exists cannot be found.
- **Code that uses `window.nostr` is not told when the account changes**, because NIP-07 has no such notice. It may keep the old public key and get a signature from the new account. Use `session.subscribe` to update the page, or reload it as below. Reloading loses unsaved text, a key protected by a password or passkey must be unlocked again, and a login with an unsaved key ends.

  ```js
  let last = "";
  keytten.session.subscribe(({ pubkey }) => {
    if (last && last !== pubkey) location.reload();
    last = pubkey;
  });
  ```
- **During an nsec login, any script in the page can ask for signatures without the user being asked.** Do not use this option on a page that loads scripts you do not trust.

## Appearance

Give a background and an accent color (buttons and links), and the other colors are worked out so that texts, lines and the text on buttons can be read on these two.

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

- Write a color as `#rgb` or `#rrggbb`. One of the two is enough.
- `dark` is for the dark theme. A color it leaves out is the same as in the light theme.
- The two are used as they are. Where the accent color is hard to read on the background, only the text of links moves to one that can be read. A button that would be lost in the background gets a line around it.
- With the `<script>` tag, use `data-colors-background`, `data-colors-accent`, `data-colors-dark-background` and `data-colors-dark-accent`.

### CSS variables

The page's CSS does not reach the dialog, which is in a Shadow DOM. These CSS variables do, and win over `colors`:

```css
:root {
  --keytten-accent: #7a3fb5;
  --keytten-on-accent: #fff;
  --keytten-radius: 12px;
}
```

The variables for colors and shapes are `--keytten-accent` (buttons), `-on-accent` (text on buttons), `-accent-text` (text links and highlighted borders), `-surface`, `-surface-raised`, `-text`, `-text-soft`, `-line`, `-danger`, `-radius` and `-font`. The account button has `--keytten-button-size` and `-button-radius`, and `-button-offset`, `-button-offset-x` and `-button-offset-y` for its distance from the corner. A color applies to both the light and the dark theme, so switch it in your page if they should differ. No other color is worked out from one that a variable changes.

### Content Security Policy

A page with a Content Security Policy needs:

- `'unsafe-inline'` in `style-src`, for the dialog's `<style>` elements
- `wss:` in `connect-src` for remote signers, since the signer app may choose the relay
- the profile relays in `connect-src`, for names (the `wss:` above covers them). Without them, the npub is shown
- the relays above and the profile relays in `connect-src`, for publishing new accounts (`wss:` covers them). Without them, the dialog says that it could not publish
- `https:` in `img-src`, for pictures, since everyone's is somewhere else. If you pass `getProfile`, the host of its pictures is enough
- `https://nosskey.app` in `frame-src` for Nosskey
- `https://cdn.jsdelivr.net` in `script-src`, if you load the script from there

## Installing next to `keytten-core`

If your site also lists `keytten-core` as a direct dependency, npm stops when the site's own `nostr-tools` is older than 2.25.2. Install only `keytten`, or update `nostr-tools`. With `keytten` alone, npm adds its own copy of the newer version, which makes your bundle larger.

## Not tested yet

- Signer apps on iPhone.
- A real signer app that wants an approval on a web page (`auth_url`).
- Names and pictures read from the real relays by keytten itself, without `getProfile`.
- Making a new account on iPhone.
- Exporting a secret key and logging in with an ncryptsec on a phone.
- Changing how a secret key is saved, on a real device.
- Whether the keyboard covers the fields on iPhone.
- Autofill from password managers other than Bitwarden. Some do not support fields inside a Shadow DOM.

Browser extensions, signer apps, Nosskey and keys protected by a passkey were tried by hand on a PC, Android and iPhone in December 2026, and so was encryption with an extension, a signer app and Nosskey ([what was tried](../../docs/PACKAGE_RELEASE.md#実機で確認した記録), in Japanese). The automated tests use stand-ins for extensions, signer apps and nosskey.app.

The build targets Chrome and Edge 107, Firefox 104 and Safari 16, or newer.

## Development

The source is in the [eHagaki repository](../../README.md). `npm run dev:keytten-demo` opens the [demo](../../examples/keytten-demo/) at `http://localhost:5181/`. How to publish a version is described in [docs/PACKAGE_RELEASE.md](../../docs/PACKAGE_RELEASE.md) (in Japanese).

## License

MIT. `THIRD_PARTY_LICENSES.md` lists the licenses of the packages and icons inside the built files.
