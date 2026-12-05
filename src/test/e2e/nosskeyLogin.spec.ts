import { expect, test } from "@playwright/test";
import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";

test.use({ trace: "off", screenshot: "off", video: "off" });

test("Nosskey approval supports keyboard and pointer and stays lazy on reload @android-chrome", async ({ page }) => {
    test.setTimeout(60_000);
    const key = generateSecretKey();
    const owner = getPublicKey(key);
    const otherOwner = getPublicKey(generateSecretKey());
    let selectedOwner = owner;
    let releaseFirstReady!: () => void;
    const firstReady = new Promise<void>(resolve => { releaseFirstReady = resolve; });
    await page.exposeFunction("fixtureWaitForNosskeyReady", () => firstReady);
    await page.exposeFunction("fixtureGetNosskeyPubkey", () => selectedOwner);
    await page.exposeFunction("fixtureSignNosskeyEvent", (template: EventTemplate) => finalizeEvent(template, key));
    let requests = 0;
    let authentications = 0;
    let published = false;
    await page.addInitScript(() => {
        localStorage.setItem("firstVisit", "1");
        localStorage.setItem("locale", "en");
        // This test fakes the signer at the iframe boundary. Windows WebKit
        // provides no native credential container for the emulated device.
        if (!navigator.credentials) {
            Object.defineProperty(navigator, "credentials", { value: {} });
        }
    });
    await page.routeWebSocket(/^wss?:\/\//, socket => {
        socket.onMessage(raw => {
            const message = JSON.parse(String(raw));
            if (!Array.isArray(message)) return;
            const [type, id] = message;
            if (type === "REQ") {
                socket.send(JSON.stringify(["AUTH", "test-challenge"]));
                socket.send(JSON.stringify(["EOSE", id]));
            }
            if (type === "AUTH") authentications++;
            if (type === "EVENT") {
                published ||= id.pubkey === owner && id.kind === 1;
                socket.send(JSON.stringify(["OK", id.id, true, ""]));
            }
        });
    });
    await page.route("https://nosskey.app/**", route => {
        requests++;
        return route.fulfill({ contentType: "text/html", body: `
            <button id="decline">Decline</button>
            <button id="approve">Approve</button>
            <script>
            const origin = ${JSON.stringify(new URL(page.url()).origin)};
            let request;
            const send = data => parent.postMessage(data, origin);
            addEventListener("message", event => {
                if (event.origin !== origin || event.data.type !== "nosskey:request") return;
                request = event.data;
                send({type:"nosskey:visibility", visible:true});
            });
            const respond = payload => {
                send({type:"nosskey:visibility", visible:false});
                send({type:"nosskey:response", id:request.id, ...payload});
            };
            document.querySelector("#decline").onclick = () => respond({error:{code:"USER_REJECTED",message:"Declined"}});
            document.querySelector("#approve").onclick = async () => respond({
                result: request.method === "signEvent"
                    ? await window.fixtureSignNosskeyEvent(request.params.event)
                    : await window.fixtureGetNosskeyPubkey()
            });
            window.fixtureWaitForNosskeyReady().then(() => send({type:"nosskey:ready"}));
            </script>` });
    });
    await page.goto("/ehagaki/");
    await page.locator(".login-btn").click();
    const login = page.getByRole("button", { name: "Log in with Nosskey (passkey)" });
    await expect(login).toBeVisible();
    expect(requests).toBe(0);
    await login.click();
    await page.getByRole("button", { name: "Cancel", exact: true }).click();
    await expect(login).toBeEnabled();
    releaseFirstReady();
    await login.click();
    const iframe = page.frameLocator(".nosskey-approval-frame iframe");
    const decline = iframe.getByRole("button", { name: "Decline" });
    await expect(decline).toBeVisible();
    await decline.focus();
    await expect(decline).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByText("The Nosskey request was declined.")).toBeVisible();
    await expect.poll(() => page.locator(".login-dialog").evaluate(dialog => dialog.contains(document.activeElement))).toBe(true);
    await login.click();
    await expect(decline).toBeVisible();
    await page.getByRole("button", { name: "Close Nosskey approval" }).click();
    await expect(page.locator(".nosskey-approval-frame iframe")).toHaveCount(0);
    await expect(login).toBeEnabled();
    await login.click();
    await iframe.getByRole("button", { name: "Approve" }).click();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("nostr-active-account"))).toBe(owner);
    await expect(page.locator(".login-dialog")).toBeHidden();
    expect(requests).toBe(2);
    await page.reload();
    await expect(page.locator(".profile-display")).toBeVisible();
    await expect(page.locator(".nosskey-approval-frame iframe")).toHaveCount(0);
    expect(requests).toBe(2);
    await page.locator(".tiptap-editor").fill("Nosskey test post");
    await page.locator("button.post-button").click();
    const approvalClose = page.getByRole("button", { name: "Close Nosskey approval" });
    await expect(approvalClose).toBeVisible();
    await approvalClose.focus();
    await expect(approvalClose).toBeFocused();
    await decline.dispatchEvent("click");
    await expect(page.locator(".nosskey-notice")).toContainText("The Nosskey request was declined.");
    await expect(page.locator(".balloon-message-wrapper.error")).toHaveCount(0);
    await expect(page.locator(".tiptap-editor:focus, button.post-button:focus, .profile-display:focus, main[tabindex]:focus"))
        .toHaveCount(1);
    expect(published).toBe(false);

    await page.locator("button.post-button").click();
    await iframe.getByRole("button", { name: "Approve" }).click();
    await expect.poll(() => published).toBe(true);
    expect(authentications).toBe(0);

    await page.evaluate(pubkeyHex => {
        const accounts = JSON.parse(localStorage.getItem("nostr-accounts") ?? "[]");
        accounts.push({ pubkeyHex, type: "nosskey", addedAt: Date.now() });
        localStorage.setItem("nostr-accounts", JSON.stringify(accounts));
    }, otherOwner);
    await page.reload();
    await page.locator(".profile-display").click();
    const switchToOther = page.locator(".account-info-button:enabled");
    await switchToOther.click();
    await iframe.getByRole("button", { name: "Approve" }).click();
    await expect(page.getByText("Select the expected account at nosskey.app, then reconnect and retry.")).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("nostr-active-account"))).toBe(owner);

    selectedOwner = otherOwner;
    await switchToOther.click();
    await iframe.getByRole("button", { name: "Approve" }).click();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("nostr-active-account"))).toBe(otherOwner);
    await expect(page.locator(".profile-dialog")).toBeHidden();
});

