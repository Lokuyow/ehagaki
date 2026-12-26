import { isHex64 } from "./hex";
import type { Nip07Port } from "./loginSessionTypes";
import { AuthenticationRequiredError } from "./sessionLiveness";
import type { SessionSignerCandidate } from "./sessionSigner";

/**
 * A NIP-07 key as the session uses it: 64 hex characters, in lowercase (as
 * `Nip07AuthService` returns it), or null for anything else.
 */
export function nip07Key(value: unknown): string | null {
    return isHex64(value) ? value.toLowerCase() : null;
}

/**
 * The NIP-07 port as a session signer. A failed key read (no answer, a
 * refusal, no key or a malformed one) becomes `AuthenticationRequiredError`
 * with the failure as its `cause`, as when the key belongs to another
 * account. A method the port lacks is left out, so the resolver refuses a
 * port without `signEvent` before anything is signed.
 */
export function nip07Signer(port: Nip07Port): Pick<SessionSignerCandidate, "getPublicKey" | "nip44"> & { signEvent?: Nip07Port["signEvent"] } {
    const { getPublicKey, signEvent, nip44 } = port as Partial<Nip07Port>;
    return {
        ...(typeof getPublicKey === "function"
            ? {
                getPublicKey: async () => {
                    let read: unknown;
                    try {
                        read = await getPublicKey.call(port);
                    } catch (error) {
                        throw new AuthenticationRequiredError({ cause: error });
                    }
                    const key = nip07Key(read);
                    if (!key) throw new AuthenticationRequiredError({ cause: new Error("nip07_invalid_pubkey") });
                    return key;
                },
            }
            : {}),
        ...(typeof signEvent === "function" ? { signEvent: signEvent.bind(port) } : {}),
        ...(nip44 ? { nip44 } : {}),
    };
}
