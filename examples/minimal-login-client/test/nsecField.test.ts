import { describe, expect, it } from "vitest";
import { guardNsecField } from "../src/nsecField";

const NSEC = `nsec1${"q".repeat(58)}`;
const PASSWORD = "Xk7#pV2!mQ9$tL4z";

function setup() {
    const input = document.createElement("input");
    input.type = "password";
    return { input, field: guardNsecField(input) };
}

/** A password manager sets the value and sends plain events. */
function fill(input: HTMLInputElement, value: string): void {
    input.value = value;
    for (const type of ["input", "change"]) input.dispatchEvent(new Event(type, { bubbles: true }));
}

describe("nsec field", () => {
    it("keeps the nsec when a password is filled in, and takes another nsec", () => {
        const { input } = setup();
        fill(input, NSEC);
        fill(input, PASSWORD);
        expect(input.value).toBe(NSEC);

        const other = `nsec1${"p".repeat(58)}`;
        fill(input, other);
        expect(input.value).toBe(other);
    });

    it("does not bring back a cleared nsec", () => {
        const { input, field } = setup();
        fill(input, NSEC);
        field.clear();
        expect(input.value).toBe("");
        fill(input, PASSWORD);
        expect(input.value).toBe("");
    });
});
