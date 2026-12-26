import type { Event } from "nostr-tools";
import { expect } from "vitest";

export type Behavior = "accepts" | "refuses" | "refuses lists" | "is silent" | "is down" | "hangs" | "is blocked" | "drops";

/** A relay that does what the test says, in place of the network. */
export class FakeRelay {
    static all: FakeRelay[] = [];
    static behavior: (url: string) => Behavior = () => "accepts";
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: unknown }) => void) | null = null;
    onerror: (() => void) | null = null;
    onclose: (() => void) | null = null;
    /** What it was sent, and whether it took it. */
    events: { event: Event; accepted: boolean }[] = [];
    closed = false;
    private readonly behavior: Behavior;

    constructor(readonly url: string) {
        this.behavior = FakeRelay.behavior(url);
        if (this.behavior === "is blocked") throw new Error("blocked");
        FakeRelay.all.push(this);
        queueMicrotask(() => {
            if (this.behavior === "is down") this.onerror?.();
            else if (this.behavior !== "hangs") this.onopen?.();
        });
    }

    send(data: string): void {
        const [type, event] = JSON.parse(data) as [string, Event];
        if (type === "REQ") {
            // It has nobody's profile.
            queueMicrotask(() => this.onmessage?.({ data: '["EOSE","profile"]' }));
            return;
        }
        expect(type).toBe("EVENT");
        const accepted = this.behavior === "accepts" || (this.behavior === "refuses lists" && event.kind === 0);
        this.events.push({ event, accepted });
        queueMicrotask(() => {
            if (this.behavior === "is silent") return;
            if (this.behavior === "drops") return this.onclose?.();
            // What else a relay may say.
            this.onmessage?.({ data: '["AUTH","challenge"]' });
            this.onmessage?.({ data: "{" });
            this.onmessage?.({ data: JSON.stringify(["OK", "00".repeat(32), !accepted, ""]) });
            this.onmessage?.({ data: JSON.stringify(["OK", event.id, accepted, accepted ? "" : "blocked: no"]) });
        });
    }

    close(): void { this.closed = true; }
}

/** The last event of the kind that the relay took. */
export const took = (url: string, kind: number) => FakeRelay.all.filter((relay) => relay.url === url)
    .flatMap(({ events }) => events).filter(({ event, accepted }) => accepted && event.kind === kind).map(({ event }) => event).at(-1);
