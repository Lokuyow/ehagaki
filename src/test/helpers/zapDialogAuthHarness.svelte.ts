/** Reactive stand-in for authStore, so a component test can switch the account while a dialog is open. */
let pubkey = $state<string | null>("owner-pubkey");

export const zapDialogAuthState = {
    get value() {
        return { isAuthenticated: pubkey !== null, type: "nsec", pubkey };
    },
};

export function setZapDialogTestPubkey(next: string | null): void {
    pubkey = next;
}
