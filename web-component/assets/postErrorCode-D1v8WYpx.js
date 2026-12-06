import { t as e } from "./typeGuards-sYrWcEbK.js";
var t = "post_error", n = /^[a-z][a-z0-9_]{0,63}$/;
function r(r, i = t) {
	let a = typeof r == "string" ? r : e(r) && typeof r.code == "string" ? r.code : void 0;
	if (!a) return i;
	let o = a.trim().replace(/^postComponent\.(?:error\.)?/, "").replace(/^nosskey\./, "nosskey_");
	return n.test(o) ? o : i;
}
export { r as t };
