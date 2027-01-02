# Changelog

[日本語](CHANGELOG.ja.md)

What changed in `keytten` and [`keytten-core`](../keytten-core/README.md) for the sites that use them. Both always have the same version number. What matters only to code that uses `keytten-core` directly is under "keytten-core". Dates are in Japan time.

**Before you upgrade** lists what may need a change in your site.

## Unreleased

<!-- How to add to this: docs/PACKAGE_RELEASE.md, 変更履歴の書き方 -->

Not on npm yet.

### Added

- `signEvent(event, { signal })` takes an `AbortSignal` to give a signature up. The approval that Nosskey or a remote signer shows in the page goes away too. `signEvent(event)` works as before.
- `open({ startWith: "createAccount" })` starts at making a new account. Going back from there leads to the login. `open()` without it works as before.
- `setLocale(locale)` and `setTheme(theme)` change the language and the theme after `createKeytten`. What is open and the account button change at once, and everything typed stays.

### Changed

- Where an error message about Nosskey names `nosskey.app`, that is now a link that opens the site in a new tab.
- Going back from a new account no longer asks first while its key was neither shown nor copied.
- A new account goes on only once its key was shown or copied, and its last button is "Create account" in place of "Log in".

## 0.6.0 (2026-12-28)

Three names and shapes change so that they are harder to mistake. Logins saved by 0.5.1 and earlier carry over.

### Before you upgrade

- **`relays` is now `signerRelays`** (`data-relays` is now `data-signer-relays`). The old name throws a `TypeError`.
- **`session` has `method` in place of `type`**, as `accounts` does. While nobody is logged in it is `null`, not `"none"`. Write `session.canSign` for `isAuthenticated && type !== "npub"`. In TypeScript, its type is `KeyttenSession` in place of `SessionAuthSnapshot`, which `keytten` no longer exports.
- **Errors have a `code`.** The `message` texts are the same as before, but may change from now on: write `error.code === "not_logged_in"` for `error.message === "not_logged_in"`. The code after `destroy()` is `destroyed`.

### Added

- `canSign` in `session`: `false` for a view-only login, and while nobody is logged in.
- `KeyttenError`, and `KeyttenErrorCode` for its `code`. It also tells when the extension, the signer app or Nosskey has another account chosen (`identity_mismatch`), and when the login ended or changed meanwhile (`not_logged_in`, `session_changed`). Both had the same text as other failures. An error of the extension or the signer app itself comes as it is, as before.

### Changed

- `session` no longer has `nosskeySessionGeneration`, which was for keytten itself.

### keytten-core

- Added `SignedEventError` and `SignerMismatchError`, which have a `code`. Their messages are the same as before. The session's shape does not change here.

## 0.5.1 (2026-12-28)

The account pictures in the dialog can have the same shape as the account button. Logins saved by 0.5.0 and earlier carry over.

### Changed

- `--keytten-button-radius` on `:root` now also shapes the account pictures on the account screen, which were always round. A site that already sets it there gets the same shape in the dialog. Without it they stay round, and set on the button's own element it changes only the button.

## 0.5.0 (2026-12-28)

New features and bug fixes. Logins saved by 0.4.0 and earlier carry over.

### Before you upgrade

- **Option values:** `createKeytten` throws a `TypeError` if you pass a `theme` other than the three it knows, or `getProfile` together with a `profileRelays` that has no usable relay (see "Changed").

### Added

- `colors`: give a background and an accent color, and the others, such as texts and lines, are worked out so that they can be read. `dark` sets other colors for the dark theme. Colors set with `--keytten-*` win. In a `<script>` tag these are `data-colors-background`, `data-colors-accent`, `data-colors-dark-background` and `data-colors-dark-accent`.
- The account screen can change how the secret key is saved: with a passkey, with a password or not at all. It can also change the password. The user first gives the current password or uses the passkey.

### Changed

