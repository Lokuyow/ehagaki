import type { Signer } from "nostr-tools/signer";
import { NostrAuthService } from "@ehagaki/nostr-login-core/nostrAuthService";
import type { AuthService } from "../types";
import { encodeBlossomAuthorizationHeader } from "./blossomAuthorization";
import { normalizeBlossomManagementServer, normalizeMediaHash } from "./mediaManagementUtils";

/**
 * Upload authorization: NIP-98 from the package's `NostrAuthService`, plus the
 * Blossom (BUD-11) authorization eHagaki's upload adapters and media
 * management use. Each method re-checks the session and the operation the way
 * the package's signer does.
 */
export class UploadAuthService extends NostrAuthService implements AuthService {
    async getBlossomSigner(): Promise<Signer> {
        this.assertOperationActive();
        const sessionPubkey = this.captureSessionPubkey();
        return await this.getEventSigner(sessionPubkey);
    }

    async createBlossomManagementAuthorization(params: {
        serverUrl: string; action: "list" | "delete"; expectedPubkey: string;
        sha256?: string; kind?: "image" | "video" | "audio";
    }): Promise<{ authorization: string; assertSession: () => void }> {
        this.assertOperationActive();
        const server = new URL(normalizeBlossomManagementServer(params.serverUrl));
        const hash = normalizeMediaHash(params.sha256);
        if (params.action === "delete" && !hash) throw new Error("Invalid management hash");
        const assertSession = () => {
            this.assertOperationActive();
            this.assertCurrentSession(params.expectedPubkey);
        };
        assertSession();
        const signer = await this.getEventSigner(params.expectedPubkey);
        const now = Math.floor(Date.now() / 1000);
        const expires = now + 60;
        const tags = [["t", params.action], ["server", server.hostname.toLowerCase()], ["expiration", String(expires)]];
        if (params.action === "delete") tags.push(["x", hash!]);
        const event = await signer.signEvent({ kind: 24242, created_at: now, tags,
            content: params.action === "list" ? `List uploaded media on ${server.origin}`
                : `Delete uploaded ${params.kind ?? "media"} from ${server.origin}`,
        });
        assertSession();
        const assertValid = () => {
            assertSession();
            if (Math.floor(Date.now() / 1000) >= expires) throw new Error("Authorization expired");
        };
        assertValid();
        return { authorization: encodeBlossomAuthorizationHeader(JSON.stringify(event), server.origin), assertSession: assertValid };
    }

    async buildBlossomAuthorizationHeader(params: {
        serverUrl: string;
        method: string;
        sha256?: string;
        contentType?: string;
        contentLength?: number;
    }): Promise<string> {
        this.assertOperationActive();
        void params.contentType;
        void params.contentLength;

        const sessionPubkey = this.captureSessionPubkey();
        const signer = await this.getEventSigner(sessionPubkey);
        this.assertCurrentSession(sessionPubkey);
        const now = Math.floor(Date.now() / 1000);
        const tags = [
            ["expiration", String(now + 60)],
            ["t", params.method],
        ];
        if (params.sha256) tags.push(["x", params.sha256]);

        const event = await signer.signEvent({
            kind: 24242,
            created_at: now,
            content: "Check Blossom upload availability",
            tags,
        });

        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);
        return encodeBlossomAuthorizationHeader(JSON.stringify(event), params.serverUrl);
    }

    async createBlossomConnectionTestAuthorization(params: {
        serverUrl: string;
        method: string;
        sha256?: string;
        contentType?: string;
        contentLength?: number;
    }): Promise<{
        authorization: string;
        assertSession: () => void;
    }> {
        this.assertOperationActive();
        const sessionPubkey = this.captureSessionPubkey();
        const authorization = await this.buildBlossomAuthorizationHeader(params);
        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);

        return {
            authorization,
            assertSession: () => this.assertCurrentSession(sessionPubkey),
        };
    }
}
