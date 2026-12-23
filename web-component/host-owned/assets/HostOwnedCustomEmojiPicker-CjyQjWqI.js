import { r as e } from "./HostOwnedComposerLiteApp-Bjjfroao.js";
import { A as t, B as n, R as r, U as i, W as a, Y as o, _t as s, at as c, bt as l, et as u, g as d, gt as f, o as p, s as m, w as h } from "./index-client-Ew1Mrseb.js";
var g = n("<button type=\"button\" class=\"emoji-button svelte-1210hgo\"><img class=\"svelte-1210hgo\"/></button>"), _ = n("<div class=\"host-owned-emoji-picker svelte-1210hgo\"></div>"), v = {
	hash: "svelte-1210hgo",
	code: ".host-owned-emoji-picker.svelte-1210hgo {display:flex;flex-wrap:wrap;gap:4px;padding:8px;}.emoji-button.svelte-1210hgo {width:36px;height:36px;border:0;background:transparent;padding:4px;cursor:pointer;}.emoji-button.svelte-1210hgo img:where(.svelte-1210hgo) {width:100%;height:100%;object-fit:contain;}"
};
function y(n, i) {
	s(i, !0), h(n, v);
	let y = () => m(e, "$_", b), [b, x] = p();
	var S = _();
	t(S, 21, () => i.items, (e) => e.identityKey, (e, t) => {
		var n = g(), s = c(n);
		u(() => {
			d(n, "aria-label", `:${o(t).shortcode}:`), d(s, "src", o(t).src), d(s, "alt", `:${o(t).shortcode}:`);
		}), a("click", n, () => i.onSelect(o(t))), r(e, n);
	}), l(S), u((e) => d(S, "aria-label", e), [() => y()("keyboardButtonBar.custom_emoji")]), r(n, S), f(), x();
}
i(["click"]);
export { y as default };