- A `theme` other than `auto`, `light` or `dark` throws a `TypeError`. So does a `profileRelays` without any usable relay, also with `getProfile`.

### Fixed

- The secret key is no longer lost when the browser's storage fails while the key is being saved anew.
- No login screen comes up when the user logs out or switches accounts right after pressing "Add an account".
- `windowNostr` works in a page where reading `window.nostr` throws.
- The password fields no longer take a secret key starting with `nostr:` that a password manager fills in.
- In the login screen, the way to save the key no longer changes to a passkey after the user has begun to enter a new password.
- The export button follows when another tab saves the secret key or removes it.
- When a site aborts a signature or an encryption that it asked for through `createAuthService(signal)`, the request to the remote signer ends too. An approval that is asked for afterwards shows nothing, and one that is shown closes.

### keytten-core

- Added `changeSecretKeyStorage` to `createLoginSession`. It saves the secret key of the account that is signed in another way.
- `loginWithNsec` with `plain` reads the saved key back, and fails with `storage` if it was not kept.
- When the saved key or its passkey record cannot be read, `loginWithNsec` and `loginWithNcryptsec` change nothing and fail with `storage`. With `none`, which saves no key, the user can still log in.
- `cancelLogin` ends the wait for a browser extension at once.
- Aborting the `signal` given to `NostrAuthService` also ends the request to a remote signer.
- Added `readStoredPasskeyUnlockRecord` to `keytten-core/passkeyUnlockStorage`. It tells a missing passkey record from one that could not be read.

## 0.4.0 (2026-12-27)

New features and bug fixes. Logins saved by 0.3.1 and earlier carry over.

### Before you upgrade

- **Publishing new accounts:** in a site without `onAccountCreated`, the dialog now asks after making an account whether to publish its name and a list of relays. Pass `publishNewAccount: false` to not ask. Nothing changes for a site with `onAccountCreated`.
- **Relays learn the public key:** without `getProfile`, keytten now reads the name and picture of the account that is logged in from five public relays. They learn its public key and the user's IP address. If that is a problem, name other relays with `profileRelays`, or pass `false`.
- **CSP:** names and pictures from relays need those relays in `connect-src` and `https:` in `img-src`. Without them, the npub is shown as before.
- **TypeScript:** `KeyttenMethod` now also has `"npub"`. A table with every method, such as `Record<KeyttenMethod, string>`, needs an entry for it.

### Added

- `accountButton` can put the account button inside any element of your page (`target`) and show the name beside the picture (`showName`). In a `<script>` tag these are `data-account-button-target` and `data-account-button-show-name`.
- CSS variables for the account button: `--keytten-button-size`, `--keytten-button-radius`, `--keytten-button-offset-x` and `--keytten-button-offset-y`.
- The list of login methods and the account screen end with keytten's version in small text.
- `profileRelays`: the relays to read the profile's name and picture from, or `false` for none. In a `<script>` tag this is `data-profile-relays`.
- When the signer app wants an approval on a web page, keytten shows its domain and a button to open it. The login, signature or encryption goes on once the user approves.
- An account made in the dialog can publish its name (kind 0) and a list of four relays (kind 10002), after asking the user. `publishNewAccount` changes the relays, in a `<script>` tag `data-publish-new-account`. A login with a key from before publishes nothing.
- View-only logins: with `"npub"` in `methods`, the user can log in with a public key alone. Signing and encryption reject with `read_only`. It is no proof of who the user is, and it is not offered unless you add it.
- During a login with a saved secret key, the account screen can export the key, encrypted with a password (ncryptsec, NIP-49) or as the nsec itself. Your site's code does not get it.
- The secret key login takes an ncryptsec with its password.
- A back button to the account screen from the one that adds an account.
- An account with a secret key says how the key is saved, such as "protected with a passkey".
- A gray shape stands in for the name and picture while they are looked up.

### Changed

