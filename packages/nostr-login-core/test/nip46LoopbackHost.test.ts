import { describe, expect, it } from "vitest";
// The package no longer uses ipaddr.js; only this test compares against it,
// so it is a devDependency of the package.
import * as ipaddr from "ipaddr.js";
import { isLoopbackRelayHostname, isLoopbackRelayUrl } from "@ehagaki/nostr-login-core/nip46/relayUrls";
import { isLoopbackHostname } from "@ehagaki/nostr-login-core/loopbackHost";

/** The check as it was with ipaddr.js. */
function previousIsLoopbackRelayHostname(hostname: string): boolean {
    const normalized = hostname.trim().toLowerCase();
    if (!normalized) return false;
    if (normalized === "localhost" || normalized.endsWith(".localhost")) return true;
    const ipHostname = normalized.replace(/^\[/, "").replace(/\]$/, "").split("%")[0];
    if (!ipHostname || !ipaddr.isValid(ipHostname)) return false;
    try {
        const address = ipaddr.parse(ipHostname);
        if (address.kind() === "ipv6" && (address as ipaddr.IPv6).isIPv4MappedAddress()) {
            return (address as ipaddr.IPv6).toIPv4Address().range() === "loopback";
        }
        return address.range() === "loopback";
    } catch {
        return false;
    }
}

const IPV4_HOSTS = [
    "127.0.0.1", "127.255.255.255", "127.1", "127.0.1", "2130706433", "0x7f000001", "0x7f.0.0.1",
    "0177.0.0.1", "0177.1", "127.0.0.01", "127.0.0.08", "127.0.0.256", "127.0.0.1.", "128.0.0.1",
    "126.255.255.255", "0.0.0.0", "10.0.0.1", "192.168.0.1", "1.2.3.4", "255.255.255.255",
    "4294967295", "4294967296", "0x80000000", "127.16777215", "127.16777216", "127.0.65535",
    "2130706431", "2130706432", "2147483647", "2147483648", "0x7effffff", "0x7fffffff",
    "127.0.65536", "00127.0.0.1", "0x7F.0.0.1", "127..0.1", ".127.0.0.1", "127.0.0.1x", "1",
];
const IPV6_HOSTS = [
    "::1", "[::1]", "0:0:0:0:0:0:0:1", "::0001", "0000:0000::0001", "::1%eth0", "[::1%25eth0]",
    "::ffff:127.0.0.1", "::ffff:7f00:1", "::ffff:7fff:ffff", "::ffff:8000:1", "::ffff:127.1.2.3",
    "0:0:0:0:0:ffff:7f00:1", "::ffff:126.0.0.1", "::127.0.0.1", "::7f00:1", "::", "::2",
    "fe80::1", "2001:db8::1", "::FFFF:7F00:1", "1::1", "::1::", "::g", "00001::", ":::",
    "64:ff9b::7f00:1", "::ffff:127.0.0.0", "::ffff:7f00:0", "::ffff:7eff:ffff", "::ffff:8000:0",
];
// Strings that only a direct call can pass: they try to close the brackets
// the check puts around an IPv6 address, or carry a host of their own.
const HOSTILE = [
    "evil.example:1@[::1", "::1]/", "::1]@evil.example", "evil.example]:[::1", "::1]:80/",
    "a:b@[::1]", "::1/", "::1?", "::1#", "[::1]]", "::1]@[::2",
];
const NAMES = ["localhost", "LOCALHOST", "a.localhost", "localhost.", "notlocalhost", "example.com", "", "   ", "127.0.0.1.nip.io"];
const ALL = [...IPV4_HOSTS, ...IPV6_HOSTS, ...NAMES, ...HOSTILE];

describe("isLoopbackHostname", () => {
    it("is what the NIP-46 relay rules use", () => {
        for (const host of ["localhost", "a.localhost", "127.0.0.1", "[::1]", "::ffff:7f00:1", "example.com", "localhost.example", ""]) {
            expect(isLoopbackRelayHostname(host), host).toBe(isLoopbackHostname(host));
        }
        expect(isLoopbackHostname("127.0.0.1")).toBe(true);
        expect(isLoopbackHostname("localhost.example")).toBe(false);
    });
});

describe("isLoopbackRelayHostname without ipaddr.js", () => {
    it("answers as before for every host a URL gives", () => {
        for (const host of ALL) {
            const url = (() => {
                try {
                    const bracketed = host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
                    return new URL(`ws://${bracketed}/`);
                } catch {
                    return null;
                }
            })();
            if (!url) continue;
            expect(isLoopbackRelayHostname(url.hostname), url.hostname).toBe(previousIsLoopbackRelayHostname(url.hostname));
        }
    });

    // Called directly, IPv6 is read as the URL parser reads it. ipaddr.js took
    // `::a.b.c.d` as IPv4-mapped and took embedded IPv4 that URL refuses.
    const DIRECT_CALL_CHANGES: Record<string, { before: boolean; now: boolean }> = {
        "::127.0.0.1": { before: true, now: false },
        "::0.0.0.1": { before: false, now: true },
        "::ffff:0x7f.0.0.1": { before: true, now: false },
        "::ffff:127.0.0.01": { before: true, now: false },
    };

    it("answers a direct call as before but for the listed spellings", () => {
        for (const host of [...ALL, ...Object.keys(DIRECT_CALL_CHANGES)]) {
            const change = DIRECT_CALL_CHANGES[host];
            expect(previousIsLoopbackRelayHostname(host), `before: ${host}`).toBe(change ? change.before : isLoopbackRelayHostname(host));
            if (change) expect(isLoopbackRelayHostname(host), `now: ${host}`).toBe(change.now);
        }
    });

    it("answers the listed spellings through a URL as before", () => {
        for (const host of Object.keys(DIRECT_CALL_CHANGES)) {
            let hostname: string;
            try {
                hostname = new URL(`ws://[${host}]/`).hostname;
            } catch {
                continue;
            }
            expect(isLoopbackRelayHostname(hostname), hostname).toBe(previousIsLoopbackRelayHostname(hostname));
        }
    });

    it("takes no string that carries another host as loopback", () => {
        for (const host of HOSTILE) {
            expect(isLoopbackRelayHostname(host), host).toBe(false);
        }
    });

    it("answers as before for the usual spellings", () => {
        const usual = ["127.0.0.1", "127.1", "2130706433", "0x7f000001", "0177.0.0.1", "128.0.0.1", "10.0.0.1",
            "::1", "[::1]", "0:0:0:0:0:0:0:1", "::1%eth0", "::ffff:127.0.0.1", "::ffff:7f00:1", "::ffff:8000:1",
            "fe80::1", "localhost", "a.localhost", "example.com"];
        for (const host of usual) {
            expect(isLoopbackRelayHostname(host), host).toBe(previousIsLoopbackRelayHostname(host));
        }
    });

    it("knows loopback relay URLs", () => {
        expect(isLoopbackRelayUrl("ws://127.0.0.1:7777")).toBe(true);
        expect(isLoopbackRelayUrl("ws://[::1]:7777")).toBe(true);
        expect(isLoopbackRelayUrl("ws://[::ffff:127.0.0.1]/")).toBe(true);
        expect(isLoopbackRelayUrl("ws://127.1/")).toBe(true);
        expect(isLoopbackRelayUrl("ws://192.168.0.2/")).toBe(false);
        expect(isLoopbackRelayUrl("wss://127.0.0.1/")).toBe(false);
    });
});
