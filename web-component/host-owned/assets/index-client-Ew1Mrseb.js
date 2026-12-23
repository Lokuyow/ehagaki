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
var h = 1 << 24, g = 1024, _ = 2048, v = 4096, y = 8192, b = 16384, x = 32768, S = 1 << 25, ee = 65536, C = 1 << 19, te = 1 << 20, ne = 1 << 25, re = 1 << 21, ie = 1 << 22, ae = 1 << 23, oe = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), le = Symbol(""), ue = Symbol("attributes"), de = Symbol("class"), et = Symbol("style"), tt = Symbol("text"), nt = Symbol("form reset"), rt = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), it = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), at = {}, w = Symbol("uninitialized"), ot = "http://www.w3.org/1999/xhtml", st = "http://www.w3.org/2000/svg", ct = "http://www.w3.org/1998/Math/MathML", lt = "@attach";
function ut(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function dt() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
var T = !1;
function E(e) {
	T = e;
}
var D;
function O(e) {
	if (e === null) throw ut(), at;
	return D = e;
}
function k() {
	return O(/* @__PURE__ */ z(D));
}
function en(e) {
	if (T) {
		if (/* @__PURE__ */ z(D) !== null) throw ut(), at;
		D = e;
	}
}
function tn(e = 1) {
	if (T) {
		for (var t = e, n = D; t--;) n = /* @__PURE__ */ z(n);
		D = n;
	}
}
function nn(e = !0) {
	for (var t = 0, n = D;;) {
		if (n.nodeType === 8) {
			var r = n.data;
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ z(n);
		e && n.remove(), n = i;
	}
}
function rn(e) {
	if (!e || e.nodeType !== 8) throw ut(), at;
	return e.data;
}
function an(e) {
	return e === this.v;
}
function on(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function sn(e) {
	return !on(e, this.v);
}
function cn(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ln() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function un() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
function dn(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function er(e, t) {
	return e === null && cn(t), e.c ??= new Map(dn(e) || void 0);
}
var A = null;
function tr(e) {
	A = e;
}
function nr(e) {
	return er(A, "getContext").get(e);
}
function rr(e, t) {
	return er(A, "setContext").set(e, t), t;
}
function ir(e) {
	return er(A, "hasContext").has(e);
}
function ar() {
	return er(A, "getAllContexts");
}
function or(e, t = !1, n) {
	A = {
		p: A,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: K,
		l: null
	};
}
function sr(e) {
	var t = A, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) dl(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, A = t.p, cr(e);
}
function cr(e = {}) {
	return i(e, se, { value: !0 }), e;
}
function lr() {
	return !0;
}
var ur = [];
function dr() {
	var e = ur;
	ur = [], p(e);
}
function j(e) {
	if (ur.length === 0 && !eo) {
		var t = ur;
		queueMicrotask(() => {
			t === ur && dr();
		});
	}
	ur.push(e);
}
function ei() {
	for (; ur.length > 0;) dr();
}
var ti = ~(_ | v | g);
function M(e, t) {
	e.f = e.f & ti | t;
}
function ni(e) {
	e.f & 512 || e.deps === null ? M(e, g) : M(e, v);
}
function ri(e, t, n) {
	e.f & 2048 ? t.add(e) : e.f & 4096 && n.add(e), M(e, g);
}
function ii(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, j(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var ai = !1;
function oi() {
	ai || (ai = !0, document.addEventListener("reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[nt]?.();
		});
	}, { capture: !0 }));
}
function si(e) {
	var t = U, n = K;
	G(null), q(null);
	try {
		return e();
	} finally {
		G(t), q(n);
	}
}
function ci(e, t, n, r) {
	let i = lr() ? di : ra;
	var a = e.filter((e) => !e.settled), o = t.map(i);
	if (n.length === 0 && a.length === 0) {
		r(o);
		return;
	}
	var s = K, c = function() {
		var e = K, t = U, n = A, r = N;
		return function(i = !0) {
			q(e), G(t), tr(n), i && !(e.f & 16384) && (r?.activate(), r?.apply());
		};
	}(), l = a.length === 1 ? a[0].promise : a.length > 1 ? Promise.all(a.map((e) => e.promise)) : null;
	function u(e) {
		if (!(s.f & 16384)) {
			c();
			try {
				r([...o, ...e]);
			} catch (e) {
				ol(e, s);
			}
			li();
		}
	}
	var d = ui();
	if (n.length === 0) {
		l.then(() => u([])).finally(d);
		return;
	}
	function f() {
		Promise.all(n.map((e) => /* @__PURE__ */ ta(e))).then(u).catch((e) => ol(e, s)).finally(d);
	}
	l ? l.then(() => {
		s.f & 16384 ? d() : (c(), f(), li());
	}) : f();
}
function li(e = !0) {
	q(null), G(null), tr(null), e && N?.deactivate();
}
function ui() {
	var e = K, t = e.b, n = N, r = !!t?.is_rendered();
	return t?.update_pending_count(1, n), n.increment(r, e), () => {
		t?.update_pending_count(-1, n), n.decrement(r, e);
	};
}
/*#__NO_SIDE_EFFECTS__*/
function di(e) {
	var t = 2 | _;
	return K !== null && (K.f |= C), {
		ctx: A,
		deps: null,
		effects: null,
		equals: an,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: w,
		wv: 0,
		parent: K,
		ac: null
	};
}
var ea = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function ta(e, t, n) {
	let r = K;
	r === null && function() {
		throw Error("https://svelte.dev/e/async_derived_orphan");
	}();
	var i = void 0, a = as(w), o = !U, s = /* @__PURE__ */ new Set();
	return function(e) {
		return B(ie | C, e);
	}(() => {
		var t = K, n = m();
		i = n.promise;
		try {
			Promise.resolve(e()).then(n.resolve, (e) => {
				e !== rt && n.reject(e);
			}).finally(li);
		} catch (e) {
			n.reject(e), li();
		}
		var c = N;
		if (o) {
			if (t.f & 32768) var l = ui();
			if (r.b?.is_rendered()) c.async_deriveds.get(t)?.reject(ea);
			else for (let e of s.values()) e.reject(ea);
			s.add(n), c.async_deriveds.set(t, n);
		}
		let u = (e, t = void 0) => {
			l?.(), s.delete(n), t !== ea && (c.activate(), t ? (a.f |= ae, us(a, t)) : (a.f & 8388608 && (a.f ^= ae), us(a, e)), c.deactivate());
		};
		n.promise.then(u, (e) => u(null, e || "unknown"));
	}), ll(() => {
		for (let e of s) e.reject(ea);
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
function na(e) {
	let t = /* @__PURE__ */ di(e);
	return ld(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function ra(e) {
	let t = /* @__PURE__ */ di(e);
	return t.equals = sn, t;
}
function ia(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) H(t[n]);
	}
}
function aa(e) {
	var t, n = K, r = e.parent;
	if (!sd && r !== null && e.v !== w && r.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), e.v;
	q(r);
	try {
		ia(e), t = of(e);
	} finally {
		q(n);
	}
	return t;
}
function oa(e) {
	var t = aa(e);
	!e.equals(t) && (e.wv = nf(), !N?.is_fork || e.deps === null) && (N === null ? e.v = t : (N.capture(e, t, !0), ua?.capture(e, t, !0)), e.deps === null) ? M(e, g) : sd || (P === null ? ni(e) : (cl() || N?.is_fork) && P.set(e, t));
}
function sa(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && si(() => {
		t.ac.abort(rt), t.ac = null;
	}), t.fn !== null && (t.teardown = f), lf(t, 0), lu(t));
}
function ca(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && uf(t);
}
var la = null, N = null, ua = null, P = null, da = null, eo = !1, to = !1, no = null, ro = null, io = 0, ao = 1, oo = class e {
	id = ao++;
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
		la === null ? la = this : (la.#n = this, this.#t = la), la = this;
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
			for (var r of n.d) M(r, _), t(r);
			for (r of n.m) M(r, v), t(r);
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
					t.f ^= g;
				}
			}
			n || e.push(t);
		}
		return this.#c = [], e;
	}
	#_() {
		this.#e = !0;
		for (let e of this.#u) this.#d.delete(e), M(e, _), this.schedule(e);
		for (let e of this.#d) M(e, v), this.schedule(e);
		this.apply();
		for (var t = no = [], n = [], r = ro = []; this.#c.length > 0;) {
			io++ > 1e3 && (this.#S(), co());
			for (let e of this.#g()) try {
				this.#v(e, t, n);
			} catch (t) {
				throw ns(e), this.#h() || this.discard(), t;
			}
		}
		if (N = null, r.length > 0) {
			var i = e.ensure();
			for (let e of r) i.schedule(e);
		}
		if (ro = no = null, this.#h()) {
			this.#x(n), this.#x(t);
			for (let [e, t] of this.#f) ts(e, t);
			r.length > 0 && N.#_();
			return;
		}
		let a = this.#y();
		if (a) this.#x(n), this.#x(t), a.#b(this);
		else {
			this.#u.clear(), this.#d.clear();
			for (let e of this.#r) e(this);
			this.#r.clear(), ua = this, uo(n), uo(t), ua = null, this.#s?.resolve();
			var o = N;
			if (this.#a === 0 && (this.#c.length === 0 || o !== null) && this.#S(), this.#c.length > 0) {
				if (o !== null) {
					for (let e of this.#c) o.#c.push(e);
					this.#c = [];
				} else o = this;
			}
			o !== null && (F.clear(), o.#_());
		}
	}
	#v(e, t, n) {
		e.f ^= g;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 8192 || this.#f.has(r)) && r.fn !== null) {
				a ? r.f ^= g : i & 4 ? t.push(r) : rf(r) && (i & 16 && this.#d.add(r), uf(r));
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
					r & 4194320 && !this.async_deriveds.has(i) && (this.#d.delete(i), M(i, _), this.schedule(i));
				}
			}
		};
		for (let e of this.current.keys()) t(e);
		this.oncommit(() => e.discard()), e.#S(), N = this, this.#_();
	}
	#x(e) {
		for (var t = 0; t < e.length; t += 1) ri(e[t], this.#u, this.#d);
	}
	capture(e, t, n = !1) {
		e.v !== w && !this.previous.has(e) && this.previous.set(e, e.v), e.f & 8388608 || (this.current.set(e, [t, n]), P?.set(e, t)), this.is_fork || (e.v = t);
	}
	activate() {
		N = this;
	}
	deactivate() {
		P = N = null;
	}
	flush() {
		try {
			to = !0, N = this, this.#_();
		} finally {
			io = 0, ro = no = da = null, to = !1, P = N = null, F.clear();
		}
	}
	discard() {
		for (let e of this.#i) e(this);
		this.#i.clear();
		for (let e of this.async_deriveds.values()) e.reject(ea);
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
		this.#m || (this.#m = !0, j(() => {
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
		if (N === null) {
			let t = N = new e();
			!to && !eo && j(() => {
				t.#e || t.flush();
			});
		}
		return N;
	}
	apply() {
		P = null;
	}
	schedule(e) {
		da = e, e.b?.is_pending && e.f & 16777228 && !(e.f & 32768) ? e.b.defer_effect(e) : this.#c.push(e);
	}
	#S() {
		if (this.linked) {
			var e = this.#t, t = this.#n;
			e === null || (e.#n = t), t === null ? la = e : t.#t = e, this.linked = !1;
		}
	}
};
function so(e) {
	var t = eo, n = ua;
	ua = null, eo = !0;
	try {
		var r;
		for (e && (so(), r = e());;) {
			if (ei(), N === null) return r;
			N.flush();
		}
	} finally {
		eo = t, ua = n;
	}
}
function co() {
	try {
		ln();
	} catch (e) {
		ol(e, da);
	}
}
var lo = null;
function uo(e) {
	var t = e.length;
	if (t !== 0) {
		for (var n = 0; n < t;) {
			var r = e[n++];
			if (!(r.f & 24576) && rf(r) && (lo = /* @__PURE__ */ new Set(), uf(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ed(r), lo?.size > 0)) {
				F.clear();
				for (let e of lo) {
					if (e.f & 24576) continue;
					let t = [e], n = e.parent;
					for (; n !== null;) lo.has(n) && (lo.delete(n), t.push(n)), n = n.parent;
					for (let e = t.length - 1; e >= 0; e--) {
						let n = t[e];
						n.f & 24576 || uf(n);
					}
				}
				lo.clear();
			}
		}
		lo = null;
	}
}
function es(e) {
	N.schedule(e);
}
function ts(e, t) {
	if (!(e.f & 32 && e.f & 1024)) {
		e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), M(e, g);
		for (var n = e.first; n !== null;) ts(n, t), n = n.next;
	}
}
function ns(e) {
	M(e, g);
	for (var t = e.first; t !== null;) ns(t), t = t.next;
}
var rs = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Map(), is = !1;
function as(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: an,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function os(e, t) {
	let n = as(e, t);
	return ld(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function ss(e, t = !1, n = !0) {
	let r = as(e);
	return t || (r.equals = sn), r;
}
function I(e, t, n = !1) {
	return U !== null && (!W || U.f & 131072) && lr() && U.f & 4325394 && (J === null || !J.has(e)) && function() {
		throw Error("https://svelte.dev/e/state_unsafe_mutation");
	}(), us(e, n ? nc(t) : t, ro);
}
var cs = null, ls = 0;
function us(e, t, n = null) {
	if (!e.equals(t)) {
		sd ? F.set(e, t) : F.has(e) || F.set(e, e.v);
		var r = oo.ensure();
		if (r.capture(e, t), e.f & 2) {
			let t = e;
			e.f & 2048 && aa(t), P === null && ni(t);
		}
		e.wv = nf(), cs = null, ls = 0, tc(e, _, n), cs = null, lr() && K !== null && K.f & 1024 && !(K.f & 96) && (Z === null ? function(e) {
			Z = e;
		}([e]) : Z.push(e)), !r.is_fork && rs.size > 0 && !is && ds();
	}
	return t;
}
function ds() {
	is = !1;
	for (let e of rs) {
		e.f & 1024 && M(e, v);
		let t;
		try {
			t = rf(e);
		} catch {
			t = !0;
		}
		t && uf(e);
	}
	rs.clear();
}
function ec(e) {
	I(e, e.v + 1);
}
function tc(e, t, n) {
	var r = e.reactions;
	if (r !== null) {
		var i = lr(), a = r.length;
		if ((ls += a) > 1e5 && cs === null && (cs = /* @__PURE__ */ new Set()), cs !== null) {
			if (cs.has(e)) return;
			cs.add(e);
		}
		for (var o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== K) {
				var l = (c & _) === 0;
				if (l && M(s, t), c & 131072) rs.add(s);
				else if (c & 2) {
					var u = s;
					P?.delete(u), tc(u, v, n);
				} else if (l) {
					var d = s;
					c & 16 && lo !== null && lo.add(d), n === null ? es(d) : n.push(d);
				}
			}
		}
	}
}
function nc(t) {
	if (typeof t != "object" || !t || oe in t || se in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ os(0), u = null, d = ef, f = (e) => {
		if (ef === d) return e();
		var t = U, n = ef;
		G(null), tf(d);
		var r = e();
		return G(t), tf(n), r;
	};
	return i && r.set("length", /* @__PURE__ */ os(t.length, u)), new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || function() {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}();
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ os(n.value, u);
				return r.set(t, e), e;
			}) : I(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			var n = r.get(t);
			if (n === void 0) {
				if (t in e) {
					let e = f(() => /* @__PURE__ */ os(w, u));
					r.set(t, e), ec(o);
				}
			} else I(n, w), ec(o);
			return !0;
		},
		get(e, n, i) {
			if (n === oe) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ os(nc(s ? e[n] : w), u)), r.set(n, o)), o !== void 0) {
				var c = Q(o);
				return c === w ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = Q(i);
				if (a === w) return;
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
			if (t === oe) return !0;
			var n = r.get(t), i = n !== void 0 && n.v !== w || Reflect.has(e, t);
			return (n !== void 0 || K !== null && (!i || a(e, t)?.writable)) && (n === void 0 && (n = f(() => /* @__PURE__ */ os(i ? nc(e[t]) : w, u)), r.set(t, n)), Q(n) === w) ? !1 : i;
		},
		set(e, t, n, s) {
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var d = n; d < c.v; d += 1) {
				var p = r.get(d + "");
				p === void 0 ? d in e && (p = f(() => /* @__PURE__ */ os(w, u)), r.set(d + "", p)) : I(p, w);
			}
			if (c === void 0) (!l || a(e, t)?.writable) && (c = f(() => /* @__PURE__ */ os(void 0, u)), I(c, nc(n)), r.set(t, c));
			else {
				l = c.v !== w;
				var m = f(() => nc(n));
				I(c, m);
			}
			var h = Reflect.getOwnPropertyDescriptor(e, t);
			if (h?.set && h.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= g.v && I(g, _ + 1);
				}
				ec(o);
			}
			return !0;
		},
		ownKeys(e) {
			Q(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || t.v !== w;
			});
			for (var [n, i] of r) i.v !== w && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			throw Error("https://svelte.dev/e/state_prototype_fixed");
		}
	});
}
function rc(e) {
	try {
		if (typeof e == "object" && e && oe in e) return e[oe];
	} catch {}
	return e;
}
function ic(e, t) {
	return Object.is(rc(e), rc(t));
}
var ac, oc, sc, cc;
function lc() {
	if (ac === void 0) {
		ac = window, oc = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		sc = a(t, "firstChild").get, cc = a(t, "nextSibling").get, u(e) && (e[de] = void 0, e[ue] = null, e[et] = void 0, e.__e = void 0), u(n) && (n[tt] = void 0);
	}
}
function L(e = "") {
	return document.createTextNode(e);
}
/*@__NO_SIDE_EFFECTS__*/
function R(e) {
	return sc.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function z(e) {
	return cc.call(e);
}
function uc(e, t) {
	if (!T) return /* @__PURE__ */ R(e);
	var n = /* @__PURE__ */ R(D);
	if (n === null) n = D.appendChild(L());
	else if (t && n.nodeType !== 3) {
		var r = L();
		return n?.before(r), O(r), r;
	}
	return t && il(n), O(n), n;
}
function dc(e, t = !1) {
	if (!T) {
		var n = /* @__PURE__ */ R(e);
		return n instanceof Comment && n.data === "" ? /* @__PURE__ */ z(n) : n;
	}
	if (t) {
		if (D?.nodeType !== 3) {
			var r = L();
			return D?.before(r), O(r), r;
		}
		il(D);
	}
	return D;
}
function el(e, t = !1) {
	if (!T) return /* @__PURE__ */ R(e);
	var n = uc(e, t);
	return en(e), n;
}
function tl(e, t = 1, n = !1) {
	let r = T ? D : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ z(r);
	if (!T) return r;
	if (n) {
		if (r?.nodeType !== 3) {
			var a = L();
			return r === null ? i?.after(a) : r.before(a), O(a), a;
		}
		il(r);
	}
	return O(r), r;
}
function nl() {
	return !1;
}
function rl(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function il(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && t.nodeType === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function al(e) {
	var t = K;
	if (t === null) return U.f |= ae, e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ol(e, t);
}
function ol(e, t) {
	if (e === at) throw e;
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
function sl(e) {
	K === null && (U === null && function(e) {
		throw Error("https://svelte.dev/e/effect_orphan");
	}(e), function() {
		throw Error("https://svelte.dev/e/effect_in_unowned_derived");
	}()), sd && function(e) {
		throw Error("https://svelte.dev/e/effect_in_teardown");
	}(e);
}
function B(e, t) {
	var n = K;
	n !== null && n.f & 8192 && (e |= y);
	var r = {
		ctx: A,
		deps: null,
		nodes: null,
		f: e | _ | 512,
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
	N?.register_created_effect(r);
	var i = r;
	if (e & 4) no === null ? oo.ensure().schedule(r) : no.push(r);
	else if (t !== null) {
		try {
			uf(r);
		} catch (e) {
			throw H(r), e;
		}
		i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= ee));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), U !== null && U.f & 2 && !(e & 64))) {
		var a = U;
		(a.effects ??= []).push(i);
	}
	return r;
}
function cl() {
	return U !== null && !W;
}
function ll(e) {
	let t = B(8, null);
	return M(t, g), t.teardown = e, t;
}
function ul(e) {
	sl("$effect");
	var t = K.f;
	if (!U && t & 32 && A !== null && !A.i) {
		var n = A;
		(n.e ??= []).push(e);
	} else return dl(e);
}
function dl(e) {
	return B(4 | te, e);
}
function eu(e) {
	return sl("$effect.pre"), B(8 | te, e);
}
function tu(e) {
	oo.ensure();
	let t = B(64 | C, e);
	return () => {
		H(t);
	};
}
function nu(e) {
	oo.ensure();
	let t = B(64 | C, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? td(t, () => {
			H(t), n(void 0);
		}) : (H(t), n(void 0));
	});
}
function ru(e) {
	return B(4, e);
}
function iu(e, t = 0) {
	return B(8 | t, e);
}
function au(e, t = [], n = [], r = []) {
	ci(r, t, n, (t) => {
		B(8, () => {
			e(...t.map(Q));
		});
	});
}
function ou(e, t = 0) {
	return B(16 | t, e);
}
function su(e, t = 0) {
	return B(h | t, e);
}
function V(e) {
	return B(32 | C, e);
}
function cu(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = sd, r = U;
		cd(!0), G(null);
		try {
			t.call(null);
		} catch (t) {
			ol(t, e.parent);
		} finally {
			cd(n), G(r);
		}
	}
}
function lu(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		let e = n.ac;
		e !== null && si(() => {
			e.abort(rt);
		});
		var r = n.next;
		n.f & 64 ? n.parent = null : H(n, t), n = r;
	}
}
function uu(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || H(t), t = n;
	}
}
function H(e, t = !0) {
	var n = !1;
	(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (du(e.nodes.start, e.nodes.end), n = !0), e.f |= S, lu(e, t && !n), lf(e, 0);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	cu(e), e.f ^= S, e.f |= b;
	var i = e.parent;
	i !== null && i.first !== null && ed(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function du(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ z(e);
		e.remove(), e = n;
	}
}
function ed(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function td(e, t, n = !0) {
	var r = [];
	e.f |= 256, nd(e, r, !0);
	var i = () => {
		n && H(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = () => --a || i();
		for (var s of r) s.out(o);
	} else i();
}
function nd(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= y;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				nd(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function rd(e) {
	e.f &= -257, id(e, !0);
}
function id(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= y, e.f & 1024 || (M(e, _), oo.ensure().schedule(e));
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			id(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function ad(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ z(n);
		t.append(n), n = i;
	}
}
var od = null, sd = !1;
function cd(e) {
	sd = e;
}
var U = null, W = !1;
function G(e) {
	U = e;
}
var K = null;
function q(e) {
	K = e;
}
var J = null;
function ld(e) {
	U !== null && (U.f & 2097152 || U.f & 2) && (J ??= /* @__PURE__ */ new Set()).add(e);
}
var Y = null, X = 0, Z = null, ud = 1, dd = 0, ef = dd;
function tf(e) {
	ef = e;
}
function nf() {
	return ++ud;
}
function rf(e) {
	var t = e.f;
	if (t & 2048) return !0;
	if (t & 4096) {
		for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
			var a = n[i];
			if (rf(a) && oa(a), a.wv > e.wv) return !0;
		}
		t & 512 && P === null && M(e, g);
	}
	return !1;
}
function af(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(J !== null && J.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? af(a, t, !1) : t === a && (n ? M(a, _) : a.f & 1024 && M(a, v), es(a));
	}
}
function of(e) {
	var t = Y, n = X, r = Z, i = U, a = J, o = A, s = W, c = ef, l = e.f;
	Y = null, X = 0, Z = null, U = l & 96 ? null : e, J = null, tr(e.ctx), W = !1, ef = ++dd, e.ac !== null && (si(() => {
		e.ac.abort(rt);
	}), e.ac = null);
	try {
		e.f |= re;
		var u = (0, e.fn)();
		e.f |= x;
		var d = sf(e);
		if (lr() && Z !== null && !W && d !== null && !(e.f & 6146)) for (var f = 0; f < Z.length; f++) af(Z[f], e);
		if (i !== null && i !== e) {
			if (dd++, i.deps !== null) for (let e = 0; e < n; e += 1) i.deps[e].rv = dd;
			if (t !== null) for (let e of t) e.rv = dd;
			Z !== null && (r === null ? r = Z : r.push(...Z));
		}
		return e.f & 8388608 && (e.f ^= ae), u;
	} catch (t) {
		return sf(e), al(t);
	} finally {
		e.f ^= re, Y = t, X = n, Z = r, U = i, J = a, tr(o), W = s, ef = c;
	}
}
function sf(e) {
	var t = e.deps, n = N?.is_fork;
	if (Y !== null) {
		var r;
		if (n || lf(e, X), t !== null && X > 0) for (t.length = X + Y.length, r = 0; r < Y.length; r++) t[X + r] = Y[r];
		else e.deps = t = Y;
		if (cl() && e.f & 512) for (r = X; r < t.length; r++) (t[r].reactions ??= []).push(e);
	} else !n && t !== null && X < t.length && (lf(e, X), t.length = X);
	return t;
}
function cf(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Y === null || !n.call(Y, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512), s.v !== w && ni(s), s.ac !== null && si(() => {
			s.ac.abort(rt), s.ac = null, M(s, _);
		}), sa(s), lf(s, 0);
	}
}
function lf(e, t) {
	var n = e.deps;
	if (n !== null) for (var r = t; r < n.length; r++) cf(e, n[r]);
}
function uf(e) {
	var t = e.f;
	if (!(t & 16384)) {
		M(e, g);
		var n = K;
		K = e;
		try {
			t & 16777232 ? uu(e) : lu(e), cu(e);
			var r = of(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = ud;
		} finally {
			K = n;
		}
	}
}
async function df() {
	await Promise.resolve(), so();
}
function Q(e) {
	var t = !!(e.f & 2);
	if (od?.add(e), U !== null && !W && !(K !== null && K.f & 16384) && (J === null || !J.has(e))) {
		var r = U.deps;
		if (U.f & 2097152) e.rv < dd && (e.rv = dd, Y === null && r !== null && r[X] === e ? X++ : Y === null ? Y = [e] : Y.push(e));
		else {
			U.deps ??= [], n.call(U.deps, e) || U.deps.push(e);
			var i = e.reactions;
			i === null ? e.reactions = [U] : n.call(i, U) || i.push(U);
		}
	}
	if (sd && F.has(e)) return F.get(e);
	if (t) {
		var a = e;
		if (sd) {
			var o = a.v;
			return (!(a.f & 1024) && a.reactions !== null || tp(a)) && (o = aa(a)), F.set(a, o), o;
		}
		var s = !(a.f & 512) && !W && U !== null && !!(U.f & 512), c = (a.f & x) === 0;
		rf(a) && (s && (a.f |= 512), oa(a)), s && !c && (ca(a), ep(a));
	}
	if (P?.has(e)) return P.get(e);
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function ep(e) {
	if (e.f |= 512, e.deps !== null) for (let r of e.deps) {
		var t = r.reactions;
		t === null ? r.reactions = [e] : n.call(t, e) || t.push(e), r.f & 2 && !(r.f & 512) && (ca(r), ep(r));
	}
}
function tp(e) {
	if (e.v === w) return !0;
	if (e.deps === null) return !1;
	for (let t of e.deps) if (F.has(t) || t.f & 2 && tp(t)) return !0;
	return !1;
}
function np(e) {
	var t = W;
	try {
		return W = !0, e();
	} finally {
		W = t;
	}
}
function rp(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (oe in e) ip(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && oe in n && ip(n);
		}
	}
}
function ip(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			ip(e[n], t);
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
function ap() {
	return Symbol(lt);
}
function op(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var sp = [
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
function cp(e) {
	return sp.includes(e);
}
var lp = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), up = {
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
function dp(e) {
	return e = e.toLowerCase(), up[e] ?? e;
}
[...lp];
var em = ["touchstart", "touchmove"];
function tm(e) {
	return em.includes(e);
}
var nm = [
	"textarea",
	"script",
	"style",
	"title"
], rm = Symbol("events"), im = /* @__PURE__ */ new Set(), am = /* @__PURE__ */ new Set();
function om(e) {
	if (!T) return;
	e.removeAttribute("onload"), e.removeAttribute("onerror");
	let t = e.__e;
	t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
		e.isConnected && e.dispatchEvent(t);
	}));
}
function sm(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || nh.call(t, e), !e.cancelBubble) return si(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (i.__removed = !1, j(() => {
		i.__removed || t.addEventListener(e, i, r);
	})) : t.addEventListener(e, i, r), i;
}
function cm(e, t, n, r = {}) {
	var i = sm(t, e, n, r);
	return () => {
		i.__removed = !0, e.removeEventListener(t, i, r);
	};
}
function lm(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = sm(e, t, n, a);
	(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && ll(() => {
		o.__removed = !0, t.removeEventListener(e, o, a);
	});
}
function um(e, t, n) {
	(t[rm] ??= {})[e] = n;
}
function dm(e) {
	for (var t = 0; t < e.length; t++) im.add(e[t]);
	for (var n of am) n(e);
}
var eh = null, th = !1;
function nh(e) {
	var t = this, n = t.ownerDocument, r = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
	eh = e, th || (th = !0, setTimeout(() => {
		th = !1, eh = null;
	}));
	var s = 0, c = eh === e && e[rm];
	if (c) {
		var l = a.indexOf(c);
		if (l !== -1 && (t === document || t === window)) {
			e[rm] = t;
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
		var d = U, f = K;
		G(null), q(null);
		try {
			for (var p, m = []; o !== null && o !== t;) {
				try {
					var h = o[rm]?.[r];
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
			e[rm] = t, delete e.currentTarget, G(d), q(f);
		}
	}
}
var rh = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function $(e, t) {
	var n = K;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function ih(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (T) return $(D, null), D;
		i === void 0 && (i = function(e) {
			var t, n = rl("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), rh?.createHTML(t) ?? t), n.content;
		}(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ R(i)));
		var t = r || oc ? document.importNode(i, !0) : i.cloneNode(!0);
		return n ? $(/* @__PURE__ */ R(t), t.lastChild) : $(t, t), t;
	};
}
function ah(e = "") {
	if (!T) {
		var t = L(e + "");
		return $(t, t), t;
	}
	var n = D;
	return n.nodeType === 3 ? il(n) : (n.before(n = L()), O(n)), $(n, n), n;
}
function oh() {
	if (T) return $(D, null), D;
	var e = document.createDocumentFragment(), t = document.createComment(""), n = L();
	return e.append(t, n), $(t, n), e;
}
function sh(e, t) {
	if (T) {
		var n = K;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = D), k();
	} else e !== null && e.before(t);
}
function ch() {
	if (T && D && D.nodeType === 8 && D.textContent?.startsWith("$")) {
		let e = D.textContent.substring(1);
		return k(), e;
	}
	return (window.__svelte ??= {}).uid ??= 1, `c${window.__svelte.uid++}`;
}
function lh(e) {
	let t = 0, n = as(0), r;
	return () => {
		cl() && (Q(n), iu(() => (t === 0 && (r = np(() => e(() => ec(n)))), t += 1, () => {
			j(() => {
				--t === 0 && (r?.(), r = void 0, ec(n));
			});
		})));
	};
}
var uh = ee | C, dh = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = T ? D : null;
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
	#h = lh(() => (this.#m = as(this.#l), () => {
		this.#m = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = K;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = K.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = ou(() => {
			if (T) {
				let e = rn(this.#t);
				k();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#_(t);
				} else t ? this.#b() : this.#g();
			} else this.#x();
		}, uh), T && (this.#e = D);
	}
	#g() {
		try {
			this.#a = V(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#_(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#v(e);
		j(r), t && (this.#s = V(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#v(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#y() || (t ? dt() : (t = !0, n && un(), this.#s !== null && td(this.#s, () => {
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
					ol(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#y() {
		return (this.#i.f & (b | S)) !== 0;
	}
	#b() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = V(() => e(this.#e)), j(() => {
			if (!this.#y()) {
				var e = this.#c = document.createDocumentFragment(), t = L(), n = !1;
				e.append(t), this.#a = this.#C(() => {
					try {
						return V(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e), n = !0;
						} catch (e) {
							ol(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a === null ? (this.#c = null, n && this.#S(N)) : this.#u === 0 && (this.#e.before(e), this.#c = null, td(this.#o, () => {
					this.#o = null;
				}), this.#S(N));
			}
		}));
	}
	#x() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = V(() => {
				this.#r(this.#e);
			}), this.#u > 0) {
				var e = this.#c = document.createDocumentFragment();
				ad(this.#a, e);
				let t = this.#n.pending;
				this.#o = V(() => t(this.#e));
			} else this.#S(N);
		} catch (e) {
			this.error(e);
		}
	}
	#S(e) {
		this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
	}
	defer_effect(e) {
		ri(e, this.#f, this.#p);
	}
	is_rendered() {
		return !this.is_pending && (!this.parent || this.parent.is_rendered());
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#C(e) {
		var t = K, n = U, r = A;
		q(this.#i), G(this.#i), tr(this.#i.ctx);
		try {
			return oo.ensure(), e();
		} finally {
			q(t), G(n), tr(r);
		}
	}
	#w(e, t) {
		this.has_pending_snippet() ? (this.#u += e, this.#u === 0 && (this.#S(t), this.#o && td(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (this.#e.before(this.#c), null))) : this.parent && this.parent.#w(e, t);
	}
	update_pending_count(e, t) {
		this.#w(e, t), this.#l += e, !this.#m || this.#d || (this.#d = !0, j(() => {
			this.#d = !1, this.#m && us(this.#m, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#h(), Q(this.#m);
	}
	error(e) {
		if (e === at || !this.#n.onerror && !this.#n.failed) throw e;
		N?.is_fork ? (this.#a && N.skip_effect(this.#a), this.#o && N.skip_effect(this.#o), this.#s && N.skip_effect(this.#s), N.oncommit(() => {
			this.#y() || this.#T(e);
		})) : this.#T(e);
	}
	#T(e) {
		this.#a &&= (H(this.#a), null), this.#o &&= (H(this.#o), null), this.#s &&= (H(this.#s), null), T && (O(this.#t), tn(), O(nn()));
		let t = this.#n.failed, n = (e) => {
			if (this.#y()) return;
			let { reset: n, invoke_onerror: r } = this.#v(e);
			r(), t && !this.#y() && (this.#s = this.#C(() => {
				try {
					return V(() => {
						var r = K;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return ol(e, this.#i.parent), null;
				}
			}));
		};
		j(() => {
			if (!this.#y()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					ol(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => ol(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
}, eg = !0;
function tg(e) {
	eg = e;
}
function ng(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[tt] ??= e.nodeValue) && (e[tt] = n, e.nodeValue = `${n}`);
}
function rg(e, t) {
	return ag(e, t);
}
var ig = /* @__PURE__ */ new Map();
function ag(e, { target: t, anchor: n, props: i = {}, events: a, context: o, intro: s = !0, transformError: c }) {
	lc();
	var l = void 0, u = nu(() => {
		var u = n ?? t.appendChild(L());
		(function(e, t, n, r) {
			new dh(e, t, n, r);
		})(u, { pending: () => {} }, (t) => {
			or({});
			var n = A;
			if (o && (n.c = o), a && (i.$$events = a), T && $(t, null), eg = s, l = e(t, i) || cr(), eg = !0, T && (K.nodes.end = D, D === null || D.nodeType !== 8 || D.data !== "]")) throw ut(), at;
			sr();
		}, c);
		var d = /* @__PURE__ */ new Set(), f = (e) => {
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				if (!d.has(r)) {
					d.add(r);
					var i = tm(r);
					for (let e of [t, document]) {
						var a = ig.get(e);
						a === void 0 && (a = /* @__PURE__ */ new Map(), ig.set(e, a));
						var o = a.get(r);
						o === void 0 ? (e.addEventListener(r, nh, { passive: i }), a.set(r, 1)) : a.set(r, o + 1);
					}
				}
			}
		};
		return f(r(im)), am.add(f), () => {
			for (var e of d) for (let n of [t, document]) {
				var r = ig.get(n), i = r.get(e);
				--i == 0 ? (n.removeEventListener(e, nh), r.delete(e), r.size === 0 && ig.delete(n)) : r.set(e, i);
			}
			am.delete(f), u !== n && u.parentNode?.removeChild(u);
		};
	});
	return og.set(l, u), l;
}
var og = /* @__PURE__ */ new WeakMap();
function sg(e, t) {
	let n = og.get(e);
	return n ? (og.delete(e), n(t)) : Promise.resolve();
}
var cg = class {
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
			if (n) rd(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (rd(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect);
			}
			for (let [t, n] of this.#e) {
				if (this.#e.delete(t), t === e) break;
				let r = this.#n.get(n);
				r && (H(r.effect), this.#n.delete(n));
			}
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = document.createDocumentFragment();
						ad(r, t), t.append(L()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else H(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), td(r, i, !1)) : i();
			}
		}
	};
	#o = (e) => {
		this.#e.delete(e);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (H(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = N, r = nl();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = document.createDocumentFragment(), a = L();
				i.append(a), this.#n.set(e, {
					effect: V(() => t(a)),
					fragment: i
				});
			} else this.#t.set(e, V(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#a), n.ondiscard(this.#o);
		} else T && (this.anchor = D), this.#a(n);
	}
};
function lg(e, t, n = !1) {
	var r;
	T && (r = D, k());
	var i = new cg(e);
	function a(e, t) {
		if (T) {
			var n = rn(r);
			if (e !== parseInt(n.substring(1))) {
				var a = nn();
				O(a), i.anchor = a, E(!1), i.ensure(e, t), E(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	ou(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? ee : 0);
}
var ug = Symbol("NaN");
function dg(e, t, n) {
	T && k();
	var r = new cg(e), i = !lr();
	ou(() => {
		var e = t();
		e !== e && (e = ug), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
function e_(e, t) {
	return t;
}
function t_(e, t, n) {
	for (var i = [], a = t.length, o, s = t.length, c = 0; c < a; c++) {
		let n = t[c];
		td(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					n_(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else --s;
		}, !1);
	}
	if (s === 0) {
		var l = i.length === 0 && n !== null && e.pending.size === 0;
		if (l) {
			var u = n, d = u.parentNode;
			(function(e) {
				e.textContent = "";
			})(d), d.append(u), e.items.clear();
		}
		n_(e, t, !l);
	} else o = {
		pending: new Set(t),
		done: /* @__PURE__ */ new Set()
	}, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function n_(e, t, n = !0) {
	var r;
	if (e.pending.size > 0) {
		r = /* @__PURE__ */ new Set();
		for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
	}
	for (var i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ne, ad(a, document.createDocumentFragment())) : H(t[i], n);
	}
}
var r_;
function i_(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = T ? O(/* @__PURE__ */ R(u)) : u.appendChild(L());
	}
	T && k();
	var d = null, f = /* @__PURE__ */ ra(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(_.effect.f & 16384)) {
			_.pending.delete(e);
			var t = Q(f);
			_.fallback = d, o_(_, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ne, c_(d, null, c)) : rd(d) : td(d, () => {
				d = null;
			}));
		}
	}
	function g(e) {
		_.pending.delete(e);
	}
	var _ = {
		effect: ou(() => {
			var e = Q(f), t = e.length;
			let r = !1;
			T && rn(c) === "[!" != (t === 0) && (c = nn(), O(c), E(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = N, v = nl(), y = 0; y < t; y += 1) {
				T && D.nodeType === 8 && D.data === "]" && (c = D, r = !0, E(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && us(S.v, b), S.i && us(S.i, y), v && _.unskip_effect(S.e)) : (S = s_(l, m ? c : r_ ??= L(), b, x, y, o, n, i), m || (S.e.f |= ne), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = V(() => s(c)) : (d = V(() => s(r_ ??= L())), d.f |= ne)), t > u.size && function(e, t, n) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}("", "", ""), T && t > 0 && O(nn()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && E(!0), Q(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, T && (c = D);
}
function a_(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function o_(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = a_(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), (_ = c.get(g).e).f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (rd(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= ne, _ === l) c_(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), l_(e, d, _), l_(e, _, y), c_(_, y, n), d = _, p = [], m = [], l = a_(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], ee = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) c_(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					l_(e, S.prev, ee.next), l_(e, d, S), l_(e, ee, b), l = b, d = ee, --v, p = [], m = [];
				} else u.delete(_), c_(_, l, n), l_(e, _.prev, _.next), l_(e, _, d === null ? e.effect.first : d.next), l_(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = a_(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = a_(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (n_(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = a_(l.next);
		var te = C.length;
		if (te > 0) {
			var re = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < te; v += 1) C[v].nodes?.a?.measure();
				for (v = 0; v < te; v += 1) C[v].nodes?.a?.fix();
			}
			t_(e, C, re);
		}
	}
	o && j(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function s_(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? as(n) : /* @__PURE__ */ ss(n, !1, !1) : null, l = o & 2 ? as(i) : null;
	return {
		v: c,
		i: l,
		e: V(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function c_(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ z(r);
		if (a.before(r), r === i) return;
		r = o;
	}
}
function l_(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function u_(e, t, n = !1, r = !1, i = !1, a = !1) {
	var o = e, s = "";
	if (n) {
		var c = e;
		T && (o = O(/* @__PURE__ */ R(c)));
	}
	au(() => {
		var e = K;
		if (s === (s = t() ?? "")) T && k();
		else if (n && !T) e.nodes = null, c.innerHTML = s, s !== "" && $(/* @__PURE__ */ R(c), c.lastChild);
		else if (e.nodes !== null && (du(e.nodes.start, e.nodes.end), e.nodes = null), s !== "") {
			if (T) {
				D.data;
				for (var a = k(), l = a; a !== null && (a.nodeType !== 8 || a.data !== "");) l = a, a = /* @__PURE__ */ z(a);
				if (a === null) throw ut(), at;
				$(D, l), o = O(a);
			} else {
				var u = rl(r ? "svg" : i ? "math" : "template", r ? st : i ? ct : void 0);
				u.innerHTML = s;
				var d = r || i ? u : u.content;
				if ($(/* @__PURE__ */ R(d), d.lastChild), r || i) for (; /* @__PURE__ */ R(d);) o.before(/* @__PURE__ */ R(d));
				else o.before(d);
			}
		}
	});
}
function d_(e, t, ...n) {
	var r = new cg(e);
	ou(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, ee);
}
function e1(e, t, n) {
	var r;
	T && (r = D, k());
	var i = new cg(e);
	ou(() => {
		var e = t() ?? null;
		if (T && rn(r) === "[" != (e !== null)) {
			var a = nn();
			O(a), i.anchor = a, E(!1), i.ensure(e, e && ((t) => n(t, e))), E(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, ee);
}
var t1 = () => performance.now(), n1 = {
	tick: (e) => requestAnimationFrame(e),
	now: () => t1(),
	tasks: /* @__PURE__ */ new Set()
};
function r1() {
	let e = n1.now();
	n1.tasks.forEach((t) => {
		t.c(e) || (n1.tasks.delete(t), t.f());
	}), n1.tasks.size !== 0 && n1.tick(r1);
}
function i1(e) {
	let t;
	return n1.tasks.size === 0 && n1.tick(r1), {
		promise: new Promise((n) => {
			n1.tasks.add(t = {
				c: e,
				f: n
			});
		}),
		abort() {
			n1.tasks.delete(t);
		}
	};
}
function a1(e, t) {
	si(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function o1(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1 ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function s1(e) {
	let t = {}, n = e.split(";");
	for (let e of n) {
		let [n, r] = e.split(":");
		if (!n || r === void 0) break;
		let i = o1(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var c1 = (e) => e;
function l1(e, t, n, r) {
	var i = !!(e & 1), a = !!(e & 2), o = i && a, s = !!(e & 4), c = o ? "both" : i ? "in" : "out", l, u = t.inert, d = t.style.overflow, f, p;
	function m() {
		return si(() => l ??= n()(t, r?.() ?? {}, { direction: c }));
	}
	var h = {
		is_global: s,
		in() {
			t.inert = u, i ? (a || f?.abort(), f = u1(t, m(), p, 1, () => {
				a1(t, "introstart");
			}, () => {
				a1(t, "introend"), f?.abort(), f = l = void 0, t.style.overflow = d;
			})) : (p?.abort(), p?.reset?.());
		},
		out(e) {
			a ? (t.inert = !0, p = u1(t, m(), f, 0, () => {
				a1(t, "outrostart");
			}, () => {
				a1(t, "outroend"), e?.();
			})) : (e?.(), l = void 0);
		},
		stop: () => {
			f?.abort(), p?.abort();
		}
	}, g = K;
	if ((g.nodes.t ??= []).push(h), i && eg) {
		var _ = s;
		if (!_) {
			for (var v = g.parent; v && v.f & 65536;) for (; (v = v.parent) && !(v.f & 16););
			_ = !v || !!(v.f & 32768);
		}
		_ && ru(() => {
			np(() => h.in());
		});
	}
}
function u1(e, t, n, r, i, a) {
	var o = r === 1, s = !1;
	if (d(t)) {
		var c;
		return j(() => {
			s || (c = u1(e, t({ direction: o ? "in" : "out" }), n, r, i, a));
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
	let { delay: l = 0, css: u, tick: p, easing: m = c1 } = t;
	var h, g = () => 1 - r;
	return j(() => {
		if (!s) {
			var c = [];
			if (o && n === void 0 && (p && p(0, 1), u)) {
				var d = s1(u(0, 1));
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
						var v = o + s * m(_ / f), y = s1(u(v, 1 - v));
						l.push(y), d ||= y.overflow === "hidden";
					}
					d && (e.style.overflow = "hidden"), g = () => {
						var e = h.currentTime;
						return o + s * m(e / c);
					}, p && i1(() => {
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
function d1(e, t, n, r, i, a) {
	let o = T;
	T && k();
	var s = null;
	T && D.nodeType === 1 && (s = D, k());
	var c = T ? D : e, l = new cg(c, !1);
	ou(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? st : void 0;
		if (e === null) l.ensure(null, null), tg(!0);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = T;
				if (s = T ? s : rl(e, a), $(s, s), r) {
					var i = null;
					T && function(e) {
						return nm.includes(e);
					}(e) && s.append(i = document.createComment(""));
					var o = T ? /* @__PURE__ */ R(s) : s.appendChild(L());
					T && (o === null ? E(!1) : O(o)), r(s, o), i?.remove();
				}
				K.nodes.end = s, n || t.before(s);
			}
			T && O(t);
		}), tg(!0), () => {
			e && tg(!1);
		};
	}, ee), ll(() => {
		tg(!0);
	}), o && (E(!0), O(c));
}
function e0(e, t) {
	ru(() => {
		e = K?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = rl("style");
			e.id = t.hash, e.textContent = t.code, r.appendChild(e);
		}
	});
}
function t0(e, t, n) {
	ru(() => {
		var r = np(() => t(e, n?.()) || {});
		if (n && r?.update) {
			var i = !1, a = {};
			iu(() => {
				var e = n();
				rp(e), i && on(a, e) && (a = e, r.update(e));
			}), i = !0;
		}
		if (r?.destroy) return () => r.destroy();
	});
}
function n0(e, t) {
	var n = void 0, r;
	su(() => {
		n !== (n = t()) && (r &&= (H(r), null), n && (r = V(() => {
			ru(() => n(e));
		})));
	});
}
function r0(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = r0(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function i0() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = r0(e)) && (r && (r += " "), r += t);
	return r;
}
function a0(e) {
	return typeof e == "object" ? i0(e) : e ?? "";
}
var o0 = [..." 	\n\r\f\xA0\v﻿"];
function s0(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || o0.includes(r[o - 1])) && (s === r.length || o0.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function c0(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function l0(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function u0(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(l0)), i && c.push(...Object.keys(i).map(l0));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = l0(e.substring(l, u).trim());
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
		return r && (n += c0(r)), i && (n += c0(i, !0)), (n = n.trim()) === "" ? null : n;
	}
	return e == null ? null : String(e);
}
function d0(e, t, n, r, i, a) {
	var o = e[de];
	if (T || o !== n || o === void 0) {
		var s = s0(n, r, a);
		T && s === e.getAttribute("class") || (s == null ? e.removeAttribute("class") : t ? e.className = s : e.setAttribute("class", s)), e[de] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && e.classList.toggle(c, l);
	}
	return a;
}
function ev(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? e.style.removeProperty(i) : e.style.setProperty(i, a, r));
	}
}
function tv(e, t, n, r) {
	var i = e[et];
	if (T || i !== t) {
		var a = u0(t, r);
		T && a === e.getAttribute("style") || (a == null ? e.removeAttribute("style") : e.style.cssText = a), e[et] = t;
	} else r && (Array.isArray(r) ? (ev(e, n?.[0], r[0]), ev(e, n?.[1], r[1], "important")) : ev(e, n, r));
	return r;
}
function nv(e, t) {
	t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function rv(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, iv(e, !n || "__value" in e));
}
function iv(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = sv(c);
			nv(c, i ? a.includes(l) : ic(l, r));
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
function av(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var i of t.options) i.selected = n.includes(sv(i));
	} else {
		for (i of t.options) if (ic(sv(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function ov(e) {
	var t = new MutationObserver((t) => {
		t.every(cv) || ("__defaultValue" in e && iv(e, !1), "__value" in e && av(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), ll(() => {
		t.disconnect();
	});
}
function sv(e) {
	return "__value" in e ? e.__value : e.value;
}
function cv(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
var lv = Symbol("class"), uv = Symbol("style"), dv = Symbol("is custom element"), ey = Symbol("is html"), ty = it ? "link" : "LINK", ny = it ? "input" : "INPUT", ry = it ? "option" : "OPTION", iy = it ? "select" : "SELECT", ay = it ? "progress" : "PROGRESS";
function oy(e) {
	if (T) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, e.hasAttribute("value")) {
					var n = e.value;
					cy(e, "value", null), e.value = n;
				}
				if (e.hasAttribute("checked")) {
					var r = e.checked;
					cy(e, "checked", null), e.checked = r;
				}
			}
		};
		e[nt] = n, j(n), oi();
	}
}
function sy(e, t) {
	var n = dy(e);
	n.value !== (n.value = t ?? void 0) && (e.value !== t || t === 0 && e.nodeName === ay) && (e.value = t ?? "");
}
function cy(e, t, n, r) {
	var i = dy(e);
	T && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === ty) || i[t] !== (i[t] = n) && (t === "loading" && (e[le] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && t2(e).has(t) ? e[t] = n : e.setAttribute(t, n));
}
function ly(e, t, n, r, i = !1, a = !1) {
	T && i && e.nodeName === ny && ("defaultValue" in n || "defaultChecked" in n || oy(e));
	var o = dy(e), s = o[dv], c = !o[ey];
	let l = T && s;
	l && E(!1);
	var u = t || {}, d = e.nodeName === ry, f = e.nodeName === iy;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = a0(n.class) : (r || n[lv]) && (n.class = null), n[uv] && (n.style ??= null);
		var m = t2(e);
		if (e.nodeName === ny && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, cy(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") d0(e, e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[lv], n[lv]), u[i] = l, u[lv] = n[lv];
			else if (i === "style") tv(e, l, t?.[uv], n[uv]), u[i] = l, u[uv] = n[uv];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && e.hasAttribute(i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$") {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = cp(r);
							if (op(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								e.removeEventListener(r, u[n], t), u[n] = null;
							}
							v ? (um(r, e, l), dm([r])) : l != null && (u[n] = sm(r, e, function(e) {
								u[i].call(this, e);
							}, t));
						} else if (i === "style") cy(e, i, l);
						else if (i === "autofocus") ii(e, !!l);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || e.value !== l || l === 0 && e.nodeName === ay) && (e.value = l);
						else if (i === "selected" && d) nv(e, l);
						else {
							var y = i;
							c || (y = dp(y));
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
							} else b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = w)) : typeof l != "function" && cy(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && E(!0);
	}
	return u;
}
function uy(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	ci(i, n, r, (n) => {
		var r = void 0, i = {}, c = e.nodeName === iy, l = !1;
		if (su(() => {
			var u = t(...n.map(Q)), d = ly(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && rv(f, u.defaultValue), "value" in u && av(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || H(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && H(i[t]), i[t] = V(() => n0(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			ru(() => {
				var e = r;
				"defaultValue" in e && rv(u, e.defaultValue), av(u, e.value, !0), ov(u);
			});
		}
		l = !0;
	});
}
function dy(e) {
	return e[ue] ??= {
		[dv]: e.nodeName.includes("-"),
		[ey]: e.namespaceURI === ot
	};
}
var e2 = /* @__PURE__ */ new Map();
function t2(e) {
	var t = e.getAttribute("is") || e.nodeName, n = e2.get(t);
	if (n) return n;
	e2.set(t, n = /* @__PURE__ */ new Set());
	for (var r, i = e, a = Element.prototype; a !== i;) {
		for (var s in r = o(i)) r[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && n.add(s);
		i = l(i);
	}
	return n;
}
function n2(e, t) {
	return e === t || e?.[oe] === t;
}
function r2(e = cr(), t, n, r) {
	var i = A.r, a = K;
	return ru(() => {
		var o, s;
		return iu(() => {
			o = s, s = r?.() || [], np(() => {
				n2(n(...s), e) || (t(e, ...s), o && n2(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && n2(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
function i2(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = np(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
var a2 = [];
function o2(e, t) {
	return { subscribe: s2(e, t).subscribe };
}
function s2(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (on(e, t) && (e = t, n)) {
			let t = !a2.length;
			for (let t of r) t[1](), a2.push(t, e);
			if (t) {
				for (let e = 0; e < a2.length; e += 2) a2[e][0](a2[e + 1]);
				a2.length = 0;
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
function c2(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return o2(n, (e, n) => {
		let o = !1, s = [], c = 0, l = f, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : f;
		}, d = i.map((e, t) => i2(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			p(d), l(), o = !1;
		};
	});
}
function l2(e) {
	let t;
	return i2(e, (e) => t = e)(), t;
}
var u2 = !1, d2 = Symbol("unmounted");
function e4(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ ss(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(d2 in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = i2(e, (e) => {
				i ? r.source.v = e : I(r.source, e);
			}), i = !1;
		}
	}
	return e && d2 in n ? l2(e) : Q(r.source);
}
function t4() {
	let e = {};
	return [e, function() {
		ll(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, d2, {
				enumerable: !1,
				value: !0
			});
		});
	}];
}
function n4(e) {
	var t = u2;
	try {
		return u2 = !1, [e(), u2];
	} finally {
		u2 = t;
	}
}
var r4 = {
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
function i4(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, r4);
}
var a4 = {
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
		if (t === oe || t === ce) return !1;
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
function o4(...e) {
	return new Proxy({ props: e }, a4);
}
function s4(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ di(r), Q(l)) : (c && (c = !1, s = o ? np(r) : r), s);
	let d;
	if (i) {
		var f = oe in e || ce in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = n4(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = u(), d && (function(e) {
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
	var _ = !1, v = (n & 1 ? di : ra)(() => (_ = !1, h()));
	i && Q(v);
	var y = K;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? Q(v) : i ? nc(e) : e;
			return I(v, n), _ = !0, s !== void 0 && (s = n), e;
		}
		return sd && _ || y.f & 16384 ? v.v : Q(v);
	});
}
function c4(e) {
	A === null && cn("onMount"), ul(() => {
		let t = np(e);
		if (typeof t == "function") return t;
	});
}
function l4(e) {
	A === null && cn("onDestroy"), c4(() => () => np(e));
}
export { tu as $, i_ as A, ih as B, t0 as C, f as Ct, e1 as D, l1 as E, ng as F, lm as G, ah as H, sg as I, ap as J, cm as K, lh as L, dg as M, lg as N, d_ as O, rg as P, ef as Q, sh as R, n0 as S, e as St, d1 as T, dm as U, ch as V, um as W, df as X, Q as Y, np as Z, sy as _, or as _t, o4 as a, el as at, a0 as b, en as bt, c2 as c, ec as ct, s2 as d, os as dt, au as et, r2 as f, na as ft, cy as g, sr as gt, oy as h, ir as ht, i4 as i, dc as it, e_ as j, u_ as k, l2 as l, I as lt, uy as m, nr as mt, c4 as n, eu as nt, t4 as o, tl as ot, uv as p, ar as pt, om as q, s4 as r, uc as rt, e4 as s, nc as st, l4 as t, ul as tt, o2 as u, as as ut, tv as v, rr as vt, e0 as w, s as wt, i0 as x, l as xt, d0 as y, tn as yt, oh as z };