- When a signer app refuses a `bunker://` URL with a `secret`, or does not answer, the dialog says that a connection used before may not work again and to make a new one.
- Without `getProfile`, the account screen and the button show the name and picture found on relays, not only the npub.
- The secret key login is called "Secret key (nsec / ncryptsec)" in the list of methods and "Secret key" elsewhere.
- The dialog has fewer and shorter notices.
- The default colors of backgrounds, lines and text are plain greys, without the green tint. Colors set with `--keytten-*` stay.
- The icons are now Google's Material Symbols (Sharp). Nothing more is loaded, and their license (Apache 2.0) is in `THIRD_PARTY_LICENSES.md`.
- Dropped the dependency on `nip07-awaiter`. `keytten-core` waits for a browser extension by itself, and logging in with one works as before.
- Logging out the account of a remote signer also tells the signer app. If the same account is open in another tab, the app may refuse signatures there too.
- After a `bunker://` login or a reload, keytten asks the signer app which relays to use, and moves to them if the app answers there.

### Fixed

- A `bunker://` login waits up to 40 seconds for the signer app to give the public key, and asks again meanwhile. It used to ask once, for 5 seconds.
- When a login with a remote signer or a switch of accounts fails or is given up, the connection in use and the saved login stay as they were in more cases.
- When a key cannot be saved in the newly chosen way, the login fails with `storage` and what was saved before stays.
- The page behind the dialog no longer flashes when the user goes from the account screen to adding an account.
- The password field of the unlock screen no longer takes a secret key that a password manager fills in.
- The unlock screen closes when its account is logged out elsewhere.
- `relay.damus.io` is no longer left out as a closed relay. It now works in `relays` and with signer apps that use it.

### keytten-core

- Added `onApprovalNeeded` to `Nip46Service`, which gets the web page that a remote signer wants an approval on (`auth_url`). Without it, a login still fails with `auth_challenge`, and a signature or an encryption fails with the same code after 60 seconds. It used to wait forever.
- Added `Nip46Service.logoutSavedSession`, which removes the saved session and then tells the signer app. Use it in place of `clearSavedSession` when the user logs out. `createLoginSession` does so by itself.
- With `Nip46Service`, a new login leaves the saved session as it is until you call `saveSession`.
- `Nip46Service.reconnect` fails with `cancelled` when a newer login has taken its place.
- Added view-only logins: pass `npub: true` to `createLoginSession` and call `loginWithNpub`. Asking for a signer then throws `ReadOnlySessionError` (`code: "read_only"`), a kind of `AuthenticationRequiredError`.
- Added `keytten-core/secretKeyExport`. After the check that fits how the key is saved, `exportNcryptsec` returns it as an ncryptsec and `exportNsec` as the nsec.
- Added `loginWithNcryptsec` to `createLoginSession`. By default it saves the ncryptsec as it is.
- `loginWithNsec` returns `invalid_nsec`, instead of throwing, for an nsec that is well formed but holds no valid key.
- When a `nostrconnect://` login moves to relays that the signer app chose and an approval is not given there, it fails with `auth_challenge`, not `final_relay_verification_failed`.
- `nip07-awaiter` is no longer a peer dependency. If you installed it for logins with a browser extension, you can remove it.
- Without `waitNostrFn`, `Nip07AuthService.waitForExtension` waits for `nostr` on the `host` given to the constructor. It used to wait for the browser's `window.nostr` whatever the host. Nothing changes if you pass `window`. With a `signal` that is already aborted, it ends at once.
- Stricter checks that a signer and a saved key belong to the account in use.

## 0.3.1 (2026-12-26)

Bug fixes. Logins saved by 0.3.0 and earlier carry over.

### Before you upgrade

