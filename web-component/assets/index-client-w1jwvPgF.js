var h = Array.isArray, g = Array.prototype.indexOf, ge = Array.prototype.includes, ct = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty;
function f(e) {
	return typeof e == "function";
}
var p = () => {};
function m(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function e(e, t, n = !1) {
	return e === void 0 ? n ? t() : t : e;
}
function t(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0) return Array.from(e);
	if (!(Symbol.iterator in Object(e))) {
		let n = Math.min(t, e.length);
		return Array.from({ length: n }, (t, n) => e[n]);
	}
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
var _ = 1 << 24, v = 2048, y = 4096, b = 8192, x = 16384, ee = 32768, S = 1 << 25, C = 65536, te = 1 << 19, ne = 1 << 28, re = 1 << 20, ie = 1 << 21, ae = 1 << 22, oe = 1 << 23, se = 1 << 26, ce = Symbol("$state"), le = Symbol("component"), ue = Symbol("legacy props"), de = Symbol("attributes"), fe = Symbol("class"), pe = Symbol("style"), me = Symbol("text"), he = Symbol("form reset"), n = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), _e = {}, w = Symbol("uninitialized"), et = "http://www.w3.org/2000/svg", tt = "http://www.w3.org/1998/Math/MathML", nt = "@attach";
function rt(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
var T = !1;
function E(e) {
	T = e;
}
var it = !1;
function at(e) {
	it = e;
}
var D;
function O(e) {
	if (e === null) throw rt(), _e;
	return D = e;
}
function ot() {
	return O(/* @__PURE__ */ go(D));
}
function st(e) {
	if (T) {
		if (/* @__PURE__ */ go(D) !== null) throw rt(), _e;
		D = e;
	}
}
function r(e = 1) {
	if (T) {
		for (var t = e, n = D; t--;) n = /* @__PURE__ */ go(n);
		D = n;
	}
}
function lt(e = !0) {
	for (var t = 0, n = D;;) {
		if (R(n) === 8) {
			var r = ms(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ go(n);
		e && ps(n), n = i;
	}
}
function ut(e) {
	if (!e || R(e) !== 8) throw rt(), _e;
	return ms(e) ?? "";
}
function dt(e) {
	return e === this.v;
}
function ft(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function pt(e) {
	return !ft(e, this.v);
}
function mt(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ht(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function gt(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
var _t = [];
function en() {
	var e = _t;
	_t = [], m(e);
}
function k(e) {
	if (_t.length === 0 && !gr) {
		var t = _t;
		queueMicrotask(() => {
			t === _t && en();
		});
	}
	_t.push(e);
}
function tn() {
	for (; _t.length > 0;) en();
}
var nn = ~(v | y);
function A(e, t) {
	e.f = e.f & nn | t;
}
function rn(e) {
	e.f & 512 || e.edges === null ? A(e, 0) : A(e, y);
}
function an(e, t) {
	return e === null && mt({ name: t }), e.c ??= new Map(function(e) {
		let t = e.p;
		for (; t !== null && t.c === null;) t = t.p;
		return t?.c ?? null;
	}(e) || void 0);
}
var j = null;
function on(e) {
	j = e;
}
function sn(e) {
	return an(j, "getContext").get(e);
}
function cn(e, t) {
	return an(j, "setContext").set(e, t), t;
}
function ln(e) {
	return an(j, "hasContext").has(e);
}
function un() {
	return an(j, "getAllContexts");
}
function dn(e, t = !1, n) {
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
function fn(e) {
	var t = j, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) _c(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, j = t.p, pn(e);
}
function pn(e = {}) {
	return i(e, le, { value: !0 }), e;
}
function mn() {
	return !0;
}
var M = null;
function hn(e, t, n, r) {
	r(t.map(mn() ? _n : tr));
}
function gn(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function _n(e) {
	var t = 2 | v;
	return q !== null && (q.f |= te), {
		ctx: j,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: dt,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: w,
		wv: 0,
		parent: q,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function er(e) {
	let t = /* @__PURE__ */ _n(e);
	return _u(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function tr(e) {
	let t = /* @__PURE__ */ _n(e);
	return t.equals = pt, t;
}
function nr(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) U(t[n]);
	}
}
function rr(e) {
	var t = q, n = e.parent;
	if (!W && n !== null && e.v !== w && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), rn(e), e.v;
	hu(n);
	try {
		return nr(e), cf(e);
	} finally {
		hu(t);
	}
}
function ir(e) {
	if (af(e)) {
		var t = I?.records, n = t?.get(e), r = n === void 0 ? null : nf(e);
		if (n !== void 0 && _d(n.deps, n.dv, r)) {
			if (rf(r)) return;
			t.delete(e), pf(e, n);
		} else rr(e);
	}
}
function ar(e) {
	return e;
}
function or(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && tp(t);
}
var sr = null, cr = null, N = null, lr = null, P = null;
function ur(e) {
	P = e;
}
function dr(e) {
	var t = P = {
		reverted_values: new Map(P?.reverted_values),
		derived_cache: null,
		parent: P
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function fr(e, t) {
	for (var n = P; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === pr(e)) continue;
			r.set(t, {
				v: t.v,
				wv: hd(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var F = null;
function pr(e) {
	return (F?.get(e) ?? e).v;
}
var mr = null, I = null, hr = null, gr = !1, _r = null, ei = null, ti = 0, ni = 0;
function ri() {
	return ++ni;
}
var ii = 1, ai = null, oi = 0, si = [], ci = [], li = class e {
	id = ii++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = null;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = null;
	#r = [];
	#i = null;
	#a = null;
	#o = [];
	#s = null;
	#c = null;
	is_fork = !1;
	merged = null;
	merge_requests = null;
	constructor() {
		cr === null ? sr = cr = this : (cr.next = this, this.prev = cr), cr = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s?.has(e)) return !0;
		if (this.#c?.has(e)) return !1;
		if (e.f & 268435456) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s?.has(e)) return !0;
			if (n.#c?.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		(this.#s ??= /* @__PURE__ */ new Set()).add(e), this.#c?.delete(e);
	}
	unskip_effect(e) {
		(this.#s?.delete(e) || !this.#c?.has(e) && e.f & 268435456) && this.revalidate_branch(e), (this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	get has_skipped_branches() {
		return this.#s !== null && this.#s.size > 0;
	}
	unskip_new_effect(e) {
		(this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, y), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (N = lr = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (P?.derived_cache?.clear(), this.started = !0, ai = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = _r = [], r = [], i = ei = [];
		for (oi + 1; this.#o.length > 0;) {
			ti++ > 1e3 && (this.#C(), fi());
			var a = ++oi, o = this.#d(a);
			si.push(o), ci.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) A(e, 0);
					for (let e of i) A(e, 0);
				}
				this.#o = [];
				for (let e of o) aa(e, 0);
				throw t || this.discard(), e;
			} finally {
				si.pop(), ci.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (N = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, y);
		}
		if (ei = _r = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, gn).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var p = pi, m = mi;
		try {
			pi = !0, ea(n, ea(r));
		} finally {
			pi = p, mi = m;
		}
		this.#i?.resolve();
		var h = N;
		if (this.#n?.size || this.#o.length !== 0 && h === null || this.#C(), h !== null && P !== null) for (let [e, t] of P.reverted_values) h.previous.get(e)?.wv !== t.wv && P.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : af(i) && tp(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		if (e.merge_requests !== null) {
			for (let t of e.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(t);
			e.merge_requests.clear();
		}
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a !== null) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a?.get(e) !== 2048) && (this.#a ??= /* @__PURE__ */ new Map()).set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (v | y);
			r !== 0 && (this.#v(n, n.dv === null ? y : r), A(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === w && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & oe) !== 0,
			assigned: (e.f & se) !== 0
		}), a !== void 0 && this.previous.set(e, a)), W ? fr(e) : a !== void 0 && (P?.reverted_values.set(e, a), P?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : hd(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ae) !== 0
		};
		this.current.set(e, s), pi && (mi ??= /* @__PURE__ */ new Set()).add(e), F?.set(e, s), n && pd(), mr?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			pd(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | oe : e.f & ~oe, e.f & 2 && (e.f |= se, rn(e));
		}(e, s), n || (ni++, this.mark(e, v, i));
	}
	deactivate() {
		N = lr = I = null;
	}
	flush() {
		var e = dr(this.previous);
		try {
			this.#f();
		} finally {
			ti = 0, ei = _r = hr = null, P = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, gi?.size ? gi : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, gi?.size ? gi : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (Z(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = dr();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					P = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= function() {
			var e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}()).promise;
	}
	static ensure() {
		if (N === null) {
			let t = N = new e();
			lr === null && !gr && k(() => {
				t.started || t.flush();
			});
		}
		return N;
	}
	activate() {
		N = this, I = this, ai !== this.id && (ai = null);
	}
	with_view(e) {
		return I === this ? e() : ia(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = mn(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== q) {
				var l = (c & v) === 0;
				if (tl && c & 131072) {
					if (!this.is_fork) {
						l && A(s, t);
						var u = s;
						ta.size === 0 && k(na), ta.set(u, this);
					}
				} else if (c & 2) {
					l && A(s, t);
					var d = s;
					mr?.delete(d), d.mv !== ni && (d.mv = ni, this.mark(d, y, n));
				} else if (l) {
					var f = s;
					c & 16 && hi !== null && (A(f, t), hi.add(f)), n === null ? this.schedule(f, t) : (A(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		hr = e, lr === this || !this.started && !this.is_fork && e === G || !this.started && !this.is_fork && this.prev === null && this.next === null && I === null ? this.#x(e, t) : (e.f & 2097152 || (t = y), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || A(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && pf(n, r), hf(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? sr = t : e.next = t, t === null ? cr = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function ui(e) {
	return di(e);
}
function di(e) {
	var t = gr, n = I === N ? null : I;
	gr = !0;
	try {
		var r;
		for (e && (di(), r = e());;) {
			if (tn(), N === null) return r;
			N.flush();
		}
	} finally {
		gr = t, I = n;
	}
}
function fi() {
	try {
		ht();
	} catch (e) {
		fc(e, hr);
	}
}
var pi = !1, mi = null, hi = null, gi = null;
function _i(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function ea(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !N?.is_skipped(i) && !_i(i) && af(i)) {
			hi = /* @__PURE__ */ new Set();
			var a = nd;
			if (tp(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && pl(i), hi?.size > 0) {
				var o = P;
				t !== null && dr(t);
				var s = gi;
				gi = new Map(t);
				try {
					for (let e of hi) {
						if (e.f & 24576 || N?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) hi.has(n) && (hi.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || N?.is_skipped(n) || tp(n);
						}
					}
				} finally {
					gi = s, hi?.clear(), P = o;
				}
			}
			if (nd !== a && N !== null && mi !== null) for (let e of mi) {
				var c = N.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		mi?.clear();
	}
	return hi = null, t;
}
var ta = /* @__PURE__ */ new Map();
function na() {
	ui(() => {
		let e = ta;
		ta = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = ra.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || A(t, y), af(t) === !1) || no(e);
		}
	});
}
var ra = /* @__PURE__ */ new WeakMap();
function ia(e) {
	var t = I;
	I = null;
	try {
		return e();
	} finally {
		I = t;
	}
}
function aa(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		A(e, 0);
		for (var n = e.first; n !== null;) aa(n, t), n = n.next;
	}
}
var oa = /* @__PURE__ */ new Set(), sa = 0;
function ca() {
	sa++;
}
function la() {
	--sa === 0 && oa.size > 0 && ia(eo);
}
function ua(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: dt,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function da(e, t) {
	let n = ua(e, t);
	return _u(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function fa(e, t = !1, n = !0) {
	let r = ua(e);
	return t || (r.equals = pt), r;
}
function pa(e) {
	if (G !== null) {
		var t = G.f;
		(t & 131072 || !mu && t & 4194322) && mn() && (gu === null || !gu.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function ma(e, t, n = !1) {
	return pa(e), ha(e, t, n);
}
function ha(e, t, n = !1) {
	return _a(e, n ? ao(t) : t, ei);
}
function ga(e, t) {
	return pa(e), _a(e, t, ei);
}
function _a(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = F?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = li.ensure();
		(e.f & 67110914) == 2050 && rr(e), a.capture(e, t, r, !1, n), mn() && q !== null && !(q.f & 6240) && function(e) {
			pu !== null && (td ??= []).push(e);
		}(e);
	} else W && fr(e);
	return t;
}
function eo() {
	for (let e of oa) {
		e.f & 6144 || A(e, y);
		let t;
		try {
			t = af(e);
		} catch {
			t = !0;
		}
		t && tp(e);
	}
	oa.clear();
}
function to(e, t = 1) {
	var n = X(e), r = t === 1 ? n++ : n--;
	return ga(e, n), r;
}
function no(e) {
	ga(e, e.v + 1);
}
function ro(e) {
	ha(e, e.v + 1);
}
function io(e) {
	return ((W && e.wv <= uu ? P?.reverted_values.get(e) : void 0) ?? F?.get(e) ?? e).v;
}
function ao(e) {
	if (typeof e != "object" || !e || ce in e || le in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = h(e), i = /* @__PURE__ */ da(0), o = null, f = sd, p = (e) => {
		if (sd === f) return e();
		var t = G, n = sd;
		K(null), cd(f);
		var r = e();
		return K(t), cd(n), r;
	};
	r && n.set("length", /* @__PURE__ */ da(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : w, n = /* @__PURE__ */ da(e, o);
		try {
			n.v = ao(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), pa(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ da(r.value, o);
				return n.set(t, e), e;
			}) : ha(a, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			pa(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (pr(r) === w) return W && fr(r, i), !0;
			return ha(r, w), ro(i), !0;
		},
		get(r, i, s) {
			if (i === ce) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && G !== null) && (c = p(() => /* @__PURE__ */ da(u ? ao(r[i]) : w, o)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = X(c);
				return d === w ? Reflect.get(t, i, s) : d;
			}
			return Reflect.get(r, i, s);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && G !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
				var a = X(i);
				if (a === w) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, r) {
			if (r === ce) return !0;
			var i = n.get(r), s = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (q !== null || G !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ da(s ? ao(e[r]) : w, o)), n.set(r, i)), X(i) !== w || r in t) : s;
		},
		set(e, o, c, l) {
			pa(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : pr(d) !== w;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < pr(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && ha(_, w);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), ha(d, ao(c)), n.set(o, d));
			else {
				var v = p(() => ao(c));
				ha(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= pr(y) && ha(y, b + 1);
				}
				ro(i);
			}
			return !0;
		},
		ownKeys(e) {
			X(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || io(t) !== w;
			});
			for (var [r, a] of n) io(a) !== w && !d.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function oo(e) {
	try {
		if (typeof e == "object" && e && ce in e) return e[ce];
	} catch {}
	return e;
}
function so(e, t) {
	return Object.is(oo(e), oo(t));
}
var co, lo, uo = gt, fo = gt;
function po() {
	if (co === void 0) {
		co = window, lo = document;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		uo = a(t, "firstChild").get, fo = a(t, "nextSibling").get, u(e) && (e[fe] = void 0, e[de] = null, e[pe] = void 0, e.__e = void 0), u(n) && (n[me] = void 0);
	}
}
function mo() {
	return document.createTextNode("");
}
function ho() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function L(e) {
	return uo.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function go(e) {
	return fo.call(e);
}
function _o(e, t) {
	if (!T) return /* @__PURE__ */ L(e);
	var n = /* @__PURE__ */ L(D);
	if (n === null) n = z(D, mo());
	else if (t && R(n) !== 3) {
		var r = mo();
		return B(n, r), O(r), r;
	}
	return t && ls(n), O(n), n;
}
function es(e, t = !1) {
	if (!T) {
		var n = /* @__PURE__ */ L(e);
		return n instanceof Comment && ms(n) === "" ? /* @__PURE__ */ go(n) : n;
	}
	if (t) {
		if (R(D) !== 3) {
			var r = mo();
			return D && B(D, r), O(r), r;
		}
		ls(D);
	}
	return D;
}
function ts(e, t = !1) {
	if (!T) return /* @__PURE__ */ L(e);
	var n = _o(e, t);
	return st(e), n;
}
function ns(e, t = 1, n = !1) {
	let r = T ? D : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ go(r);
	if (!T) return r;
	if (n) {
		if (R(r) !== 3) {
			var a = mo();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : B(r, a), O(a), a;
		}
		ls(r);
	}
	return O(r), r;
}
function rs(e) {
	e.textContent = "";
}
function is() {
	return gi !== null && (q.f & ee) !== 0;
}
function as(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function os() {
	return document.createDocumentFragment();
}
function ss(e = "") {
	return document.createComment(e);
}
function cs(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function ls(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && R(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function R(e) {
	if (e != null) return e.nodeType;
}
function us(e) {
	return e.nodeName;
}
function ds(e) {
	return e.lastChild;
}
function fs(e) {
	return e.parentNode;
}
function z(e, t) {
	return e.appendChild(t);
}
function B(e, t) {
	e.before(t);
}
function ps(e) {
	e.remove();
}
function ms(e) {
	return e.nodeValue;
}
function hs(e, t) {
	e.value = t ?? "";
}
function gs(e, t) {
	e.checked = t;
}
function _s(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function ec(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function tc(e, t) {
	return e.getAttribute(t);
}
function nc(e, t) {
	e.removeAttribute(t);
}
function rc(e, t) {
	return e.hasAttribute(t);
}
function ic(e, t) {
	e.innerHTML = t;
}
function ac(e, t) {
	return document.importNode(e, t);
}
function oc(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function sc(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function cc(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function lc(e, t) {
	e.style.removeProperty(t);
}
function uc(e, t, n) {
	e.classList.toggle(t, n);
}
function dc(e) {
	var t = q;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	fc(e, t);
}
function fc(e, t) {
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
function pc(e) {
	q === null && (G === null && function(e) {
		throw Error("https://svelte.dev/e/effect_orphan");
	}({ rune: e }), function(e) {
		throw Error("https://svelte.dev/e/effect_in_unowned_derived");
	}()), W && function(e) {
		throw Error("https://svelte.dev/e/effect_in_teardown");
	}({ rune: e });
}
function V(e, t) {
	var n = q;
	n !== null && n.f & 8192 && (e |= b);
	var r = {
		ctx: j,
		deps: null,
		dv: null,
		edges: null,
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
		ac: null,
		r: M
	}, i = r;
	if (e & 4) _r === null ? li.ensure().schedule(r, v) : _r.push(r);
	else if (t !== null) {
		try {
			tp(r);
		} catch (e) {
			throw U(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= C));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), G !== null && G.f & 2 && !(e & 64))) {
		var a = G;
		(a.effects ??= []).push(i);
	}
	return r;
}
function mc() {
	return G !== null && !mu;
}
function hc(e) {
	let t = V(0, null);
	return A(t, 0), t.teardown = e, t;
}
function gc(e) {
	pc("$effect");
	var t = q.f;
	if (!G && t & 32 && j !== null && !j.i) {
		var n = j;
		(n.e ??= []).push(e);
	} else return _c(e);
}
function _c(e) {
	return V(4, e);
}
function el(e) {
	return pc("$effect.pre"), V(0, e);
}
var tl = !1;
function nl(e) {
	li.ensure();
	let t = V(64 | te, e);
	return () => {
		U(t);
	};
}
function rl(e) {
	return V(4, e);
}
function il(e, t = 0) {
	return V(t, e);
}
function al(e, t = [], n = [], r = []) {
	hn(r, t, n, (t) => {
		V(0, () => {
			e(...t.map(X));
		});
	});
}
function ol(e, t = 0) {
	return V(16 | t, e);
}
function sl(e, t = 0) {
	return V(_ | t, e);
}
function H(e) {
	return V(32 | te, e);
}
function cl(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = W, r = uu, i = P, a = G;
		du(!0), K(null);
		try {
			t.call(null);
		} catch (t) {
			fc(t, e.parent);
		} finally {
			du(n, r), ur(i), K(a);
		}
	}
}
function ll(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && pl(r), dl(r)) : U(r, t), r = i;
	}
}
function ul(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (pl(t), dl(t)) : t.f & 32 || U(t), t = n;
	}
}
function dl(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = ci.length - 1; t >= 0; t--) e.wv >= ci[t] && si[t].push(e);
	}(e);
}
function U(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (fl(e.nodes.start, e.nodes.end), n = !0), e.f |= S, ll(e, t && !n), ep(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	cl(e), e.f ^= S, e.f |= x;
	var i = e.parent;
	i !== null && i.first !== null && pl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function fl(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ go(e);
		ps(e), e = n;
	}
}
function pl(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function ml(e, t, n = !0) {
	var r = [];
	e.f |= 256, hl(e, r, !0);
	var i = () => {
		n && U(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = P, s = () => {
			if (!--a) {
				var e = P;
				try {
					o && (o.derived_cache?.clear(), ur(o)), i();
				} finally {
					o && ur(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function hl(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= b;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				hl(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function gl(e) {
	if (e.f & 8448) {
		var t = (e.f & ne) === 0;
		t && (e.f &= -257), _l(e, !0, t);
	}
}
function _l(e, t, n) {
	e.f &= ~b, e.f & 6144 && li.ensure().schedule(e, y);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || _l(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function eu(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ go(n);
		z(t, n), n = i;
	}
}
var tu = null;
function nu(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, k(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function ru(e) {
	T && /* @__PURE__ */ L(e) !== null && rs(e);
}
var iu = !1;
function au() {
	iu || (iu = !0, oc(document, "reset", (e) => {
		if (!(e.target instanceof HTMLFormElement)) return;
		let t = e.target;
		Promise.resolve().then(function n() {
			if (e.eventPhase !== Event.NONE) setTimeout(n);
			else if (!e.defaultPrevented) {
				var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
				for (let e of r) e[he]?.();
			}
		});
	}, { capture: !0 }));
}
function ou(e) {
	var t = G, n = q;
	K(null), hu(null);
	try {
		return e();
	} finally {
		K(t), hu(n);
	}
}
function su(e, t, n, r = n) {
	e.addEventListener(t, () => ou(n));
	let i = e[he];
	e[he] = i ? () => {
		i(), r(!0);
	} : () => r(!0), au();
}
function cu(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || oo(e) === t) : e.includes(t);
}
function lu(e, t) {
	if (h(e) && t.some((e) => typeof e == "object" && !!e)) {
		var n = /* @__PURE__ */ new Map();
		for (var r of e) {
			var i = oo(r);
			i !== r && n.set(i, r);
		}
		for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
	}
	return ao(t);
}
var W = !1, uu = 0;
function du(e, t = nd) {
	W = e, uu = t;
}
var fu = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, G = null, pu = null, mu = !1;
function K(e) {
	G = e;
}
var q = null;
function hu(e) {
	q = e;
}
var gu = null;
function _u(e) {
	G !== null && (G.f & 2097152 || G.f & 2) && (gu ??= /* @__PURE__ */ new Set()).add(e);
}
var J = null, ed = null, td = null, nd = 1, rd = [], Y = 1, id = 1;
function ad() {
	return id - Y - (J === null ? 0 : J.length);
}
var od = 0, sd = 0;
function cd(e) {
	sd = e;
}
var ld = 0, ud = null, dd = 0, fd = 0;
function pd() {
	(ld !== 0 || F !== null) && (ud?.clear(), fd++, dd = ri());
}
function md() {
	ld = 0, ud = null;
}
function hd(e = !1) {
	return e || pd(), ++nd;
}
function gd(e) {
	return F === null ? (e.f & 2 && ir(e), e.wv) : e.f & 2 ? ar(e).wv : (F.get(e) ?? e).wv;
}
function _d(e, t, n = null) {
	if (e !== null) {
		ld !== 0 && F !== null && (ld += t.length) > 1e5 && (ud ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = gd(e[r]);
			if (rf(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ef(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (rf(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (F === null ? ir(a) : o = ar(a), rf(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ef(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (gd(a) > t) return !0;
	}
	return !1;
}
function tf(e) {
	return !!(e.f & 4194320) && I?.get_record(e) || e;
}
function nf(e) {
	var t = e.f & 2 ? e.parent : e;
	return rf(t) ? null : t;
}
function rf(e) {
	return e !== null && !!(e.f & 16384);
}
function af(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = nf(e);
	if (t & 67108864) {
		if (ef(e.deps, e.wv, n)) return !0;
	} else {
		var r = tf(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (ld !== 0 && (t & 514) == 2 && F === null) {
			var o = e, s = dd;
			if (o.mv === s) return !1;
			if (!_d(i, a, n)) return !0;
			s === dd && !rf(n) && (o.mv = s);
		} else if (!_d(i, a, n)) return !0;
	}
	return rf(n) || t & 512 && A(e, 0), !1;
}
function of(e, t, n, r = v) {
	var i = e.reactions;
	if (i !== null && !(gu !== null && gu.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, of(s, t, n, y);
		} else t === o && li.ensure().schedule(t, r);
	}
}
var sf = null;
function cf(e) {
	var t = J, n = Y, r = ed, i = td, a = G, o = pu, s = gu, c = j, l = mu, u = sd, d = e.f, f = e.deps;
	Y = id, td = ed = J = null, G = d & 96 ? null : e, gu = null, pu = e, on(e.ctx), mu = !1, sd = ++od;
	var p = sf;
	sf = null;
	try {
		e.f |= ie;
		var m = (0, e.fn)();
		if (e.f |= ee, uf(e, d, m, !1), td !== null && mn() && !mu && id > Y && !(e.f & 6146)) for (var h = ri(), g = 0; g < td.length; g++) of(td[g], e, h);
		return td !== null && a !== null && a === o && a !== e && (i === null ? i = td : i.push(...td)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = dc(t);
		} finally {
			uf(e, d, _, _ === t);
		}
		return _;
	} finally {
		sf?.signal, J !== null && lf(J, J.length), f !== null && lf(f, ad()), e.f ^= ie, id = Y, Y = n, J = t, ed = r, td = i, G = a, pu = o, gu = s, on(c), mu = l, sd = u, sf = p;
	}
}
function lf(e, t) {
	if (Y === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = rd.pop();
}
function uf(e, t, n, r) {
	var i = e.deps, a = id - Y, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && W) (function(e, t, n, r, i) {
			for (var a = 0, o = ad(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : J[s - o];
				a = Math.max(a, ap(c));
			}
			fu = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & se) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && F === null && sr !== null && sr.next !== null && ff(e, t), J === null && F === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && df(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : I !== null && I === N, o = e.deps, s = o, c = ad();
			(J !== null || c !== o?.length) && (s = c === 0 ? J : o.slice(0, c).concat(J ?? []));
			var l = (!a && F === null ? e.dv : ed) ?? [];
			if (F === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (F.get(d) ?? d).wv;
			}
			if (F !== null && t & 2) {
				var f = e, p = F.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || ff(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || mf(e), h = mc() && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (J !== null) {
					e.edges = g = g.slice();
					for (d of J) ge.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) _f(e, g[u]);
				if (h && J !== null) for (d of J) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = sr; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || _f(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = I;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: sf
				} : {
					deps: s,
					dv: l,
					ac: sf
				});
			} else e.deps = s, e.dv = l, t & 2 && (df(e, r, i), I?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function df(e, t, n) {
	var r = e.f & ~se;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = hd(!0), r = n ? r | oe : r & ~oe), e.f = r, rn(e);
}
function ff(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = sr; i !== null; i = i.next) i !== I && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & oe) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function pf(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | oe : n.f & ~oe) & ~se, rn(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function mf(e) {
	for (var t = sr; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function hf(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || mf(e))) {
		for (var r of t) n !== null && ge.call(n, r) || _f(e, r);
		e.edges = n;
	}
}
function gf(e, t) {
	var n = e.reactions ??= [];
	ge.call(n, t) || n.push(t);
}
function _f(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = g.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (J === null || !ge.call(J, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, mr?.delete(a)), a.v !== w && rn(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = p), ep(t), ll(t));
		}(a), ep(a);
	}
}
function ep(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) _f(e, t[n]);
}
function tp(e) {
	var t = e.f;
	if (!(t & 16384)) {
		A(e, 0);
		var n = q;
		q = e;
		try {
			if (t & 16777232 ? ul(e) : ll(e), cl(e), e.f & 16384) return;
			var r = cf(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = nd);
		} finally {
			q = n;
		}
	}
}
async function np() {
	await Promise.resolve(), ui();
}
function X(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	tu?.add(e);
	var i = null, a = !1;
	if (G !== null && !mu && !(q !== null && q.f & 16384) && (gu === null || !gu.has(e))) {
		r = n && !(e.f & 512) && !!(G.f & 512);
		var o = G.deps;
		if (G.f & 2097152) e.rv < Y && (Y !== 1 && rd.push(e.rv), e.rv = id++, J === null ? (o === null || o[e.rv - Y] !== e) && (J = [e]) : J.push(e)), a = !0;
		else {
			i = G;
			var s = G.edges;
			s !== null && ge.call(s, e) || (G.edges = s === null ? [e] : [...s, e]), gf(e, G);
		}
	}
	if (W) {
		var c = ip(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = ld === 0;
			f && (ld = 1, dd = ri());
			try {
				F === null ? ir(u) : l = ar(u);
			} finally {
				f && md(), r && (or(u), rp(u));
			}
		} else F === null ? ir(u) : l = ar(u);
		if (l !== void 0 && a) {
			var p = e.rv - Y, m = ed ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else F !== null && (l = F.get(e));
	if (i !== null && function(e, t, n) {
		var r = tf(e), i = r.deps;
		r.dv === null || i !== null && ge.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function rp(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) gf(t, e), t.f & 2 && !(t.f & 512) && (or(t), rp(t));
}
function ip(e) {
	var t = e.wv > uu ? void 0 : P?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (P ?? dr()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? F?.get(e), a = i === void 0 ? (e.f & se) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & oe) !== 0,
		assigned: (e.f & se) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = ap(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (rr(e), r = fu, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function ap(e) {
	return (ip(e) ?? F?.get(e) ?? e).wv;
}
function Z(e) {
	var t = mu;
	try {
		return mu = !0, e();
	} finally {
		mu = t;
	}
}
function op(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			op(e[n], t);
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
function sp() {
	return Symbol(nt);
}
function cp(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var lp = [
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
function up(e) {
	return lp.includes(e);
}
var dp = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), fp = {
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
function pp(e) {
	return e = e.toLowerCase(), fp[e] ?? e;
}
[...dp];
var mp = ["touchstart", "touchmove"];
function hp(e) {
	return mp.includes(e);
}
var gp = [
	"textarea",
	"script",
	"style",
	"title"
], _p = Symbol("events"), em = Symbol("propagation stopped at"), tm = /* @__PURE__ */ new Set(), nm = /* @__PURE__ */ new Set();
function rm(e) {
	if (!T) return;
	nc(e, "onload"), nc(e, "onerror");
	let t = e.__e;
	t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
		e.isConnected && function(e, t) {
			return e.dispatchEvent(t);
		}(e, t);
	}));
}
function im(e, t, n, r = {}) {
	var i = M != null;
	function a(...e) {
		if (i) return ou(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || fm.call(t, a), r.capture || a[em] !== t) return ou(() => n?.call(this, a));
	}
	return oc(t, e, a, r), a;
}
function am(e, t, n, r = {}) {
	var i = im(t, e, n, r);
	return () => {
		sc(e, t, i, r);
	};
}
function om(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = im(e, t, n, a);
	M == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && hc(() => {
		sc(t, e, o, a);
	});
}
function sm(e, t, n) {
	(t[_p] ??= {})[e] = n;
}
function cm(e) {
	for (var t = 0; t < e.length; t++) tm.add(e[t]);
	for (var n of nm) n(e);
}
var lm = /* @__PURE__ */ new Map(), um = null, dm = !1;
function fm(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[em] === t)) {
		n || delete e[em];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		um = e, dm || (dm = !0, setTimeout(() => {
			dm = !1, um = null;
		}));
		var c = 0, l = um === e && e[_p];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[_p] = t;
				return;
			}
			var d = o.indexOf(t);
			if (d === -1) return;
			u <= d && (c = u);
		}
		if ((s = o[c] || e.target) !== t) {
			i(e, "currentTarget", {
				configurable: !0,
				get() {
					return s || r;
				}
			});
			var f = G, p = q;
			K(null), hu(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[_p]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[em] = t);
						break;
					}
					c++, s = c < o.length ? o[c] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				s = null, e[_p] = t, delete e.currentTarget, K(f), hu(p);
			}
		}
	}
}
var pm = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function mm(e) {
	var t, n = as("template");
	return ic(n, (t = e.replaceAll("<!>", "<!---->"), pm?.createHTML(t) ?? t)), n.content;
}
function Q(e, t) {
	var n = q;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function hm(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (T) return Q(D, null), D;
		r === void 0 && (r = mm(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ L(r)));
		var t = ac(r, !0);
		return n ? Q(/* @__PURE__ */ L(t), ds(t)) : Q(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function gm(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (T) return Q(D, null), D;
		if (!o) {
			var e = /* @__PURE__ */ L(mm(a));
			if (i) for (o = os(); /* @__PURE__ */ L(e);) z(o, /* @__PURE__ */ L(e));
			else o = /* @__PURE__ */ L(e);
		}
		var t = ac(o, !0);
		return i ? Q(/* @__PURE__ */ L(t), ds(t)) : Q(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function _m(e, t) {
	return /* @__PURE__ */ gm(e, t, "svg");
}
function eh(e = "") {
	if (!T) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return Q(t, t), t;
	}
	var n = D;
	return R(n) === 3 ? ls(n) : (B(n, n = mo()), O(n)), Q(n, n), n;
}
function th() {
	if (T) return Q(D, null), D;
	var e = os(), t = ss(""), n = ho();
	return z(e, t), z(e, n), Q(t, n), e;
}
function nh(e, t) {
	if (T) {
		var n = q;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = D), ot();
	} else e !== null && B(e, t);
}
function rh() {
	let e;
	if (T && D && R(D) === 8 && (e = ms(D))?.startsWith("$")) {
		let t = e.substring(1);
		return ot(), t;
	}
	return (globalThis.__svelte ??= {}).uid ??= 1, `c${globalThis.__svelte.uid++}`;
}
function ih(e) {
	let t = 0, n = ua(0), r;
	return () => {
		mc() && (X(n), il(() => (t === 0 && (r = Z(() => e(() => no(n)))), t += 1, () => {
			k(() => {
				--t === 0 && (r?.(), r = void 0, no(n));
			});
		})));
	};
}
var ah = C | te, oh = class {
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
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = q;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = q.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = ol(() => {
			if (T) {
				let e = ut(this.#t);
				if (ot(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, ah), T && (this.#e = D);
	}
	#u() {
		var e = T;
		try {
			this.#a = H(() => this.#r(this.#e));
		} catch (t) {
			e && E(!0), this.error(t);
		}
	}
	#d(e) {
		let t = Z(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		k(r), t && (this.#s = H(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && ml(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					fc(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (x | S)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = H(() => {
				this.#r(this.#e);
			}), li.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = q, n = G, r = j;
		hu(this.#i), K(this.#i), on(this.#i.ctx);
		try {
			return li.ensure().with_view(e);
		} finally {
			hu(t), K(n), on(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && ml(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (B(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) A(t, v), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
}, sh = !0;
function ch(e) {
	sh = e;
}
function lh(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[me] ??= ms(e)) && (e[me] = n, e.nodeValue = `${n}`);
}
function uh(e, t) {
	return function(e, t) {
		var n = it;
		at(!1);
		try {
			return dh(e, t);
		} finally {
			at(n);
		}
	}(e, t);
}
function dh(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		li.ensure();
		let t = V(64 | te, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? ml(t, () => {
				U(t), n(void 0);
			}) : (U(t), n(void 0));
		});
	}(() => {
		var u = n ?? z(t, ho());
		new oh(u, { pending: () => {} }, (t) => {
			dn({});
			var n = j;
			if (a && (n.c = a), i && (r.$$events = i), T && Q(t, null), sh = o, l = e(t, r) || pn(), sh = !0, T && (q.nodes.end = D, D === null || R(D) !== 8 || ms(D) !== "]")) throw rt(), _e;
			fn();
		}, s);
		var d = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (!t.has(i)) {
						t.add(i);
						var a = hp(i);
						for (let t of [e, document]) {
							var o = lm.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), lm.set(t, o));
							var s = o.get(i);
							s === void 0 ? (t.addEventListener(i, fm, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(ct(tm)), nm.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = lm.get(t), a = i.get(r);
					--a == 0 ? (t.removeEventListener(r, fm), i.delete(r), i.size === 0 && lm.delete(t)) : i.set(r, a);
				}
				nm.delete(n);
			};
		}(t);
		return () => {
			if (d?.(), u !== n) {
				var e = fs(u);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, u);
			}
		};
	});
	return fh.set(l, u), l;
}
var fh = /* @__PURE__ */ new WeakMap();
function ph(e, t) {
	let n = fh.get(e);
	return n ? (fh.delete(e), n(t)) : Promise.resolve();
}
var mh = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = M;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) A(e, v), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) gl(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), ps(ds(i.fragment)), B(this.anchor, i.fragment), r = i.effect, r.f &= ~ne, gl(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = os();
							eu(t, n), t.f |= ne, gl(t), z(n, ho()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else U(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), ml(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (U(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = N, r = is();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = os(), a = ho();
				z(i, a);
				var o = H(() => t(a));
				o.f |= ne, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, H(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), T && (this.anchor = D), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, q), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
function hh(e, t, n = !1) {
	var r;
	T && (r = D, ot());
	var i = new mh(e);
	function a(e, t) {
		if (T) {
			var n = ut(r);
			if (e !== parseInt(n.substring(1))) {
				var a = lt();
				O(a), i.anchor = a, E(!1), i.ensure(e, t), E(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	ol(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? C : 0);
}
var gh = Symbol("NaN");
function _h(e, t, n) {
	T && ot();
	var r = new mh(e), i = !mn();
	ol(() => {
		var e = t();
		e !== e && (e = gh), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
function eg(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !tg.test(e)) {
				var i = n.get(e);
				i ? i.push(r) : n.set(e, [r]);
			}
		}
		function i() {
			for (t.pop(); t[t.length - 1] === "";) t.pop();
		}
		function a(e) {
			if (e) {
				if (typeof e == "string" || typeof e == "number") {
					t.length && r(" ");
					for (var o of ("" + e).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g) || []) r(o);
				} else if (h(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(tg)) {
						var d = n.get(u);
						if (d) {
							n.delete(u);
							for (var f of d) f < t.length - 2 ? t[f] = t[f + 1] = "" : (i(), i());
						}
					}
				}
			}
		}
		return a(e), t.join("");
	}(e) : e ?? "";
}
var tg = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function ng(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || tg.test(e[n - 1])) && (r === e.length || tg.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function rg(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function ig(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function ag(e, t) {
	return t;
}
function og(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function sg(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? og(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ne, eu(a, os()), gl(a), a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null))) : U(t[i], n);
	}
}
function cg(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var lg = /* @__PURE__ */ new WeakMap(), ug = {};
function dg() {
	var e = lg.get(M ?? ug);
	if (e) return e;
	var t = ho();
	return lg.set(M ?? ug, t), t;
}
function fg(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = T ? O(/* @__PURE__ */ L(c)) : z(c, ho());
	}
	T && ot();
	var l = null, u = /* @__PURE__ */ tr(() => {
		var e = n();
		return h(e) ? e : e == null ? [] : ct(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(_.effect.f & 16384)) {
			if (_.pending.delete(e), f === 1) return;
			var n = X(u);
			_.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = pg(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (gl(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= ne, a && g.nodes?.a?.unfix(), g === c) hg(g, null, n), gl(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), $(e, u, g), $(e, g, v), hg(g, v, n), gl(g), u = g, f = [], p = [], c = pg(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], ee = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) hg(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								$(e, x.prev, ee.next), $(e, u, x), $(e, ee, y), c = y, u = ee, --_, f = [], p = [];
							} else l.delete(g), hg(g, c, n), $(e, g.prev, g.next), $(e, g, u === null ? e.effect.first : u.next), $(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = pg(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = pg(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (sg(e, ct(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var S = [];
					if (l !== void 0) for (g of l) g.f & 8192 || S.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && S.push(c), c = pg(c.next);
					var C = S.length;
					if (C > 0) {
						var te = r & 4 && o === 0 ? n : null;
						if (a) {
							for (_ = 0; _ < C; _ += 1) {
								var re = S[_].nodes?.a;
								re?.measure(), re?.capture_size();
							}
							for (_ = 0; _ < C; _ += 1) S[_].nodes?.a?.set_position();
							for (_ = 0; _ < C; _ += 1) S[_].nodes?.a?.set_transform();
						}
						(function(e, t, n) {
							for (var r = [], i = t.length, a, o = 0; o < i; o++) {
								let n = t[o];
								ml(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											sg(e, ct(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = fs(c);
									rs(l), z(l, c), e.items.clear();
								}
								sg(e, t, !s);
							} else {
								a = {
									pending: new Set(t),
									done: new Set(r)
								};
								for (let e of r) a.pending.delete(e);
								(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
							}
						})(e, S, te);
					}
				}
				a && k(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(_, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= ne, hg(l, null, o)) : gl(l) : ml(l, () => {
				l = null;
			})), g();
		}
	}
	function m(e) {
		_.pending.delete(e), _.effect.f & 16384 || g();
	}
	function g() {
		for (var e, t = _.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== l) {
				if (!(t.f & 268435456)) break;
				!(e ??= og(_)).has(t) && !cg(_, t) && U(t);
			}
			t = n;
		}
	}
	var _ = {
		effect: ol(() => {
			var e = ++f === 1, c = X(u), h = c.length;
			let g = !1;
			T && ut(o) === "[!" != (h === 0) && (o = lt(), O(o), E(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = N, y = is() || !1, b = 0; b < h; b += 1) {
				T && R(D) === 8 && ms(D) === "]" && (o = D, g = !0, E(!1));
				var x = c[b], ee = r(x, b), S = e ? null : s.get(ee);
				S ? (S.v && _a(S.v, x), S.i && _a(S.i, b), y && v.unskip_effect(S.e)) : (S = mg(s, e ? o : dg(), x, ee, b, i, t, n), e || (S.e.f |= ne), y && v.unskip_new_effect(S.e), s.set(ee, S)), _.add(ee);
			}
			if (h === 0 && a && !l && (e ? l = H(() => a(o)) : (l = H(() => a(dg())), l.f |= ne, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), T && h > 0 && O(lt()), !e || y) {
				if (d.set(v, _), y) {
					if (s.size !== _.size) for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					v.oncommit(p), v.ondiscard(m);
				} else if (p(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var C = s.get(e);
						C !== void 0 && v.unskip_effect(C.e);
					}
					h === 0 && l !== null && v.unskip_effect(l);
				}
			}
			g && E(!0), X(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	T && (o = D);
}
function pg(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function mg(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ua(n) : /* @__PURE__ */ fa(n, !1, !1) : null, l = o & 2 ? ua(i) : null;
	return {
		v: c,
		i: l,
		e: H(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function hg(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ go(r);
		if (B(a, r), r === i) return;
		r = o;
	}
}
function $(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function gg(e, t, n = !1, r = !1, i = !1, a = !1, o) {
	var s = e, c = "";
	if (n) {
		var l = e;
		T && (s = O(/* @__PURE__ */ L(l)));
	}
	al(() => {
		var e = q;
		if (c !== (c = t() ?? "") || T) {
			if (T) {
				ms(D);
				for (var a = ot(), o = null; a !== null && (R(a) !== 8 || ms(a) !== "");) o = a, a = /* @__PURE__ */ go(a);
				if (a === null) throw rt(), _e;
				o !== null && Q(D, o), s = O(a);
			} else if (n) e.nodes = null, ic(l, c), c !== "" && Q(/* @__PURE__ */ L(l), ds(l));
			else if (e.nodes !== null && (fl(e.nodes.start, e.nodes.end), e.nodes = null), c !== "") {
				var u = as(r ? "svg" : i ? "math" : "template", r ? et : i ? tt : void 0);
				ic(u, c);
				var d = r || i ? u : u.content;
				if (Q(/* @__PURE__ */ L(d), ds(d)), r || i) for (; /* @__PURE__ */ L(d);) B(s, /* @__PURE__ */ L(d));
				else B(s, d);
			}
		}
	});
}
function _g(e, t, ...n) {
	var r = new mh(e);
	ol(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, C);
}
function e_(e, t, n) {
	var r;
	T && (r = D, ot());
	var i = new mh(e);
	ol(() => {
		var e = t() ?? null;
		if (T && ut(r) === "[" != (e !== null)) {
			var a = lt();
			O(a), i.anchor = a, E(!1), i.ensure(e, e && ((t) => n(t, e))), E(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, C);
}
var t_ = {
	tick: (e) => requestAnimationFrame(e),
	now: () => performance.now(),
	tasks: /* @__PURE__ */ new Set()
};
function n_() {
	let e = t_.now();
	t_.tasks.forEach((t) => {
		t.c(e) || (t_.tasks.delete(t), t.f());
	}), t_.tasks.size !== 0 && t_.tick(n_);
}
function r_(e, t) {
	ou(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function i_(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1 ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function a_(e) {
	let t = {}, n = e.split(";");
	for (let e of n) {
		let [n, r] = e.split(":");
		if (!n || r === void 0) break;
		let i = i_(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var o_ = (e) => e;
function s_(e, t, n, r) {
	var i = !!(e & 1), a = !!(e & 2), o = i && a, s = !!(e & 4), c = i && sh, l = o ? "both" : i ? "in" : "out", u, d = t.inert, f = t.style.overflow, p, m;
	function h() {
		return ou(() => u ??= n()(t, r?.() ?? {}, { direction: l }));
	}
	var g = {
		is_global: s,
		in() {
			c = !1, t.inert = d, i ? (a || p?.abort(), p = c_(t, h(), m, 1, () => {
				r_(t, "introstart");
			}, () => {
				r_(t, "introend"), p?.abort(), p = u = void 0, t.style.overflow = f;
			})) : (m?.abort(), m?.reset?.());
		},
		out(e) {
			a ? (t.inert = !0, m = c_(t, h(), p, 0, () => {
				r_(t, "outrostart");
			}, () => {
				r_(t, "outroend"), e?.();
			})) : (e?.(), u = void 0);
		},
		stop: () => {
			p?.abort(), m?.abort();
		}
	}, _ = q;
	if ((_.nodes.t ??= []).push(g), c && !s) {
		for (var v = _.parent; v && v.f & 65536;) for (; (v = v.parent) && !(v.f & 16););
		c = !v || !!(v.f & 32768);
	}
	c && rl(() => {
		c && Z(() => g.in());
	});
}
function c_(e, t, n, r, i, a) {
	var o = r === 1, s = !1;
	if (f(t)) {
		var c;
		return k(() => {
			s || (c = c_(e, t({ direction: o ? "in" : "out" }), n, r, i, a));
		}), {
			abort: () => {
				s = !0, c?.abort();
			},
			deactivate: () => c?.deactivate(),
			reset: () => c?.reset(),
			t: () => c?.t() ?? 1 - r
		};
	}
	n?.deactivate();
	let { delay: l = 0, duration: u = 0, css: d, tick: m, easing: h = o_ } = t ?? {};
	var g, _ = () => 1 - r;
	function v() {
		_ = () => r, m?.(r, 1 - r), a();
	}
	function y() {
		i();
		var t = n?.t() ?? 1 - r;
		n?.abort();
		var a = r - t, s = u * Math.abs(a);
		if (s) {
			var c = [], l = !1;
			if (d) for (var f = Math.ceil(s / (1e3 / 60)), p = 0; p <= f; p += 1) {
				var y = t + a * h(p / f), b = a_(d(y, 1 - y));
				c.push(b), l ||= b.overflow === "hidden";
			}
			l && (e.style.overflow = "hidden"), _ = () => {
				var e = g.currentTime;
				return t + a * h(e / s);
			}, m && function(e) {
				let t;
				return t_.tasks.size === 0 && t_.tick(n_), {
					promise: new Promise((n) => {
						t_.tasks.add(t = {
							c: e,
							f: n
						});
					}),
					abort() {
						t_.tasks.delete(t);
					}
				};
			}(() => {
				if (g.playState !== "running") return !1;
				var e = _();
				return m(e, 1 - e), !0;
			}), g = e.animate(c, {
				duration: s,
				fill: "forwards"
			}), g.onfinish = v;
		} else {
			if (d && !o) {
				var x = a_(d(r, 1 - r));
				g = e.animate([x, x], {
					duration: 0,
					fill: "forwards"
				});
			}
			v();
		}
	}
	return !u && !l ? y() : k(() => {
		if (!s) {
			var t = [];
			if (o && n === void 0 && (m && m(0, 1), d)) {
				var r = a_(d(0, 1));
				t.push(r, r);
			}
			g = e.animate(t, {
				duration: l,
				fill: "forwards"
			}), g.onfinish = () => {
				g.cancel(), y();
			};
		}
	}), {
		abort: () => {
			s = !0, g && (g.cancel(), g.effect = null, g.onfinish = p);
		},
		deactivate: () => {
			a = p;
		},
		reset: () => {
			r === 0 && m?.(1, 0);
		},
		t: () => _()
	};
}
function l_(e, t, n, r, i, a) {
	let o = T;
	T && ot();
	var s = null;
	T && R(D) === 1 && (s = D, ot());
	var c = T ? D : e, l = new mh(c, !1);
	ol(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? et : void 0;
		if (e === null) l.ensure(null, null), ch(!0);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = T;
				if (s = T ? s : as(e, a), Q(s, s), r) {
					var i = null;
					T && function(e) {
						return gp.includes(e);
					}(e) && z(s, i = ss(""));
					var o = T ? /* @__PURE__ */ L(s) : z(s, ho());
					T && (o === null ? E(!1) : O(o)), r(s, o), i && ps(i);
				}
				q.nodes.end = s, n || B(t, s);
			}
			T && O(t);
		}), ch(!0), () => {
			e && ch(!1);
		};
	}, C), hc(() => {
		ch(!0);
	}), o && (E(!0), O(c));
}
function u_(e, t) {
	rl(() => {
		e = q?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = as("style");
			e.id = t.hash, e.textContent = t.code, z(r, e);
		}
	});
}
function d_(e, t, n) {
	rl(() => {
		var r = Z(() => t(e, n?.()) || {});
		if (n && r?.update) {
			var i = !1, a = {};
			il(() => {
				var e = n();
				(function(e) {
					if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
						if (ce in e) op(e);
						else if (!Array.isArray(e)) for (let t in e) {
							let n = e[t];
							typeof n == "object" && n && ce in n && op(n);
						}
					}
				})(e), i && ft(a, e) && (a = e, r.update(e));
			}, re), i = !0;
		}
		if (r?.destroy) return () => r.destroy();
	});
}
function f_(e, t) {
	var n = void 0, r;
	sl(() => {
		n !== (n = t()) && (r &&= (U(r), null), n && (r = H(() => {
			rl(() => n(e));
		})));
	});
}
function p_(e, t, n, r, i, a) {
	var o = e[fe];
	if (T || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = ng(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		T && s === tc(e, "class") || (s == null ? nc(e, "class") : t ? e.className = s : cs(e, "class", s)), e[fe] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && uc(e, c, l);
	}
	return a;
}
function m_(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? lc(e, i) : cc(e, i, a, r));
	}
}
function h_(e, t, n, r) {
	var i = e[pe];
	if (T || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(ig)), i && s.push(...Object.keys(i).map(ig));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = ig((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += rg(r)), i && (n += rg(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		T && a === tc(e, "style") || (a == null ? nc(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[pe] = t;
	} else r && (Array.isArray(r) ? (m_(e, n?.[0], r[0]), m_(e, n?.[1], r[1], "important")) : m_(e, n, r));
	return r;
}
function g_(e, t) {
	t ? rc(e, "selected") || cs(e, "selected", "") : nc(e, "selected");
}
function __(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, e1(e, !n || "__value" in e));
}
function e1(e, t) {
	var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
	if (!r || h(i)) {
		var a = e.selectedIndex, o = t && r ? new Set(e.selectedOptions) : null;
		for (var s of e.options) {
			var c = i1(s);
			g_(s, r ? cu(i, c) : so(c, n));
		}
		if (t) {
			if (o !== null) for (s of e.options) {
				var l = o.has(s);
				s.selected !== l && (s.selected = l);
			}
			else e.selectedIndex !== a && (e.selectedIndex = a);
		}
	}
}
function t1(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!h(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = cu(t, i1(r));
	} else {
		for (r of e.options) if (so(i1(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function n1(e) {
	var t = new MutationObserver((t) => {
		t.every(a1) || ("__defaultValue" in e && e1(e, !1), "__value" in e && t1(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), hc(() => {
		t.disconnect();
	});
}
function r1(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet(), i = !0;
	su(e, "change", (t) => {
		var i = t ? "[selected]" : ":checked", a;
		if (e.multiple) a = [].map.call(e.querySelectorAll(i), i1);
		else {
			var o = e.querySelector(i) ?? e.querySelector("option:not([disabled])");
			a = o && i1(o);
		}
		n(a), e.__value = a, N !== null && r.add(N);
	}), rl(() => {
		var a = t();
		if (e === document.activeElement && r.has(I)) {
			if (e.multiple && h(a)) for (let e = 0; e < a.length; e++) a[e];
		} else {
			if (t1(e, a, i), i && a === void 0) {
				var o = e.querySelector(":checked");
				o !== null && (a = i1(o), n(a));
			}
			e.__value = a, i = !1;
		}
	});
}
function i1(e) {
	return "__value" in e ? e.__value : e.value;
}
function a1(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
var o1 = Symbol("class"), s1 = Symbol("style"), c1 = Symbol("is custom element"), l1 = Symbol("is html"), u1 = n ? "link" : "LINK", d1 = n ? "input" : "INPUT", f1 = n ? "option" : "OPTION", p1 = n ? "select" : "SELECT";
function m1(e) {
	if (T) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, rc(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), e0(e, "value", null), r || (e.value = n);
				}
				if (rc(e, "checked")) {
					var i = e.checked;
					e0(e, "checked", null), e.checked = i;
				}
			}
		};
		e[he] = n, k(n), au();
	}
}
function h1(e, t, n) {
	var r = i0(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function g1(e, t) {
	var n = i0(e);
	n.value === (n.value = t ?? void 0) || M == null && typeof t == "string" && e.value === t || hs(e, t);
}
function _1(e, t) {
	var n = typeof t == "string" || !!t, r = i0(e);
	if (r.multiple !== n) {
		var i = !T && r.multiple === void 0;
		if (r.multiple = n, e.multiple !== n) {
			var a = i && !n ? e.selectedOptions : null, o = a && a.length > 1 ? a[a.length - 1] : null;
			e.multiple = n, o && !o.selected && (o.defaultSelected = !1, o.defaultSelected = !0);
		}
	}
}
function e0(e, t, n, r) {
	var i = i0(e);
	if (!(T && (i[t] = tc(e, t), t === "src" || t === "srcset" || t === "href" && us(e) === u1))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? nc(e, t) : typeof n != "string" && o0(e).has(t) ? e[t] = n : (!T || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && cs(e, t, n));
	}
}
function t0(e, t, n) {
	var r = G, i = q;
	let a = T;
	T && E(!1), K(null), hu(null);
	try {
		t !== "style" && (a0.has(tc(e, "is") || us(e)) || !customElements || customElements.get(tc(e, "is") || us(e).toLowerCase()) ? o0(e).has(t) : n && typeof n == "object") ? e[t] = n : e0(e, t, n == null ? n : String(n));
	} finally {
		K(r), hu(i), a && E(!0);
	}
}
function n0(e, t, n, r, i = !1, a = !1) {
	T && i && us(e) === d1 && ("defaultValue" in n || "defaultChecked" in n || m1(e));
	var o = i0(e), s = o[c1], c = !o[l1];
	let l = T && s;
	l && E(!1);
	var u = t || {}, d = us(e) === f1, f = us(e) === p1;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = eg(n.class) : (r || n[o1]) && (n.class = null), n[s1] && (n.style ??= null);
		var m = o0(e);
		if (M == null && us(e) === d1 && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, e0(e, "type", h, a));
		}
		var g;
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (f && M == null && i.toLowerCase() === "multiple") g = l;
			else if (i === "class") p_(e, M == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[o1], n[o1]), u[i] = l, u[o1] = n[o1];
			else if (i === "style") h_(e, l, t?.[s1], n[s1]), u[i] = l, u[s1] = n[s1];
			else {
				var _ = u[i];
				if (l !== _ || l === void 0 && rc(e, i)) {
					u[i] = l;
					var v = i[0] + i[1];
					if (v !== "$$" && !(v !== "on" && i.length > 2 && v.toLowerCase() === "on")) {
						if (v === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var y = M == null && up(r);
							if (cp(r) && (r = r.slice(0, -7), t.capture = !0), !y && _) {
								if (l != null) continue;
								sc(e, r, u[n], t), u[n] = null;
							}
							y ? (sm(r, e, l), cm([r])) : l != null && (u[n] = im(r, e, function(...e) {
								u[i].apply(this, e);
							}, t));
						} else if (i === "style") e0(e, i, l);
						else if (i === "autofocus") M == null ? nu(e, !!l) : l ? cs(e, i, l) : nc(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (_ == null || M != null || typeof l != "string" || e.value !== l) && hs(e, l);
						else if (i === "selected" && d) g_(e, l);
						else {
							var b = i;
							c || (b = pp(b));
							var x = b === "defaultValue" || b === "defaultChecked";
							if (f && b === "defaultValue") continue;
							if (l == null && !s && !x) {
								if (o[i] = null, (b === "value" || b === "checked") && M == null) {
									let n = t === void 0;
									if (b === "value") {
										let t = e.defaultValue;
										nc(e, b), _s(e, t), hs(e, e.__value = n ? t : null);
									} else {
										let t = e.defaultChecked;
										nc(e, b), ec(e, t), gs(e, n ? t : !1);
									}
								} else nc(e, i), b === "value" && (e.__value = null);
							} else x && M != null ? (b === "defaultValue" ? _s(e, l) : ec(e, l), b in o && (o[b] = w)) : x || (s || typeof l != "string") && m.has(b) ? (e[b] = l, b in o && (o[b] = w)) : (M != null || typeof l != "function") && e0(e, b, l, a);
						}
					}
				}
			}
		}
		f && M == null && _1(e, g);
	} finally {
		l && E(!0);
	}
	return u;
}
function r0(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	hn(i, n, r, (n) => {
		var r = void 0, i = {}, c = us(e) === p1, l = !1;
		if (sl(() => {
			var u = t(...n.map(X)), d = n0(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && __(f, u.defaultValue), "value" in u && t1(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || U(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && U(i[t]), i[t] = H(() => f_(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			rl(() => {
				var e = r;
				"defaultValue" in e && __(u, e.defaultValue), t1(u, e.value, !0), n1(u);
			});
		}
		l = !0;
	});
}
function i0(e) {
	return e[de] ??= {
		[c1]: us(e).includes("-"),
		[l1]: M == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var a0 = /* @__PURE__ */ new Map();
function o0(e) {
	var t = tc(e, "is"), n = t || us(e), r = a0.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || a0.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
function s0(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	su(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = f0(e) ? p0(a) : a, n(a), N !== null && r.add(N), await np(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (T && e.defaultValue !== e.value || Z(t) == null && e.value) && (n(f0(e) ? p0(e.value) : e.value), N !== null && r.add(N)), il(() => {
		var n = t();
		e === document.activeElement && r.has(I) || f0(e) && n === p0(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
var c0 = /* @__PURE__ */ new Set();
function l0(e, t, n, r, i = r) {
	var a = n.type === "checkbox", o = e;
	let s = !1;
	if (t !== null) for (var c of t) o = o[c] ??= [];
	o.push(n), su(n, "change", () => {
		var e = n.__value;
		a && (e = d0(o, e, n.checked)), i(e);
	}, () => i(a ? [] : null)), il(() => {
		var e = r();
		T && n.defaultChecked !== n.checked ? s = !0 : a ? (e ||= [], n.checked = cu(e, n.__value)) : n.checked = so(n.__value, e);
	}), hc(() => {
		var e = o.indexOf(n);
		e !== -1 && o.splice(e, 1);
	}), c0.has(o) || (c0.add(o), k(() => {
		o.sort((e, t) => e.compareDocumentPosition(t) === 4 ? -1 : 1), c0.delete(o);
	})), k(() => {
		if (s) {
			var e = a ? d0(o, e, n.checked) : o.find((e) => e.checked)?.__value;
			i(e);
		}
	});
}
function u0(e, t, n = t) {
	su(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (T && e.defaultChecked !== e.checked || Z(t) == null) && n(e.checked), il(() => {
		e.checked = !!t();
	});
}
function d0(e, t, n) {
	for (var r = /* @__PURE__ */ new Set(), i = 0; i < e.length; i += 1) e[i].checked && r.add(e[i].__value);
	return n || r.delete(t), Array.from(r);
}
function f0(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function p0(e) {
	return e === "" ? null : +e;
}
var m0 = /* @__PURE__ */ new class e {
	#e = /* @__PURE__ */ new WeakMap();
	#t;
	#n;
	#r;
	static entries = /* @__PURE__ */ new WeakMap();
	constructor(e, t) {
		this.#n = e, this.#r = t;
	}
	observe(e, t) {
		var n = this.#i();
		try {
			n.observe(e, this.#n);
		} catch (t) {
			throw this.#r && t instanceof TypeError && e?.nodeType === 1 && this.#r(), t;
		}
		var r = this.#e.get(e) || /* @__PURE__ */ new Set();
		return r.add(t), this.#e.set(e, r), () => {
			var n = this.#e.get(e);
			n.delete(t), n.size === 0 && (this.#e.delete(e), this.#t.unobserve(e));
		};
	}
	#i() {
		return this.#t ??= new ResizeObserver((t) => {
			for (var n of t) {
				e.entries.set(n.target, n);
				for (var r of this.#e.get(n.target) || []) r(n);
			}
		});
	}
}({ box: "border-box" });
function h0(e, t, n) {
	var r = m0.observe(e, () => n(e[t]));
	rl(() => (Z(() => n(e[t])), r));
}
function g0(e, t) {
	return e === t || e?.[ce] === t;
}
function _0(e = pn(), t, n, r) {
	var i = j.r, a = q;
	return rl(() => {
		var o, s;
		return il(() => {
			o = s, s = r?.() || [], Z(() => {
				g0(n(...s), e) || (t(e, ...s), o && g0(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && g0(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
function ev(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), p;
	let r = Z(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
var tv = [];
function nv(e, t) {
	return { subscribe: rv(e, t).subscribe };
}
function rv(e, t = p) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (ft(e, t) && (e = t, n)) {
			let t = !tv.length;
			for (let t of r) t[1](), tv.push(t, e);
			if (t) {
				for (let e = 0; e < tv.length; e += 2) tv[e][0](tv[e + 1]);
				tv.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	return {
		set: i,
		update: a,
		subscribe: function(o, s = p) {
			let c = [o, s];
			return r.add(c), r.size === 1 && (n = t(i, a) || p), o(e), () => {
				if (r.delete(c), r.size === 0 && n) {
					let e = n;
					n = null, e();
				}
			};
		}
	};
}
function iv(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return nv(n, (e, n) => {
		let o = !1, s = [], c = 0, l = p, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : p;
		}, d = i.map((e, t) => ev(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			m(d), l(), o = !1;
		};
	});
}
function av(e) {
	let t;
	return ev(e, (e) => t = e)(), t;
}
var ov = !1, sv = Symbol("unmounted");
function cv(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ fa(void 0),
		unsubscribe: p
	};
	if (r.store !== e && !(sv in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = p;
		else {
			var i = !0;
			r.unsubscribe = ev(e, (e) => {
				i ? r.source.v = e : ma(r.source, e);
			}), i = !1;
		}
	}
	return e && sv in n ? av(e) : X(r.source);
}
function lv() {
	let e = {};
	return [e, function() {
		hc(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, sv, {
				enumerable: !1,
				value: !0
			});
		});
	}];
}
var uv = {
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
function dv(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, uv);
}
var fv = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (f(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			f(i) && (i = i());
			let o = a(i, t);
			if (o && o.set) return o.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (f(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = a(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === ce || t === ue) return !1;
		for (let n of e.props) if (f(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (f(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function pv(...e) {
	return new Proxy({ props: e }, fv);
}
function mv(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ _n(r), X(l)) : (c && (c = !1, s = o ? Z(r) : r), s);
	let d;
	if (i) {
		var f = ce in e || ue in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = ov;
		try {
			return ov = !1, [e(), ov];
		} finally {
			ov = t;
		}
	}(() => e[t]) : p = e[t], p === void 0 && r !== void 0 && (p = u(), d && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}({ key: t }), d(p)));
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
	var _ = (n & 1 ? _n : tr)(h);
	i && X(_);
	var v = q;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? X(_) : i ? ao(e) : e;
			return ma(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : X(_);
	});
}
function hv(e) {
	j === null && mt({ name: "onMount" }), gc(() => {
		let t = Z(e);
		if (typeof t == "function") return t;
	});
}
function gv(e) {
	j === null && mt({ name: "onDestroy" }), hv(() => () => Z(e));
}
export { cm as $, f_ as A, ha as At, eg as B, cn as Bt, h1 as C, pa as Ct, t1 as D, ua as Dt, n1 as E, ma as Et, e_ as F, un as Ft, ph as G, l as Gt, hh as H, st as Ht, _g as I, sn as It, th as J, s as Jt, ih as K, h as Kt, gg as L, ln as Lt, u_ as M, ui as Mt, l_ as N, tr as Nt, h_ as O, da as Ot, s_ as P, er as Pt, eh as Q, fg as R, fn as Rt, t0 as S, ao as St, r1 as T, la as Tt, uh as U, i as Ut, _h as V, r as Vt, lh as W, e as Wt, _m as X, hm as Y, t as Yt, rh as Z, o1 as _, _o as _t, pv as a, X as at, m1 as b, ts as bt, iv as c, sd as ct, rv as d, tl as dt, sm as et, _0 as f, nl as ft, s0 as g, lo as gt, l0 as h, el as ht, dv as i, sp as it, d_ as j, to as jt, p_ as k, ro as kt, av as l, lu as lt, u0 as m, gc as mt, hv as n, am as nt, lv as o, np as ot, h0 as p, al as pt, nh as q, p as qt, mv as r, rm as rt, cv as s, Z as st, gv as t, om as tt, nv as u, ru as ut, s1 as v, es as vt, g1 as w, ca as wt, e0 as x, ns as xt, r0 as y, po as yt, ag as z, dn as zt };
