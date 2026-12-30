import { beforeAll, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/svelte";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import NotificationZapChips from "../../components/NotificationZapChips.svelte";
import type { NotificationRecord } from "../../lib/storage/notificationRepository";
import type { NostrEvent, ProfileData } from "../../lib/types";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";

const OWNER = getPublicKey(generateSecretKey());

function record(event: NostrEvent): NotificationRecord {
    return { id: `${OWNER}:${event.id}`, ownerPubkeyHex: OWNER, eventId: event.id, createdAt: event.created_at,
        receivedAt: 1, unread: 1, relayUrls: [], event };
}

function profile(name: string): ProfileData {
    return { name, displayName: name, picture: "", npub: "", nprofile: "" } as ProfileData;
}

describe("NotificationZapChips", () => {
    beforeAll(async () => { locale.set("ja"); await waitLocale(); });

    it("shows one zap as bolt, amount, avatar and name with the comment inside one button", async () => {
        const senderKey = generateSecretKey();
        const zap = record(signedZapReceipt({ recipient: OWNER, senderKey, amountSats: 50, comment: "今夜はこの辺で。", targetEventId: null }));
        const onSelect = vi.fn();
        const { container } = render(NotificationZapChips, { zaps: [zap], profiles: new Map([[getPublicKey(senderKey), profile("チーズ")]]), onSelect });
        const chips = container.querySelectorAll("button.notification-zap-chip");
        expect(chips).toHaveLength(1);
        const chip = chips[0] as HTMLButtonElement;
        const head = chip.querySelector(".notification-zap-head")!;
        // Bolt first, then the amount, the sender's avatar and name.
        expect([...head.children].map(node => node.className.split(" ")[0])).toEqual([
            "notification-zap-bolt", "notification-zap-amount", "post-preview-reaction-actors", "notification-zap-name"]);
        expect(head.textContent).toContain("50 sats");
        expect(chip.querySelector(".notification-zap-name")!.textContent).toBe("チーズ");
        expect(chip.textContent).toContain("今夜はこの辺で。");
        expect(chip.textContent).toContain("プロフィールへの Zap");
        await fireEvent.click(chip);
        expect(onSelect).toHaveBeenCalledWith(zap.eventId);
    });

    it("shows several zaps as bolt, total and avatar buttons, with commented zaps as their own buttons", async () => {
        const quiet = record(signedZapReceipt({ recipient: OWNER, amountSats: 21, createdAt: 30 }));
        const commented = record(signedZapReceipt({ recipient: OWNER, amountSats: 1000, comment: "Zap comment two", createdAt: 31 }));
        const onSelect = vi.fn();
        const { container } = render(NotificationZapChips, { zaps: [commented, quiet], profiles: new Map(), onSelect });
        const chip = container.querySelector(".notification-zap-chip")!;
        expect(chip.tagName).toBe("DIV");
        expect(chip.querySelector(".notification-zap-amount")!.textContent).toBe("1,021 sats");
        expect(chip.querySelector(".notification-zap-name")).toBeNull();
        const actors = [...chip.querySelectorAll<HTMLButtonElement>("button.notification-zap-actor")];
        expect(actors.map(button => button.dataset.notificationEvent)).toEqual([commented.eventId, quiet.eventId]);
        await fireEvent.click(actors[1]);
        expect(onSelect).toHaveBeenLastCalledWith(quiet.eventId);
        const commentChips = container.querySelectorAll<HTMLButtonElement>("button.notification-zap-comment-chip");
        expect(commentChips).toHaveLength(1);
        expect(commentChips[0].textContent).toContain("Zap comment two");
        expect(commentChips[0].textContent).toContain("1,000 sats");
        await fireEvent.click(screen.getByText("Zap comment two"));
        expect(onSelect).toHaveBeenLastCalledWith(commented.eventId);
        // Without a profile the sender still has an npub name in the comment chip's label.
        expect(commentChips[0].getAttribute("aria-label")).toMatch(/^npub1\S+ 1,000 sats Zap comment two$/);
    });

    it("names an unknown or blank-named sender by npub and keeps the avatar decorative", () => {
        const senderKey = generateSecretKey();
        const zap = record(signedZapReceipt({ recipient: OWNER, senderKey, amountSats: 5 }));
        const { container } = render(NotificationZapChips, { zaps: [zap],
            profiles: new Map([[getPublicKey(senderKey), profile("   ")]]), onSelect: vi.fn() });
        expect(container.querySelector(".notification-zap-name")!.textContent).toMatch(/^npub1/);
        expect(container.querySelector(".notification-zap-bolt")!.getAttribute("aria-label")).toBe("Zap");
        for (const image of container.querySelectorAll("img")) expect(image.getAttribute("alt")).toBe("");
    });
});
