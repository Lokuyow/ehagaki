var me = Array.isArray, ot = Array.prototype.indexOf, mt = Array.prototype.includes, on = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = Object.prototype.hasOwnProperty;
function f(e) {
	return typeof e == "function";
}
var p = () => {};
function m(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
var h = 1 << 24, g = 2048, _ = 4096, v = 8192, y = 16384, b = 32768, x = 1 << 25, S = 65536, C = 1 << 19, ee = 1 << 28, te = 1 << 20, ne = 1 << 21, re = 1 << 22, ie = 1 << 23, ae = 1 << 26, oe = Symbol("$state"), se = Symbol("component"), ce = Symbol("legacy props"), le = Symbol("attributes"), ue = Symbol("class"), de = Symbol("style"), fe = Symbol("text"), pe = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), he = {}, w = Symbol("uninitialized"), ge = "http://www.w3.org/2000/svg", _e = "http://www.w3.org/1998/Math/MathML", et = "@attach";
function tt(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
var T = !1;
function E(e) {
	T = e;
}
var nt = !1;
function rt(e) {
	nt = e;
}
var D;
function O(e) {
	if (e === null) throw tt(), he;
	return D = e;
}
function it() {
	return O(/* @__PURE__ */ L(D));
}
function at(e) {
	if (T) {
		if (/* @__PURE__ */ L(D) !== null) throw tt(), he;
		D = e;
	}
}
function t(e = 1) {
	if (T) {
		for (var t = e, n = D; t--;) n = /* @__PURE__ */ L(n);
		D = n;
	}
}
function st(e = !0) {
	for (var t = 0, n = D;;) {
		if (R(n) === 8) {
			var r = us(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ L(n);
		e && ls(n), n = i;
	}
}
function ct(e) {
	if (!e || R(e) !== 8) throw tt(), he;
	return us(e) ?? "";
}
function lt(e) {
	return e === this.v;
}
function ut(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function dt(e) {
	return !ut(e, this.v);
}
function ft(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function pt(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function n(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
var ht = [];
function gt() {
	var e = ht;
	ht = [], m(e);
}
function _t(e) {
	if (ht.length === 0 && !hr) {
		var t = ht;
		queueMicrotask(() => {
			t === ht && gt();
		});
	}
	ht.push(e);
}
function en() {
	for (; ht.length > 0;) gt();
}
var tn = ~(g | _);
function k(e, t) {
	e.f = e.f & tn | t;
}
function nn(e) {
	e.f & 512 || e.edges === null ? k(e, 0) : k(e, _);
}
function rn(e, t) {
	return e === null && ft({ name: t }), e.c ??= new Map(function(e) {
		let t = e.p;
		for (; t !== null && t.c === null;) t = t.p;
		return t?.c ?? null;
	}(e) || void 0);
}
var A = null;
function an(e) {
	A = e;
}
function r(e) {
	return rn(A, "getContext").get(e);
}
function sn(e, t) {
	return rn(A, "setContext").set(e, t), t;
}
function cn(e) {
	return rn(A, "hasContext").has(e);
}
function ln() {
	return rn(A, "getAllContexts");
}
function un(e, t = !1, n) {
	A = {
		p: A,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: q,
		l: null
	};
}
function dn(e) {
	var t = A, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) dc(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, A = t.p, fn(e);
}
function fn(e = {}) {
	return i(e, se, { value: !0 }), e;
}
function pn() {
	return !0;
}
var j = null;
function mn(e, t, n, r) {
	r(t.map(pn() ? gn : er));
}
function hn(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function gn(e) {
	var t = 2 | g;
	return q !== null && (q.f |= C), {
		ctx: A,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: lt,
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
function _n(e) {
	let t = /* @__PURE__ */ gn(e);
	return cu(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function er(e) {
	let t = /* @__PURE__ */ gn(e);
	return t.equals = dt, t;
}
function tr(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) W(t[n]);
	}
}
function nr(e) {
	var t = q, n = e.parent;
	if (!G && n !== null && e.v !== w && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), nn(e), e.v;
	ou(n);
	try {
		return tr(e), gd(e);
	} finally {
		ou(t);
	}
}
function rr(e) {
	if (pd(e)) {
		var t = F?.records, n = t?.get(e), r = n === void 0 ? null : dd(e);
		if (n !== void 0 && cd(n.deps, n.dv, r)) {
			if (fd(r)) return;
			t.delete(e), rf(e, n);
		} else nr(e);
	}
}
function ir(e) {
	return e;
}
function ar(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && uf(t);
}
var or = null, sr = null, M = null, cr = null, N = null;
function lr(e) {
	N = e;
}
function ur(e) {
	var t = N = {
		reverted_values: new Map(N?.reverted_values),
		derived_cache: null,
		parent: N
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function dr(e, t) {
	for (var n = N; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === fr(e)) continue;
			r.set(t, {
				v: t.v,
				wv: od(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var P = null;
function fr(e) {
	return (P?.get(e) ?? e).v;
}
var pr = null, F = null, mr = null, hr = !1, gr = null, _r = null, ei = 0, ti = 0;
function ni() {
	return ++ti;
}
var ri = 1, ii = null, ai = 0, oi = [], si = [], ci = class e {
	id = ri++;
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
		sr === null ? or = sr = this : (sr.next = this, this.prev = sr), sr = this;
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
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, _), this.revalidate_branch(t));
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
		if (M = cr = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (N?.derived_cache?.clear(), this.started = !0, ii = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = gr = [], r = [], i = _r = [];
		for (ai + 1; this.#o.length > 0;) {
			ei++ > 1e3 && (this.#C(), di());
			var a = ++ai, o = this.#d(a);
			oi.push(o), si.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) k(e, 0);
					for (let e of i) k(e, 0);
				}
				this.#o = [];
				for (let e of o) ia(e, 0);
				throw t || this.discard(), e;
			} finally {
				oi.pop(), si.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (M = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, _);
		}
		if (_r = gr = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, hn).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
		var p = fi, m = pi;
		try {
			fi = !0, _i(n, _i(r));
		} finally {
			fi = p, pi = m;
		}
		this.#i?.resolve();
		var h = M;
		if (this.#n?.size || this.#o.length !== 0 && h === null || this.#C(), h !== null && N !== null) for (let [e, t] of N.reverted_values) h.previous.get(e)?.wv !== t.wv && N.reverted_values.delete(e);
		return h;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : pd(i) && uf(i);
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
			var n = e[t], r = n.f & (g | _);
			r !== 0 && (this.#v(n, n.dv === null ? _ : r), k(n, 0));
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
			e: (e.f & ie) !== 0,
			assigned: (e.f & ae) !== 0
		}), a !== void 0 && this.previous.set(e, a)), G ? dr(e) : a !== void 0 && (N?.reverted_values.set(e, a), N?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : od(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & re) !== 0
		};
		this.current.set(e, s), fi && (pi ??= /* @__PURE__ */ new Set()).add(e), P?.set(e, s), n && id(), pr?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			id(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | ie : e.f & ~ie, e.f & 2 && (e.f |= ae, nn(e));
		}(e, s), n || (ti++, this.mark(e, g, i));
	}
	deactivate() {
		M = cr = F = null;
	}
	flush() {
		var e = ur(this.previous);
		try {
			this.#f();
		} finally {
			ei = 0, _r = gr = mr = null, N = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, hi?.size ? hi : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, hi?.size ? hi : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (Z(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = ur();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					N = t.parent;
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
		if (M === null) {
			let t = M = new e();
			cr === null && !hr && _t(() => {
				t.started || t.flush();
			});
		}
		return M;
	}
	activate() {
		M = this, F = this, ii !== this.id && (ii = null);
	}
	with_view(e) {
		return F === this ? e() : ra(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = pn(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== q) {
				var l = (c & g) === 0;
				if (pc && c & 131072) {
					if (!this.is_fork) {
						l && k(s, t);
						var u = s;
						ea.size === 0 && _t(ta), ea.set(u, this);
					}
				} else if (c & 2) {
					l && k(s, t);
					var d = s;
					pr?.delete(d), d.mv !== ti && (d.mv = ti, this.mark(d, _, n));
				} else if (l) {
					var f = s;
					c & 16 && mi !== null && (k(f, t), mi.add(f)), n === null ? this.schedule(f, t) : (k(f, t), n.push(f));
				}
			}
		}
	}
	schedule(e, t) {
		mr = e, cr === this || !this.started && !this.is_fork && e === K || !this.started && !this.is_fork && this.prev === null && this.next === null && F === null ? this.#x(e, t) : (e.f & 2097152 || (t = _), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || k(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && rf(n, r), of(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? or = t : e.next = t, t === null ? sr = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function li(e) {
	return ui(e);
}
function ui(e) {
	var t = hr, n = F === M ? null : F;
	hr = !0;
	try {
		var r;
		for (e && (ui(), r = e());;) {
			if (en(), M === null) return r;
			M.flush();
		}
	} finally {
		hr = t, F = n;
	}
}
function di() {
	try {
		pt();
	} catch (e) {
		oc(e, mr);
	}
}
var fi = !1, pi = null, mi = null, hi = null;
function gi(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function _i(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !M?.is_skipped(i) && !gi(i) && pd(i)) {
			mi = /* @__PURE__ */ new Set();
			var a = du;
			if (uf(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && sl(i), mi?.size > 0) {
				var o = N;
				t !== null && ur(t);
				var s = hi;
				hi = new Map(t);
				try {
					for (let e of mi) {
						if (e.f & 24576 || M?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) mi.has(n) && (mi.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || M?.is_skipped(n) || uf(n);
						}
					}
				} finally {
					hi = s, mi?.clear(), N = o;
				}
			}
			if (du !== a && M !== null && pi !== null) for (let e of pi) {
				var c = M.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		pi?.clear();
	}
	return mi = null, t;
}
var ea = /* @__PURE__ */ new Map();
function ta() {
	li(() => {
		let e = ea;
		ea = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = na.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || k(t, _), pd(t) === !1) || to(e);
		}
	});
}
var na = /* @__PURE__ */ new WeakMap();
function ra(e) {
	var t = F;
	F = null;
	try {
		return e();
	} finally {
		F = t;
	}
}
function ia(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		k(e, 0);
		for (var n = e.first; n !== null;) ia(n, t), n = n.next;
	}
}
var aa = /* @__PURE__ */ new Set(), oa = 0;
function sa() {
	oa++;
}
function ca() {
	--oa === 0 && aa.size > 0 && ra(_a);
}
function la(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: lt,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ua(e, t) {
	let n = la(e, t);
	return cu(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function da(e, t = !1, n = !0) {
	let r = la(e);
	return t || (r.equals = dt), r;
}
function fa(e) {
	if (K !== null) {
		var t = K.f;
		(t & 131072 || !iu && t & 4194322) && pn() && (su === null || !su.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function pa(e, t, n = !1) {
	return fa(e), ma(e, t, n);
}
function ma(e, t, n = !1) {
	return ga(e, n ? io(t) : t, _r);
}
function ha(e, t) {
	return fa(e), ga(e, t, _r);
}
function ga(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = P?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = ci.ensure();
		(e.f & 67110914) == 2050 && nr(e), a.capture(e, t, r, !1, n), pn() && q !== null && !(q.f & 6240) && function(e) {
			ru !== null && (uu ??= []).push(e);
		}(e);
	} else G && dr(e);
	return t;
}
function _a() {
	for (let e of aa) {
		e.f & 6144 || k(e, _);
		let t;
		try {
			t = pd(e);
		} catch {
			t = !0;
		}
		t && uf(e);
	}
	aa.clear();
}
function eo(e, t = 1) {
	var n = X(e), r = t === 1 ? n++ : n--;
	return ha(e, n), r;
}
function to(e) {
	ha(e, e.v + 1);
}
function no(e) {
	ma(e, e.v + 1);
}
function ro(e) {
	return ((G && e.wv <= eu ? N?.reverted_values.get(e) : void 0) ?? P?.get(e) ?? e).v;
}
function io(e) {
	if (typeof e != "object" || !e || oe in e || se in e) return e;
	let t = l(e);
	if (t !== s && t !== c) return e;
	var n = /* @__PURE__ */ new Map(), r = me(e), i = /* @__PURE__ */ ua(0), o = null, f = gu, p = (e) => {
		if (gu === f) return e();
		var t = K, n = gu;
		au(null), _u(f);
		var r = e();
		return au(t), _u(n), r;
	};
	r && n.set("length", /* @__PURE__ */ ua(e.length, o));
	var m = (e, t) => p(() => {
		var e = t?.writable ? t.value : w, n = /* @__PURE__ */ ua(e, o);
		try {
			n.v = io(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), fa(i);
			var a = n.get(t);
			return a === void 0 ? p(() => {
				var e = /* @__PURE__ */ ua(r.value, o);
				return n.set(t, e), e;
			}) : ma(a, r.value, !0), !0;
		},
		deleteProperty(e, t) {
			fa(i);
			var r = n.get(t);
			if (r === void 0) {
				var o = a(e, t);
				if (o === void 0) return !0;
				r = m(t, o), n.set(t, r);
			} else if (fr(r) === w) return G && dr(r, i), !0;
			return ma(r, w), no(i), !0;
		},
		get(r, i, s) {
			if (i === oe) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? a(r, i) : void 0;
				(!l || u?.writable || !u && K !== null) && (c = p(() => /* @__PURE__ */ ua(u ? io(r[i]) : w, o)), n.set(i, c));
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
			if (i === void 0 && r === void 0 && K !== null && (i = m(t, r), n.set(t, i)), i !== void 0) {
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
			if (r === oe) return !0;
			var i = n.get(r), s = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (q !== null || K !== null) && (!s || a(e, r)?.writable) ? (i === void 0 && (i = p(() => /* @__PURE__ */ ua(s ? io(e[r]) : w, o)), n.set(r, i)), X(i) !== w || r in t) : s;
		},
		set(e, o, c, l) {
			fa(i);
			var d = n.get(o), f = a(e, o), h = d === void 0 ? f !== void 0 : fr(d) !== w;
			if (!h && f === void 0 && o in e && (!(a(t, o) ?? a(s, o))?.writable || !u(e))) return !0;
			if (r && o === "length") for (var g = c; g < fr(d); g += 1) {
				var _ = n.get(g + "");
				_ === void 0 && g in e && (_ = m(g + "", a(e, g)), n.set(g + "", _)), _ !== void 0 && ma(_, w);
			}
			if (d === void 0) (!h || f?.writable) && (d = m(o, f), ma(d, io(c)), n.set(o, d));
			else {
				var v = p(() => io(c));
				ma(d, v);
			}
			if (f?.set && f.set.call(l, c), !h) {
				if (r && typeof o == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(o)) {
					var y = n.get("length"), b = Number(o);
					b >= fr(y) && ma(y, b + 1);
				}
				no(i);
			}
			return !0;
		},
		ownKeys(e) {
			X(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || ro(t) !== w;
			});
			for (var [r, a] of n) ro(a) !== w && !d.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function ao(e) {
	try {
		if (typeof e == "object" && e && oe in e) return e[oe];
	} catch {}
	return e;
}
function oo(e, t) {
	return Object.is(ao(e), ao(t));
}
var so, co = n, lo = n;
function uo() {
	if (so === void 0) {
		so = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		co = a(t, "firstChild").get, lo = a(t, "nextSibling").get, u(e) && (e[ue] = void 0, e[le] = null, e[de] = void 0, e.__e = void 0), u(n) && (n[fe] = void 0);
	}
}
function fo() {
	return document.createTextNode("");
}
function po() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function I(e) {
	return co.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function L(e) {
	return lo.call(e);
}
function mo(e, t) {
	if (!T) return /* @__PURE__ */ I(e);
	var n = /* @__PURE__ */ I(D);
	if (n === null) n = z(D, fo());
	else if (t && R(n) !== 3) {
		var r = fo();
		return B(n, r), O(r), r;
	}
	return t && as(n), O(n), n;
}
function ho(e, t = !1) {
	if (!T) {
		var n = /* @__PURE__ */ I(e);
		return n instanceof Comment && us(n) === "" ? /* @__PURE__ */ L(n) : n;
	}
	if (t) {
		if (R(D) !== 3) {
			var r = fo();
			return D && B(D, r), O(r), r;
		}
		as(D);
	}
	return D;
}
function go(e, t = !1) {
	if (!T) return /* @__PURE__ */ I(e);
	var n = mo(e, t);
	return at(e), n;
}
function _o(e, t = 1, n = !1) {
	let r = T ? D : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ L(r);
	if (!T) return r;
	if (n) {
		if (R(r) !== 3) {
			var a = fo();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : B(r, a), O(a), a;
		}
		as(r);
	}
	return O(r), r;
}
function es() {
	return hi !== null && (q.f & b) !== 0;
}
function ts(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function ns() {
	return document.createDocumentFragment();
}
function rs(e = "") {
	return document.createComment(e);
}
function is(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function as(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && R(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function R(e) {
	if (e != null) return e.nodeType;
}
function os(e) {
	return e.nodeName;
}
function ss(e) {
	return e.lastChild;
}
function cs(e) {
	return e.parentNode;
}
function z(e, t) {
	return e.appendChild(t);
}
function B(e, t) {
	e.before(t);
}
function ls(e) {
	e.remove();
}
function us(e) {
	return e.nodeValue;
}
function ds(e, t) {
	e.value = t ?? "";
}
function fs(e, t) {
	e.checked = t;
}
function ps(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function ms(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function hs(e, t) {
	return e.getAttribute(t);
}
function V(e, t) {
	e.removeAttribute(t);
}
function gs(e, t) {
	return e.hasAttribute(t);
}
function _s(e, t) {
	e.innerHTML = t;
}
function ec(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function tc(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function nc(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function rc(e, t) {
	e.style.removeProperty(t);
}
function ic(e, t, n) {
	e.classList.toggle(t, n);
}
function ac(e) {
	var t = q;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	oc(e, t);
}
function oc(e, t) {
	if (e === he) throw e;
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
function sc(e) {
	q === null && (K === null && function(e) {
		throw Error("https://svelte.dev/e/effect_orphan");
	}({ rune: e }), function(e) {
		throw Error("https://svelte.dev/e/effect_in_unowned_derived");
	}()), G && function(e) {
		throw Error("https://svelte.dev/e/effect_in_teardown");
	}({ rune: e });
}
function H(e, t) {
	var n = q;
	n !== null && n.f & 8192 && (e |= v);
	var r = {
		ctx: A,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | g | 512,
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
		r: j
	}, i = r;
	if (e & 4) gr === null ? ci.ensure().schedule(r, g) : gr.push(r);
	else if (t !== null) {
		try {
			uf(r);
		} catch (e) {
			throw W(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= S));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), K !== null && K.f & 2 && !(e & 64))) {
		var a = K;
		(a.effects ??= []).push(i);
	}
	return r;
}
function cc() {
	return K !== null && !iu;
}
function lc(e) {
	let t = H(0, null);
	return k(t, 0), t.teardown = e, t;
}
function uc(e) {
	sc("$effect");
	var t = q.f;
	if (!K && t & 32 && A !== null && !A.i) {
		var n = A;
		(n.e ??= []).push(e);
	} else return dc(e);
}
function dc(e) {
	return H(4, e);
}
function fc(e) {
	return sc("$effect.pre"), H(0, e);
}
var pc = !1;
function mc(e) {
	ci.ensure();
	let t = H(64 | C, e);
	return () => {
		W(t);
	};
}
function hc(e) {
	return H(4, e);
}
function gc(e, t = 0) {
	return H(t, e);
}
function _c(e, t = [], n = [], r = []) {
	mn(r, t, n, (t) => {
		H(0, () => {
			e(...t.map(X));
		});
	});
}
function el(e, t = 0) {
	return H(16 | t, e);
}
function tl(e, t = 0) {
	return H(h | t, e);
}
function U(e) {
	return H(32 | C, e);
}
function nl(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = G, r = eu, i = N, a = K;
		tu(!0), au(null);
		try {
			t.call(null);
		} catch (t) {
			oc(t, e.parent);
		} finally {
			tu(n, r), lr(i), au(a);
		}
	}
}
function rl(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && sl(r), al(r)) : W(r, t), r = i;
	}
}
function il(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (sl(t), al(t)) : t.f & 32 || W(t), t = n;
	}
}
function al(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = si.length - 1; t >= 0; t--) e.wv >= si[t] && oi[t].push(e);
	}(e);
}
function W(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (ol(e.nodes.start, e.nodes.end), n = !0), e.f |= x, rl(e, t && !n), lf(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	nl(e), e.f ^= x, e.f |= y;
	var i = e.parent;
	i !== null && i.first !== null && sl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ol(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ L(e);
		ls(e), e = n;
	}
}
function sl(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function cl(e, t, n = !0) {
	var r = [];
	e.f |= 256, ll(e, r, !0);
	var i = () => {
		n && W(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = N, s = () => {
			if (!--a) {
				var e = N;
				try {
					o && (o.derived_cache?.clear(), lr(o)), i();
				} finally {
					o && lr(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function ll(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= v;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ll(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function ul(e) {
	if (e.f & 8448) {
		var t = (e.f & ee) === 0;
		t && (e.f &= -257), dl(e, !0, t);
	}
}
function dl(e, t, n) {
	e.f &= ~v, e.f & 6144 && ci.ensure().schedule(e, _);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || dl(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function fl(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ L(n);
		z(t, n), n = i;
	}
}
var pl = null;
function ml(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, _t(() => {
			document.activeElement === t && e.focus();
		});
	}
}
var hl = !1;
function gl(e) {
	var t = K, n = q;
	au(null), ou(null);
	try {
		return e();
	} finally {
		au(t), ou(n);
	}
}
function _l(e, t) {
	return typeof t == "object" && t ? e.some((e) => e === t || ao(e) === t) : e.includes(t);
}
var G = !1, eu = 0;
function tu(e, t = du) {
	G = e, eu = t;
}
var nu = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, K = null, ru = null, iu = !1;
function au(e) {
	K = e;
}
var q = null;
function ou(e) {
	q = e;
}
var su = null;
function cu(e) {
	K !== null && (K.f & 2097152 || K.f & 2) && (su ??= /* @__PURE__ */ new Set()).add(e);
}
var J = null, lu = null, uu = null, du = 1, fu = [], Y = 1, pu = 1;
function mu() {
	return pu - Y - (J === null ? 0 : J.length);
}
var hu = 0, gu = 0;
function _u(e) {
	gu = e;
}
var ed = 0, td = null, nd = 0, rd = 0;
function id() {
	(ed !== 0 || P !== null) && (td?.clear(), rd++, nd = ni());
}
function ad() {
	ed = 0, td = null;
}
function od(e = !1) {
	return e || id(), ++du;
}
function sd(e) {
	return P === null ? (e.f & 2 && rr(e), e.wv) : e.f & 2 ? ir(e).wv : (P.get(e) ?? e).wv;
}
function cd(e, t, n = null) {
	if (e !== null) {
		ed !== 0 && P !== null && (ed += t.length) > 1e5 && (td ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = sd(e[r]);
			if (fd(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ld(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (fd(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (P === null ? rr(a) : o = ir(a), fd(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ld(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (sd(a) > t) return !0;
	}
	return !1;
}
function ud(e) {
	return !!(e.f & 4194320) && F?.get_record(e) || e;
}
function dd(e) {
	var t = e.f & 2 ? e.parent : e;
	return fd(t) ? null : t;
}
function fd(e) {
	return e !== null && !!(e.f & 16384);
}
function pd(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = dd(e);
	if (t & 67108864) {
		if (ld(e.deps, e.wv, n)) return !0;
	} else {
		var r = ud(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (ed !== 0 && (t & 514) == 2 && P === null) {
			var o = e, s = nd;
			if (o.mv === s) return !1;
			if (!cd(i, a, n)) return !0;
			s === nd && !fd(n) && (o.mv = s);
		} else if (!cd(i, a, n)) return !0;
	}
	return fd(n) || t & 512 && k(e, 0), !1;
}
function md(e, t, n, r = g) {
	var i = e.reactions;
	if (i !== null && !(su !== null && su.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, md(s, t, n, _);
		} else t === o && ci.ensure().schedule(t, r);
	}
}
var hd = null;
function gd(e) {
	var t = J, n = Y, r = lu, i = uu, a = K, o = ru, s = su, c = A, l = iu, u = gu, d = e.f, f = e.deps;
	Y = pu, uu = lu = J = null, K = d & 96 ? null : e, su = null, ru = e, an(e.ctx), iu = !1, gu = ++hu;
	var p = hd;
	hd = null;
	try {
		e.f |= ne;
		var m = (0, e.fn)();
		if (e.f |= b, ef(e, d, m, !1), uu !== null && pn() && !iu && pu > Y && !(e.f & 6146)) for (var h = ni(), g = 0; g < uu.length; g++) md(uu[g], e, h);
		return uu !== null && a !== null && a === o && a !== e && (i === null ? i = uu : i.push(...uu)), m;
	} catch (t) {
		var _ = t;
		try {
			_ = ac(t);
		} finally {
			ef(e, d, _, _ === t);
		}
		return _;
	} finally {
		hd?.signal, J !== null && _d(J, J.length), f !== null && _d(f, mu()), e.f ^= ne, pu = Y, Y = n, J = t, lu = r, uu = i, K = a, ru = o, su = s, an(c), iu = l, gu = u, hd = p;
	}
}
function _d(e, t) {
	if (Y === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = fu.pop();
}
function ef(e, t, n, r) {
	var i = e.deps, a = pu - Y, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && G) (function(e, t, n, r, i) {
			for (var a = 0, o = mu(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : J[s - o];
				a = Math.max(a, mf(c));
			}
			nu = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & ae) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && P === null && or !== null && or.next !== null && nf(e, t), J === null && P === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && tf(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : F !== null && F === M, o = e.deps, s = o, c = mu();
			(J !== null || c !== o?.length) && (s = c === 0 ? J : o.slice(0, c).concat(J ?? []));
			var l = (!a && P === null ? e.dv : lu) ?? [];
			if (P === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (P.get(d) ?? d).wv;
			}
			if (P !== null && t & 2) {
				var f = e, p = P.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || nf(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || af(e), h = cc() && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (J !== null) {
					e.edges = g = g.slice();
					for (d of J) mt.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) cf(e, g[u]);
				if (h && J !== null) for (d of J) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = or; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || cf(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = F;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: hd
				} : {
					deps: s,
					dv: l,
					ac: hd
				});
			} else e.deps = s, e.dv = l, t & 2 && (tf(e, r, i), F?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function tf(e, t, n) {
	var r = e.f & ~ae;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = od(!0), r = n ? r | ie : r & ~ie), e.f = r, nn(e);
}
function nf(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = or; i !== null; i = i.next) i !== F && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & ie) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function rf(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | ie : n.f & ~ie) & ~ae, nn(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function af(e) {
	for (var t = or; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function of(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || af(e))) {
		for (var r of t) n !== null && mt.call(n, r) || cf(e, r);
		e.edges = n;
	}
}
function sf(e, t) {
	var n = e.reactions ??= [];
	mt.call(n, t) || n.push(t);
}
function cf(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = ot.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (J === null || !mt.call(J, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, pr?.delete(a)), a.v !== w && nn(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = p), lf(t), rl(t));
		}(a), lf(a);
	}
}
function lf(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) cf(e, t[n]);
}
function uf(e) {
	var t = e.f;
	if (!(t & 16384)) {
		k(e, 0);
		var n = q;
		q = e;
		try {
			if (t & 16777232 ? il(e) : rl(e), nl(e), e.f & 16384) return;
			var r = gd(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = du);
		} finally {
			q = n;
		}
	}
}
async function df() {
	await Promise.resolve(), li();
}
function X(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	pl?.add(e);
	var i = null, a = !1;
	if (K !== null && !iu && !(q !== null && q.f & 16384) && (su === null || !su.has(e))) {
		r = n && !(e.f & 512) && !!(K.f & 512);
		var o = K.deps;
		if (K.f & 2097152) e.rv < Y && (Y !== 1 && fu.push(e.rv), e.rv = pu++, J === null ? (o === null || o[e.rv - Y] !== e) && (J = [e]) : J.push(e)), a = !0;
		else {
			i = K;
			var s = K.edges;
			s !== null && mt.call(s, e) || (K.edges = s === null ? [e] : [...s, e]), sf(e, K);
		}
	}
	if (G) {
		var c = pf(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = ed === 0;
			f && (ed = 1, nd = ni());
			try {
				P === null ? rr(u) : l = ir(u);
			} finally {
				f && ad(), r && (ar(u), ff(u));
			}
		} else P === null ? rr(u) : l = ir(u);
		if (l !== void 0 && a) {
			var p = e.rv - Y, m = lu ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else P !== null && (l = P.get(e));
	if (i !== null && function(e, t, n) {
		var r = ud(e), i = r.deps;
		r.dv === null || i !== null && mt.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function ff(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) sf(t, e), t.f & 2 && !(t.f & 512) && (ar(t), ff(t));
}
function pf(e) {
	var t = e.wv > eu ? void 0 : N?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (N ?? ur()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? P?.get(e), a = i === void 0 ? (e.f & ae) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & ie) !== 0,
		assigned: (e.f & ae) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = mf(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (nr(e), r = nu, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function mf(e) {
	return (pf(e) ?? P?.get(e) ?? e).wv;
}
function Z(e) {
	var t = iu;
	try {
		return iu = !0, e();
	} finally {
		iu = t;
	}
}
function hf(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			hf(e[n], t);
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
function gf() {
	return Symbol(et);
}
function _f(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var ep = [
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
function tp(e) {
	return ep.includes(e);
}
var np = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), rp = {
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
function ip(e) {
	return e = e.toLowerCase(), rp[e] ?? e;
}
[...np];
var ap = ["touchstart", "touchmove"];
function op(e) {
	return ap.includes(e);
}
var sp = [
	"textarea",
	"script",
	"style",
	"title"
], cp = Symbol("events"), lp = Symbol("propagation stopped at"), up = /* @__PURE__ */ new Set(), dp = /* @__PURE__ */ new Set();
function fp(e) {
	if (!T) return;
	V(e, "onload"), V(e, "onerror");
	let t = e.__e;
	t !== void 0 && (e.__e = void 0, queueMicrotask(() => {
		e.isConnected && function(e, t) {
			return e.dispatchEvent(t);
		}(e, t);
	}));
}
function pp(e, t, n, r = {}) {
	var i = j != null;
	function a(...e) {
		if (i) return gl(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || rm.call(t, a), r.capture || a[lp] !== t) return gl(() => n?.call(this, a));
	}
	return ec(t, e, a, r), a;
}
function mp(e, t, n, r = {}) {
	var i = pp(t, e, n, r);
	return () => {
		tc(e, t, i, r);
	};
}
function hp(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = pp(e, t, n, a);
	j == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && lc(() => {
		tc(t, e, o, a);
	});
}
function gp(e, t, n) {
	(t[cp] ??= {})[e] = n;
}
function _p(e) {
	for (var t = 0; t < e.length; t++) up.add(e[t]);
	for (var n of dp) n(e);
}
var em = /* @__PURE__ */ new Map(), tm = null, nm = !1;
function rm(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[lp] === t)) {
		n || delete e[lp];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		tm = e, nm || (nm = !0, setTimeout(() => {
			nm = !1, tm = null;
		}));
		var c = 0, l = tm === e && e[cp];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[cp] = t;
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
			var f = K, p = q;
			au(null), ou(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[cp]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[lp] = t);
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
				s = null, e[cp] = t, delete e.currentTarget, au(f), ou(p);
			}
		}
	}
}
var im = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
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
function am(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (T) return Q(D, null), D;
		r === void 0 && (r = function(e) {
			var t, n = ts("template");
			return _s(n, (t = e.replaceAll("<!>", "<!---->"), im?.createHTML(t) ?? t)), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ I(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? Q(/* @__PURE__ */ I(t), ss(t)) : Q(t, t), t;
	};
}
function om(e = "") {
	if (!T) {
		var t = function(e) {
			return document.createTextNode(e);
		}(e + "");
		return Q(t, t), t;
	}
	var n = D;
	return R(n) === 3 ? as(n) : (B(n, n = fo()), O(n)), Q(n, n), n;
}
function sm() {
	if (T) return Q(D, null), D;
	var e = ns(), t = rs(""), n = po();
	return z(e, t), z(e, n), Q(t, n), e;
}
function cm(e, t) {
	if (T) {
		var n = q;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = D), it();
	} else e !== null && B(e, t);
}
function lm() {
	let e;
	if (T && D && R(D) === 8 && (e = us(D))?.startsWith("$")) {
		let t = e.substring(1);
		return it(), t;
	}
	return (globalThis.__svelte ??= {}).uid ??= 1, `c${globalThis.__svelte.uid++}`;
}
function um(e) {
	let t = 0, n = la(0), r;
	return () => {
		cc() && (X(n), gc(() => (t === 0 && (r = Z(() => e(() => to(n)))), t += 1, () => {
			_t(() => {
				--t === 0 && (r?.(), r = void 0, to(n));
			});
		})));
	};
}
var dm = S | C, fm = class {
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
		}, this.parent = q.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = el(() => {
			if (T) {
				let e = ct(this.#t);
				if (it(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, dm), T && (this.#e = D);
	}
	#u() {
		var e = T;
		try {
			this.#a = U(() => this.#r(this.#e));
		} catch (t) {
			e && E(!0), this.error(t);
		}
	}
	#d(e) {
		let t = Z(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		_t(r), t && (this.#s = U(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && cl(this.#s, () => {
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
					oc(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (y | x)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = U(() => {
				this.#r(this.#e);
			}), ci.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = q, n = K, r = A;
		ou(this.#i), au(this.#i), an(this.#i.ctx);
		try {
			return ci.ensure().with_view(e);
		} finally {
			ou(t), au(n), an(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && cl(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (B(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) k(t, g), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
}, pm = !0;
function mm(e) {
	pm = e;
}
function hm(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[fe] ??= us(e)) && (e[fe] = n, e.nodeValue = `${n}`);
}
function gm(e, t) {
	return function(e, t) {
		var n = nt;
		rt(!1);
		try {
			return _m(e, t);
		} finally {
			rt(n);
		}
	}(e, t);
}
function _m(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		ci.ensure();
		let t = H(64 | C, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? cl(t, () => {
				W(t), n(void 0);
			}) : (W(t), n(void 0));
		});
	}(() => {
		var u = n ?? z(t, po());
		new fm(u, { pending: () => {} }, (t) => {
			un({});
			var n = A;
			if (a && (n.c = a), i && (r.$$events = i), T && Q(t, null), pm = o, l = e(t, r) || fn(), pm = !0, T && (q.nodes.end = D, D === null || R(D) !== 8 || us(D) !== "]")) throw tt(), he;
			dn();
		}, s);
		var d = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (!t.has(i)) {
						t.add(i);
						var a = op(i);
						for (let t of [e, document]) {
							var o = em.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), em.set(t, o));
							var s = o.get(i);
							s === void 0 ? (t.addEventListener(i, rm, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(on(up)), dp.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = em.get(t), a = i.get(r);
					--a == 0 ? (t.removeEventListener(r, rm), i.delete(r), i.size === 0 && em.delete(t)) : i.set(r, a);
				}
				dp.delete(n);
			};
		}(t);
		return () => {
			if (d?.(), u !== n) {
				var e = cs(u);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, u);
			}
		};
	});
	return eh.set(l, u), l;
}
var eh = /* @__PURE__ */ new WeakMap();
function th(e, t) {
	let n = eh.get(e);
	return n ? (eh.delete(e), n(t)) : Promise.resolve();
}
var nh = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = j;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) k(e, g), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) ul(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), ls(ss(i.fragment)), B(this.anchor, i.fragment), r = i.effect, r.f &= ~ee, ul(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = ns();
							fl(t, n), t.f |= ee, ul(t), z(n, po()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else W(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), cl(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (W(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = M, r = es();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = ns(), a = po();
				z(i, a);
				var o = U(() => t(a));
				o.f |= ee, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, U(() => t(this.anchor)));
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
function rh(e, t, n = !1) {
	var r;
	T && (r = D, it());
	var i = new nh(e);
	function a(e, t) {
		if (T) {
			var n = ct(r);
			if (e !== parseInt(n.substring(1))) {
				var a = st();
				O(a), i.anchor = a, E(!1), i.ensure(e, t), E(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	el(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? S : 0);
}
var ih = Symbol("NaN");
function ah(e, t, n) {
	T && it();
	var r = new nh(e), i = !pn();
	el(() => {
		var e = t();
		e !== e && (e = ih), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
function oh(e) {
	return typeof e == "object" ? function(e) {
		var t = [], n = /* @__PURE__ */ new Map();
		function r(e) {
			var r = t.length;
			if (t.push(e), !sh.test(e)) {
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
				} else if (me(e)) for (var s = 0; s < e.length; s++) a(e[s]);
				else if (typeof e == "object") for (var c in e) {
					var l = e[c];
					if (l && c) a(c);
					else if (l === !1) for (var u of c.split(sh)) {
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
var sh = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function ch(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || sh.test(e[n - 1])) && (r === e.length || sh.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function lh(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function uh(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function dh(e, t) {
	return t;
}
function fh(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function ph(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? fh(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ee, fl(a, ns()), ul(a), a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null))) : W(t[i], n);
	}
}
function mh(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var hh = /* @__PURE__ */ new WeakMap(), gh = {};
function _h() {
	var e = hh.get(j ?? gh);
	if (e) return e;
	var t = po();
	return hh.set(j ?? gh, t), t;
}
function eg(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = T ? O(/* @__PURE__ */ I(c)) : z(c, po());
	}
	T && it();
	var l = null, u = /* @__PURE__ */ er(() => {
		var e = n();
		return me(e) ? e : e == null ? [] : on(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = X(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = tg(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (ul(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= ee, a && g.nodes?.a?.unfix(), g === c) rg(g, null, n), ul(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), $(e, u, g), $(e, g, v), rg(g, v, n), ul(g), u = g, f = [], p = [], c = tg(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var x = f[0], S = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) rg(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								$(e, x.prev, S.next), $(e, u, x), $(e, S, y), c = y, u = S, --_, f = [], p = [];
							} else l.delete(g), rg(g, c, n), $(e, g.prev, g.next), $(e, g, u === null ? e.effect.first : u.next), $(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = tg(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = tg(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (ph(e, on(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var C = [];
					if (l !== void 0) for (g of l) g.f & 8192 || C.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && C.push(c), c = tg(c.next);
					var te = C.length;
					if (te > 0) {
						var ne = r & 4 && o === 0 ? n : null;
						if (a) {
							for (_ = 0; _ < te; _ += 1) {
								var re = C[_].nodes?.a;
								re?.measure(), re?.capture_size();
							}
							for (_ = 0; _ < te; _ += 1) C[_].nodes?.a?.set_position();
							for (_ = 0; _ < te; _ += 1) C[_].nodes?.a?.set_transform();
						}
						(function(e, t, n) {
							for (var r = [], i = t.length, a, o = 0; o < i; o++) {
								let n = t[o];
								cl(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											ph(e, on(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = cs(c);
									(function(e) {
										e.textContent = "";
									})(l), z(l, c), e.items.clear();
								}
								ph(e, t, !s);
							} else {
								a = {
									pending: new Set(t),
									done: new Set(r)
								};
								for (let e of r) a.pending.delete(e);
								(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
							}
						})(e, C, ne);
					}
				}
				a && _t(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= ee, rg(l, null, o)) : ul(l) : cl(l, () => {
				l = null;
			})), h();
		}
	}
	function m(e) {
		g.pending.delete(e), g.effect.f & 16384 || h();
	}
	function h() {
		for (var e, t = g.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== l) {
				if (!(t.f & 268435456)) break;
				!(e ??= fh(g)).has(t) && !mh(g, t) && W(t);
			}
			t = n;
		}
	}
	var g = {
		effect: el(() => {
			var e = ++f === 1, c = X(u), h = c.length;
			let g = !1;
			T && ct(o) === "[!" != (h === 0) && (o = st(), O(o), E(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = M, y = es() || !1, b = 0; b < h; b += 1) {
				T && R(D) === 8 && us(D) === "]" && (o = D, g = !0, E(!1));
				var x = c[b], S = r(x, b), C = e ? null : s.get(S);
				C ? (C.v && ga(C.v, x), C.i && ga(C.i, b), y && v.unskip_effect(C.e)) : (C = ng(s, e ? o : _h(), x, S, b, i, t, n), e || (C.e.f |= ee), y && v.unskip_new_effect(C.e), s.set(S, C)), _.add(S);
			}
			if (h === 0 && a && !l && (e ? l = U(() => a(o)) : (l = U(() => a(_h())), l.f |= ee, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), T && h > 0 && O(st()), !e || y) {
				if (d.set(v, _), y) {
					if (s.size !== _.size) for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					v.oncommit(p), v.ondiscard(m);
				} else if (p(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var te = s.get(e);
						te !== void 0 && v.unskip_effect(te.e);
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
function tg(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function ng(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? la(n) : /* @__PURE__ */ da(n, !1, !1) : null, l = o & 2 ? la(i) : null;
	return {
		v: c,
		i: l,
		e: U(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function rg(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ L(r);
		if (B(a, r), r === i) return;
		r = o;
	}
}
function $(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function ig(e, t, n = !1, r = !1, i = !1, a = !1, o) {
	var s = e, c = "";
	if (n) {
		var l = e;
		T && (s = O(/* @__PURE__ */ I(l)));
	}
	_c(() => {
		var e = q;
		if (c !== (c = t() ?? "") || T) {
			if (T) {
				us(D);
				for (var a = it(), o = null; a !== null && (R(a) !== 8 || us(a) !== "");) o = a, a = /* @__PURE__ */ L(a);
				if (a === null) throw tt(), he;
				o !== null && Q(D, o), s = O(a);
			} else if (n) e.nodes = null, _s(l, c), c !== "" && Q(/* @__PURE__ */ I(l), ss(l));
			else if (e.nodes !== null && (ol(e.nodes.start, e.nodes.end), e.nodes = null), c !== "") {
				var u = ts(r ? "svg" : i ? "math" : "template", r ? ge : i ? _e : void 0);
				_s(u, c);
				var d = r || i ? u : u.content;
				if (Q(/* @__PURE__ */ I(d), ss(d)), r || i) for (; /* @__PURE__ */ I(d);) B(s, /* @__PURE__ */ I(d));
				else B(s, d);
			}
		}
	});
}
function ag(e, t, ...n) {
	var r = new nh(e);
	el(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, S);
}
function og(e, t, n) {
	var r;
	T && (r = D, it());
	var i = new nh(e);
	el(() => {
		var e = t() ?? null;
		if (T && ct(r) === "[" != (e !== null)) {
			var a = st();
			O(a), i.anchor = a, E(!1), i.ensure(e, e && ((t) => n(t, e))), E(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, S);
}
var sg = {
	tick: (e) => requestAnimationFrame(e),
	now: () => performance.now(),
	tasks: /* @__PURE__ */ new Set()
};
function cg() {
	let e = sg.now();
	sg.tasks.forEach((t) => {
		t.c(e) || (sg.tasks.delete(t), t.f());
	}), sg.tasks.size !== 0 && sg.tick(cg);
}
function lg(e, t) {
	gl(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function ug(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1 ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function dg(e) {
	let t = {}, n = e.split(";");
	for (let e of n) {
		let [n, r] = e.split(":");
		if (!n || r === void 0) break;
		let i = ug(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var fg = (e) => e;
function pg(e, t, n, r) {
	var i = !!(e & 1), a = !!(e & 2), o = i && a, s = !!(e & 4), c = i && pm, l = o ? "both" : i ? "in" : "out", u, d = t.inert, f = t.style.overflow, p, m;
	function h() {
		return gl(() => u ??= n()(t, r?.() ?? {}, { direction: l }));
	}
	var g = {
		is_global: s,
		in() {
			c = !1, t.inert = d, i ? (a || p?.abort(), p = mg(t, h(), m, 1, () => {
				lg(t, "introstart");
			}, () => {
				lg(t, "introend"), p?.abort(), p = u = void 0, t.style.overflow = f;
			})) : (m?.abort(), m?.reset?.());
		},
		out(e) {
			a ? (t.inert = !0, m = mg(t, h(), p, 0, () => {
				lg(t, "outrostart");
			}, () => {
				lg(t, "outroend"), e?.();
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
	c && hc(() => {
		c && Z(() => g.in());
	});
}
function mg(e, t, n, r, i, a) {
	var o = r === 1, s = !1;
	if (f(t)) {
		var c;
		return _t(() => {
			s || (c = mg(e, t({ direction: o ? "in" : "out" }), n, r, i, a));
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
	let { delay: l = 0, duration: u = 0, css: d, tick: m, easing: h = fg } = t ?? {};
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
				var y = t + a * h(p / f), b = dg(d(y, 1 - y));
				c.push(b), l ||= b.overflow === "hidden";
			}
			l && (e.style.overflow = "hidden"), _ = () => {
				var e = g.currentTime;
				return t + a * h(e / s);
			}, m && function(e) {
				let t;
				return sg.tasks.size === 0 && sg.tick(cg), {
					promise: new Promise((n) => {
						sg.tasks.add(t = {
							c: e,
							f: n
						});
					}),
					abort() {
						sg.tasks.delete(t);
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
				var x = dg(d(r, 1 - r));
				g = e.animate([x, x], {
					duration: 0,
					fill: "forwards"
				});
			}
			v();
		}
	}
	return !u && !l ? y() : _t(() => {
		if (!s) {
			var t = [];
			if (o && n === void 0 && (m && m(0, 1), d)) {
				var r = dg(d(0, 1));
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
function hg(e, t, n, r, i, a) {
	let o = T;
	T && it();
	var s = null;
	T && R(D) === 1 && (s = D, it());
	var c = T ? D : e, l = new nh(c, !1);
	el(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? ge : void 0;
		if (e === null) l.ensure(null, null), mm(!0);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = T;
				if (s = T ? s : ts(e, a), Q(s, s), r) {
					var i = null;
					T && function(e) {
						return sp.includes(e);
					}(e) && z(s, i = rs(""));
					var o = T ? /* @__PURE__ */ I(s) : z(s, po());
					T && (o === null ? E(!1) : O(o)), r(s, o), i && ls(i);
				}
				q.nodes.end = s, n || B(t, s);
			}
			T && O(t);
		}), mm(!0), () => {
			e && mm(!1);
		};
	}, S), lc(() => {
		mm(!0);
	}), o && (E(!0), O(c));
}
function gg(e, t) {
	hc(() => {
		e = q?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = ts("style");
			e.id = t.hash, e.textContent = t.code, z(r, e);
		}
	});
}
function _g(e, t, n) {
	hc(() => {
		var r = Z(() => t(e, n?.()) || {});
		if (n && r?.update) {
			var i = !1, a = {};
			gc(() => {
				var e = n();
				(function(e) {
					if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
						if (oe in e) hf(e);
						else if (!Array.isArray(e)) for (let t in e) {
							let n = e[t];
							typeof n == "object" && n && oe in n && hf(n);
						}
					}
				})(e), i && ut(a, e) && (a = e, r.update(e));
			}, te), i = !0;
		}
		if (r?.destroy) return () => r.destroy();
	});
}
function e_(e, t) {
	var n = void 0, r;
	tl(() => {
		n !== (n = t()) && (r &&= (W(r), null), n && (r = U(() => {
			hc(() => n(e));
		})));
	});
}
function t_(e, t, n, r, i, a) {
	var o = e[ue];
	if (T || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = ch(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		T && s === hs(e, "class") || (s == null ? V(e, "class") : t ? e.className = s : is(e, "class", s)), e[ue] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && ic(e, c, l);
	}
	return a;
}
function n_(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? rc(e, i) : nc(e, i, a, r));
	}
}
function r_(e, t, n, r) {
	var i = e[de];
	if (T || i !== t) {
		var a = function(e, t) {
			if (t) {
				var n = "", r, i;
				if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
					e = String(e).trim();
					var a = !1, o = 0, s = [];
					r && s.push(...Object.keys(r).map(uh)), i && s.push(...Object.keys(i).map(uh));
					var c = 0, l = "", u = null;
					let t = e.length;
					for (var d = 0; d <= t; d++) {
						var f = e[d];
						if (a) a === f && (a = !1);
						else if (f === "/" && e[d + 1] === "*") {
							var p = e.indexOf("*/", d + 2);
							if (p === -1) break;
							l += e.slice(c, d), d = p + 1, c = d + 1;
						} else f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" ? o-- : o === 0 && (f === ":" && u === null ? u = uh((l + e.slice(c, d)).trim()) : (f === ";" || d === t) && (u !== null && !s.includes(u) && (l += e.slice(c, d), n += " " + l.trim() + ";"), c = d + 1, l = "", u = null));
					}
				}
				return r && (n += lh(r)), i && (n += lh(i, !0)), (n = n.trim()) === "" ? null : n;
			}
			return e == null ? null : String(e);
		}(t, r);
		T && a === hs(e, "style") || (a == null ? V(e, "style") : function(e, t) {
			e.style.cssText = t;
		}(e, a)), e[de] = t;
	} else r && (Array.isArray(r) ? (n_(e, n?.[0], r[0]), n_(e, n?.[1], r[1], "important")) : n_(e, n, r));
	return r;
}
function i_(e, t) {
	t ? gs(e, "selected") || is(e, "selected", "") : V(e, "selected");
}
function a_(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, o_(e, !n || "__value" in e));
}
function o_(e, t) {
	var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
	if (!r || me(i)) {
		var a = e.selectedIndex, o = t && r ? new Set(e.selectedOptions) : null;
		for (var s of e.options) {
			var c = c_(s);
			i_(s, r ? _l(i, c) : oo(c, n));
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
function s_(e, t, n = !1) {
	if (e.multiple) {
		if (t == null) return;
		if (!me(t)) return console.warn("https://svelte.dev/e/select_multiple_invalid_value"), void 0;
		for (var r of e.options) r.selected = _l(t, c_(r));
	} else {
		for (r of e.options) if (oo(c_(r), t)) {
			e.size > 1 && !r.selected ? e.selectedIndex = r.index : r.selected = !0;
			return;
		}
		n && t === void 0 || (e.selectedIndex = -1);
	}
}
function c_(e) {
	return "__value" in e ? e.__value : e.value;
}
function l_(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
var u_ = Symbol("class"), d_ = Symbol("style"), f_ = Symbol("is custom element"), p_ = Symbol("is html"), m_ = e ? "link" : "LINK", h_ = e ? "input" : "INPUT", g_ = e ? "option" : "OPTION", __ = e ? "select" : "SELECT";
function e1(e) {
	if (T) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, gs(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), i1(e, "value", null), r || (e.value = n);
				}
				if (gs(e, "checked")) {
					var i = e.checked;
					i1(e, "checked", null), e.checked = i;
				}
			}
		};
		e[pe] = n, _t(n), hl || (hl = !0, ec(document, "reset", (e) => {
			if (!(e.target instanceof HTMLFormElement)) return;
			let t = e.target;
			Promise.resolve().then(function n() {
				if (e.eventPhase !== Event.NONE) setTimeout(n);
				else if (!e.defaultPrevented) {
					var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
					for (let e of r) e[pe]?.();
				}
			});
		}, { capture: !0 }));
	}
}
function t1(e, t, n) {
	var r = s1(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function n1(e, t) {
	var n = s1(e);
	n.value === (n.value = t ?? void 0) || j == null && typeof t == "string" && e.value === t || ds(e, t);
}
function r1(e, t) {
	var n = typeof t == "string" || !!t, r = s1(e);
	if (r.multiple !== n) {
		var i = !T && r.multiple === void 0;
		if (r.multiple = n, e.multiple !== n) {
			var a = i && !n ? e.selectedOptions : null, o = a && a.length > 1 ? a[a.length - 1] : null;
			e.multiple = n, o && !o.selected && (o.defaultSelected = !1, o.defaultSelected = !0);
		}
	}
}
function i1(e, t, n, r) {
	var i = s1(e);
	if (!(T && (i[t] = hs(e, t), t === "src" || t === "srcset" || t === "href" && os(e) === m_))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? V(e, t) : typeof n != "string" && l1(e).has(t) ? e[t] = n : (!T || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && is(e, t, n));
	}
}
function a1(e, t, n, r, i = !1, a = !1) {
	T && i && os(e) === h_ && ("defaultValue" in n || "defaultChecked" in n || e1(e));
	var o = s1(e), s = o[f_], c = !o[p_];
	let l = T && s;
	l && E(!1);
	var u = t || {}, d = os(e) === g_, f = os(e) === __;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = oh(n.class) : (r || n[u_]) && (n.class = null), n[d_] && (n.style ??= null);
		var m = l1(e);
		if (j == null && os(e) === h_ && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, i1(e, "type", h, a));
		}
		var g;
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (f && j == null && i.toLowerCase() === "multiple") g = l;
			else if (i === "class") t_(e, j == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[u_], n[u_]), u[i] = l, u[u_] = n[u_];
			else if (i === "style") r_(e, l, t?.[d_], n[d_]), u[i] = l, u[d_] = n[d_];
			else {
				var _ = u[i];
				if (l !== _ || l === void 0 && gs(e, i)) {
					u[i] = l;
					var v = i[0] + i[1];
					if (v !== "$$" && !(v !== "on" && i.length > 2 && v.toLowerCase() === "on")) {
						if (v === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var y = j == null && tp(r);
							if (_f(r) && (r = r.slice(0, -7), t.capture = !0), !y && _) {
								if (l != null) continue;
								tc(e, r, u[n], t), u[n] = null;
							}
							y ? (gp(r, e, l), _p([r])) : l != null && (u[n] = pp(r, e, function(...e) {
								u[i].apply(this, e);
							}, t));
						} else if (i === "style") i1(e, i, l);
						else if (i === "autofocus") j == null ? ml(e, !!l) : l ? is(e, i, l) : V(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (_ == null || j != null || typeof l != "string" || e.value !== l) && ds(e, l);
						else if (i === "selected" && d) i_(e, l);
						else {
							var b = i;
							c || (b = ip(b));
							var x = b === "defaultValue" || b === "defaultChecked";
							if (f && b === "defaultValue") continue;
							if (l == null && !s && !x) {
								if (o[i] = null, (b === "value" || b === "checked") && j == null) {
									let n = t === void 0;
									if (b === "value") {
										let t = e.defaultValue;
										V(e, b), ps(e, t), ds(e, e.__value = n ? t : null);
									} else {
										let t = e.defaultChecked;
										V(e, b), ms(e, t), fs(e, n ? t : !1);
									}
								} else V(e, i), b === "value" && (e.__value = null);
							} else x && j != null ? (b === "defaultValue" ? ps(e, l) : ms(e, l), b in o && (o[b] = w)) : x || (s || typeof l != "string") && m.has(b) ? (e[b] = l, b in o && (o[b] = w)) : (j != null || typeof l != "function") && i1(e, b, l, a);
						}
					}
				}
			}
		}
		f && j == null && r1(e, g);
	} finally {
		l && E(!0);
	}
	return u;
}
function o1(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	mn(i, n, r, (n) => {
		var r = void 0, i = {}, c = os(e) === __, l = !1;
		if (tl(() => {
			var u = t(...n.map(X)), d = a1(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && a_(f, u.defaultValue), "value" in u && s_(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || W(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && W(i[t]), i[t] = U(() => e_(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			hc(() => {
				var e = r;
				"defaultValue" in e && a_(u, e.defaultValue), s_(u, e.value, !0), function(e) {
					var t = new MutationObserver((t) => {
						t.every(l_) || ("__defaultValue" in e && o_(e, !1), "__value" in e && s_(e, e.__value));
					});
					t.observe(e, {
						childList: !0,
						subtree: !0,
						attributes: !0,
						attributeFilter: ["value"]
					}), lc(() => {
						t.disconnect();
					});
				}(u);
			});
		}
		l = !0;
	});
}
function s1(e) {
	return e[le] ??= {
		[f_]: os(e).includes("-"),
		[p_]: j == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var c1 = /* @__PURE__ */ new Map();
function l1(e) {
	var t = hs(e, "is"), n = t || os(e), r = c1.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || c1.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a)) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
function u1(e, t) {
	return e === t || e?.[oe] === t;
}
function d1(e = fn(), t, n, r) {
	var i = A.r, a = q;
	return hc(() => {
		var o, s;
		return gc(() => {
			o = s, s = r?.() || [], Z(() => {
				u1(n(...s), e) || (t(e, ...s), o && u1(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && u1(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
function f1(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), p;
	let r = Z(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
var p1 = [];
function m1(e, t) {
	return { subscribe: h1(e, t).subscribe };
}
function h1(e, t = p) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (ut(e, t) && (e = t, n)) {
			let t = !p1.length;
			for (let t of r) t[1](), p1.push(t, e);
			if (t) {
				for (let e = 0; e < p1.length; e += 2) p1[e][0](p1[e + 1]);
				p1.length = 0;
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
function g1(e, t, n) {
	let r = !Array.isArray(e), i = r ? [e] : e;
	if (!i.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
	let a = t.length < 2;
	return m1(n, (e, n) => {
		let o = !1, s = [], c = 0, l = p, u = () => {
			if (c) return;
			l();
			let i = t(r ? s[0] : s, e, n);
			a ? e(i) : l = typeof i == "function" ? i : p;
		}, d = i.map((e, t) => f1(e, (e) => {
			s[t] = e, c &= ~(1 << t), o && u();
		}, () => {
			c |= 1 << t;
		}));
		return o = !0, u(), function() {
			m(d), l(), o = !1;
		};
	});
}
function _1(e) {
	let t;
	return f1(e, (e) => t = e)(), t;
}
var e0 = !1, t0 = Symbol("unmounted");
function n0(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ da(void 0),
		unsubscribe: p
	};
	if (r.store !== e && !(t0 in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = p;
		else {
			var i = !0;
			r.unsubscribe = f1(e, (e) => {
				i ? r.source.v = e : pa(r.source, e);
			}), i = !1;
		}
	}
	return e && t0 in n ? _1(e) : X(r.source);
}
function r0() {
	let e = {};
	return [e, function() {
		lc(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, t0, {
				enumerable: !1,
				value: !0
			});
		});
	}];
}
var i0 = {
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
function a0(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, i0);
}
var o0 = {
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
		if (t === oe || t === ce) return !1;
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
function s0(...e) {
	return new Proxy({ props: e }, o0);
}
function c0(e, t, n, r) {
	var i = !!(n & 8), o = !!(n & 16), s = r, c = !0, l = void 0, u = () => o ? (l ??= /* @__PURE__ */ gn(r), X(l)) : (c && (c = !1, s = o ? Z(r) : r), s);
	let d;
	if (i) {
		var f = oe in e || ce in e;
		d = a(e, t)?.set ?? (f && t in e ? (n) => e[t] = n : void 0);
	}
	var p, m = !1;
	i ? [p, m] = function(e) {
		var t = e0;
		try {
			return e0 = !1, [e(), e0];
		} finally {
			e0 = t;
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
	var _ = (n & 1 ? gn : er)(h);
	i && X(_);
	var v = q;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? X(_) : i ? io(e) : e;
			return pa(_, n), s !== void 0 && (s = n), e;
		}
		return v.f & 16384 ? _.v : X(_);
	});
}
function l0(e) {
	A === null && ft({ name: "onMount" }), uc(() => {
		let t = Z(e);
		if (typeof t == "function") return t;
	});
}
function u0(e) {
	A === null && ft({ name: "onDestroy" }), l0(() => () => Z(e));
}
export { pc as $, dh as A, me as At, am as B, gg as C, dn as Ct, ag as D, at as Dt, og as E, t as Et, hm as F, hp as G, om as H, th as I, gf as J, mp as K, um as L, ah as M, s as Mt, rh as N, ig as O, i as Ot, gm as P, gu as Q, cm as R, _g as S, cn as St, pg as T, sn as Tt, _p as U, lm as V, gp as W, df as X, X as Y, Z, t1 as _, ma as _t, s0 as a, ho as at, t_ as b, ln as bt, g1 as c, _o as ct, h1 as d, sa as dt, mc as et, d1 as f, ca as ft, i1 as g, no as gt, e1 as h, ua as ht, a0 as i, mo as it, oh as j, p as jt, eg as k, l as kt, _1 as l, io as lt, o1 as m, la as mt, l0 as n, uc as nt, r0 as o, uo as ot, d_ as p, pa as pt, fp as q, c0 as r, fc as rt, n0 as s, go as st, u0 as t, _c as tt, m1 as u, fa as ut, n1 as v, eo as vt, hg as w, un as wt, e_ as x, r as xt, r_ as y, _n as yt, sm as z };
