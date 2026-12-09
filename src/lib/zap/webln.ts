/** Minimal WebLN surface (https://www.webln.guide/) used to pay a Zap invoice. */
export interface WebLnProvider {
    enable(): Promise<void>;
    sendPayment(paymentRequest: string): Promise<{ preimage?: string }>;
}

export function getWebLnProvider(win: (Window & typeof globalThis) | undefined = typeof window !== "undefined" ? window : undefined): WebLnProvider | null {
    const provider = (win as { webln?: Partial<WebLnProvider> } | undefined)?.webln;
    if (!provider || typeof provider.enable !== "function" || typeof provider.sendPayment !== "function") return null;
    return provider as WebLnProvider;
}

export async function payWithWebLn(provider: WebLnProvider, invoice: string): Promise<void> {
    await provider.enable();
    await provider.sendPayment(invoice);
}
