import { c as e, i, p as n, t } from "./base-aFzFJ9XX.js";
import { t as r } from "./secp256k1-zVT0tZG5.js";
new TextDecoder("utf-8");
var a = new TextEncoder(), o = Symbol("verified"), s = (e) => e instanceof Object;
function c(n) {
	let t = i(a.encode(function(e) {
		if (!function(e) {
			if (!s(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !function(e) {
				if (e.length !== 64) return !1;
				for (let i = 0; i < 64; i++) {
					let n = e.charCodeAt(i);
					if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
				}
				return !0;
			}(e.pubkey) || !Array.isArray(e.tags)) return !1;
			for (let i = 0; i < e.tags.length; i++) {
				let n = e.tags[i];
				if (!Array.isArray(n)) return !1;
				for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
			}
			return !0;
		}(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(n)));
	return e(t);
}
var l = new class {
	generateSecretKey() {
		return r.utils.randomSecretKey();
	}
	getPublicKey(i) {
		return e(r.getPublicKey(i));
	}
	finalizeEvent(i, t) {
		return i.pubkey = e(r.getPublicKey(t)), i.id = c(i), i.sig = e(r.sign(n(c(i)), t)), i[o] = !0, i;
	}
	verifyEvent(e) {
		if (typeof e[o] == "boolean") return e[o];
		try {
			let i = c(e);
			if (i !== e.id) return e[o] = !1, !1;
			let t = r.verify(n(e.sig), n(i), n(e.pubkey));
			return e[o] = t, t;
		} catch {
			return e[o] = !1, !1;
		}
	}
}();
l.generateSecretKey, l.getPublicKey, l.finalizeEvent, l.verifyEvent;
var u = 27235, d = "Nostr ";
async function f(n, r, o, s = !1, c) {
	let l = {
		kind: u,
		tags: [["u", n], ["method", r]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	c && l.tags.push(["payload", function(n) {
		let t = i(a.encode(JSON.stringify(n)));
		return e(t);
	}(c)]);
	let f = await o(l);
	return (s ? d : "") + t.encode(a.encode(JSON.stringify(f)));
}
export { f as getToken };
