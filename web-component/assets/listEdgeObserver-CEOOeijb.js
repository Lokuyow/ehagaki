function e({ root: e, sentinel: t, edge: n, prefetchDistance: r, scrollPrefetchDistance: i = r, onIntersection: a, onScrollApproach: o, onLeaveRegion: s }) {
	let c = !0, l = !1, u = e.scrollTop, d = (i = r, a = e.getBoundingClientRect()) => function(e, t, n, r) {
		return n.left >= t.right || n.right <= t.left ? !1 : e === "bottom" ? n.top <= t.bottom + r && n.bottom >= t.top : n.bottom >= t.top - r && n.top <= t.bottom;
	}(n, a, t.getBoundingClientRect(), i), f = new IntersectionObserver((n) => {
		if (!c) return;
		let i = n.filter((e) => e.target === t);
		for (let [t, n] of i.entries()) {
			if (!c) return;
			let o = !l;
			l = !0;
			let s = e.getBoundingClientRect(), u = s.width > 0 && s.height > 0 ? d(r, s) : n.isIntersecting;
			!n.isIntersecting && u && !i.slice(t + 1).some((e) => e.isIntersecting) || n.isIntersecting && !u || a(n.isIntersecting, o);
		}
	}, {
		root: e,
		rootMargin: n === "bottom" ? `0px 0px ${r}px 0px` : `${r}px 0px 0px 0px`,
		threshold: 0
	}), p = () => {
		let t = e.scrollTop, a = n === "bottom" ? t > u : t < u;
		u = t, (a || s) && (d(a ? i : r) ? a && o() : s?.());
	};
	return s && !d() && s(), f.observe(t), e.addEventListener("scroll", p, { passive: !0 }), {
		isInRegion: d,
		hasReceivedEntry: () => l,
		syncScrollPosition: () => {
			u = e.scrollTop;
		},
		dispose() {
			c = !1, e.removeEventListener("scroll", p), f.disconnect();
		}
	};
}
function t(t, n, r) {
	if (!t || typeof IntersectionObserver > "u") return;
	let i = !1, a = () => {
		!i && n.isConnected && t.contains(n) && (i = r());
	};
	return e({
		root: t,
		sentinel: n,
		edge: "bottom",
		prefetchDistance: 600,
		onIntersection: (e) => {
			e && a();
		},
		onScrollApproach: a
	}).dispose;
}
export { t as n, e as t };
