import { render, screen } from "@testing-library/svelte";
import { readable } from "svelte/store";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("svelte-i18n", () => ({
    _: readable((key: string, options?: { values?: Record<string, unknown> }) => {
        if (!options?.values) return key;
        if (key === "zap.receipt.amount") return `${options.values.amount} sats`;
        if (key === "zap.receipt.to") return `→ ${options.values.name}`;
        return `${key}:${JSON.stringify(options.values)}`;
    }),
}));

import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import PostHistoryRelatedEventCard from "../../components/PostHistoryRelatedEventCard.svelte";
import RelatedPreviewCollapseHarness from "./fixtures/RelatedPreviewCollapseHarness.svelte";
import { fireEvent, waitFor } from "@testing-library/svelte";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import { profileMetadataCache, type ProfileMetadataCacheEntry } from "../../lib/profileMetadataCache.svelte";
import type { NostrEvent, ProfileData } from "../../lib/types";
import { formatShortNpub, toNpub } from "../../lib/utils/nostrUtils";
import { zapSignerDirectory } from "../../lib/zap/zapSignerDirectory.svelte";
import { createEvent as createBaseEvent } from "../postHistoryEventTestUtils";
import { signedZapReceipt, ZAP_SERVICE_PUBKEY, zapServiceKey } from "./fixtures/zapReceiptFixture";

const pubkey = "a".repeat(64);

function createEvent(content = "reply"): NostrEvent {
    return createBaseEvent({
        id: "1".repeat(64),
        pubkey,
        kind: 1,
        content,
        tags: [],
        created_at: 100,
        sig: "2".repeat(128),
    });
}

describe("PostHistoryRelatedEventCard", () => {
    it("renders the npub fallback when profile is null", () => {
        render(PostHistoryRelatedEventCard, {
            event: createEvent(),
            profile: null,
        });

        expect(screen.getByText(/^npub1/)).toBeTruthy();
    });

    it("reacts to profile prop updates", async () => {
        const initialProfile: ProfileData = {
            name: "Initial name",
            displayName: "",
            picture: "https://example.com/initial.png",
            npub: "npub1initial",
            nprofile: "nprofile1initial",
        };
        const { rerender } = render(PostHistoryRelatedEventCard, {
            event: createEvent(),
            profile: initialProfile,
        });

        expect(screen.getByText("Initial name")).toBeTruthy();
        expect(screen.getByAltText("Initial name").getAttribute("src")).toBe(
            "https://example.com/initial.png?profile=true",
        );

        await rerender({
            event: createEvent(),
            profile: {
                ...initialProfile,
                displayName: "Updated display name",
                picture: "https://example.com/updated.png",
            },
        });

        expect(screen.getByText("Updated display name")).toBeTruthy();
        expect(
            screen.getByAltText("Updated display name").getAttribute("src"),
        ).toBe("https://example.com/updated.png?profile=true");
    });

    it("preserves link segments instead of flattening related event content", () => {
        render(PostHistoryRelatedEventCard, {
            event: createEvent(
                "reply https://example.com/path?q=1#part）。",
            ),
            profile: null,
        });

        const link = screen.getByRole("link", {
            name: "https://example.com/path?q=1#part",
        });
        expect(link.getAttribute("href")).toBe(
            "https://example.com/path?q=1#part",
        );
        expect(link.getAttribute("target")).toBe("_blank");
        expect(link.getAttribute("rel")).toBe("noopener noreferrer");
        expect(
            document.querySelector(".post-history-related-content")
                ?.textContent,
        ).toBe("reply https://example.com/path?q=1#part）。");
    });

    it("keeps media URLs out of related-card text while rendering other links", () => {
        render(PostHistoryRelatedEventCard, {
            event: createEvent(
                "https://example.com/page https://example.com/image.jpg",
            ),
            profile: null,
            media: [{
                url: "https://example.com/image.jpg",
                mimeType: "image/jpeg",
            }],
        });

        expect(screen.getByRole("link", {
            name: "https://example.com/page",
        })).toBeTruthy();
        expect(
            document.querySelector(".post-history-related-content")
                ?.textContent,
        ).toBe("https://example.com/page ");
        expect(
            screen.queryByRole("link", {
                name: "https://example.com/image.jpg",
            }),
        ).toBeNull();
    });

    it("omitted media is extracted from event content and custom emoji uses compact sizing", () => {
        const emojiUrl = "https://example.com/blobcat.webp";
        render(PostHistoryRelatedEventCard, {
            event: {
                ...createEvent(
                    ":blobcat: https://example.com/one.jpg https://example.com/two.jpg",
                ),
                tags: [["emoji", "blobcat", emojiUrl]],
            },
            profile: null,
            emojiLoadStateByUrl: { [emojiUrl]: "ready" },
            emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 2 } },
        });

        expect(document.querySelectorAll(".post-history-image-cell"))
            .toHaveLength(2);
        expect(screen.getByRole("img", { name: ":blobcat:" })).toBeTruthy();
        expect(document.querySelector(".post-history-custom-emoji-slot")
            ?.getAttribute("style")).toContain("48px");
    });
});