- **`<script>` tag:** `data-window-nostr`, `data-allow-plain-storage` and `data-multiple-accounts` take only `"true"`, `"false"` or no value. With anything else, such as `data-window-nostr="1"`, keytten now stops with an error and does not start.
- **Remote signers:** a login by QR code or link needs the signer app to send back the secret of the link, as NIP-46 says. An app that answers only `ack` can no longer log in this way.
- **keytten-core:** `Nip46Service.connect` takes only a `bunker://` URL, not a NIP-05 name.
- **keytten-core:** `KeyStorage.saveToStorage` refuses an ncryptsec. Save it with `saveEncryptedToStorage`.
- **keytten-core:** if you wrote your own `LoginAccountRecord`, its `clear` now gets `{ thisTabOnly: true }` when other tabs must keep the account.

### Changed

- An account that another tab signs in to by another method is logged out in this tab.
- With a browser extension, the account is checked before decrypting too, as it was before encrypting.

### Fixed

- The wait for a login by QR code or link ends after 5 minutes.
- A login with a remote signer that is given up no longer closes the connection of the one in use.
- When a remote signer is connected again, as after the page was in the background, the connection is kept even if the browser's storage is full.
- A signer app works when its clock is up to a minute behind this device's.
- An answer of a signer that arrives after the same account has logged in by another method is dropped, as it was after a change of account.
- Closing the dialog while a new key is being saved stops the login before asking whether to leave.
- `destroy()` also stops a restore in progress.
- A password of spaces only is refused.
- With `windowNostr`, keytten goes on waiting for the extension when another script has put something else at `window.nostr`.

### keytten-core

- `connect`, `startNostrConnect` and `restoreSessionInBackground` of `Nip46Service` take `claim`, which decides whether the new connection may take the place of the one in use.
- `createNip42Authenticator` and `validateAuthEvent` refuse an event with more than one `relay` or `challenge` tag.

## 0.3.0 (2026-12-25)

Several accounts, and new accounts. Logins saved by 0.2.0 and earlier are in the list of accounts from the start.

### Before you upgrade

- **Several accounts are on by default.** Logging in with another account no longer removes the key saved for the one before, and `logout()` logs out only the current account. For one account at a time, as before, set `multipleAccounts: false` (`data-multiple-accounts="false"` in a `<script>` tag).
- **The login dialog now offers "Create a new account"** when `methods` includes `"nsec"`, which it does by default.

### Added

- `accounts`, `switchAccount(pubkey)` and `removeAccount(pubkey)`. The dialog lists the accounts on the device, and switches between them or logs them out one by one.
- An account can be made in the dialog. `onAccountCreated` gives your page its public key, so that it can publish a first profile; keytten publishes none.

### Changed

- Logging in to the same account by another method asks first when that removes its saved key.
- `getProfile` is called for each account shown, not only for the current one.

### keytten-core

- Added `loginAccounts` with `createStorageLoginAccountRecord`. With that record, `createLoginSession` keeps several accounts (`accounts`, `switchAccount`, `removeAccount`, `stopWatching`). With the record you used before, there is one account, as before.
- Added the option `confirmKeyRemoval`, asked before a login removes a saved key.
- Added `generateNsec` in `keys`.

## 0.2.0 (2026-12-25)

### Added

- `nip44.encrypt` and `nip44.decrypt`, which use the account that is logged in. To ask a remote signer for them in advance, add `"nip44_encrypt"` and `"nip44_decrypt"` to `permissions`.

### Fixed

- A login with a remote signer is done only once it is saved. Before, it could be lost by a reload right after the login.

### keytten-core

- The signer of `getEventSigner()` has `nip44` when the login can encrypt. Added the module `nip44`.
- `Nip46Service.saveSession` returns a promise. Wait for it before you treat the login as done.
- Added the Nosskey error code `cipher_failed`.

## 0.1.0 (2026-12-25)

The first version on npm: a login dialog for browser extensions (NIP-07), remote signers (NIP-46), Nosskey and secret keys (nsec), as a package and as one `<script>` file, and `keytten-core`, the same login without a dialog.
