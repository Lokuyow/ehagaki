/** Both ends of an npub, enough to tell accounts apart. */
export function shortNpub(npub: string): string {
    return `${npub.slice(0, 12)}…${npub.slice(-6)}`;
}
