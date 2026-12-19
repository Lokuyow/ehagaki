import { At as e, D as t, J as n, K as r, O as i, V as a, et as o, it as s, kt as c, lt as l, mt as u, nt as d, q as f, r as p, wt as m, x as h, xt as g, yt as _ } from "./index-client-BT0G1IZp.js";
import { n as v } from "./appRuntimeEnvironment-COhOGhyf.js";
import "./create-id-CKC7oW-9.js";
import { H as y, U as b } from "./App-CJLvP9Ut.js";
var x = n("<img/>");
function S(n, S) {
	e(S, !0);
	let C = p(S, "alt", 3, ""), w = p(S, "className", 3, ""), T = v().serviceWorkerEnabled && typeof navigator < "u" && !!navigator.serviceWorker?.controller, E = g(null), D = m(() => b(S.pictureUrl) ?? ""), O = m(() => T && S.cacheEligible && s(D) ? y({
		eventId: S.eventId,
		pictureUrl: s(D),
		baseUrl: "./"
	}) ?? "" : ""), k = m(() => s(O) && s(E) !== s(O) ? s(O) : s(D));
	function A() {
		s(O) && s(k) === s(O) && _(E, s(O), !0);
	}
	var j = f(), M = u(j), N = (e) => {
		var n = x();
		l(() => {
			h(n, "src", s(k)), h(n, "alt", C()), t(n, 1, i(w()));
		}), o("error", n, A), d(n), r(e, n);
	};
	a(M, (e) => {
		s(k) && e(N);
	}), r(n, j), c();
}
export { S as t };