test("Nosskey signs NIP-42 AUTH only when a relay requires it", async ({ page }) => {
    test.setTimeout(60_000);
    const key = generateSecretKey();
    const owner = getPublicKey(key);
    // Only this relay refuses unauthenticated posts. The others announce a
    // challenge they never insist on, which must not cost an approval.
    const authRelay = /^wss:\/\/nos\.lol\/?$/;
    const requested: Array<number | null> = [];
    const signed: number[] = [];
    let authentications = 0;
    let accepted = false;
    await page.exposeFunction("fixtureSignNosskeyEvent", (template: EventTemplate) => {
        signed.push(template.kind);
        return finalizeEvent(template, key);
    });
    await page.exposeFunction("fixtureGetNosskeyPubkey", () => owner);
    await page.exposeFunction("fixtureNosskeyRequested", (kind: number | null) => { requested.push(kind); });
    await page.addInitScript(() => {
        localStorage.setItem("firstVisit", "1");
        localStorage.setItem("locale", "en");
        if (!navigator.credentials) {
            Object.defineProperty(navigator, "credentials", { value: {} });
        }
    });
    await page.routeWebSocket(/^wss?:\/\//, socket => {
        const requiresAuth = authRelay.test(socket.url());
        let challenged = false;
        let authed = false;
        const challenge = () => {
            if (challenged) return;
            challenged = true;
            socket.send(JSON.stringify(["AUTH", "e2e-challenge"]));
        };
        socket.onMessage(raw => {
            const message = JSON.parse(String(raw));
            if (!Array.isArray(message)) return;
            const [type, payload] = message;
            if (type === "REQ") {
                challenge();
                socket.send(JSON.stringify(["EOSE", payload]));
            }
            if (type === "AUTH") {
                authentications++;
                authed = payload.kind === 22242 && payload.pubkey === owner
                    && payload.tags.some(([name, value]: string[]) => name === "challenge" && value === "e2e-challenge");
                socket.send(JSON.stringify(["OK", payload.id, authed, authed ? "" : "auth-required: invalid"]));
            }
            if (type === "EVENT") {
                challenge();
                if (requiresAuth && !authed) {
                    socket.send(JSON.stringify(["OK", payload.id, false, "auth-required: sign in to post"]));
                    return;
                }
                if (requiresAuth && payload.pubkey === owner && payload.kind === 1) accepted = true;
                socket.send(JSON.stringify(["OK", payload.id, true, ""]));
            }
        });
    });
    await page.route("https://nosskey.app/**", route => route.fulfill({ contentType: "text/html", body: `
        <button id="approve">Approve</button>
        <script>
        const origin = ${JSON.stringify(new URL(page.url()).origin)};
        let request;
        const send = data => parent.postMessage(data, origin);
        addEventListener("message", event => {
            if (event.origin !== origin || event.data.type !== "nosskey:request") return;
            request = event.data;
            window.fixtureNosskeyRequested(request.params?.event?.kind ?? null);
            send({type:"nosskey:visibility", visible:true});
        });
        document.querySelector("#approve").onclick = async () => {
            const result = request.method === "signEvent"
                ? await window.fixtureSignNosskeyEvent(request.params.event)
                : await window.fixtureGetNosskeyPubkey();
            send({type:"nosskey:visibility", visible:false});
            send({type:"nosskey:response", id:request.id, result});
        };
        send({type:"nosskey:ready"});
        </script>` }));
    await page.goto("/ehagaki/");
    await page.locator(".login-btn").click();
    await page.getByRole("button", { name: "Log in with Nosskey (passkey)" }).click();
    const iframe = page.frameLocator(".nosskey-approval-frame iframe");
    const approve = iframe.getByRole("button", { name: "Approve" });
    await approve.click();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("nostr-active-account"))).toBe(owner);
    await expect(page.locator(".login-dialog")).toBeHidden();

    await page.locator(".tiptap-editor").fill("Nosskey post to an AUTH relay");
    // Logging in and loading the relays announced challenges, but no relay
    // insisted, so nothing asked for AUTH.
    expect(requested).toEqual([null]);
    await page.locator("button.post-button").click();
    await expect.poll(() => requested).toEqual([null, 1]);
    await approve.click();
    // The relay refuses the post, so the AUTH event needs one more approval.
    await expect.poll(() => requested).toEqual([null, 1, 22242]);
    await approve.click();
    await expect.poll(() => accepted).toBe(true);
    expect(signed).toEqual([1, 22242]);
    expect(authentications).toBe(1);
});
