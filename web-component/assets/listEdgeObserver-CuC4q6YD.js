function e(e, t, n, r) {
	return n.left >= t.right || n.right <= t.left ? !1 : e === "bottom" ? n.top <= t.bottom + r && n.bottom >= t.top : n.bottom >= t.top - r && n.top <= t.bottom;
}
function t({ root: t, sentinel: n, edge: r, prefetchDistance: i, scrollPrefetchDistance: a = i, onIntersection: o, onScrollApproach: s, onLeaveRegion: c }) {
	let l = !0, u = !1, d = t.scrollTop, f = (a = i, o = t.getBoundingClientRect()) => e(r, o, n.getBoundingClientRect(), a), p = new IntersectionObserver((e) => {
		if (!l) return;
		let r = e.filter((e) => e.target === n);
		for (let [e, n] of r.entries()) {
			if (!l) return;
			let a = !u;
			u = !0;
			let s = t.getBoundingClientRect(), c = s.width > 0 && s.height > 0 ? f(i, s) : n.isIntersecting;
			!n.isIntersecting && c && !r.slice(e + 1).some((e) => e.isIntersecting) || n.isIntersecting && !c || o(n.isIntersecting, a);
		}
	}, {
		root: t,
		rootMargin: function(e, t) {
			return e === "bottom" ? `0px 0px ${t}px 0px` : `${t}px 0px 0px 0px`;
		}(r, i),
		threshold: 0
	}), m = () => {
		let e = t.scrollTop, n = r === "bottom" ? e > d : e < d;
		d = e, (n || c) && (f(n ? a : i) ? n && s() : c?.());
	};
	return c && !f() && c(), p.observe(n), t.addEventListener("scroll", m, { passive: !0 }), {
		isInRegion: f,
		hasReceivedEntry: () => u,
		syncScrollPosition: () => {
			d = t.scrollTop;
		},
		dispose() {
			l = !1, t.removeEventListener("scroll", m), p.disconnect();
		}
	};
}
function n(e, n, r) {
	if (!e || typeof IntersectionObserver > "u") return;
	let i = !1, a = () => {
		!i && n.isConnected && e.contains(n) && (i = r());
	};
	return t({
		root: e,
		sentinel: n,
		edge: "bottom",
		prefetchDistance: 600,
		onIntersection: (e) => {
			e && a();
		},
		onScrollApproach: a
	}).dispose;
}
export { n, t };
