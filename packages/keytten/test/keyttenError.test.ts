import { Nip44Error } from "keytten-core/nip44";
import { Nip46Error } from "keytten-core/nip46ErrorMessages";
import { NosskeyError } from "keytten-core/nosskey/nosskeyErrors";
import { AuthenticationRequiredError, ReadOnlySessionError, SignerMismatchError } from "keytten-core/sessionLiveness";
import { SignedEventError } from "keytten-core/signedEventResult";
import { describe, expect, it } from "vitest";
import { KeyttenError, toKeyttenError } from "../src/keyttenError";

describe("toKeyttenError", () => {
    it.each([
        [new Nip44Error("invalid_pubkey"), "nip44_invalid_pubkey"],
        [new Nip46Error("timeout", "Timed out"), "timeout"],
        [new NosskeyError("declined"), "declined"],
        [new NosskeyError("identity_mismatch"), "identity_mismatch"],
        [new SignedEventError("invalid_event"), "invalid_event"],
        [new SignedEventError("identity_mismatch"), "identity_mismatch"],
        [new SignerMismatchError(), "identity_mismatch"],
        [new ReadOnlySessionError(), "read_only"],
        [new AuthenticationRequiredError(), "signer_unavailable"],
    ])("gives %s the code %s and keeps its message", (error, code) => {
        const made = toKeyttenError(error, null) as KeyttenError;
        expect(made).toBeInstanceOf(KeyttenError);
        expect(made.name).toBe("KeyttenError");
        expect(made.code).toBe(code);
        expect(made.message).toBe(error.message);
        expect(made.cause).toBe(error);
    });

    it("says how the login ended, but not in place of another account", () => {
        expect(toKeyttenError(new AuthenticationRequiredError(), "session_changed")).toMatchObject({ code: "session_changed" });
        expect(toKeyttenError(new NosskeyError("cancelled"), "not_logged_in")).toMatchObject({ code: "not_logged_in" });
        expect(toKeyttenError(new Nip46Error("identity_mismatch", "x"), "not_logged_in")).toMatchObject({ code: "identity_mismatch" });
    });

    it("leaves the signer's own errors alone", () => {
        for (const error of [new Error("User rejected"), "denied", undefined]) expect(toKeyttenError(error, "not_logged_in")).toBe(error);
    });
});
