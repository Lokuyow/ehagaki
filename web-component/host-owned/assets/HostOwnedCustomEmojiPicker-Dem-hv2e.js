import { A as e, B as t, Ct as n, R as r, U as i, W as a, Y as o, _t as s, at as c, et as l, g as u, gt as d, o as f, s as p, w as m } from "./index-client-CQ9cnjRx.js";
import { r as h } from "./HostOwnedComposerLiteApp-BR7DuP9i.js";
var g = t("<button type=\"button\" class=\"emoji-button svelte-1210hgo\"><img class=\"svelte-1210hgo\"/></button>"), _ = t("<div class=\"host-owned-emoji-picker svelte-1210hgo\"></div>"), v = {
	hash: "svelte-1210hgo",
	code: ".host-owned-emoji-picker.svelte-1210hgo {display:flex;flex-wrap:wrap;gap:4px;padding:8px;}.emoji-button.svelte-1210hgo {width:36px;height:36px;border:0;background:transparent;padding:4px;cursor:pointer;}.emoji-button.svelte-1210hgo img:where(.svelte-1210hgo) {width:100%;height:100%;object-fit:contain;}"
};
function y(t, i) {
	s(i, !0), m(t, v);
	let y = () => p(h, "$_", b), [b, x] = f();
	var S = _();
	e(S, 21, () => i.items, (e) => e.identityKey, (e, t) => {
		var n = g(), s = c(n);
		l(() => {
			u(n, "aria-label", `:${o(t).shortcode}:`), u(s, "src", o(t).src), u(s, "alt", `:${o(t).shortcode}:`);
		}), a("click", n, () => i.onSelect(o(t))), r(e, n);
	}), n(S), l((e) => u(S, "aria-label", e), [() => y()("keyboardButtonBar.custom_emoji")]), r(t, S), d(), x();
}
i(["click"]);
export { y as default };
