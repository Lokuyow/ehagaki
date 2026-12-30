import { t } from "./typeGuards-sYrWcEbK.js";
var e = "post_error", n = /^[a-z][a-z0-9_]{0,63}$/;
function r(r, i = e) {
	let a = typeof r == "string" ? r : t(r) && typeof r.code == "string" ? r.code : void 0;
	if (!a) return i;
	let o = a.trim().replace(/^postComponent\.(?:error\.)?/, "").replace(/^nosskey\./, "nosskey_");
	return n.test(o) ? o : i;
}
export { r as t };
