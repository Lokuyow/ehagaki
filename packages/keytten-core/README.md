# keytten-core

[日本語](README.ja.md)

Login for Nostr clients, without any UI: signers for a secret key (nsec), browser extensions (NIP-07), remote signers (NIP-46) and Nosskey, storage for keys (NIP-49 and passkeys), and a session layer that puts them together. It comes from the login code of [eHagaki](../../README.md) and uses no framework.

For a ready-made dialog, use [`keytten`](../keytten/README.md), which is built on this package.

This is an early version (0.x): a minor release may change the API. The Japanese README has more detail than this one on each module.

The [changelog](../keytten/CHANGELOG.md) says what each version changed. If you find a security problem, please [report it privately](../../SECURITY.md).

## Install

```
npm install keytten-core nostr-tools
```

It needs `nostr-tools` 2.25.2 or newer; npm stops if your site has an older one. Add the packages for the methods you offer. They are optional peer dependencies, so npm does not install them for you.

| Package | Needed for |
| --- | --- |
| `nosskey-iframe` | Nosskey (`nosskey/nosskeyService`) |
| `rx-nostr` | the types of the NIP-42 authenticator (`nip42`) |

Import each module by its own path. There is no single entry, so what you do not import is not loaded.

```ts
import { createLoginSession } from "keytten-core/loginSession";
```

## Example

`createLoginSession` handles the login for each method, the restore after a reload, the cleanup when the account changes, and the logout. Pass it only the methods you offer.

```ts
import { createLoginSession, createStorageLoginSessionRecord } from "keytten-core/loginSession";
import { Nip07AuthService } from "keytten-core/nip07AuthService";
import { createBrowserClientKeyProtection } from "keytten-core/nip46/clientKeyProtection";
import { Nip46Service } from "keytten-core/nip46Service";
import { createInlineNip49Codec } from "keytten-core/nip49";
import { createLoginStorageKeys } from "keytten-core/storageKeys";

const storageKeys = createLoginStorageKeys("my-client:");

const login = createLoginSession({
  storage: localStorage,
  storageKeys,
  record: createStorageLoginSessionRecord(localStorage, "my-client:session"),
  nsec: { nip49Codec: createInlineNip49Codec() },
  nip07: { service: new Nip07AuthService(window) },
  nip46: new Nip46Service({
    clientMetadata: { name: "My Client", url: location.origin },
    permissions: ["get_public_key", "sign_event:1"],
    storageKeys,
    clientKeyProtection: createBrowserClientKeyProtection({
      databaseName: "my-client-device-keys",
      additionalData: "my-client:nip46-client-key:v1",
    }),
  }),
  // Removes the previous account's saved data when another one logs in.
  forgetPreviousAccount: true,
});

const restored = await login.restore();
if (restored.status === "locked") {
  // Ask for the password, then: await login.unlockWithPassword(password)
}

login.session.subscribe((session) => {
  // Update the page from session.isAuthenticated and session.pubkey.
});

// For a signer app on the same phone, which cuts the page's connections while it is open.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") login.renewConnection();
});

const result = await login.loginWithNip07();
if (result.ok) {
  const signer = await login.createAuthService().getEventSigner();
  const event = await signer.signEvent({
    kind: 1,
    content: "hello",
    tags: [],
    created_at: Math.floor(Date.now() / 1000),
  });
}
```

The [minimal client](../../examples/minimal-login-client/README.md) (in Japanese) uses every method, with passkeys and Nosskey too.

## Modules

