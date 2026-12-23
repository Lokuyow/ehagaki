import QRCode from "qrcode";
import { expect, it } from "vitest";
import { createQrPath } from "../src/ui/qrPath";

it("draws every dark module of the code, and no other", async () => {
    const text = "nostrconnect://example?relay=wss%3A%2F%2Frelay.test";
    const { modules } = QRCode.create(text, { errorCorrectionLevel: "M" });
    const { size, d } = await createQrPath(text);
    const drawn = new Uint8Array(size * size);
    for (const [, x, y, width] of d.matchAll(/M(\d+) (\d+)h(\d+)v1H\1z/g)) {
        drawn.fill(1, Number(y) * size + Number(x), Number(y) * size + Number(x) + Number(width));
    }
    expect(size).toBe(modules.size);
    expect([...drawn]).toEqual([...modules.data].map(Number));
});