function createCacheEntry(pubkey: string, profile: ProfileData): ProfileMetadataCacheEntry {
    return {
        pubkey,
        status: "hit",
        profile,
        profileSummary: null,
        metadataRaw: null,
        fetchedAtMs: 1_000,
        sourceEventCreatedAtSec: 100,
        sourceEventId: null,
        staleAtMs: 60_000,
        expireAtMs: 120_000,
        negativeUntilMs: null,
        sourceRelay: null,
        lastValidatedAtMs: 1_000,
        persistence: "temporary",
    };
}

describe("PostHistoryRelatedEventCard kind 9735 zap receipts", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("renders zap sender, amount, recipient, verified comment and emoji while ignoring LNURL signer profile and untrusted content", () => {
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const recipientPubkey = "b".repeat(64);
        const emojiUrl = "https://example.com/zap.png";
        const zapRequest = finalizeEvent({
            kind: 9734,
            created_at: 1_700_000_000,
            content: "Awesome post :zap:",
            tags: [
                ["relays", "wss://relay.example"],
                ["p", recipientPubkey],
                ["e", "e".repeat(64)],
                ["k", "1"],
                ["amount", "21000"],
                ["emoji", "zap", emojiUrl],
            ],
        }, senderKey);
        const receiptEvent = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_005,
            content: "UNTRUSTED SERVICE CONTENT",
            tags: [
                ["p", recipientPubkey],
                ["e", "e".repeat(64)],
                ["P", senderPubkey],
                ["bolt11", `lnbc210n1${"p".repeat(60)}`],
                ["description", JSON.stringify(zapRequest)],
            ],
        }, zapServiceKey) as NostrEvent;

        const signerProfile: ProfileData = {
            name: "Alby Zapper",
            displayName: "Alby Zapper",
            picture: "https://example.com/alby.png",
            npub: toNpub(ZAP_SERVICE_PUBKEY),
            nprofile: "nprofile1alby",
        };
        const senderProfile: ProfileData = {
            name: "sender",
            displayName: "Zap Sender",
            picture: "https://example.com/sender.png",
            npub: toNpub(senderPubkey),
            nprofile: "nprofile1sender",
        };
        const recipientProfile: ProfileData = {
            name: "recipient",
            displayName: "Zap Recipient",
            picture: "",
            npub: toNpub(recipientPubkey),
            nprofile: "nprofile1recipient",
        };

        vi.spyOn(profileMetadataCache, "getReactiveEntry").mockImplementation((key) => {
            if (key === senderPubkey) return createCacheEntry(senderPubkey, senderProfile);
            if (key === recipientPubkey) return createCacheEntry(recipientPubkey, recipientProfile);
            return null;
        });
        vi.spyOn(zapSignerDirectory, "status").mockReturnValue("verified");

        const { container } = render(PostHistoryRelatedEventCard, {
            event: receiptEvent,
            profile: signerProfile,
            emojiLoadStateByUrl: { [emojiUrl]: "ready" },
        });

        expect(screen.getByText("Zap Sender")).toBeTruthy();
        expect(screen.getByAltText("Zap Sender").getAttribute("src")).toBe("https://example.com/sender.png?profile=true");
        expect(screen.getByText("21 sats")).toBeTruthy();
        expect(screen.getByText("→ Zap Recipient")).toBeTruthy();
        expect(screen.getByRole("img", { name: ":zap:" }).getAttribute("src")).toBe(emojiUrl);
        expect(container.textContent).toContain("Awesome post");
        expect(container.textContent).not.toContain("Alby Zapper");
        expect(container.textContent).not.toContain("UNTRUSTED SERVICE CONTENT");
        expect(container.querySelector(".zap-receipt-unverified")).toBeNull();
        expect(container.querySelector(".zap-receipt-profile-zap")).toBeNull();
    });

    it("falls back to recipient short npub, shows unverified badge on mismatch, marks profile zaps, and respects model override", () => {
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const recipientPubkey = "c".repeat(64);
        const receiptEvent = signedZapReceipt({
            senderKey,
            recipient: recipientPubkey,
            targetEventId: null,
            amountSats: 42,
            comment: "Profile tip",
        });

        vi.spyOn(profileMetadataCache, "getReactiveEntry").mockReturnValue(null);
        vi.spyOn(zapSignerDirectory, "status").mockReturnValue("mismatch");

        const { container } = render(PostHistoryRelatedEventCard, {
            event: receiptEvent,
            profile: {
                name: "Sender Direct",
                displayName: "Sender Direct",
                picture: "",
                npub: toNpub(senderPubkey),
                nprofile: "",
            },
        });

        expect(screen.getByText("Sender Direct")).toBeTruthy();
        expect(screen.getByText("42 sats")).toBeTruthy();
        expect(screen.getByText(`→ ${formatShortNpub(recipientPubkey)}`)).toBeTruthy();
        expect(screen.getByText("zap.receipt.unverified")).toBeTruthy();
        expect(screen.getByText("zap.receipt.profileZap")).toBeTruthy();
        expect(container.textContent).toContain("Profile tip");

        render(PostHistoryRelatedEventCard, {
            event: receiptEvent,
            profile: null,
            model: buildPostContentRenderModel({ kind: receiptEvent.kind, sourceContent: "postHistory.deleted", tags: [] }),
        });
        expect(screen.getByText("postHistory.deleted")).toBeTruthy();
    });

    it("renders zap.receipt.invalid for invalid kind 9735 without exposing signer or content", () => {
        const invalidEvent = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_010,
            content: "HIDDEN SERVICE CONTENT",
            tags: [
                ["p", "d".repeat(64)],
                ["bolt11", `lnbc210n1${"p".repeat(60)}`],
                ["description", "{broken-json"],
            ],
        }, zapServiceKey) as NostrEvent;

        const { container } = render(PostHistoryRelatedEventCard, {
            event: invalidEvent,
            profile: {
                name: "Alby Zapper",
                displayName: "Alby Zapper",
                picture: "https://example.com/alby.png",
                npub: toNpub(ZAP_SERVICE_PUBKEY),
                nprofile: "",
            },
        });

        expect(screen.getByRole("status").textContent).toBe("zap.receipt.invalid");
        expect(container.querySelector(".post-history-related-author")).toBeNull();
        expect(container.textContent).not.toContain("Alby Zapper");
        expect(container.textContent).not.toContain("HIDDEN SERVICE CONTENT");
        expect(container.textContent).not.toContain(formatShortNpub(ZAP_SERVICE_PUBKEY));
    });
});