| Path | Contents |
| --- | --- |
| `loginSession` | `createLoginSession`, the session layer above (from 0.4.0 also with an ncryptsec, `loginWithNcryptsec`, which saves it as it is by default, and from 0.5.0 [`changeSecretKeyStorage`](#changing-how-a-key-is-saved); with `npub: true` also view-only logins by public key, `loginWithNpub`), and `createStorageLoginSessionRecord` |
| `loginAccounts` | `createStorageLoginAccountRecord`, the record for [several accounts](#several-accounts) |
| `sessionSigner` | `resolveSessionSigner`, which picks the signer for the current login |
| `nostrAuthService` | `NostrAuthService`: signs for the session, checks every signed event against the request, and builds NIP-98 headers |
| `nip44` | `Nip44Cipher`, the `encrypt` and `decrypt` of a signer's `nip44`, `Nip44Error` and `isNip44Payload` |
| `nip42` | `createNip42Authenticator` for rx-nostr, and `validateAuthEvent` |
| `secretKeySigner` | `createSecretKeySigner`, which signs and encrypts with an nsec |
| `sessionSecretKey` | `readSessionSecretKey`, which reads an nsec only if it belongs to the session |
| `sessionLiveness` | Checks that the session did not change during an operation. Asking for a signer in a view-only login throws `ReadOnlySessionError` (`code: "read_only"`), a kind of `AuthenticationRequiredError` |
| `signedEventResult` | Checks a signed event against what was asked for |
| `session`, `authSessionSink`, `storedSecretKey` | Types for the session and saved keys |
| `keyStorage` | `KeyStorage`, which saves and reads secret keys |
| `storageKeys` | `createLoginStorageKeys`, the `localStorage` keys made from your prefix |
| `nip49` | ncryptsec encryption and decryption. Use `decryptNcryptsec` for pasted or saved values; it refuses a scrypt cost that is too high |
| `secretKeyExport` | From 0.4.0. `exportNcryptsec`, which encrypts a saved key for a backup, and `exportNsec`, which gives the nsec itself. Both first ask for the password, passkey or nsec that the way the key is saved calls for (`exportNsec` refuses a key that is not saved). Show the result to the user only, and do not save or log it: an ncryptsec can be opened offline by anyone who guesses the password, and whoever learns the nsec has the account for good |
| `passkeyUnlock`, `passkeyUnlockStorage`, `passkeyErrorDetail` | Protect a saved key with a passkey (WebAuthn PRF) |
| `nip07AuthService`, `nip07Types` | `Nip07AuthService`, which waits for an extension, reads its public key, signs and encrypts |
| `nip46Service` | `Nip46Service` for `bunker://` and `nostrconnect://` |
| `nip46/types`, `nip46/constants`, `nip46/relayUrls`, `nip46/clientKeyProtection`, `nip46/sessionStorage` | Types, defaults and helpers for NIP-46, and the saved session |
| `nip46ErrorMessages` | `Nip46Error`, whose `code` tells failures apart |
| `nosskey/nosskeyService`, `nosskey/nosskeyErrors` | `createNosskeyService` and `NosskeyError` |
| `relayUrl`, `keys` | Checks for relay URLs and keys. From 0.3.0, `generateNsec` makes a new secret key; saving it and giving the user a copy is up to you |
| `logger` | `LoginLogger`, the type of a log destination. `console` fits |

Only these modules can be imported. The other files in the package are internal.

## Several accounts

From 0.3.0. Pass a record that keeps a list, and leave out `forgetPreviousAccount`. A login then adds an account, and the keys and sessions of the others stay on the device.

```ts
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";

const login = createLoginSession({
  // …
  record: createStorageLoginAccountRecord({
    storage: localStorage,
    // The key you used so far: people stay logged in.
    sessionKey: "my-client:session",
    accountsKey: "my-client:accounts",
    // Each tab keeps its own account, and hears when another tab logs it out.
    tab: { storage: sessionStorage, key: "my-client:tab-account" },
    events: window,
  }),
  // Asked before a login by another method removes the account's saved secret key.
  confirmKeyRemoval: async (pubkey) => confirm("…"),
});

login.accounts.subscribe((accounts) => {
  // Each has method, pubkey and kept. The current one is login.session.value.pubkey.
});

const result = await login.switchAccount(pubkey);
if (result.status === "locked") {
  // Unlock as after a reload. login.cancelLogin() stays with the current account.
}

login.removeAccount(pubkey); // Logs one account out and removes what is saved for it.
```

- Only the current account's secret key is in memory. Coming back to an account asks for its password or passkey again.
- `logout()` logs out the current account. No other account takes its place.
- An extension and Nosskey choose the account themselves. When another one is chosen there, `switchAccount` fails with `identity_mismatch`, and the current session stays.
- An nsec that is not saved (`kept: false`) is gone once the user leaves the account.
- Any script in the page can read the list, so it can tell which accounts belong to the same person.

## Changing how a key is saved

From 0.5.0. This saves the key of the account that is signed in with an nsec another way, or with another password.

```ts
const result = await login.changeSecretKeyStorage("passkey", { currentPassword });
```

- The user first shows that the key is theirs. A key encrypted with a password needs `currentPassword`, one behind a passkey asks for the passkey, and one that is not saved needs the `nsec` again. A plain key needs nothing.
- `encrypted` needs the new `password`. `none` removes the saved key, so make sure that the user has a copy.
- The new form is saved before the old one goes. After a failure, `cancelLogin` or a logout, nothing has changed. A storage that cannot be read changes nothing either: it fails with `storage`. It fails with `changed_elsewhere` when another tab saved the key anew meanwhile, or signed the account in by another method.
- The session stays the same. `kept` in `accounts` changes when `none` is chosen or left.

## Encryption

From 0.2.0. The signer of `getEventSigner()` also has `nip44` (NIP-44), when the login can encrypt:

```ts
const signer = await login.createAuthService().getEventSigner();
if (signer.nip44) {
  const payload = await signer.nip44.encrypt(otherPubkey, "hello");
  const text = await signer.nip44.decrypt(otherPubkey, payload);
}
```

- `otherPubkey` is 64 lowercase hex characters. Use the account's own key for what only the user should read.
- Only an extension without `nip44`, or a signer of your own without it, leaves it out.
- A remote signer asks its user, or refuses, unless you put `nip44_encrypt` and `nip44_decrypt` in `permissions`. They are asked for at login, so people who are logged in get them with their next login.
- Nosskey asks for an approval each time.
- A bad key, an empty text or something that is not a NIP-44 payload throws a `Nip44Error` before the signer is asked. So does an answer that cannot be the result, such as readable text for an encryption. Other errors are the signer's own.
- NIP-04 is not supported.

## Names of saved data

You choose these names; there are no defaults. **Do not change them once people use your client.** Saved logins would be lost, and saved keys could no longer be opened.

- The prefix of the `localStorage` keys: `createLoginStorageKeys(prefix)`. It cannot contain `secret-key` or `nip46-`.
- The key of the session record: `createStorageLoginSessionRecord(storage, key)`, or the `sessionKey` and `accountsKey` of `createStorageLoginAccountRecord`.
- For a saved NIP-46 session, the IndexedDB name and additional data in `createBrowserClientKeyProtection`.
- For passkeys, the `hkdfInfo` in `createPasskeyUnlock`.

Two clients on the same origin need different names.

## Good to know

- The package has no text for the screen. Failures carry a code (`NosskeyError.code`, `Nip46Error.code`, or `error` in a login result), and your client words them.
- When something was thrown, a failed login result also has it as `cause`. Use it for logs only: it can hold a remote signer's own text.
- Logs hold phases, outcomes, counts and caught errors, never keys, tokens or the contents of requests. Pass `logger` to send them elsewhere.
- The client key of a saved NIP-46 session is encrypted if you pass `clientKeyProtection` and the browser has IndexedDB and WebCrypto (https). Otherwise it is saved unencrypted.
- A phone cuts a page's connections while another app is open. `renewConnection()` connects to the relays again and asks for the answer that came meanwhile. A relay that keeps NIP-46 events for a few minutes still has it; from any other relay it is lost, and the user has to approve again.
- A remote signer or a `bunker://` URL can name a relay on the user's own device (`ws://127.0.0.1:4869` and the like). Chrome (147 and later) then asks whether the page can access other apps and services on this device. If the user blocks it, the signer's other relays are used. If there are none, the login fails with `final_local_relay_unreachable`, or with `relay_connection_failed` for a `bunker://` URL.
- When a remote signer wants an approval on a web page (`auth_url`), `Nip46Service` calls `onApprovalNeeded` with `{ url, signal, cancel }`, and the login, signature or encryption waits up to 5 minutes for it. The URL comes from the signer and can hold a secret: show the user its host (`new URL(url).host`), open it only when they press something (with `noopener`), and do not load, save or log it. It is always `https:`, without a user name in it. Take your screen away when `signal` aborts, and call `cancel` when the user gives up. Without `onApprovalNeeded`, a login fails with `auth_challenge`, and a signature or an encryption waits for 60 seconds, in case the user approves in the signer app, and then fails with the same code.
- After a `bunker://` login or a restore, the remote signer is asked for its relays (`switch_relays`) in the background, and the session moves there if it answers there.
- A logout removes the saved session first and then tells the remote signer (`logout`). That may not arrive, so the signer app can still list the connection.
- Relay URLs are always checked, and the check cannot be replaced.
- `NostrAuthService` stops when the session changes while it waits for a signature.
- The page's memory holds the key during an nsec login. It is not protected from other scripts in the same page.
- The package is ESM only. Its types use the DOM types, and `nip42` may need `ESNext` in TypeScript's `lib`, because of rx-nostr's own types.

## Not tested yet

Signer apps on iPhone. Browser extensions, signer apps, Nosskey signing on an https site and keys protected by a passkey were tried by hand through [`keytten`](../keytten/README.md) on a PC, Android and iPhone in December 2026, and so was encryption with an extension, a signer app and Nosskey. The automated tests use stand-ins for signers, extensions and nosskey.app.

## Development

The source is in the [eHagaki repository](../../README.md). Design notes are in [docs/AUTH_ARCHITECTURE.md](../../docs/AUTH_ARCHITECTURE.md), and the steps for publishing in [docs/PACKAGE_RELEASE.md](../../docs/PACKAGE_RELEASE.md) (both in Japanese).

## License

MIT
