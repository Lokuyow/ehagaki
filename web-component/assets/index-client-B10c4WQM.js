var e = Array.isArray, t = Array.prototype.indexOf, n = Array.prototype.includes, r = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible;
function d(e) {
	return typeof e == "function";
}
var f = () => {};
function p(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function m() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function h(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0 || !(Symbol.iterator in e)) return Array.from(e);
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
var g = 1 << 24, _ = 1024, v = 2048, y = 4096, b = 8192, x = 16384, S = 32768, ee = 1 << 25, C = 65536, te = 1 << 19, ne = 1 << 20, re = 1 << 25, ie = 1 << 21, ae = 1 << 22, oe = 1 << 23, w = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), le = Symbol(""), ue = Symbol("attributes"), de = Symbol("class"), fe = Symbol("style"), pe = Symbol("text"), me = Symbol("form reset"), he = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ge = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), _e = {}, T = Symbol("uninitialized"), et = "http://www.w3.org/1999/xhtml", tt = "http://www.w3.org/2000/svg", nt = "http://www.w3.org/1998/Math/MathML", rt = "@attach";
function it(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function at() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var E = !1;
function D(e) {
	E = e;
}
var O;
function k(e) {
	if (e === null) throw it(), _e;
	return O = e;
}
function A() {
	return k(/* @__PURE__ */ B(O));
}
function ot(e) {
	if (E) {
		if (/* @__PURE__ */ B(O) !== null) throw it(), _e;
		O = e;
	}
}
function st(e = 1) {
	if (E) {
		for (var t = e, n = O; t--;) n = /* @__PURE__ */ B(n);
		O = n;
	}
}
function ct(e = !0) {
	for (var t = 0, n = O;;) {
		if (n.nodeType === 8) {
			var r = n.data;
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ B(n);
		e && n.remove(), n = i;
	}
}
function lt(e) {
	if (!e || e.nodeType !== 8) throw it(), _e;
	return e.data;
}
function ut(e) {
	return e === this.v;
}
function dt(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function ft(e) {
	return !dt(e, this.v);
}
function pt(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function mt() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ht() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
function gt(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function _t(e, t) {
	return e === null && pt(t), e.c ??= new Map(gt(e) || void 0);
}
var j = null;
function en(e) {
	j = e;
}
function tn(e) {
	return _t(j, "getContext").get(e);
}
function nn(e, t) {
	return _t(j, "setContext").set(e, t), t;
}
function rn(e) {
	return _t(j, "hasContext").has(e);
}
function an() {
	return _t(j, "getAllContexts");
}
function on(e, t = !1, n) {
	j = {
		p: j,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: q,
		l: null
	};
}
function sn(e) {
	var t = j, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) go(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, j = t.p, cn(e);
}
function cn(e = {}) {
	return i(e, se, { value: !0 }), e;
}
function ln() {
	return !0;
}
var un = [];
function dn() {
	var e = un;
	un = [], p(e);
}
function M(e) {
	if (un.length === 0 && !ni) {
		var t = un;
		queueMicrotask(() => {
			t === un && dn();
		});
	}
	un.push(e);
}
function fn() {
	for (; un.length > 0;) dn();
}
var pn = ~(v | y | _);
function N(e, t) {
	e.f = e.f & pn | t;
}
function mn(e) {
	e.f & 512 || e.deps === null ? N(e, _) : N(e, y);
}
function hn(e, t, n) {
	e.f & 2048 ? t.add(e) : e.f & 4096 && n.add(e), N(e, _);
}
function gn(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, M(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function _n(e) {
	E && /* @__PURE__ */ z(e) !== null && ao(e);
}
var er = !1;
function tr() {
	er || (er = !0, document.addEventListener("reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[me]?.();
		});
	}, { capture: !0 }));
}
function nr(e) {
	var t = W, n = q;
	K(null), nc(null);
	try {
		return e();
	} finally {
		K(t), nc(n);
	}
}
function rr(e, t, n, r = n) {
	e.addEventListener(t, () => nr(n));
	let i = e[me];
	e[me] = i ? () => {
		i(), r(!0);
	} : () => r(!0), tr();
}
function ir(e, t, n, r) {
	let i = ln() ? sr : dr;
	var a = e.filter((e) => !e.settled), o = t.map(i);
	if (n.length === 0 && a.length === 0) {
		r(o);
		return;
	}
	var s = q, c = function() {
		var e = q, t = W, n = j, r = P;
		return function(i = !0) {
			nc(e), K(t), en(n), i && !(e.f & 16384) && (r?.activate(), r?.apply());
		};
	}(), l = a.length === 1 ? a[0].promise : a.length > 1 ? Promise.all(a.map((e) => e.promise)) : null;
	function u(e) {
		if (!(s.f & 16384)) {
			c();
			try {
				r([...o, ...e]);
			} catch (e) {
				uo(e, s);
			}
			ar();
		}
	}
	var d = or();
	if (n.length === 0) {
		l.then(() => u([])).finally(d);
		return;
	}
	function f() {
		Promise.all(n.map((e) => /* @__PURE__ */ lr(e))).then(u).catch((e) => uo(e, s)).finally(d);
	}
	l ? l.then(() => {
		s.f & 16384 ? d() : (c(), f(), ar());
	}) : f();
}
function ar(e = !0) {
	nc(null), K(null), en(null), e && P?.deactivate();
}
function or() {
	var e = q, t = e.b, n = P, r = !!t?.is_rendered();
	return t?.update_pending_count(1, n), n.increment(r, e), () => {
		t?.update_pending_count(-1, n), n.decrement(r, e);
	};
}
/*#__NO_SIDE_EFFECTS__*/
function sr(e) {
	var t = 2 | v;
	return q !== null && (q.f |= te), {
		ctx: j,
		deps: null,
		effects: null,
		equals: ut,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: T,
		wv: 0,
		parent: q,
		ac: null
	};
}
var cr = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function lr(e, t, n) {
	let r = q;
	r === null && function() {
		throw Error("https://svelte.dev/e/async_derived_orphan");
	}();
	var i = void 0, a = ea(T), o = !W, s = /* @__PURE__ */ new Set();
	return function(e) {
		return V(ae | te, e);
	}(() => {
		var t = q, n = m();
		i = n.promise;
		try {
			Promise.resolve(e()).then(n.resolve, (e) => {
				e !== he && n.reject(e);
			}).finally(ar);
		} catch (e) {
			n.reject(e), ar();
		}
		var c = P;
		if (o) {
			if (t.f & 32768) var l = or();
			if (r.b?.is_rendered()) c.async_deriveds.get(t)?.reject(cr);
			else for (let e of s.values()) e.reject(cr);
			s.add(n), c.async_deriveds.set(t, n);
		}
		let u = (e, t = void 0) => {
			l?.(), s.delete(n), t !== cr && (c.activate(), t ? (a.f |= oe, aa(a, t)) : (a.f & 8388608 && (a.f ^= oe), aa(a, e)), c.deactivate());
		};
		n.promise.then(u, (e) => u(null, e || "unknown"));
	}), mo(() => {
		for (let e of s) e.reject(cr);
	}), new Promise((e) => {
		function t(n) {
			function r() {
				n === i ? e(a) : t(i);
			}
			n.then(r, r);
		}
		t(i);
	});
}
/*#__NO_SIDE_EFFECTS__*/
function ur(e) {
	let t = /* @__PURE__ */ sr(e);
	return ic(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function dr(e) {
	let t = /* @__PURE__ */ sr(e);
	return t.equals = ft, t;
}
function fr(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) U(t[n]);
	}
}
function pr(e) {
	var t, n = q, r = e.parent;
	if (!ec && r !== null && e.v !== T && r.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), e.v;
	nc(r);
	try {
		fr(e), t = fc(e);
	} finally {
		nc(n);
	}
	return t;
}
function mr(e) {
	var t = pr(e);
	!e.equals(t) && (e.wv = lc(), !P?.is_fork || e.deps === null) && (P === null ? e.v = t : (P.capture(e, t, !0), ei?.capture(e, t, !0)), e.deps === null) ? N(e, _) : ec || (F === null ? mn(e) : (po() || P?.is_fork) && F.set(e, t));
}
function hr(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && nr(() => {
		t.ac.abort(he), t.ac = null;
	}), t.fn !== null && (t.teardown = f), hc(t, 0), cs(t));
}
function gr(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && gc(t);
}
var _r = null, P = null, ei = null, F = null, ti = null, ni = !1, ri = !1, ii = null, ai = null, oi = 0, si = 1, ci = class e {
	id = si++;
	#e = !1;
	linked = !0;
	#t = null;
	#n = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = /* @__PURE__ */ new Set();
	#a = 0;
	#o = /* @__PURE__ */ new Map();
	#s = null;
	#c = [];
	#l = [];
	#u = /* @__PURE__ */ new Set();
	#d = /* @__PURE__ */ new Set();
	#f = /* @__PURE__ */ new Map();
	#p = /* @__PURE__ */ new Set();
	is_fork = !1;
	#m = !1;
	constructor() {
		_r === null ? _r = this : (_r.#n = this, this.#t = _r), _r = this;
	}
	#h() {
		if (this.is_fork) return !0;
		for (let n of this.#o.keys()) {
			for (var e = n, t = !1; e.parent !== null;) {
				if (this.#f.has(e)) {
					t = !0;
					break;
				}
				e = e.parent;
			}
			if (!t) return !0;
		}
		return !1;
	}
	skip_effect(e) {
		this.#f.has(e) || this.#f.set(e, {
			d: [],
			m: []
		}), this.#p.delete(e);
	}
	unskip_effect(e, t = (e) => this.schedule(e)) {
		var n = this.#f.get(e);
		if (n) {
			this.#f.delete(e);
			for (var r of n.d) N(r, v), t(r);
			for (r of n.m) N(r, y), t(r);
		}
		this.#p.add(e);
	}
	#g() {
		var e = [];
		for (let i of this.#c) if (!(i.f & 16384 || !(i.f & 6144))) {
			for (var t = i, n = !1; t.parent !== null;) {
				t = t.parent;
				var r = t.f;
				if (r & 96) {
					if (!(r & 1024)) {
						n = !0;
						break;
					}
					t.f ^= _;
				}
			}
			n || e.push(t);
		}
		return this.#c = [], e;
	}
	#_() {
		this.#e = !0;
		for (let e of this.#u) this.#d.delete(e), N(e, v), this.schedule(e);
		for (let e of this.#d) N(e, y), this.schedule(e);
		this.apply();
		for (var t = ii = [], n = [], r = ai = []; this.#c.length > 0;) {
			oi++ > 1e3 && (this.#S(), ui());
			for (let e of this.#g()) try {
				this.#v(e, t, n);
			} catch (t) {
				throw hi(e), this.#h() || this.discard(), t;
			}
		}
		if (P = null, r.length > 0) {
			var i = e.ensure();
			for (let e of r) i.schedule(e);
		}
		if (ai = ii = null, this.#h()) {
			this.#x(n), this.#x(t);
			for (let [e, t] of this.#f) mi(e, t);
			r.length > 0 && P.#_();
			return;
		}
		let a = this.#y();
		if (a) this.#x(n), this.#x(t), a.#b(this);
		else {
			this.#u.clear(), this.#d.clear();
			for (let e of this.#r) e(this);
			this.#r.clear(), ei = this, fi(n), fi(t), ei = null, this.#s?.resolve();
			var o = P;
			if (this.#a === 0 && (this.#c.length === 0 || o !== null) && this.#S(), this.#c.length > 0) {
				if (o !== null) {
					for (let e of this.#c) o.#c.push(e);
					this.#c = [];
				} else o = this;
			}
			o !== null && (I.clear(), o.#_());
		}
	}
	#v(e, t, n) {
		e.f ^= _;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 8192 || this.#f.has(r)) && r.fn !== null) {
				a ? r.f ^= _ : i & 4 ? t.push(r) : uc(r) && (i & 16 && this.#d.add(r), gc(r));
				var o = r.first;
				if (o !== null) {
					r = o;
					continue;
				}
			}
			for (; r !== null;) {
				var s = r.next;
				if (s !== null) {
					r = s;
					break;
				}
				r = r.parent;
			}
		}
	}
	#y() {
		for (var e = this.#t; e !== null;) {
			if (!e.is_fork) {
				for (let [t, [, n]] of this.current) if (e.current.has(t) && !n) return e;
			}
			e = e.#t;
		}
		return null;
	}
	#b(e) {
		for (let [t, n] of e.current) !this.previous.has(t) && e.previous.has(t) && this.previous.set(t, e.previous.get(t)), this.current.set(t, n);
		for (let [t, n] of e.async_deriveds) {
			let e = this.async_deriveds.get(t);
			e && n.promise.then(e.resolve).catch(e.reject);
		}
		e.async_deriveds.clear(), this.transfer_effects(e.#u, e.#d);
		let t = (e) => {
			var n = e.reactions;
			if (n !== null && !(e.f & 2 && !(e.f & 6144))) for (let e of n) {
				var r = e.f;
				if (r & 2) t(e);
				else {
					var i = e;
					r & 4194320 && !this.async_deriveds.has(i) && (this.#d.delete(i), N(i, v), this.schedule(i));
				}
			}
		};
		for (let e of this.current.keys()) t(e);
		this.oncommit(() => e.discard()), e.#S(), P = this, this.#_();
	}
	#x(e) {
		for (var t = 0; t < e.length; t += 1) hn(e[t], this.#u, this.#d);
	}
	capture(e, t, n = !1) {
		e.v !== T && !this.previous.has(e) && this.previous.set(e, e.v), e.f & 8388608 || (this.current.set(e, [t, n]), F?.set(e, t)), this.is_fork || (e.v = t);
	}
	activate() {
		P = this;
	}
	deactivate() {
		F = P = null;
	}
	flush() {
		try {
			ri = !0, P = this, this.#_();
		} finally {
			oi = 0, ai = ii = ti = null, ri = !1, F = P = null, I.clear();
		}
	}
	discard() {
		for (let e of this.#i) e(this);
		this.#i.clear();
		for (let e of this.async_deriveds.values()) e.reject(cr);
		this.#S(), this.#s?.resolve();
	}
	register_created_effect(e) {
		this.#l.push(e);
	}
	increment(e, t) {
		if (this.#a += 1, e) {
			let e = this.#o.get(t) ?? 0;
			this.#o.set(t, e + 1);
		}
	}
	decrement(e, t) {
		if (--this.#a, e) {
			let e = this.#o.get(t) ?? 0;
			e === 1 ? this.#o.delete(t) : this.#o.set(t, e - 1);
		}
		this.#m || (this.#m = !0, M(() => {
			this.#m = !1, this.linked && this.flush();
		}));
	}
	transfer_effects(e, t) {
		for (let t of e) this.#u.add(t);
		for (let e of t) this.#d.add(e);
		e.clear(), t.clear();
	}
	oncommit(e) {
		this.#r.add(e);
	}
	ondiscard(e) {
		this.#i.add(e);
	}
	settled() {
		return (this.#s ??= m()).promise;
	}
	static ensure() {
		if (P === null) {
			let t = P = new e();
			!ri && !ni && M(() => {
				t.#e || t.flush();
			});
		}
		return P;
	}
	apply() {
		F = null;
	}
	schedule(e) {
		ti = e, e.b?.is_pending && e.f & 16777228 && !(e.f & 32768) ? e.b.defer_effect(e) : this.#c.push(e);
	}
	#S() {
		if (this.linked) {
			var e = this.#t, t = this.#n;
			e === null || (e.#n = t), t === null ? _r = e : t.#t = e, this.linked = !1;
		}
	}
};
function li(e) {
	var t = ni, n = ei;
	ei = null, ni = !0;
	try {
		var r;
		for (e && (li(), r = e());;) {
			if (fn(), P === null) return r;
			P.flush();
		}
	} finally {
		ni = t, ei = n;
	}
}
function ui() {
	try {
		mt();
	} catch (e) {
		uo(e, ti);
	}
}
var di = null;
function fi(e) {
	var t = e.length;
	if (t !== 0) {
		for (var n = 0; n < t;) {
			var r = e[n++];
			if (!(r.f & 24576) && uc(r) && (di = /* @__PURE__ */ new Set(), gc(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ds(r), di?.size > 0)) {
				I.clear();
				for (let e of di) {
					if (e.f & 24576) continue;
					let t = [e], n = e.parent;
					for (; n !== null;) di.has(n) && (di.delete(n), t.push(n)), n = n.parent;
					for (let e = t.length - 1; e >= 0; e--) {
						let n = t[e];
						n.f & 24576 || gc(n);
					}
				}
				di.clear();
			}
		}
		di = null;
	}
}
function pi(e) {
	P.schedule(e);
}
function mi(e, t) {
	if (!(e.f & 32 && e.f & 1024)) {
		e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), N(e, _);
		for (var n = e.first; n !== null;) mi(n, t), n = n.next;
	}
}
function hi(e) {
	N(e, _);
	for (var t = e.first; t !== null;) hi(t), t = t.next;
}
var gi = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map(), _i = !1;
function ea(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: ut,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ta(e, t) {
	let n = ea(e, t);
	return ic(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function na(e, t = !1, n = !0) {
	let r = ea(e);
	return t || (r.equals = ft), r;
}
function L(e, t, n = !1) {
	return W !== null && (!G || W.f & 131072) && ln() && W.f & 4325394 && (rc === null || !rc.has(e)) && function() {
		throw Error("https://svelte.dev/e/state_unsafe_mutation");
	}(), aa(e, n ? ua(t) : t, ai);
}
var ra = null, ia = 0;
function aa(e, t, n = null) {
	if (!e.equals(t)) {
		ec ? I.set(e, t) : I.has(e) || I.set(e, e.v);
		var r = ci.ensure();
		if (r.capture(e, t), e.f & 2) {
			let t = e;
			e.f & 2048 && pr(t), F === null && mn(t);
		}
		e.wv = lc(), ra = null, ia = 0, la(e, v, n), ra = null, ln() && q !== null && q.f & 1024 && !(q.f & 96) && (X === null ? function(e) {
			X = e;
		}([e]) : X.push(e)), !r.is_fork && gi.size > 0 && !_i && oa();
	}
	return t;
}
function oa() {
	_i = !1;
	for (let e of gi) {
		e.f & 1024 && N(e, y);
		let t;
		try {
			t = uc(e);
		} catch {
			t = !0;
		}
		t && gc(e);
	}
	gi.clear();
}
function sa(e, t = 1) {
	var n = Z(e), r = t === 1 ? n++ : n--;
	return L(e, n), r;
}
function ca(e) {
	L(e, e.v + 1);
}
function la(e, t, n) {
	var r = e.reactions;
	if (r !== null) {
		var i = ln(), a = r.length;
		if ((ia += a) > 1e5 && ra === null && (ra = /* @__PURE__ */ new Set()), ra !== null) {
			if (ra.has(e)) return;
			ra.add(e);
		}
		for (var o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== q) {
				var l = (c & v) === 0;
				if (l && N(s, t), c & 131072) gi.add(s);
				else if (c & 2) {
					var u = s;
					F?.delete(u), la(u, y, n);
				} else if (l) {
					var d = s;
					c & 16 && di !== null && di.add(d), n === null ? pi(d) : n.push(d);
				}
			}
		}
	}
}
function ua(t) {
	if (typeof t != "object" || !t || w in t || se in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ ta(0), u = null, d = sc, f = (e) => {
		if (sc === d) return e();
		var t = W, n = sc;
		K(null), cc(d);
		var r = e();
		return K(t), cc(n), r;
	};
	return i && r.set("length", /* @__PURE__ */ ta(t.length, u)), new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || function() {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}();
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ ta(n.value, u);
				return r.set(t, e), e;
			}) : L(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			var n = r.get(t);
			if (n === void 0) {
				if (t in e) {
					let e = f(() => /* @__PURE__ */ ta(T, u));
					r.set(t, e), ca(o);
				}
			} else L(n, T), ca(o);
			return !0;
		},
		get(e, n, i) {
			if (n === w) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ ta(ua(s ? e[n] : T), u)), r.set(n, o)), o !== void 0) {
				var c = Z(o);
				return c === T ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = Z(i);
				if (a === T) return;
				if (n && "value" in n) n.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return n;
		},
		has(e, t) {
			if (t === w) return !0;
			var n = r.get(t), i = n !== void 0 && n.v !== T || Reflect.has(e, t);
			return (n !== void 0 || q !== null && (!i || a(e, t)?.writable)) && (n === void 0 && (n = f(() => /* @__PURE__ */ ta(i ? ua(e[t]) : T, u)), r.set(t, n)), Z(n) === T) ? !1 : i;
		},
		set(e, t, n, s) {
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var d = n; d < c.v; d += 1) {
				var p = r.get(d + "");
				p === void 0 ? d in e && (p = f(() => /* @__PURE__ */ ta(T, u)), r.set(d + "", p)) : L(p, T);
			}
			if (c === void 0) (!l || a(e, t)?.writable) && (c = f(() => /* @__PURE__ */ ta(void 0, u)), L(c, ua(n)), r.set(t, c));
			else {
				l = c.v !== T;
				var m = f(() => ua(n));
				L(c, m);
			}
			var h = Reflect.getOwnPropertyDescriptor(e, t);
			if (h?.set && h.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= g.v && L(g, _ + 1);
				}
				ca(o);
			}
			return !0;
		},
		ownKeys(e) {
			Z(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || t.v !== T;
			});
			for (var [n, i] of r) i.v !== T && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			throw Error("https://svelte.dev/e/state_prototype_fixed");
		}
	});
}
function da(e) {
	try {
		if (typeof e == "object" && e && w in e) return e[w];
	} catch {}
	return e;
}
function fa(e, t) {
	return Object.is(da(e), da(t));
}
var pa, ma, ha, ga, _a;
function eo() {
	if (pa === void 0) {
		pa = window, ma = document, ha = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		ga = a(t, "firstChild").get, _a = a(t, "nextSibling").get, u(e) && (e[de] = void 0, e[ue] = null, e[fe] = void 0, e.__e = void 0), u(n) && (n[pe] = void 0);
	}
}
function R(e = "") {
	return document.createTextNode(e);
}
/*@__NO_SIDE_EFFECTS__*/
function z(e) {
	return ga.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function B(e) {
	return _a.call(e);
}
function to(e, t) {
	if (!E) return /* @__PURE__ */ z(e);
	var n = /* @__PURE__ */ z(O);
	if (n === null) n = O.appendChild(R());
	else if (t && n.nodeType !== 3) {
		var r = R();
		return n?.before(r), k(r), r;
	}
	return t && co(n), k(n), n;
}
function no(e, t = !1) {
	if (!E) {
		var n = /* @__PURE__ */ z(e);
		return n instanceof Comment && n.data === "" ? /* @__PURE__ */ B(n) : n;
	}
	if (t) {
		if (O?.nodeType !== 3) {
			var r = R();
			return O?.before(r), k(r), r;
		}
		co(O);
	}
	return O;
}
function ro(e, t = !1) {
	if (!E) return /* @__PURE__ */ z(e);
	var n = to(e, t);
	return ot(e), n;
}
function io(e, t = 1, n = !1) {
	let r = E ? O : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ B(r);
	if (!E) return r;
	if (n) {
		if (r?.nodeType !== 3) {
			var a = R();
			return r === null ? i?.after(a) : r.before(a), k(a), a;
		}
		co(r);
	}
	return k(r), r;
}
function ao(e) {
	e.textContent = "";
}
function oo() {
	return !1;
}
function so(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function co(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && t.nodeType === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function lo(e) {
	var t = q;
	if (t === null) return W.f |= oe, e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	uo(e, t);
}
function uo(e, t) {
	if (e === _e) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
function fo(e) {
	q === null && (W === null && function(e) {
		throw Error("https://svelte.dev/e/effect_orphan");
	}(e), function() {
		throw Error("https://svelte.dev/e/effect_in_unowned_derived");
	}()), ec && function(e) {
		throw Error("https://svelte.dev/e/effect_in_teardown");
	}(e);
}
function V(e, t) {
	var n = q;
	n !== null && n.f & 8192 && (e |= b);
	var r = {
		ctx: j,
		deps: null,
		nodes: null,
		f: e | v | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null
	};
	P?.register_created_effect(r);
	var i = r;
	if (e & 4) ii === null ? ci.ensure().schedule(r) : ii.push(r);
	else if (t !== null) {
		try {
			gc(r);
		} catch (e) {
			throw U(r), e;
		}
		i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= C));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), W !== null && W.f & 2 && !(e & 64))) {
		var a = W;
		(a.effects ??= []).push(i);
	}
	return r;
}
function po() {
	return W !== null && !G;
}
function mo(e) {
	let t = V(8, null);
	return N(t, _), t.teardown = e, t;
}
function ho(e) {
	fo("$effect");
	var t = q.f;
	if (!W && t & 32 && j !== null && !j.i) {
		var n = j;
		(n.e ??= []).push(e);
	} else return go(e);
}
function go(e) {
	return V(4 | ne, e);
}
function _o(e) {
	return fo("$effect.pre"), V(8 | ne, e);
}
function es(e) {
	ci.ensure();
	let t = V(64 | te, e);
	return () => {
		U(t);
	};
}
function ts(e) {
	ci.ensure();
	let t = V(64 | te, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? fs(t, () => {
			U(t), n(void 0);
		}) : (U(t), n(void 0));
	});
}
function ns(e) {
	return V(4, e);
}
function rs(e, t = 0) {
	return V(8 | t, e);
}
function is(e, t = [], n = [], r = []) {
	ir(r, t, n, (t) => {
		V(8, () => {
			e(...t.map(Z));
		});
	});
}
function as(e, t = 0) {
	return V(16 | t, e);
}
function os(e, t = 0) {
	return V(g | t, e);
}
function H(e) {
	return V(32 | te, e);
}
function ss(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = ec, r = W;
		tc(!0), K(null);
		try {
			t.call(null);
		} catch (t) {
			uo(t, e.parent);
		} finally {
			tc(n), K(r);
		}
	}
}
function cs(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		let e = n.ac;
		e !== null && nr(() => {
			e.abort(he);
		});
		var r = n.next;
		n.f & 64 ? n.parent = null : U(n, t), n = r;
	}
}
function ls(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || U(t), t = n;
	}
}
function U(e, t = !0) {
	var n = !1;
	(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (us(e.nodes.start, e.nodes.end), n = !0), e.f |= ee, cs(e, t && !n), hc(e, 0);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	ss(e), e.f ^= ee, e.f |= x;
	var i = e.parent;
	i !== null && i.first !== null && ds(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function us(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ B(e);
		e.remove(), e = n;
	}
}
function ds(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function fs(e, t, n = !0) {
	var r = [];
	e.f |= 256, ps(e, r, !0);
	var i = () => {
		n && U(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = () => --a || i();
		for (var s of r) s.out(o);
	} else i();
}
function ps(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= b;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ps(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function ms(e) {
	e.f &= -257, hs(e, !0);
}
function hs(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= b, e.f & 1024 || (N(e, v), ci.ensure().schedule(e));
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			hs(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function gs(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ B(n);
		t.append(n), n = i;
	}
}
var _s = null, ec = !1;
function tc(e) {
	ec = e;
}
var W = null, G = !1;
function K(e) {
	W = e;
}
var q = null;
function nc(e) {
	q = e;
}
var rc = null;
function ic(e) {
	W !== null && (W.f & 2097152 || W.f & 2) && (rc ??= /* @__PURE__ */ new Set()).add(e);
}
var J = null, Y = 0, X = null, ac = 1, oc = 0, sc = oc;
function cc(e) {
	sc = e;
}
function lc() {
	return ++ac;
}
function uc(e) {
	var t = e.f;
	if (t & 2048) return !0;
	if (t & 4096) {
		for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
			var a = n[i];
			if (uc(a) && mr(a), a.wv > e.wv) return !0;
		}
		t & 512 && F === null && N(e, _);
	}
	return !1;
}
function dc(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(rc !== null && rc.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? dc(a, t, !1) : t === a && (n ? N(a, v) : a.f & 1024 && N(a, y), pi(a));
	}
}
function fc(e) {
	var t = J, n = Y, r = X, i = W, a = rc, o = j, s = G, c = sc, l = e.f;
	J = null, Y = 0, X = null, W = l & 96 ? null : e, rc = null, en(e.ctx), G = !1, sc = ++oc, e.ac !== null && (nr(() => {
		e.ac.abort(he);
	}), e.ac = null);
	try {
		e.f |= ie;
		var u = (0, e.fn)();
		e.f |= S;
		var d = pc(e);
		if (ln() && X !== null && !G && d !== null && !(e.f & 6146)) for (var f = 0; f < X.length; f++) dc(X[f], e);
		if (i !== null && i !== e) {
			if (oc++, i.deps !== null) for (let e = 0; e < n; e += 1) i.deps[e].rv = oc;
			if (t !== null) for (let e of t) e.rv = oc;
			X !== null && (r === null ? r = X : r.push(...X));
		}
		return e.f & 8388608 && (e.f ^= oe), u;
	} catch (t) {
		return pc(e), lo(t);
	} finally {
		e.f ^= ie, J = t, Y = n, X = r, W = i, rc = a, en(o), G = s, sc = c;
	}
}
function pc(e) {
	var t = e.deps, n = P?.is_fork;
	if (J !== null) {
		var r;
		if (n || hc(e, Y), t !== null && Y > 0) for (t.length = Y + J.length, r = 0; r < J.length; r++) t[Y + r] = J[r];
		else e.deps = t = J;
		if (po() && e.f & 512) for (r = Y; r < t.length; r++) (t[r].reactions ??= []).push(e);
	} else !n && t !== null && Y < t.length && (hc(e, Y), t.length = Y);
	return t;
}
function mc(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (J === null || !n.call(J, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512), s.v !== T && mn(s), s.ac !== null && nr(() => {
			s.ac.abort(he), s.ac = null, N(s, v);
		}), hr(s), hc(s, 0);
	}
}
function hc(e, t) {
	var n = e.deps;
	if (n !== null) for (var r = t; r < n.length; r++) mc(e, n[r]);
}
function gc(e) {
	var t = e.f;
	if (!(t & 16384)) {
		N(e, _);
		var n = q;
		q = e;
		try {
			t & 16777232 ? ls(e) : cs(e), ss(e);
			var r = fc(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = ac;
		} finally {
			q = n;
		}
	}
}
async function _c() {
	await Promise.resolve(), li();
}
function Z(e) {
	var t = !!(e.f & 2);
	if (_s?.add(e), W !== null && !G && !(q !== null && q.f & 16384) && (rc === null || !rc.has(e))) {
		var r = W.deps;
		if (W.f & 2097152) e.rv < oc && (e.rv = oc, J === null && r !== null && r[Y] === e ? Y++ : J === null ? J = [e] : J.push(e));
		else {
			W.deps ??= [], n.call(W.deps, e) || W.deps.push(e);
			var i = e.reactions;
			i === null ? e.reactions = [W] : n.call(i, W) || i.push(W);
		}
	}
	if (ec && I.has(e)) return I.get(e);
	if (t) {
		var a = e;
		if (ec) {
			var o = a.v;
			return (!(a.f & 1024) && a.reactions !== null || tl(a)) && (o = pr(a)), I.set(a, o), o;
		}
		var s = !(a.f & 512) && !G && W !== null && !!(W.f & 512), c = (a.f & S) === 0;
		uc(a) && (s && (a.f |= 512), mr(a)), s && !c && (gr(a), el(a));
	}
	if (F?.has(e)) return F.get(e);
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function el(e) {
	if (e.f |= 512, e.deps !== null) for (let r of e.deps) {
		var t = r.reactions;
		t === null ? r.reactions = [e] : n.call(t, e) || t.push(e), r.f & 2 && !(r.f & 512) && (gr(r), el(r));
	}
}
function tl(e) {
	if (e.v === T) return !0;
	if (e.deps === null) return !1;
	for (let t of e.deps) if (I.has(t) || t.f & 2 && tl(t)) return !0;
	return !1;
}
function Q(e) {
	var t = G;
	try {
		return G = !0, e();
	} finally {
		G = t;
	}
}
function nl(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (w in e) rl(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && w in n && rl(n);
		}
	}
}
function rl(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			rl(e[n], t);
		} catch {}
		let n = l(e);
		if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
			let t = o(n);
			for (let n in t) {
				let r = t[n].get;
				if (r) try {
					r.call(e);
				} catch {}
			}
		}
	}
}
function il() {
	return Symbol(rt);
}
function al(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var ol = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function sl(e) {
	return ol.includes(e);
}
var cl = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), ll = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function ul(e) {
	return e = e.toLowerCase(), ll[e] ?? e;
}
[...cl];
var dl = ["touchstart", "touchmove"];
function fl(e) {
	return dl.includes(e);
}
var pl = [
	"textarea",
	"script",
	"style",
	"title"
], ml = Symbol("events"), hl = /* @__PURE__ */ new Set(), gl = /* @__PURE__ */ new Set();
function _l(e) {
	if (!E) return;
	e.removeAttribute("onload"), e.removeAttribute("onerror");
	let t = e.__e;
	t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
		e.isConnected && e.dispatchEvent(t);
	}));
}
function eu(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || su.call(t, e), !e.cancelBubble) return nr(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (i.__removed = !1, M(() => {
		i.__removed || t.addEventListener(e, i, r);
	})) : t.addEventListener(e, i, r), i;
}
function tu(e, t, n, r = {}) {
	var i = eu(t, e, n, r);
	return () => {
		i.__removed = !0, e.removeEventListener(t, i, r);
	};
}
function nu(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = eu(e, t, n, a);
	(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && mo(() => {
		o.__removed = !0, t.removeEventListener(e, o, a);
	});
}
function ru(e, t, n) {
	(t[ml] ??= {})[e] = n;
}
function iu(e) {
	for (var t = 0; t < e.length; t++) hl.add(e[t]);
	for (var n of gl) n(e);
}
var au = null, ou = !1;
function su(e) {
	var t = this, n = t.ownerDocument, r = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
	au = e, ou || (ou = !0, setTimeout(() => {
		ou = !1, au = null;
	}));
	var s = 0, c = au === e && e[ml];
	if (c) {
		var l = a.indexOf(c);
		if (l !== -1 && (t === document || t === window)) {
			e[ml] = t;
			return;
		}
		var u = a.indexOf(t);
		if (u === -1) return;
		l <= u && (s = l);
	}
	if ((o = a[s] || e.target) !== t) {
		i(e, "currentTarget", {
			configurable: !0,
			get() {
				return o || n;
			}
		});
		var d = W, f = q;
		K(null), nc(null);
		try {
			for (var p, m = []; o !== null && o !== t;) {
				try {
					var h = o[ml]?.[r];
					h == null || o.disabled && e.target !== o || h.call(o, e);
				} catch (e) {
					p ? m.push(e) : p = e;
				}
				if (e.cancelBubble) break;
				s++, o = s < a.length ? a[s] : null;
			}
			if (p) {
				for (let e of m) queueMicrotask(() => {
					throw e;
				});
				throw p;
			}
		} finally {
			e[ml] = t, delete e.currentTarget, K(d), nc(f);
		}
	}
}
var cu = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function lu(e) {
	var t, n = so("template");
	return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), cu?.createHTML(t) ?? t), n.content;
}
function $(e, t) {
	var n = q;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function uu(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (E) return $(O, null), O;
		i === void 0 && (i = lu(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ z(i)));
		var t = r || ha ? document.importNode(i, !0) : i.cloneNode(!0);
		return n ? $(/* @__PURE__ */ z(t), t.lastChild) : $(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function du(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (E) return $(O, null), O;
		if (!o) {
			var e = /* @__PURE__ */ z(lu(a));
			if (i) for (o = document.createDocumentFragment(); /* @__PURE__ */ z(e);) o.appendChild(/* @__PURE__ */ z(e));
			else o = /* @__PURE__ */ z(e);
		}
		var t = o.cloneNode(!0);
		return i ? $(/* @__PURE__ */ z(t), t.lastChild) : $(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function fu(e, t) {
	return /* @__PURE__ */ du(e, t, "svg");
}
function pu(e = "") {
	if (!E) {
		var t = R(e + "");
		return $(t, t), t;
	}
	var n = O;
	return n.nodeType === 3 ? co(n) : (n.before(n = R()), k(n)), $(n, n), n;
}
function mu() {
	if (E) return $(O, null), O;
	var e = document.createDocumentFragment(), t = document.createComment(""), n = R();
	return e.append(t, n), $(t, n), e;
}
function hu(e, t) {
	if (E) {
		var n = q;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = O), A();
	} else e !== null && e.before(t);
}
function gu() {
	if (E && O && O.nodeType === 8 && O.textContent?.startsWith("$")) {
		let e = O.textContent.substring(1);
		return A(), e;
	}
	return (window.__svelte ??= {}).uid ??= 1, `c${window.__svelte.uid++}`;
}
function _u(e) {
	let t = 0, n = ea(0), r;
	return () => {
		po() && (Z(n), rs(() => (t === 0 && (r = Q(() => e(() => ca(n)))), t += 1, () => {
			M(() => {
				--t === 0 && (r?.(), r = void 0, ca(n));
			});
		})));
	};
}
var ed = C | te, td = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = E ? O : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	#l = 0;
	#u = 0;
	#d = !1;
	#f = /* @__PURE__ */ new Set();
	#p = /* @__PURE__ */ new Set();
	#m = null;
	#h = _u(() => (this.#m = ea(this.#l), () => {
		this.#m = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = q;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = q.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = as(() => {
			if (E) {
				let e = lt(this.#t);
				A();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#_(t);
				} else t ? this.#b() : this.#g();
			} else this.#x();
		}, ed), E && (this.#e = O);
	}
	#g() {
		try {
			this.#a = H(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#_(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#v(e);
		M(r), t && (this.#s = H(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#v(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#y() || (t ? at() : (t = !0, n && ht(), this.#s !== null && fs(this.#s, () => {
				this.#s = null;
			}), this.#C(() => {
				this.#x();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#y()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					uo(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#y() {
		return (this.#i.f & (x | ee)) !== 0;
	}
	#b() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = H(() => e(this.#e)), M(() => {
			if (!this.#y()) {
				var e = this.#c = document.createDocumentFragment(), t = R(), n = !1;
				e.append(t), this.#a = this.#C(() => {
					try {
						return H(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e), n = !0;
						} catch (e) {
							uo(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a === null ? (this.#c = null, n && this.#S(P)) : this.#u === 0 && (this.#e.before(e), this.#c = null, fs(this.#o, () => {
					this.#o = null;
				}), this.#S(P));
			}
		}));
	}
	#x() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = H(() => {
				this.#r(this.#e);
			}), this.#u > 0) {
				var e = this.#c = document.createDocumentFragment();
				gs(this.#a, e);
				let t = this.#n.pending;
				this.#o = H(() => t(this.#e));
			} else this.#S(P);
		} catch (e) {
			this.error(e);
		}
	}
	#S(e) {
		this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
	}
	defer_effect(e) {
		hn(e, this.#f, this.#p);
	}
	is_rendered() {
		return !this.is_pending && (!this.parent || this.parent.is_rendered());
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#C(e) {
		var t = q, n = W, r = j;
		nc(this.#i), K(this.#i), en(this.#i.ctx);
		try {
			return ci.ensure(), e();
		} finally {
			nc(t), K(n), en(r);
		}
	}
	#w(e, t) {
		this.has_pending_snippet() ? (this.#u += e, this.#u === 0 && (this.#S(t), this.#o && fs(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (this.#e.before(this.#c), null))) : this.parent && this.parent.#w(e, t);
	}
	update_pending_count(e, t) {
		this.#w(e, t), this.#l += e, !this.#m || this.#d || (this.#d = !0, M(() => {
			this.#d = !1, this.#m && aa(this.#m, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#h(), Z(this.#m);
	}
	error(e) {
		if (e === _e || !this.#n.onerror && !this.#n.failed) throw e;
		P?.is_fork ? (this.#a && P.skip_effect(this.#a), this.#o && P.skip_effect(this.#o), this.#s && P.skip_effect(this.#s), P.oncommit(() => {
			this.#y() || this.#T(e);
		})) : this.#T(e);
	}
	#T(e) {
		this.#a &&= (U(this.#a), null), this.#o &&= (U(this.#o), null), this.#s &&= (U(this.#s), null), E && (k(this.#t), st(), k(ct()));
		let t = this.#n.failed, n = (e) => {
			if (this.#y()) return;
			let { reset: n, invoke_onerror: r } = this.#v(e);
			r(), t && !this.#y() && (this.#s = this.#C(() => {
				try {
					return H(() => {
						var r = q;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return uo(e, this.#i.parent), null;
				}
			}));
		};
		M(() => {
			if (!this.#y()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					uo(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => uo(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
}, nd = !0;
function rd(e) {
	nd = e;
}
function id(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[pe] ??= e.nodeValue) && (e[pe] = n, e.nodeValue = `${n}`);
}
function ad(e, t) {
	return sd(e, t);
}
var od = /* @__PURE__ */ new Map();
function sd(e, { target: t, anchor: n, props: i = {}, events: a, context: o, intro: s = !0, transformError: c }) {
	eo();
	var l = void 0, u = ts(() => {
		var u = n ?? t.appendChild(R());
		(function(e, t, n, r) {
			new td(e, t, n, r);
		})(u, { pending: () => {} }, (t) => {
			on({});
			var n = j;
			if (o && (n.c = o), a && (i.$$events = a), E && $(t, null), nd = s, l = e(t, i) || cn(), nd = !0, E && (q.nodes.end = O, O === null || O.nodeType !== 8 || O.data !== "]")) throw it(), _e;
			sn();
		}, c);
		var d = /* @__PURE__ */ new Set(), f = (e) => {
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				if (!d.has(r)) {
					d.add(r);
					var i = fl(r);
					for (let e of [t, document]) {
						var a = od.get(e);
						a === void 0 && (a = /* @__PURE__ */ new Map(), od.set(e, a));
						var o = a.get(r);
						o === void 0 ? (e.addEventListener(r, su, { passive: i }), a.set(r, 1)) : a.set(r, o + 1);
					}
				}
			}
		};
		return f(r(hl)), gl.add(f), () => {
			for (var e of d) for (let n of [t, document]) {
				var r = od.get(n), i = r.get(e);
				--i == 0 ? (n.removeEventListener(e, su), r.delete(e), r.size === 0 && od.delete(n)) : r.set(e, i);
			}
			gl.delete(f), u !== n && u.parentNode?.removeChild(u);
		};
	});
	return cd.set(l, u), l;
}
var cd = /* @__PURE__ */ new WeakMap();
function ld(e, t) {
	let n = cd.get(e);
	return n ? (cd.delete(e), n(t)) : Promise.resolve();
}
var ud = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t;
	}
	#a = (e) => {
		if (this.#e.has(e)) {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) ms(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (ms(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect);
			}
			for (let [t, n] of this.#e) {
				if (this.#e.delete(t), t === e) break;
				let r = this.#n.get(n);
				r && (U(r.effect), this.#n.delete(n));
			}
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = document.createDocumentFragment();
						gs(r, t), t.append(R()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else U(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), fs(r, i, !1)) : i();
			}
		}
	};
	#o = (e) => {
		this.#e.delete(e);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (U(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = P, r = oo();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = document.createDocumentFragment(), a = R();
				i.append(a), this.#n.set(e, {
					effect: H(() => t(a)),
					fragment: i
				});
			} else this.#t.set(e, H(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#a), n.ondiscard(this.#o);
		} else E && (this.anchor = O), this.#a(n);
	}
};
function dd(e, t, n = !1) {
	var r;
	E && (r = O, A());
	var i = new ud(e);
	function a(e, t) {
		if (E) {
			var n = lt(r);
			if (e !== parseInt(n.substring(1))) {
				var a = ct();
				k(a), i.anchor = a, D(!1), i.ensure(e, t), D(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	as(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? C : 0);
}
var fd = Symbol("NaN");
function pd(e, t, n) {
	E && A();
	var r = new ud(e), i = !ln();
	as(() => {
		var e = t();
		e !== e && (e = fd), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
function md(e, t) {
	return t;
}
function hd(e, t, n) {
	for (var i = [], a = t.length, o, s = t.length, c = 0; c < a; c++) {
		let n = t[c];
		fs(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					gd(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else --s;
		}, !1);
	}
	if (s === 0) {
		var l = i.length === 0 && n !== null && e.pending.size === 0;
		if (l) {
			var u = n, d = u.parentNode;
			ao(d), d.append(u), e.items.clear();
		}
		gd(e, t, !l);
	} else o = {
		pending: new Set(t),
		done: /* @__PURE__ */ new Set()
	}, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function gd(e, t, n = !0) {
	var r;
	if (e.pending.size > 0) {
		r = /* @__PURE__ */ new Set();
		for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
	}
	for (var i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= re, gs(a, document.createDocumentFragment())) : U(t[i], n);
	}
}
var _d;
function ef(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = E ? k(/* @__PURE__ */ z(u)) : u.appendChild(R());
	}
	E && A();
	var d = null, f = /* @__PURE__ */ dr(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(_.effect.f & 16384)) {
			_.pending.delete(e);
			var t = Z(f);
			_.fallback = d, nf(_, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= re, af(d, null, c)) : ms(d) : fs(d, () => {
				d = null;
			}));
		}
	}
	function g(e) {
		_.pending.delete(e);
	}
	var _ = {
		effect: as(() => {
			var e = Z(f), t = e.length;
			let r = !1;
			E && lt(c) === "[!" != (t === 0) && (c = ct(), k(c), D(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = P, v = oo(), y = 0; y < t; y += 1) {
				E && O.nodeType === 8 && O.data === "]" && (c = O, r = !0, D(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && aa(S.v, b), S.i && aa(S.i, y), v && _.unskip_effect(S.e)) : (S = rf(l, m ? c : _d ??= R(), b, x, y, o, n, i), m || (S.e.f |= re), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = H(() => s(c)) : (d = H(() => s(_d ??= R())), d.f |= re)), t > u.size && function(e, t, n) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}("", "", ""), E && t > 0 && k(ct()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && D(!0), Z(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, E && (c = O);
}
function tf(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function nf(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = tf(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), (_ = c.get(g).e).f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (ms(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= re, _ === l) af(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), of(e, d, _), of(e, _, y), af(_, y, n), d = _, p = [], m = [], l = tf(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], ee = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) af(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					of(e, S.prev, ee.next), of(e, d, S), of(e, ee, b), l = b, d = ee, --v, p = [], m = [];
				} else u.delete(_), af(_, l, n), of(e, _.prev, _.next), of(e, _, d === null ? e.effect.first : d.next), of(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = tf(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = tf(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (gd(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = tf(l.next);
		var te = C.length;
		if (te > 0) {
			var ne = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < te; v += 1) C[v].nodes?.a?.measure();
				for (v = 0; v < te; v += 1) C[v].nodes?.a?.fix();
			}
			hd(e, C, ne);
		}
	}
	o && M(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function rf(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ea(n) : /* @__PURE__ */ na(n, !1, !1) : null, l = o & 2 ? ea(i) : null;
	return {
		v: c,
		i: l,
		e: H(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function af(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ B(r);
		if (a.before(r), r === i) return;
		r = o;
	}
}
function of(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function sf(e, t, n = !1, r = !1, i = !1, a = !1) {
	var o = e, s = "";
	if (n) {
		var c = e;
		E && (o = k(/* @__PURE__ */ z(c)));
	}
	is(() => {
		var e = q;
		if (s === (s = t() ?? "")) E && A();
		else if (n && !E) e.nodes = null, c.innerHTML = s, s !== "" && $(/* @__PURE__ */ z(c), c.lastChild);
		else if (e.nodes !== null && (us(e.nodes.start, e.nodes.end), e.nodes = null), s !== "") {
			if (E) {
				O.data;
				for (var a = A(), l = a; a !== null && (a.nodeType !== 8 || a.data !== "");) l = a, a = /* @__PURE__ */ B(a);
				if (a === null) throw it(), _e;
				$(O, l), o = k(a);
			} else {
				var u = so(r ? "svg" : i ? "math" : "template", r ? tt : i ? nt : void 0);
				u.innerHTML = s;
				var d = r || i ? u : u.content;
				if ($(/* @__PURE__ */ z(d), d.lastChild), r || i) for (; /* @__PURE__ */ z(d);) o.before(/* @__PURE__ */ z(d));
				else o.before(d);
			}
		}
	});
}
function cf(e, t, ...n) {
	var r = new ud(e);
	as(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, C);
}
function lf(e, t, n) {
	var r;
	E && (r = O, A());
	var i = new ud(e);
	as(() => {
		var e = t() ?? null;
		if (E && lt(r) === "[" != (e !== null)) {
			var a = ct();
			k(a), i.anchor = a, D(!1), i.ensure(e, e && ((t) => n(t, e))), D(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, C);
}
var uf = () => performance.now(), df = {
	tick: (e) => requestAnimationFrame(e),
	now: () => uf(),
	tasks: /* @__PURE__ */ new Set()
};
function ff() {
	let e = df.now();
	df.tasks.forEach((t) => {
		t.c(e) || (df.tasks.delete(t), t.f());
	}), df.tasks.size !== 0 && df.tick(ff);
}
function pf(e) {
	let t;
	return df.tasks.size === 0 && df.tick(ff), {
		promise: new Promise((n) => {
			df.tasks.add(t = {
				c: e,
				f: n
			});
		}),
		abort() {
			df.tasks.delete(t);
		}
	};
}
function mf(e, t) {
	nr(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function hf(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1 ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function gf(e) {
	let t = {}, n = e.split(";");
	for (let e of n) {
		let [n, r] = e.split(":");
		if (!n || r === void 0) break;
		let i = hf(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var _f = (e) => e;
function ep(e, t, n, r) {
	var i = !!(e & 1), a = !!(e & 2), o = i && a, s = !!(e & 4), c = o ? "both" : i ? "in" : "out", l, u = t.inert, d = t.style.overflow, f, p;
	function m() {
		return nr(() => l ??= n()(t, r?.() ?? {}, { direction: c }));
	}
	var h = {
		is_global: s,
		in() {
			t.inert = u, i ? (a || f?.abort(), f = tp(t, m(), p, 1, () => {
				mf(t, "introstart");
			}, () => {
				mf(t, "introend"), f?.abort(), f = l = void 0, t.style.overflow = d;
			})) : (p?.abort(), p?.reset?.());
		},
		out(e) {
			a ? (t.inert = !0, p = tp(t, m(), f, 0, () => {
				mf(t, "outrostart");
			}, () => {
				mf(t, "outroend"), e?.();
			})) : (e?.(), l = void 0);
		},
		stop: () => {
			f?.abort(), p?.abort();
		}
	}, g = q;
	if ((g.nodes.t ??= []).push(h), i && nd) {
		var _ = s;
		if (!_) {
			for (var v = g.parent; v && v.f & 65536;) for (; (v = v.parent) && !(v.f & 16););
			_ = !v || !!(v.f & 32768);
		}
		_ && ns(() => {
			Q(() => h.in());
		});
	}
}
function tp(e, t, n, r, i, a) {
	var o = r === 1, s = !1;
	if (d(t)) {
		var c;
		return M(() => {
			s || (c = tp(e, t({ direction: o ? "in" : "out" }), n, r, i, a));
		}), {
			abort: () => {
				s = !0, c?.abort();
			},
			deactivate: () => c?.deactivate(),
			reset: () => c?.reset(),
			t: () => c?.t() ?? 1 - r
		};
	}
	if (n?.deactivate(), !t?.duration && !t?.delay) return i(), a(), {
		abort: f,
		deactivate: f,
		reset: f,
		t: () => r
	};
	let { delay: l = 0, css: u, tick: p, easing: m = _f } = t;
	var h, g = () => 1 - r;
	return M(() => {
		if (!s) {
			var c = [];
			if (o && n === void 0 && (p && p(0, 1), u)) {
				var d = gf(u(0, 1));
				c.push(d, d);
			}
			h = e.animate(c, {
				duration: l,
				fill: "forwards"
			}), h.onfinish = () => {
				h.cancel(), i();
				var o = n?.t() ?? 1 - r;
				n?.abort();
				var s = r - o, c = t.duration * Math.abs(s), l = [];
				if (c > 0) {
					var d = !1;
					if (u) for (var f = Math.ceil(c / (1e3 / 60)), _ = 0; _ <= f; _ += 1) {
						var v = o + s * m(_ / f), y = gf(u(v, 1 - v));
						l.push(y), d ||= y.overflow === "hidden";
					}
					d && (e.style.overflow = "hidden"), g = () => {
						var e = h.currentTime;
						return o + s * m(e / c);
					}, p && pf(() => {
						if (h.playState !== "running") return !1;
						var e = g();
						return p(e, 1 - e), !0;
					});
				}
				h = e.animate(l, {
					duration: c,
					fill: "forwards"
				}), h.onfinish = () => {
					g = () => r, p?.(r, 1 - r), a();
				};
			};
		}
	}), {
		abort: () => {
			s = !0, h && (h.cancel(), h.effect = null, h.onfinish = f);
		},
		deactivate: () => {
			a = f;
		},
		reset: () => {
			r === 0 && p?.(1, 0);
		},
		t: () => g()
	};
}
function np(e, t, n, r, i, a) {
	let o = E;
	E && A();
	var s = null;
	E && O.nodeType === 1 && (s = O, A());
	var c = E ? O : e, l = new ud(c, !1);
	as(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? tt : void 0;
		if (e === null) l.ensure(null, null), rd(!0);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = E;
				if (s = E ? s : so(e, a), $(s, s), r) {
					var i = null;
					E && function(e) {
						return pl.includes(e);
					}(e) && s.append(i = document.createComment(""));
					var o = E ? /* @__PURE__ */ z(s) : s.appendChild(R());
					E && (o === null ? D(!1) : k(o)), r(s, o), i?.remove();
				}
				q.nodes.end = s, n || t.before(s);
			}
			E && k(t);
		}), rd(!0), () => {
			e && rd(!1);
		};
	}, C), mo(() => {
		rd(!0);
	}), o && (D(!0), k(c));
}
function rp(e, t) {
	ns(() => {
		e = q?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = so("style");
			e.id = t.hash, e.textContent = t.code, r.appendChild(e);
		}
	});
}
function ip(e, t, n) {
	ns(() => {
		var r = Q(() => t(e, n?.()) || {});
		if (n && r?.update) {
			var i = !1, a = {};
			rs(() => {
				var e = n();
				nl(e), i && dt(a, e) && (a = e, r.update(e));
			}), i = !0;
		}
		if (r?.destroy) return () => r.destroy();
	});
}
function ap(e, t) {
	var n = void 0, r;
	os(() => {
		n !== (n = t()) && (r &&= (U(r), null), n && (r = H(() => {
			ns(() => n(e));
		})));
	});
}
function op(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = op(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function sp() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = op(e)) && (r && (r += " "), r += t);
	return r;
}
function cp(e) {
	return typeof e == "object" ? sp(e) : e ?? "";
}
var lp = [..." 	\n\r\f\xA0\v﻿"];
function up(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || lp.includes(r[o - 1])) && (s === r.length || lp.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function dp(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function fp(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function pp(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(fp)), i && c.push(...Object.keys(i).map(fp));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = fp(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += dp(r)), i && (n += dp(i, !0)), (n = n.trim()) === "" ? null : n;
	}
	return e == null ? null : String(e);
}
function mp(e, t, n, r, i, a) {
	var o = e[de];
	if (E || o !== n || o === void 0) {
		var s = up(n, r, a);
		E && s === e.getAttribute("class") || (s == null ? e.removeAttribute("class") : t ? e.className = s : e.setAttribute("class", s)), e[de] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && e.classList.toggle(c, l);
	}
	return a;
}
function hp(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? e.style.removeProperty(i) : e.style.setProperty(i, a, r));
	}
}
function gp(e, t, n, r) {
	var i = e[fe];
	if (E || i !== t) {
		var a = pp(t, r);
		E && a === e.getAttribute("style") || (a == null ? e.removeAttribute("style") : e.style.cssText = a), e[fe] = t;
	} else r && (Array.isArray(r) ? (hp(e, n?.[0], r[0]), hp(e, n?.[1], r[1], "important")) : hp(e, n, r));
	return r;
}
function _p(e, t) {
	t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function em(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, tm(e, !n || "__value" in e));
}
function tm(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = am(c);
			_p(c, i ? a.includes(l) : fa(l, r));
		}
		if (n) {
			if (s !== null) for (c of t.options) {
				var u = s.has(c);
				c.selected !== u && (c.selected = u);
			}
			else t.selectedIndex !== o && (t.selectedIndex = o);
		}
	}
}
function nm(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var i of t.options) i.selected = n.includes(am(i));
	} else {
		for (i of t.options) if (fa(am(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function rm(e) {
	var t = new MutationObserver((t) => {
		t.every(om) || ("__defaultValue" in e && tm(e, !1), "__value" in e && nm(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), mo(() => {
		t.disconnect();
	});
}
function im(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	rr(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), am);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && am(o);
		}
		n(a), e.__value = a, P !== null && r.add(P);
	}), ns(() => {
		var a = t();
		if (e === document.activeElement) {
			var o = P;
			if (r.has(o)) return;
		}
		if (nm(e, a, i), i && a === void 0) {
			var s = e.querySelector(":checked");
			s !== null && (a = am(s), n(a));
		}
		e.__value = a, i = !1;
	});
}
function am(e) {
	return "__value" in e ? e.__value : e.value;
}
function om(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
var sm = Symbol("class"), cm = Symbol("style"), lm = Symbol("is custom element"), um = Symbol("is html"), dm = ge ? "link" : "LINK", fm = ge ? "input" : "INPUT", pm = ge ? "option" : "OPTION", mm = ge ? "select" : "SELECT", hm = ge ? "progress" : "PROGRESS";
function gm(e) {
	if (E) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, e.hasAttribute("value")) {
					var n = e.value;
					eh(e, "value", null), e.value = n;
				}
				if (e.hasAttribute("checked")) {
					var r = e.checked;
					eh(e, "checked", null), e.checked = r;
				}
			}
		};
		e[me] = n, M(n), tr();
	}
}
function _m(e, t) {
	var n = rh(e);
	n.value !== (n.value = t ?? void 0) && (e.value !== t || t === 0 && e.nodeName === hm) && (e.value = t ?? "");
}
function eh(e, t, n, r) {
	var i = rh(e);
	E && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === dm) || i[t] !== (i[t] = n) && (t === "loading" && (e[le] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && ah(e).has(t) ? e[t] = n : e.setAttribute(t, n));
}
function th(e, t, n, r, i = !1, a = !1) {
	E && i && e.nodeName === fm && ("defaultValue" in n || "defaultChecked" in n || gm(e));
	var o = rh(e), s = o[lm], c = !o[um];
	let l = E && s;
	l && D(!1);
	var u = t || {}, d = e.nodeName === pm, f = e.nodeName === mm;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = cp(n.class) : (r || n[sm]) && (n.class = null), n[cm] && (n.style ??= null);
		var m = ah(e);
		if (e.nodeName === fm && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, eh(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") mp(e, e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[sm], n[sm]), u[i] = l, u[sm] = n[sm];
			else if (i === "style") gp(e, l, t?.[cm], n[cm]), u[i] = l, u[cm] = n[cm];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && e.hasAttribute(i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$") {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = sl(r);
							if (al(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								e.removeEventListener(r, u[n], t), u[n] = null;
							}
							v ? (ru(r, e, l), iu([r])) : l != null && (u[n] = eu(r, e, function(e) {
								u[i].call(this, e);
							}, t));
						} else if (i === "style") eh(e, i, l);
						else if (i === "autofocus") gn(e, !!l);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || e.value !== l || l === 0 && e.nodeName === hm) && (e.value = l);
						else if (i === "selected" && d) _p(e, l);
						else {
							var y = i;
							c || (y = ul(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, y === "value" || y === "checked") {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										n.removeAttribute(y), n.defaultValue = e, n.value = n.__value = r ? e : null;
									} else {
										let e = n.defaultChecked;
										n.removeAttribute(y), n.defaultChecked = e, n.checked = r ? e : !1;
									}
								} else e.removeAttribute(i);
							} else b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = T)) : typeof l != "function" && eh(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && D(!0);
	}
	return u;
}
function nh(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	ir(i, n, r, (n) => {
		var r = void 0, i = {}, c = e.nodeName === mm, l = !1;
		if (os(() => {
			var u = t(...n.map(Z)), d = th(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && em(f, u.defaultValue), "value" in u && nm(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || U(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && U(i[t]), i[t] = H(() => ap(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			ns(() => {
				var e = r;
				"defaultValue" in e && em(u, e.defaultValue), nm(u, e.value, !0), rm(u);
			});
		}
		l = !0;
	});
}
function rh(e) {
	return e[ue] ??= {
		[lm]: e.nodeName.includes("-"),
		[um]: e.namespaceURI === et
	};
}
var ih = /* @__PURE__ */ new Map();
function ah(e) {
	var t = e.getAttribute("is") || e.nodeName, n = ih.get(t);
	if (n) return n;
	ih.set(t, n = /* @__PURE__ */ new Set());
	for (var r, i = e, a = Element.prototype; a !== i;) {
		for (var s in r = o(i)) r[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && n.add(s);
		i = l(i);
	}
	return n;
}
function oh(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	rr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = dh(e) ? fh(a) : a, n(a), P !== null && r.add(P), await _c(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (E && e.defaultValue !== e.value || Q(t) == null && e.value) && (n(dh(e) ? fh(e.value) : e.value), P !== null && r.add(P)), rs(() => {
		var n = t();
		if (e === document.activeElement) {
			var i = P;
			if (r.has(i)) return;
		}
		dh(e) && n === fh(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
var sh = /* @__PURE__ */ new Set();
function ch(e, t, n, r, i = r) {
	var a = n.getAttribute("type") === "checkbox", o = e;
	let s = !1;
	if (t !== null) for (var c of t) o = o[c] ??= [];
	o.push(n), rr(n, "change", () => {
		var e = n.__value;
		a && (e = uh(o, e, n.checked)), i(e);
	}, () => i(a ? [] : null)), rs(() => {
		var e = r();
		E && n.defaultChecked !== n.checked ? s = !0 : a ? (e ||= [], n.checked = e.includes(n.__value)) : n.checked = fa(n.__value, e);
	}), mo(() => {
		var e = o.indexOf(n);
		e !== -1 && o.splice(e, 1);
	}), sh.has(o) || (sh.add(o), M(() => {
		o.sort((e, t) => e.compareDocumentPosition(t) === 4 ? -1 : 1), sh.delete(o);
	})), M(() => {
		if (s) {
			var e = a ? uh(o, e, n.checked) : o.find((e) => e.checked)?.__value;
			i(e);
		}
	});
}
function lh(e, t, n = t) {
	rr(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (E && e.defaultChecked !== e.checked || Q(t) == null) && n(e.checked), rs(() => {
		e.checked = !!t();
	});
}
function uh(e, t, n) {
	for (var r = /* @__PURE__ */ new Set(), i = 0; i < e.length; i += 1) e[i].checked && r.add(e[i].__value);
	return n || r.delete(t), Array.from(r);
}
function dh(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function fh(e) {
	return e === "" ? null : +e;
}
var ph = /* @__PURE__ */ new class e {
	#e = /* @__PURE__ */ new WeakMap();
	#t;
	#n;
	static entries = /* @__PURE__ */ new WeakMap();
	constructor(e) {
		this.#n = e;
	}
	observe(e, t) {
		var n = this.#e.get(e) || /* @__PURE__ */ new Set();
		return n.add(t), this.#e.set(e, n), this.#r().observe(e, this.#n), () => {
			var n = this.#e.get(e);
			n.delete(t), n.size === 0 && (this.#e.delete(e), this.#t.unobserve(e));
		};
	}
	#r() {
		return this.#t ??= new ResizeObserver((t) => {
			for (var n of t) {
				e.entries.set(n.target, n);
				for (var r of this.#e.get(n.target) || []) r(n);
			}
		});
	}
}({ box: "border-box" });
function mh(e, t, n) {
	var r = ph.observe(e, () => n(e[t]));
	ns(() => (Q(() => n(e[t])), r));
}
function hh(e, t) {
	return e === t || e?.[w] === t;
}
function gh(e = cn(), t, n, r) {
	var i = j.r, a = q;
	return ns(() => {
		var o, s;
		return rs(() => {
			o = s, s = r?.() || [], Q(() => {
				hh(n(...s), e) || (t(e, ...s), o && hh(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && hh(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
function _h(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = Q(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
var eg = [];
function tg(e, t) {
	return { subscribe: ng(e, t).subscribe };
}
function ng(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (dt(e, t) && (e = t, n)) {
			let t = !eg.length;
			for (let t of r) t[1](), eg.push(t, e);
			if (t) {
				for (let e = 0; e < eg.length; e += 2) eg[e][0](eg[e + 1]);
				eg.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	return {
		set: i,
		update: a,
		subscribe: function(o, s = f) {
			let c = [o, s];
			return r.add(c), r.size === 1 && (n = t(i, a) || f), o(e), () => {
				r.delete(c), r.size === 0 && n && (n(), n = null);
			};
		}
	};
}
function rg(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return tg(n, (e, n) => {
		let o = !1, s = [], c = 0, l = f, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : f;
		}, d = i.map((e, t) => _h(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			p(d), l(), o = !1;
		};
	});
}
function ig(e) {
	let t;
	return _h(e, (e) => t = e)(), t;
}
var ag = !1, og = Symbol("unmounted");
function sg(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ na(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(og in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = _h(e, (e) => {
				i ? r.source.v = e : L(r.source, e);
			}), i = !1;
		}
	}
	return e && og in n ? ig(e) : Z(r.source);
}
function cg() {
	let e = {};
	return [e, function() {
		mo(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, og, {
				enumerable: !1,
				value: !0
			});
		});
	}];
}
function lg(e) {
	var t = ag;
	try {
		return ag = !1, [e(), ag];
	} finally {
		ag = t;
	}
}
var ug = {
	get(e, t) {
		if (!e.exclude.has(t)) return e.props[t];
	},
	set(e, t) {
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		if (!e.exclude.has(t) && t in e.props) return {
			enumerable: !0,
			configurable: !0,
			value: e.props[t]
		};
	},
	has(e, t) {
		return !e.exclude.has(t) && t in e.props;
	},
	ownKeys(e) {
		return Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t));
	}
};
/*#__NO_SIDE_EFFECTS__*/
function dg(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, ug);
}
var fg = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (d(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			d(i) && (i = i());
			let o = a(i, t);
			if (o && o.set) return o.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (d(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = a(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === w || t === ce) return !1;
		for (let n of e.props) if (d(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (d(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function pg(...e) {
	return new Proxy({ props: e }, fg);
}
function mg(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ sr(r), Z(l)) : (c && (c = !1, s = o ? Q(r) : r), s);
	let d;
	if (i) {
		var f = w in e || ce in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = lg(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = u(), d && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}(t), d(p)));
	var h = () => {
		var n = e[t];
		return n === void 0 ? u() : (c = !0, n);
	};
	if (!(n & 4)) return h;
	if (d) {
		var g = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || g || m) && d(t ? h() : e), e) : h();
		});
	}
	var _ = !1, v = (n & 1 ? sr : dr)(() => (_ = !1, h()));
	i && Z(v);
	var y = q;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? Z(v) : i ? ua(e) : e;
			return L(v, n), _ = !0, s !== void 0 && (s = n), e;
		}
		return ec && _ || y.f & 16384 ? v.v : Z(v);
	});
}
function hg(e) {
	j === null && pt("onMount"), ho(() => {
		let t = Q(e);
		if (typeof t == "function") return t;
	});
}
function gg(e) {
	j === null && pt("onDestroy"), hg(() => () => Q(e));
}
export { ru as $, ap as A, on as At, pd as B, im as C, li as Ct, mp as D, tn as Dt, gp as E, an as Et, lf as F, e as Ft, _u as G, ad as H, cf as I, f as It, uu as J, hu as K, sf as L, s as Lt, rp as M, st as Mt, np as N, ot as Nt, cp as O, rn as Ot, ep as P, l as Pt, iu as Q, ef as R, h as Rt, _m as S, sa as St, nm as T, _n as Tt, id as U, dd as V, ld as W, gu as X, fu as Y, pu as Z, sm as _, ua as _t, pg as a, _c as at, gm as b, ea as bt, rg as c, es as ct, ng as d, _o as dt, nu as et, gh as f, ma as ft, oh as g, io as gt, ch as h, ro as ht, dg as i, Z as it, ip as j, nn as jt, sp as k, sn as kt, ig as l, is as lt, lh as m, no as mt, hg as n, _l as nt, cg as o, Q as ot, mh as p, to as pt, mu as q, mg as r, il as rt, sg as s, sc as st, gg as t, tu as tt, tg as u, ho as ut, cm as v, ca as vt, rm as w, ur as wt, eh as x, ta as xt, nh as y, L as yt, md as z };
