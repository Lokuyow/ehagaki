/** A QR code as an SVG path of one-unit squares, without the quiet zone around it. */
export interface QrPath {
    size: number;
    d: string;
}

export async function createQrPath(text: string): Promise<QrPath> {
    const { default: QRCode } = await import("qrcode");
    const { size, data } = QRCode.create(text, { errorCorrectionLevel: "M" }).modules;
    let d = "";
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (!data[y * size + x]) continue;
            const start = x;
            while (x + 1 < size && data[y * size + x + 1]) x++;
            d += `M${start} ${y}h${x - start + 1}v1H${start}z`;
        }
    }
    return { size, d };
}