describe("PostHistoryRelatedEventCard context collapse", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("collapses and toggles long cards while leaving short cards without a toggle button", async () => {
        const longEvent: NostrEvent = {
            ...createEvent(["1", "2", "3", "4", "5", "6"].join("\n")),
            id: "a".repeat(64),
        };
        const shortEvent: NostrEvent = {
            ...createEvent("short"),
            id: "b".repeat(64),
        };

        render(RelatedPreviewCollapseHarness, {
            props: {
                events: [longEvent, shortEvent],
            },
        });

        const expandButton = await screen.findByRole("button", { name: "postHistory.expand" });
        const longContentId = expandButton.getAttribute("aria-controls");
        expect(longContentId).toBeTruthy();
        expect(screen.getAllByRole("button")).toHaveLength(1);
        expect(document.getElementById(longContentId!)?.classList).toContain(
            "post-history-preview-text-collapsed",
        );

        await fireEvent.click(expandButton);
        const collapseButton = await screen.findByRole("button", { name: "postHistory.collapse" });
        expect(collapseButton.getAttribute("aria-expanded")).toBe("true");
        expect(document.getElementById(longContentId!)?.classList).not.toContain(
            "post-history-preview-text-collapsed",
        );

        await fireEvent.click(collapseButton);
        await waitFor(() => {
            expect(document.getElementById(longContentId!)?.classList).toContain(
                "post-history-preview-text-collapsed",
            );
        });
    });
});
