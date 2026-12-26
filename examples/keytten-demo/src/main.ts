import { generateSecretKey } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { createKeytten, type KeyttenOptions } from "keytten";

const picture = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#f3b562"/><circle cx="20" cy="16" r="8" fill="#5b3a1e"/><rect x="6" y="27" width="28" height="13" fill="#2f7a6b"/></svg>');

async function look(accountButton: KeyttenOptions["accountButton"], profile: { name?: string; picture?: string } | null, theme: "light" | "dark" = "light"): Promise<void> {
    const keytten = createKeytten({
        appName: "look", storagePrefix: `look-${Math.random()}:`, methods: ["nsec"], locale: "ja", theme, accountButton,
        getProfile: () => profile,
    });
    await keytten.restore();
    await keytten.core.loginWithNsec(nsecEncode(generateSecretKey()), "none");
}

const cat = { name: "ねこ太郎", picture };
await look({ target: "#round" }, cat);
await look({ target: "#round-small" }, cat);
await look({ target: "#square" }, cat);
await look({ target: "#soft" }, cat);
await look({ target: "#name", showName: true }, cat);
await look({ target: "#name-soft", showName: true }, cat);
await look({ target: "#long", showName: true }, { name: "とても長い名前のアカウントです", picture });
await look({ target: "#dark", showName: true }, null, "dark");
await look({ target: document.querySelector("#inline")! }, null);
await look("bottom-right", cat);
await look({ position: "bottom-left", showName: true }, cat);
