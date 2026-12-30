import { n as x, t as k } from "./secp256k1-zVT0tZG5.js";
import { a as ie, c as N, d as i, g as a, i as o, n as s, o as c, p as l, r as u, s as g, t as _, u as p } from "./base-aFzFJ9XX.js";
import { a as m, c as h, d, f, i as v, l as y, o as b, p as e, r as ee, s as S, t as C, u as w } from "./chacha-Bysst0dE.js";
var T = 16, E = 283;
function D(e) {
	return e << 1 ^ E & -(e >> 7);
}
function O(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(t & 1), e = D(e);
	return n;
}
var te = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= D(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
	}
	return v(e), t;
})(), t = /* @__PURE__ */ te.map((e, t) => te.indexOf(t)), ne = (e) => e << 24 | e >>> 8, re = (e) => e << 8 | e >>> 24;
function n(e, t) {
	if (e.length !== 256) throw Error("wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map((n, r) => t(e[r])), r = n.map(re), i = r.map(re), a = i.map(re), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
	for (let t = 0; t < 256; t++) for (let l = 0; l < 256; l++) {
		let u = t * 256 + l;
		o[u] = n[t] ^ r[l], s[u] = i[t] ^ a[l], c[u] = e[t] << 8 | e[l];
	}
	return {
		sbox: e,
		sbox2: c,
		T0: n,
		T1: r,
		T2: i,
		T3: a,
		T01: o,
		T23: s
	};
}
var ae = /* @__PURE__ */ n(te, (e) => O(e, 3) << 24 | e << 16 | e << 8 | O(e, 2)), oe = /* @__PURE__ */ n(t, (e) => O(e, 11) << 24 | O(e, 13) << 16 | O(e, 9) << 8 | O(e, 14)), se = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = D(n)) e[t] = n;
	return e;
})();
function ce(e) {
	ee(e);
	let t = e.length;
	{
		let t = e;
		if (![
			16,
			24,
			32
		].includes(t.length)) throw Error("\"aes key\" expected Uint8Array of length 16/24/32, got length=" + t.length);
	}
	let { sbox2: n } = ae, r = [];
	w && y(e) || r.push(e = b(e));
	let i = d(f(e)), a = i.length, o = (e) => j(n, e, e, e, e), s = new Uint32Array(t + 28);
	s.set(i);
	for (let e = a; e < s.length; e++) {
		let t = s[e - 1];
		e % a === 0 ? t = o(ne(t)) ^ se[e / a - 1] : a > 6 && e % a === 4 && (t = o(t)), s[e] = s[e - a] ^ t;
	}
	return v(...r), s;
}
function A(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function j(e, t, n, r, i) {
	return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function le(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = ae, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ A(o, s, t, n, r, i), l = e[c++] ^ A(o, s, n, r, i, t), u = e[c++] ^ A(o, s, r, i, t, n), g = e[c++] ^ A(o, s, i, t, n, r);
		t = a, n = l, r = u, i = g;
	}
	return {
		s0: e[c++] ^ j(a, t, n, r, i),
		s1: e[c++] ^ j(a, n, r, i, t),
		s2: e[c++] ^ j(a, r, i, t, n),
		s3: e[c++] ^ j(a, i, t, n, r)
	};
}
function ue(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = oe, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ A(o, s, t, i, r, n), l = e[c++] ^ A(o, s, n, t, i, r), u = e[c++] ^ A(o, s, r, n, t, i), g = e[c++] ^ A(o, s, i, r, n, t);
		t = a, n = l, r = u, i = g;
	}
	return {
		s0: e[c++] ^ j(a, t, i, r, n),
		s1: e[c++] ^ j(a, n, t, i, r),
		s2: e[c++] ^ j(a, r, n, t, i),
		s3: e[c++] ^ j(a, i, r, n, t)
	};
}
var de = /* @__PURE__ */ e({
	blockSize: 16,
	nonceLength: 16
}, function(e, t, n = {}) {
	let r = !n.disablePadding;
	return {
		encrypt(n, i) {
			let a = function(e, t, n) {
				ee(e);
				let r = e.length, i = r % T;
				if (!t && i !== 0) throw Error("plaintext must be multiple of 16");
				if (t) {
					let e = T - i;
					e ||= T, r += e;
				}
				return n !== void 0 && (h(r, n), m(e, n)), r;
			}(n, r, i), o = ce(e), { b: s, o: c, out: l } = function(e, t, n) {
				n === void 0 && (n = new Uint8Array(t)), w && y(e) || (e = b(e));
				let r = f(n);
				return {
					b: e,
					o: r,
					out: n
				};
			}(n, a, i), u = f(s);
			d(u);
			let g = t, _ = [o];
			w && y(g) || _.push(g = b(g));
			let p = f(g);
			d(p);
			let x = p[0], S = p[1], C = p[2], E = p[3], D = 0;
			for (; D + 4 <= u.length;) x ^= u[D + 0], S ^= u[D + 1], C ^= u[D + 2], E ^= u[D + 3], {s0: x, s1: S, s2: C, s3: E} = le(o, x, S, C, E), c[D++] = x, c[D++] = S, c[D++] = C, c[D++] = E;
			if (r) {
				let e = function(e) {
					let t = /* @__PURE__ */ new Uint8Array(16), n = f(t);
					t.set(e);
					let r = T - e.length;
					for (let e = T - r; e < T; e++) t[e] = r;
					return n;
				}(n.subarray(D * 4));
				d(e), x ^= e[0], S ^= e[1], C ^= e[2], E ^= e[3], {s0: x, s1: S, s2: C, s3: E} = le(o, x, S, C, E), c[D++] = x, c[D++] = S, c[D++] = C, c[D++] = E, v(e);
			}
			return d(c), v(..._), s !== n && v(s), l;
		},
		decrypt(n, i) {
			{
				let e = n, t = i;
				if (ee(e), e.length % T !== 0) throw Error("ciphertext must be multiple of 16");
				t !== void 0 && (h(e.length, t), m(e, t));
			}
			let a = function(e) {
				let t = ce(e), n = t.slice(), r = t.length, { sbox2: i } = ae, { T0: a, T1: o, T2: s, T3: c } = oe;
				for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
				v(t);
				for (let e = 4; e < r - 4; e++) {
					let t = n[e], r = j(i, t, t, t, t);
					n[e] = a[r & 255] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
				}
				return n;
			}(e);
			i === void 0 && (i = new Uint8Array(n.length));
			let o = t, s = [a];
			w && y(o) || s.push(o = b(o));
			let c = f(o);
			d(c), w && y(n) || s.push(n = b(n));
			let l = f(n), u = f(i);
			d(l);
			let g = c[0], _ = c[1], p = c[2], x = c[3];
			for (let e = 0; e + 4 <= l.length;) {
				let t = g, n = _, r = p, i = x;
				g = l[e + 0], _ = l[e + 1], p = l[e + 2], x = l[e + 3];
				let { s0: o, s1: s, s2: c, s3: m } = ue(a, g, _, p, x);
				u[e++] = o ^ t, u[e++] = s ^ n, u[e++] = c ^ r, u[e++] = m ^ i;
			}
			return d(u), v(...s), function(e, t) {
				if (!t) return e;
				let n = e.length;
				if (n === 0) throw Error("pkcs7: empty ciphertext not allowed");
				let r = e[n - 1], i = 1;
				i &= r - 1 >>> 31 ^ 1, i &= 16 - r >>> 31 ^ 1;
				for (let t = 0; t < 16; t++) {
					let a = t - r >>> 31, o = +((e[n - 1 - t] ^ r) === 0);
					i &= o | a ^ 1;
				}
				if (!i) throw Error("aes: bad decrypt");
				return e.subarray(0, n - r);
			}(i, r);
		}
	};
});
function fe(e, t, n) {
	return c(e), n === void 0 && (n = new Uint8Array(e.outputLen)), u(e, n, t);
}
var M = /* @__PURE__ */ Uint8Array.of(0), pe = /* @__PURE__ */ Uint8Array.of();
function me(e, t, n, r = 32, i) {
	c(e), g(r, "length"), ie(t, void 0, "prk");
	let a = e.outputLen;
	if (t.length < a) throw Error("\"prk\" must be at least HashLen octets");
	if (r > 255 * a) throw Error("Length must be <= 255*HashLen");
	let o = Math.ceil(r / a);
	if (n === void 0 ? n = pe : ie(n, void 0, "info"), !o) return i && p(t), /* @__PURE__ */ new Uint8Array();
	let s = i && o === 1 ? t : new Uint8Array(o * a), { iHash: l, oHash: _ } = u.create(e, t), m = i ? t : new Uint8Array(a), h = o > 1 ? i?.iHash || e.create() : void 0;
	for (let e = 0; e < o - 1; e++) {
		M[0] = e + 1;
		let t = l._cloneInto(h);
		e && t.update(m), t.update(n).update(M).digestInto(m), _._cloneInto(h).update(m).digestInto(m), s.set(m, a * e);
	}
	if (M[0] = o, o > 1 && l.update(m), l.update(n).update(M).digestInto(m), _.update(m).digestInto(m), s.set(m, a * (o - 1)), l.destroy(), _.destroy(), h?.destroy(), m !== s && p(m), p(M), r === s.length) return s;
	let d = s.slice(0, r);
	return p(s), d;
}
var he = Object.defineProperty, r = (e, t) => {
	for (var n in t) he(e, n, {
		get: t[n],
		enumerable: !0
	});
};
r({}, {
	binarySearch: () => nt,
	bytesToHex: () => N,
	hexToBytes: () => l,
	insertEventIntoAscendingList: () => et,
	insertEventIntoDescendingList: () => _e,
	isHex32: () => I,
	mergeReverseSortedLists: () => it,
	mergeSortedLists: () => rt,
	normalizeURL: () => ge,
	utf8Decoder: () => P,
	utf8Encoder: () => F
});
var P = new TextDecoder("utf-8"), F = new TextEncoder();
function ge(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function _e(e, t) {
	let [n, r] = nt(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at);
	return !r && !tt(e, n, t) && e.splice(n, 0, t), e;
}
function et(e, t) {
	let [n, r] = nt(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at);
	return !r && !tt(e, n, t) && e.splice(n, 0, t), e;
}
function tt(e, t, n) {
	for (let r = t; r < e.length && e[r].created_at === n.created_at; r++) if (e[r].id === n.id) return !0;
	return !1;
}
function nt(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
function rt(e, t) {
	let n = Array(e.length + t.length);
	n.length = 0;
	let r = 0, i = 0, a = [];
	for (; r < e.length && i < t.length;) {
		let o;
		if (e[r].created_at < t[i].created_at ? (o = e[r], r++) : (o = t[i], i++), n.length > 0 && n[n.length - 1].created_at === o.created_at) {
			if (a.includes(o.id)) continue;
		} else a.length = 0;
		n.push(o), a.push(o.id);
	}
	for (; r < e.length;) {
		let t = e[r];
		if (r++, n.length > 0 && n[n.length - 1].created_at === t.created_at) {
			if (a.includes(t.id)) continue;
		} else a.length = 0;
		n.push(t), a.push(t.id);
	}
	for (; i < t.length;) {
		let e = t[i];
		if (i++, n.length > 0 && n[n.length - 1].created_at === e.created_at) {
			if (a.includes(e.id)) continue;
		} else a.length = 0;
		n.push(e), a.push(e.id);
	}
	return n;
}
function it(e, t) {
	let n = Array(e.length + t.length);
	n.length = 0;
	let r = 0, i = 0, a = [];
	for (; r < e.length && i < t.length;) {
		let o;
		if (e[r].created_at > t[i].created_at ? (o = e[r], r++) : (o = t[i], i++), n.length > 0 && n[n.length - 1].created_at === o.created_at) {
			if (a.includes(o.id)) continue;
		} else a.length = 0;
		n.push(o), a.push(o.id);
	}
	for (; r < e.length;) {
		let t = e[r];
		if (r++, n.length > 0 && n[n.length - 1].created_at === t.created_at) {
			if (a.includes(t.id)) continue;
		} else a.length = 0;
		n.push(t), a.push(t.id);
	}
	for (; i < t.length;) {
		let e = t[i];
		if (i++, n.length > 0 && n[n.length - 1].created_at === e.created_at) {
			if (a.includes(e.id)) continue;
		} else a.length = 0;
		n.push(e), a.push(e.id);
	}
	return n;
}
function I(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var L = Symbol("verified"), at = (e) => e instanceof Object;
function R(e) {
	if (!at(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !I(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function z(e) {
	let t = o(F.encode(function(e) {
		if (!R(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e)));
	return N(t);
}
var B = new class {
	generateSecretKey() {
		return k.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return N(k.getPublicKey(e));
	}
	finalizeEvent(e, t) {
		return e.pubkey = N(k.getPublicKey(t)), e.id = z(e), e.sig = N(k.sign(l(z(e)), t)), e[L] = !0, e;
	}
	verifyEvent(e) {
		if (typeof e[L] == "boolean") return e[L];
		try {
			let t = z(e);
			if (t !== e.id) return e[L] = !1, !1;
			let n = k.verify(l(e.sig), l(t), l(e.pubkey));
			return e[L] = n, n;
		} catch {
			return e[L] = !1, !1;
		}
	}
}(), ot = B.generateSecretKey, V = B.getPublicKey, H = B.finalizeEvent, U = B.verifyEvent, st = {};
r(st, {
	AIEmbeddings: () => gi,
	AppCurationSet: () => tu,
	Application: () => _l,
	AuthoredPodcasts: () => _s,
	BadgeAward: () => an,
	BadgeDefinition: () => al,
	Bid: () => lr,
	BidConfirmation: () => ur,
	BlobsAuth: () => pc,
	BlockedRelaysList: () => _o,
	BlossomServerList: () => fs,
	BookmarkList: () => mo,
	Bookmarksets: () => el,
	Calendar: () => ed,
	CalendarEventRSVP: () => td,
	CashuMintAnnouncement: () => fd,
	CashuWalletEvent: () => sc,
	CashuWalletHistory: () => ua,
	CashuWalletTokens: () => la,
	ChannelCreation: () => er,
	ChannelHideMessage: () => rr,
	ChannelMessage: () => nr,
	ChannelMetadata: () => tr,
	ChannelMuteUser: () => ir,
	ChatMessage: () => on,
	Chess: () => or,
	ClassifiedListing: () => su,
	ClientAuth: () => lc,
	CodeSnippet: () => ti,
	CoinjoinPool: () => ta,
	Comment: () => mr,
	CommunitiesList: () => ho,
	CommunityDefinition: () => cd,
	CommunityPostApproval: () => ia,
	ConferenceEvent: () => iu,
	Contacts: () => _t,
	CreateOrUpdateProduct: () => cl,
	CreateOrUpdateStall: () => sl,
	CuratedVideoSets: () => nl,
	Curationsets: () => tl,
	Date: () => gu,
	DecoupledEncryptionKeyDistribution: () => ra,
	DecoupledKeyAnnouncement: () => ls,
	DecoupledKeyClientAnnouncement: () => na,
	DirectMessageRelaysList: () => us,
	DraftClassifiedListing: () => cu,
	DraftEvent: () => pu,
	DraftLong: () => fl,
	Emojisets: () => pl,
	EncryptedDirectMessage: () => en,
	EventDeletion: () => tn,
	FavoriteFollowSets: () => ss,
	FavoritePodcasts: () => ds,
	FavoriteRelays: () => ns,
	FedimintAnnouncement: () => pd,
	Feed: () => hu,
	FileMessage: () => dn,
	FileMetadata: () => fr,
	FileServerPreference: () => ps,
	Followsets: () => hc,
	ForumThread: () => cn,
	GenericRepost: () => fn,
	Genericlists: () => gc,
	GeocacheListing: () => ud,
	GeocacheLog: () => da,
	GeocacheLogEntry: () => dd,
	GeocacheProofOfFind: () => fa,
	GiftWrap: () => G,
	GitPullRequest: () => ri,
	GitPullRequestUpdate: () => ii,
	GoodWikiAuthorList: () => ms,
	GoodWikiRelayList: () => hs,
	GroupMetadata: () => hd,
	HTTPAuth: () => mc,
	Handlerinformation: () => id,
	Handlerrecommendation: () => rd,
	Highlights: () => lo,
	InteractiveRoom: () => ru,
	InterestsList: () => is,
	Interestsets: () => ol,
	Issue: () => ai,
	JobFeedback: () => sa,
	JobRequest: () => aa,
	JobResult: () => oa,
	Label: () => mi,
	LegacyNsiteFile: () => od,
	LightningPubRPC: () => cc,
	LinkSet: () => mu,
	LiveChatMessage: () => ei,
	LiveEvent: () => nu,
	LongFormArticle: () => dl,
	MarketplaceUI: () => ll,
	MediaFollows: () => os,
	MediaStarterPacks: () => rf,
	MergeRequests: () => sr,
	Metadata: () => mt,
	ModularArticleContent: () => hl,
	ModularArticleHeader: () => ml,
	MuteSets: () => rl,
	Mutelist: () => uo,
	NWCWalletInfo: () => ac,
	NWCWalletRequest: () => uc,
	NWCWalletResponse: () => dc,
	NormalVideo: () => hn,
	NostrConnect: () => fc,
	NsiteNamed: () => ld,
	NsiteRoot: () => oc,
	NutZap: () => ao,
	NutZapInfo: () => as,
	OpenTimestamps: () => dr,
	Patch: () => ni,
	PeerToPeerOrderEvents: () => md,
	Photo: () => mn,
	Pinlist: () => fo,
	PodcastEpisode: () => ar,
	PodcastMetadata: () => gs,
	Poll: () => pr,
	PollResponse: () => cr,
	PrivateDirectMessage: () => un,
	PrivateEventRelayList: () => rs,
	ProblemTracker: () => di,
	ProductSoldAsAuction: () => ul,
	ProfileBadges: () => il,
	ProxyAnnouncement: () => rc,
	PublicChatsList: () => go,
	PublicMessage: () => _n,
	Reaction: () => rn,
	ReactionToWebsite: () => pn,
	RecommendRelay: () => gt,
	Redirects: () => fu,
	RelayDiscovery: () => eu,
	RelayList: () => po,
	RelayMonitorAnnouncement: () => ec,
	RelayReview: () => nd,
	RelayReviews: () => hi,
	Relaysets: () => _c,
	ReleaseArtifactSets: () => gl,
	Reply: () => oi,
	Report: () => fi,
	Reporting: () => pi,
	RepositoryAnnouncement: () => lu,
	RepositoryState: () => uu,
	Repost: () => nn,
	ReservedCashuWalletTokens: () => ca,
	RoomPresence: () => tc,
	Scroll: () => gr,
	Seal: () => W,
	SearchRelaysList: () => es,
	ShortTextNote: () => ht,
	ShortVideo: () => gn,
	SimpleGroupAdmins: () => gd,
	SimpleGroupCreateGroup: () => _a,
	SimpleGroupCreateInvite: () => to,
	SimpleGroupDeleteEvent: () => ga,
	SimpleGroupDeleteGroup: () => eo,
	SimpleGroupEditMetadata: () => ha,
	SimpleGroupJoinRequest: () => no,
	SimpleGroupLeaveRequest: () => ro,
	SimpleGroupList: () => ts,
	SimpleGroupLiveKitParticipants: () => tf,
	SimpleGroupMembers: () => _d,
	SimpleGroupPutUser: () => pa,
	SimpleGroupRemoveUser: () => ma,
	SimpleGroupReply: () => ln,
	SimpleGroupRoles: () => ef,
	SimpleGroupThreadedReply: () => sn,
	SlideSet: () => ou,
	SoftwareApplication: () => ad,
	StarterPacks: () => nf,
	StatusApplied: () => ci,
	StatusClosed: () => li,
	StatusDraft: () => ui,
	StatusOpen: () => si,
	TidalLogin: () => oo,
	Time: () => _u,
	Torrent: () => _i,
	TorrentComment: () => ea,
	TransportMethodAnnouncement: () => ic,
	UserEmojiList: () => cs,
	UserGraspList: () => nc,
	UserStatuses: () => au,
	VideoViewEvent: () => sd,
	Voice: () => hr,
	VoiceComment: () => _r,
	WebBookmarks: () => af,
	WikiArticle: () => du,
	Zap: () => co,
	ZapGoal: () => io,
	ZapRequest: () => so,
	classifyKind: () => ft,
	isAddressableKind: () => dt,
	isEphemeralKind: () => ut,
	isKind: () => pt,
	isRegularKind: () => ct,
	isReplaceableKind: () => lt
});
function ct(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function lt(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function ut(e) {
	return 2e4 <= e && e < 3e4;
}
function dt(e) {
	return 3e4 <= e && e < 4e4;
}
function ft(e) {
	return ct(e) ? "regular" : lt(e) ? "replaceable" : ut(e) ? "ephemeral" : dt(e) ? "parameterized" : "unknown";
}
function pt(e, t) {
	let n = t instanceof Array ? t : [t];
	return R(e) && n.includes(e.kind) || !1;
}
var mt = 0, ht = 1, gt = 2, _t = 3, en = 4, tn = 5, nn = 6, rn = 7, an = 8, on = 9, sn = 10, cn = 11, ln = 12, W = 13, un = 14, dn = 15, fn = 16, pn = 17, mn = 20, hn = 21, gn = 22, _n = 24, er = 40, tr = 41, nr = 42, rr = 43, ir = 44, ar = 54, or = 64, sr = 818, cr = 1018, lr = 1021, ur = 1022, dr = 1040, G = 1059, fr = 1063, pr = 1068, mr = 1111, hr = 1222, gr = 1227, _r = 1244, ei = 1311, ti = 1337, ni = 1617, ri = 1618, ii = 1619, ai = 1621, oi = 1622, si = 1630, ci = 1631, li = 1632, ui = 1633, di = 1971, fi = 1984, pi = 1984, mi = 1985, hi = 1986, gi = 1987, _i = 2003, ea = 2004, ta = 2022, na = 4454, ra = 4455, ia = 4550, aa = 5999, oa = 6999, sa = 7e3, ca = 7374, la = 7375, ua = 7376, da = 7516, fa = 7517, pa = 9e3, ma = 9001, ha = 9002, ga = 9005, _a = 9007, eo = 9008, to = 9009, no = 9021, ro = 9022, io = 9041, ao = 9321, oo = 9467, so = 9734, co = 9735, lo = 9802, uo = 1e4, fo = 10001, po = 10002, mo = 10003, ho = 10004, go = 10005, _o = 10006, es = 10007, ts = 10009, ns = 10012, rs = 10013, is = 10015, as = 10019, os = 10020, ss = 10021, cs = 10030, ls = 10044, us = 10050, ds = 10054, fs = 10063, ps = 10096, ms = 10101, hs = 10102, gs = 10154, _s = 10164, ec = 10166, tc = 10312, nc = 10317, rc = 10377, ic = 11111, ac = 13194, oc = 15128, sc = 17375, cc = 21e3, lc = 22242, uc = 23194, dc = 23195, fc = 24133, pc = 24242, mc = 27235, hc = 3e4, gc = 30001, _c = 30002, el = 30003, tl = 30004, nl = 30005, rl = 30007, il = 30008, al = 30009, ol = 30015, sl = 30017, cl = 30018, ll = 30019, ul = 30020, dl = 30023, fl = 30024, pl = 30030, ml = 30040, hl = 30041, gl = 30063, _l = 30078, eu = 30166, tu = 30267, nu = 30311, ru = 30312, iu = 30313, au = 30315, ou = 30388, su = 30402, cu = 30403, lu = 30617, uu = 30618, du = 30818, fu = 30819, pu = 31234, mu = 31388, hu = 31890, gu = 31922, _u = 31923, ed = 31924, td = 31925, nd = 31987, rd = 31989, id = 31990, ad = 32267, od = 34128, sd = 34237, cd = 34550, ld = 35128, ud = 37515, dd = 37516, fd = 38172, pd = 38173, md = 38383, hd = 39e3, gd = 39001, _d = 39002, ef = 39003, tf = 39004, nf = 39089, rf = 39092, af = 39701;
function of(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
function sf(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function cf(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function lf(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function uf(e, t) {
	return t === sf(e, "id");
}
function df(e, t) {
	return t === sf(e, "pubkey");
}
function ff(e, t) {
	return t === cf(e, "kind");
}
function pf(e, t) {
	return {
		kind: lc,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
r({}, {
	getHex64: () => sf,
	getInt: () => cf,
	getSubscriptionId: () => lf,
	matchEventId: () => uf,
	matchEventKind: () => ff,
	matchEventPubkey: () => df
}), r({}, { makeAuthEvent: () => pf }), new TextEncoder();
var mf = {};
r(mf, {
	BECH32_REGEX: () => _f,
	Bech32MaxSize: () => gf,
	NostrTypeGuard: () => hf,
	decode: () => K,
	decodeNostrURI: () => ep,
	encodeBytes: () => J,
	naddrEncode: () => sp,
	neventEncode: () => op,
	noteEncode: () => ip,
	nprofileEncode: () => ap,
	npubEncode: () => rp,
	nsecEncode: () => np
});
var hf = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, gf = 5e3, _f = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function ep(e) {
	try {
		return e.startsWith("nostr:") && (e = e.substring(6)), K(e);
	} catch {
		return {
			type: "invalid",
			data: null
		};
	}
}
function K(e) {
	let { prefix: t, words: n } = s.decode(e, gf), r = new Uint8Array(s.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = tp(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: N(e[0][0]),
					relays: e[1] ? e[1].map((e) => P.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = tp(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: N(e[0][0]),
					relays: e[1] ? e[1].map((e) => P.decode(e)) : [],
					author: e[2]?.[0] ? N(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(N(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = tp(r);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: P.decode(e[0][0]),
					pubkey: N(e[2][0]),
					kind: parseInt(N(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => P.decode(e)) : []
				}
			};
		}
		case "nsec": return {
			type: t,
			data: r
		};
		case "npub":
		case "note": return {
			type: t,
			data: N(r)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function tp(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function np(e) {
	return J("nsec", e);
}
function rp(e) {
	return J("npub", l(e));
}
function ip(e) {
	return J("note", l(e));
}
function q(e, t) {
	let n = s.toWords(t);
	return s.encode(e, n, gf);
}
function J(e, t) {
	return q(e, t);
}
function ap(e) {
	return q("nprofile", cp({
		0: [l(e.pubkey)],
		1: (e.relays || []).map((e) => F.encode(e))
	}));
}
function op(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = t & 255, n)), q("nevent", cp({
		0: [l(e.id)],
		1: (e.relays || []).map((e) => F.encode(e)),
		2: e.author ? [l(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function sp(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), q("naddr", cp({
		0: [F.encode(e.identifier)],
		1: (e.relays || []).map((e) => F.encode(e)),
		2: [l(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function cp(e) {
	let t = [];
	return Object.entries(e).forEach(([e, n]) => {
		n.forEach((n) => {
			if (n.length > 255) throw Error(`TLV ${e} value is too long (${n.length} bytes, max 255)`);
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), i(...t);
}
function lp(e, t, n) {
	let r = e instanceof Uint8Array ? e : l(e), i = dp(x.getSharedSecret(r, l("02" + t))), o = Uint8Array.from(a(16)), s = F.encode(n), c = de(i, o).encrypt(s);
	return `${_.encode(new Uint8Array(c))}?iv=${_.encode(new Uint8Array(o.buffer))}`;
}
function up(e, t, n) {
	let r = e instanceof Uint8Array ? e : l(e), [i, a] = n.split("?iv="), o = dp(x.getSharedSecret(r, l("02" + t))), s = _.decode(a), c = _.decode(i), u = de(o, s).decrypt(c);
	return P.decode(u);
}
function dp(e) {
	return e.slice(1, 33);
}
r({}, {
	decrypt: () => up,
	encrypt: () => lp
}), r({}, {
	NIP05_REGEX: () => fp,
	isNip05: () => pp,
	isValid: () => _p,
	queryProfile: () => gp,
	searchDomain: () => hp,
	useFetchImplementation: () => mp
});
var fp = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, pp = (e) => fp.test(e || ""), Y;
try {
	Y = fetch;
} catch {}
function mp(e) {
	Y = e;
}
async function hp(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${encodeURIComponent(t)}`, r = await Y(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function gp(e) {
	let t = e.match(fp);
	if (!t) return null;
	let [, n = "_", r] = t, i = n.toLowerCase();
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${encodeURIComponent(i)}`, t = await Y(e, { redirect: "manual" });
		if (t.status !== 200) throw Error("Wrong response code");
		let n = await t.json(), a = n.names[i];
		return a ? {
			pubkey: a,
			relays: n.relays?.[a]
		} : null;
	} catch {
		return null;
	}
}
async function _p(e, t) {
	let n = await gp(t);
	return n ? n.pubkey === e : !1;
}
function em(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: [],
		quotes: []
	}, n, r;
	for (let i = e.tags.length - 1; i >= 0; i--) {
		let a = e.tags[i];
		if (a[0] === "e" && a[1] && I(a[1])) {
			let [e, i, o, s, c] = a, l = {
				id: i,
				relays: o ? [o] : [],
				author: c && I(c) ? c : void 0
			};
			if (s === "root") {
				t.root = l;
				continue;
			}
			if (s === "reply") {
				t.reply = l;
				continue;
			}
			if (s === "mention") {
				t.mentions.push(l);
				continue;
			}
			n ? r = l : n = l, t.mentions.push(l);
		} else {
			if (a[0] === "q" && a[1] && I(a[1])) {
				let [e, n, r] = a;
				t.quotes.push({
					id: n,
					relays: r ? [r] : []
				});
			}
			a[0] === "p" && a[1] && I(a[1]) && t.profiles.push({
				pubkey: a[1],
				relays: a[2] ? [a[2]] : []
			});
		}
	}
	return t.root ||= r || n || t.reply, t.reply ||= n || t.root, [t.reply, t.root].forEach((e) => {
		if (!e) return;
		let n = t.mentions.indexOf(e);
		if (n !== -1 && t.mentions.splice(n, 1), e.author) {
			let n = t.profiles.find((t) => t.pubkey === e.author);
			n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
				e.relays?.indexOf(t) === -1 && e.relays.push(t);
			}), n.relays = e.relays);
		}
	}), t.mentions.forEach((e) => {
		if (e.author) {
			let n = t.profiles.find((t) => t.pubkey === e.author);
			n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
				e.relays.indexOf(t) === -1 && e.relays.push(t);
			}), n.relays = e.relays);
		}
	}), t;
}
function tm(e) {}
async function nm(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
function rm(e) {
	let t = 0;
	for (let n = 0; n < 64; n += 8) {
		let r = parseInt(e.substring(n, n + 8), 16);
		if (r === 0) t += 32;
		else {
			t += Math.clz32(r);
			break;
		}
	}
	return t;
}
function im(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === 0) t += 8;
		else {
			t += Math.clz32(r) - 24;
			break;
		}
	}
	return t;
}
function am(e, t, n = {}) {
	let r = 0, i = [
		"nonce",
		r.toString(),
		t.toString()
	];
	for (e.tags.push(i);;) {
		if (!n.keepCreatedAt) {
			let t = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
			t !== e.created_at && (r = 0, e.created_at = t);
		}
		i[1] = (++r).toString();
		let a = o(F.encode(JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		])));
		if (im(a) >= t) {
			e.id = N(a);
			break;
		}
	}
	return e;
}
r({}, { parse: () => em }), r({}, {
	fetchRelayInformation: () => nm,
	useFetchImplementation: () => tm
}), r({}, {
	getPow: () => rm,
	minePow: () => am
}), r({}, {
	unwrapEvent: () => gh,
	unwrapManyEvents: () => _h,
	wrapEvent: () => mh,
	wrapManyEvents: () => hh
}), r({}, {
	createRumor: () => sh,
	createSeal: () => ch,
	createWrap: () => lh,
	unwrapEvent: () => fh,
	unwrapManyEvents: () => ph,
	wrapEvent: () => uh,
	wrapManyEvents: () => dh
});
var om = {};
r(om, {
	decrypt: () => _m,
	encrypt: () => gm,
	getConversationKey: () => um,
	v2: () => eh
});
var sm = 1, cm = 0xffffffff, lm = 65536;
function um(e, t) {
	let n = x.getSharedSecret(e, l("02" + t)).subarray(1, 33);
	return fe(o, n, F.encode("nip44-v2"));
}
function dm(e, t) {
	let n = me(o, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function fm(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function pm(e) {
	let t = F.encode(e), n = t.length;
	if (n < sm || n > cm) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	let r = n >= lm ? i(new Uint8Array([0, 0]), function(e) {
		if (!Number.isSafeInteger(e) || e < lm || e > cm) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !1), t;
	}(n)) : function(e) {
		if (!Number.isSafeInteger(e) || e < sm || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
		let t = /* @__PURE__ */ new Uint8Array(2);
		return new DataView(t.buffer).setUint16(0, e, !1), t;
	}(n), a = new Uint8Array(fm(n) - n);
	return i(r, t, a);
}
function mm(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < lm) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < sm || r > cm || a.length !== r || e.length !== i + fm(r)) throw Error("invalid padding");
	return P.decode(a);
}
function hm(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = i(n, t);
	return u(o, e, r);
}
function gm(e, t, n = a(32)) {
	let { chacha_key: r, chacha_nonce: o, hmac_key: s } = dm(t, n), c = pm(e), l = C(r, o, c), u = hm(s, l, n);
	return _.encode(i(new Uint8Array([2]), n, l, u));
}
function _m(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = function(e) {
		if (typeof e != "string") throw Error("payload must be a valid string");
		let t = e.length, n;
		if (t < 132) throw Error("invalid payload length: " + t);
		if (e[0] === "#") throw Error("unknown encryption version");
		try {
			n = _.decode(e);
		} catch (e) {
			throw Error("invalid base64: " + e.message);
		}
		let r = n.length;
		if (r < 99) throw Error("invalid data length: " + r);
		let i = n[0];
		if (i !== 2) throw Error("unknown encryption version " + i);
		return {
			nonce: n.subarray(1, 33),
			ciphertext: n.subarray(33, -32),
			mac: n.subarray(-32)
		};
	}(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = dm(t, n), c = hm(s, r, n);
	if (!S(c, i)) throw Error("invalid MAC");
	return mm(C(a, o, r));
}
var eh = {
	utils: {
		getConversationKey: um,
		calcPaddedLen: fm,
		pad: pm,
		unpad: mm
	},
	encrypt: gm,
	decrypt: _m
}, th = 172800, nh = () => Math.round(Date.now() / 1e3), rh = () => Math.round(nh() - Math.random() * th), ih = (e, t) => um(e, t), ah = (e, t, n) => gm(JSON.stringify(e), ih(t, n)), oh = (e, t) => JSON.parse(_m(e.content, ih(t, e.pubkey)));
function sh(e, t) {
	let n = {
		created_at: nh(),
		content: "",
		tags: [],
		...e,
		pubkey: V(t)
	};
	return n.id = z(n), n;
}
function ch(e, t, n) {
	return H({
		kind: W,
		content: ah(e, t, n),
		created_at: rh(),
		tags: []
	}, t);
}
function lh(e, t) {
	let n = ot();
	return H({
		kind: G,
		content: ah(e, n, t),
		created_at: rh(),
		tags: [["p", t]]
	}, n);
}
function uh(e, t, n) {
	return lh(ch(sh(e, t), t, n), n);
}
function dh(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = V(t), i = sh(e, t), a = [lh(ch(i, t, r), r)];
	return n.forEach((e) => {
		a.push(lh(ch(i, t, e), e));
	}), a;
}
function fh(e, t) {
	if (e.kind !== G) throw Error(`unexpected wrap kind ${e.kind}, expected ${G}`);
	let n = oh(e, t);
	if (n.kind !== W) throw Error(`unexpected seal kind ${n.kind}, expected ${W}`);
	if (!U(n)) throw Error("seal signature is invalid");
	let r = oh(n, t);
	if (r.pubkey !== n.pubkey) throw Error(`rumor pubkey ${r.pubkey} does not match seal pubkey ${n.pubkey}`);
	return r;
}
function ph(e, t) {
	let n = [];
	return e.forEach((e) => {
		try {
			n.push(fh(e, t));
		} catch {}
	}), n.sort((e, t) => e.created_at - t.created_at), n;
}
function mh(e, t, n, r, i, a) {
	return uh(function(e, t, n, r, i) {
		let a = {
			created_at: i ?? Math.ceil(Date.now() / 1e3),
			kind: un,
			tags: [],
			content: t
		};
		return (Array.isArray(e) ? e : [e]).forEach(({ publicKey: e, relayUrl: t }) => {
			a.tags.push(t ? [
				"p",
				e,
				t
			] : ["p", e]);
		}), r && a.tags.push([
			"e",
			r.eventId,
			r.relayUrl || "",
			"reply"
		]), n && a.tags.push(["subject", n]), a;
	}(t, n, r, i, a), e, t.publicKey);
}
function hh(e, t, n, r, i, a) {
	if (!t || t.length === 0) throw Error("At least one recipient is required.");
	let o = V(e), s = a ?? Math.ceil(Date.now() / 1e3);
	return [{ publicKey: o }, ...t].map((t) => mh(e, t, n, r, i, s));
}
var gh = fh, _h = ph;
function eg(e, t, n, r) {
	let i, a = [
		...e.tags ?? [],
		[
			"e",
			t.id,
			n
		],
		["p", t.pubkey]
	];
	return t.kind === ht ? i = nn : (i = fn, a.push(["k", String(t.kind)])), H({
		kind: i,
		tags: a,
		content: e.content === "" || t.tags?.find((e) => e[0] === "-") ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function tg(e) {
	if (![nn, fn].includes(e.kind)) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0) return {
		id: t[1],
		relays: [t[2], n?.[2]].filter((e, t, n) => !!e && n.indexOf(e) === t),
		author: n?.[1]
	};
}
function ng(e, { skipVerification: t } = {}) {
	let n = tg(e), r;
	if (n !== void 0 && e.content !== "") {
		try {
			r = JSON.parse(e.content);
		} catch {
			return;
		}
		if (r.id === n.id && (t || U(r))) return r;
	}
}
r({}, {
	finishRepostEvent: () => eg,
	getRepostedEvent: () => ng,
	getRepostedEventPointer: () => tg
}), r({}, {
	NOSTR_URI_REGEX: () => rg,
	parse: () => ag,
	test: () => ig
});
var rg = RegExp(`nostr:(${_f.source})`);
function ig(e) {
	return typeof e == "string" && RegExp(`^${rg.source}$`).test(e);
}
function ag(e) {
	let t = e.match(RegExp(`^${rg.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: K(t[1])
	};
}
function og(e) {
	if (e) return /^\d+$/.test(e) ? parseInt(e, 10) : e;
}
function sg(e, t) {
	let n = e.indexOf(":"), r = e.indexOf(":", n + 1);
	if (n === -1 || r === -1) return;
	let i = parseInt(e.slice(0, n), 10);
	if (Number.isNaN(i)) return;
	let a = e.slice(n + 1, r);
	if (I(a)) return {
		kind: i,
		pubkey: a,
		identifier: e.slice(r + 1),
		relays: t ? [t] : []
	};
}
function cg(e) {
	switch (e[0]) {
		case "E":
		case "e": return !e[1] || !I(e[1]) ? void 0 : {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && I(e[3]) ? e[3] : void 0
		};
		case "A":
		case "a": return e[1] ? sg(e[1], e[2]) : void 0;
		case "I":
		case "i": return e[1] ? {
			value: e[1],
			hint: e[2]
		} : void 0;
	}
}
function lg(e) {
	if (e[1]) {
		if (e[1].includes(":")) return sg(e[1], e[2]);
		if (I(e[1])) return {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && I(e[3]) ? e[3] : void 0
		};
	}
}
function ug(e) {
	return e.findLast((e) => e.tagName === "A" || e.tagName === "a")?.pointer || e.findLast((e) => e.tagName === "I" || e.tagName === "i")?.pointer || e.findLast((e) => e.tagName === "E" || e.tagName === "e")?.pointer;
}
function dg(e, t) {
	if (!e || !("id" in e) || !e.author) return;
	let n = t.find((t) => t.pubkey === e.author);
	n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
		e.relays.indexOf(t) === -1 && e.relays.push(t);
	}), n.relays = e.relays);
}
function fg(e) {
	let t = {
		root: void 0,
		rootKind: void 0,
		reply: void 0,
		replyKind: void 0,
		mentions: [],
		quotes: [],
		profiles: []
	}, n = [], r = [];
	for (let i of e.tags) if ((i[0] === "E" || i[0] === "A" || i[0] === "I") && i[1]) {
		let e = cg(i);
		e && n.push({
			tagName: i[0],
			pointer: e
		});
	} else if ((i[0] === "e" || i[0] === "a" || i[0] === "i") && i[1]) {
		let e = cg(i);
		e && r.push({
			tagName: i[0],
			pointer: e
		});
	} else if (i[0] === "K") t.rootKind = og(i[1]);
	else if (i[0] === "k") t.replyKind = og(i[1]);
	else if (i[0] === "q") {
		let e = lg(i);
		e && t.quotes.push(e);
	} else (i[0] === "P" || i[0] === "p") && i[1] && I(i[1]) && t.profiles.push({
		pubkey: i[1],
		relays: i[2] ? [i[2]] : []
	});
	return t.root = ug(n), t.reply = ug(r), dg(t.root, t.profiles), dg(t.reply, t.profiles), t.quotes.forEach((e) => dg(e, t.profiles)), t;
}
function pg(e, t, n) {
	let r = t.tags.filter((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p"));
	return H({
		...e,
		kind: rn,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function mg(e) {
	if (e.kind !== rn) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0) return {
		id: t[1],
		relays: [t[2], n?.[2]].filter((e, t, n) => !!e && n.indexOf(e) === t),
		author: n?.[1] ?? (t[3] || void 0)
	};
}
r({}, { parse: () => fg }), r({}, {
	finishReactionEvent: () => pg,
	getReactedEventPointer: () => mg
}), r({}, { parse: () => e_ });
var hg = /\W/m, gg = 42;
function _g(e, t) {
	let n = e.slice(t).search(/\s/), r = n === -1 ? e.length : t + n, i = r;
	for (; i > t && (e[i - 1] === "." || e[i - 1] === ",");) i--;
	if (i > t && /[^\w\/]/.test(e[i - 1])) for (i--; i > t && (e[i - 1] === "." || e[i - 1] === ",");) i--;
	let a = e.slice(i, r).indexOf(")");
	if (a !== -1) {
		let n = e.slice(t, i);
		if (n.split("(").length > n.split(")").length) return i + a + 1;
	}
	return i;
}
function* e_(e) {
	let t = [];
	if (typeof e != "string") {
		for (let n = 0; n < e.tags.length; n++) {
			let r = e.tags[n];
			r[0] === "emoji" && r.length >= 3 && t.push({
				type: "emoji",
				shortcode: r[1],
				url: r[2]
			});
		}
		e = e.content;
	}
	let n = e.length, r = 0, i = 0;
	e: for (; i < n;) {
		let a = e.indexOf(":", i), o = e.indexOf("#", i);
		if (a === -1 && o === -1) break;
		if (a === -1 || o >= 0 && o < a) {
			if (o === 0 || e[o - 1].match(hg)) {
				let t = e.slice(o + 1, o + 1 + gg).match(hg), a = t ? o + 1 + t.index : n, s = a - o - 1;
				if (s > 0 && s < gg) {
					r !== o && (yield {
						type: "text",
						text: e.slice(r, o),
						start: r,
						end: o
					}), yield {
						type: "hashtag",
						value: e.slice(o + 1, a),
						start: o,
						end: a
					}, r = i = a;
					continue;
				}
			}
			i = o + 1;
		} else {
			if (e.slice(a - 5, a) === "nostr") {
				let t = e.slice(a + 60).match(hg), o = t ? a + 60 + t.index : n;
				try {
					let t, { data: n, type: s } = K(e.slice(a + 1, o));
					switch (s) {
						case "npub":
							t = { pubkey: n };
							break;
						case "note":
							t = { id: n };
							break;
						case "nsec":
							i = o + 1;
							continue;
						default: t = n;
					}
					r !== a - 5 && (yield {
						type: "text",
						text: e.slice(r, a - 5),
						start: r,
						end: a - 5
					}), yield {
						type: "reference",
						pointer: t,
						start: a - 5,
						end: o
					}, r = i = o;
					continue;
				} catch {
					i = a + 1;
					continue;
				}
			}
			if (e.slice(a - 5, a) === "https" || e.slice(a - 4, a) === "http") {
				let t = _g(e, a + 4), n = e[a - 1] === "s" ? 5 : 4;
				try {
					let o = new URL(e.slice(a - n, t));
					if (o.hostname.indexOf(".") === -1) throw Error("invalid url");
					if (r !== a - n && (yield {
						type: "text",
						text: e.slice(r, a - n),
						start: r,
						end: a - n
					}), /\.(png|jpe?g|gif|webp|heic|svg)$/i.test(o.pathname)) {
						yield {
							type: "image",
							url: o.toString(),
							start: a - n,
							end: t
						}, r = i = t;
						continue;
					}
					if (/\.(mp4|avi|webm|mkv|mov)$/i.test(o.pathname)) {
						yield {
							type: "video",
							url: o.toString(),
							start: a - n,
							end: t
						}, r = i = t;
						continue;
					}
					if (/\.(mp3|aac|ogg|opus|wav|flac)$/i.test(o.pathname)) {
						yield {
							type: "audio",
							url: o.toString(),
							start: a - n,
							end: t
						}, r = i = t;
						continue;
					}
					yield {
						type: "url",
						url: o.toString(),
						start: a - n,
						end: t
					}, r = i = t;
					continue;
				} catch {
					i = t + 1;
					continue;
				}
			}
			if (e.slice(a - 3, a) === "wss" || /(?:^|\W)ws$/.test(e.slice(Math.max(0, a - 3), a))) {
				let t = _g(e, a + 4), n = e.slice(a - 3, a) === "wss" ? 3 : 2;
				try {
					let o = new URL(e.slice(a - n, t));
					if (o.hostname.indexOf(".") === -1) throw Error("invalid ws url");
					r !== a - n && (yield {
						type: "text",
						text: e.slice(r, a - n),
						start: r,
						end: a - n
					}), yield {
						type: "relay",
						url: o.toString(),
						start: a - n,
						end: t
					}, r = i = t;
					continue;
				} catch {
					i = t + 1;
					continue;
				}
			}
			for (let n = 0; n < t.length; n++) {
				let o = t[n];
				if (e[a + o.shortcode.length + 1] === ":" && e.slice(a + 1, a + o.shortcode.length + 1) === o.shortcode) {
					r !== a && (yield {
						type: "text",
						text: e.slice(r, a),
						start: r,
						end: a
					}), yield {
						...o,
						start: a,
						end: a + o.shortcode.length + 2
					}, r = i = a + o.shortcode.length + 2;
					continue e;
				}
			}
			i = a + 1;
		}
	}
	r !== n && (yield {
		type: "text",
		text: e.slice(r),
		start: r,
		end: n
	});
}
r({}, {
	channelCreateEvent: () => t_,
	channelHideMessageEvent: () => i_,
	channelMessageEvent: () => r_,
	channelMetadataEvent: () => n_,
	channelMuteUserEvent: () => a_
});
var t_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return H({
		kind: er,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, n_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return H({
		kind: tr,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, r_ = (e, t) => {
	let n = [[
		"e",
		e.channel_create_event_id,
		e.relay_url,
		"root"
	]];
	return e.reply_to_channel_message_event_id && n.push([
		"e",
		e.reply_to_channel_message_event_id,
		e.relay_url,
		"reply"
	]), H({
		kind: nr,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, i_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return H({
		kind: rr,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, a_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return H({
		kind: ir,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
};
r({}, {
	EMOJI_SHORTCODE_REGEX: () => o_,
	matchAll: () => c_,
	regex: () => s_,
	replaceAll: () => l_
});
var o_ = /:([\w-]+):/, s_ = () => RegExp(`\\B${o_.source}\\B`, "g");
function* c_(e) {
	let t = e.matchAll(s_());
	for (let e of t) try {
		let [t, n] = e;
		yield {
			shortcode: t,
			name: n,
			start: e.index,
			end: e.index + t.length
		};
	} catch {}
}
function l_(e, t) {
	return e.replaceAll(s_(), (e, n) => t({
		shortcode: e,
		name: n
	}));
}
r({}, {
	useFetchImplementation: () => d_,
	validateGithub: () => f_
});
var u_;
try {
	u_ = fetch;
} catch {}
function d_(e) {
	u_ = e;
}
async function f_(e, t, n) {
	if (!hf.isNPub(e) || !/^[\w-]+$/.test(t) || !/^[\da-f]+$/i.test(n)) return !1;
	try {
		return (await (await u_(`https://gist.github.com/${t}/${n}/raw`)).text()).includes(e);
	} catch {
		return !1;
	}
}
function p_(e) {
	let { host: t, pathname: n, searchParams: r } = new URL(e), i = n || t, a = r.getAll("relay"), o = r.get("secret");
	if (!i || a.length === 0 || !o) throw Error("invalid connection string");
	return {
		pubkey: i,
		relay: a[0],
		relays: a,
		secret: o
	};
}
async function m_(e, t, n) {
	let r = lp(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return H({
		kind: uc,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
function h_(e) {
	return e.normalize("NFKC").toLowerCase().replace(/\s+/g, "-").replace(/(?!-)[\p{P}\p{S}][\p{M}‍]*/gu, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
r({}, {
	makeNwcRequestEvent: () => m_,
	parseConnectionString: () => p_
}), r({}, { normalizeIdentifier: () => h_ }), r({}, {
	getSatoshisAmountFromBolt11: () => i1,
	getZapEndpoint: () => e1,
	makeZapReceipt: () => r1,
	makeZapRequest: () => t1,
	useFetchImplementation: () => __,
	validateZapRequest: () => n1
});
var g_;
try {
	g_ = fetch;
} catch {}
function __(e) {
	g_ = e;
}
async function e1(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (r) {
			let [e, n] = r.split("@");
			t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
		} else if (n) {
			let { words: e } = s.decode(n, 1e3), r = s.fromWords(e);
			t = P.decode(r);
		} else return null;
		let i = await (await g_(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function t1(e) {
	let t = {
		kind: 9734,
		created_at: Math.round(Date.now() / 1e3),
		content: e.comment || "",
		tags: [
			["p", "pubkey" in e ? e.pubkey : e.event.pubkey],
			["amount", e.amount.toString()],
			["relays", ...e.relays]
		]
	};
	if ("event" in e) {
		if (t.tags.push(["e", e.event.id]), lt(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (dt(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function n1(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!R(t)) return "Zap request is not a valid Nostr event.";
	if (!U(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!I(n[1])) return "Zap request 'p' tag is not valid hex.";
	if (t.tags.filter(([e]) => e === "p").length > 1) return "Zap request has more than one 'p' tag.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !I(r[1]) ? "Zap request 'e' tag is not valid hex." : t.tags.filter(([e]) => e === "e").length > 1 ? "Zap request has more than one 'e' tag." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function r1({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
	let i = JSON.parse(e), a = i.tags.filter(([e]) => e === "e" || e === "p" || e === "a"), o = {
		kind: 9735,
		created_at: Math.round(r.getTime() / 1e3),
		content: "",
		tags: [
			...a,
			["P", i.pubkey],
			["bolt11", n],
			["description", e]
		]
	};
	return t && o.tags.push(["preimage", t]), o;
}
function i1(e) {
	if (e.length < 50) return 0;
	e = e.substring(0, 50).toLowerCase();
	let t = e.lastIndexOf("1");
	if (t === -1) return 0;
	let n = e.substring(0, t), r = [
		"lnbcrt",
		"lntbs",
		"lnbc",
		"lntb",
		"lnsb"
	].find((e) => n.startsWith(e));
	if (!r) return 0;
	let i = n.substring(r.length);
	if (i.length < 1) return 0;
	let a = i[i.length - 1], o = a.charCodeAt(0) - 48, s = o >= 0 && o <= 9, c = i.length - 1;
	if (s && c++, c < 1) return 0;
	let l = parseInt(i.substring(0, c));
	if (isNaN(l)) return 0;
	switch (a) {
		case "m": return l * 1e5;
		case "u": return l * 100;
		case "n": return l / 10;
		case "p": return l / 1e4;
		default: return l * 1e8;
	}
}
r({}, {
	Negentropy: () => d1,
	NegentropyStorageVector: () => u1,
	NegentropySync: () => m1
});
var a1 = 97, X = 32, o1 = 16, Z = {
	Skip: 0,
	Fingerprint: 1,
	IdList: 2
}, Q = class {
	_raw;
	length;
	constructor(e) {
		typeof e == "number" ? (this._raw = new Uint8Array(e), this.length = 0) : e instanceof Uint8Array ? (this._raw = new Uint8Array(e), this.length = e.length) : (this._raw = /* @__PURE__ */ new Uint8Array(512), this.length = 0);
	}
	unwrap() {
		return this._raw.subarray(0, this.length);
	}
	get capacity() {
		return this._raw.byteLength;
	}
	extend(e) {
		if (e instanceof Q && (e = e.unwrap()), typeof e.length != "number") throw Error("bad length");
		let t = e.length + this.length;
		if (this.capacity < t) {
			let e = this._raw, n = Math.max(this.capacity * 2, t);
			this._raw = new Uint8Array(n), this._raw.set(e);
		}
		this._raw.set(e, this.length), this.length += e.length;
	}
	shift() {
		let e = this._raw[0];
		return this._raw = this._raw.subarray(1), this.length--, e;
	}
	shiftN(e = 1) {
		let t = this._raw.subarray(0, e);
		return this._raw = this._raw.subarray(e), this.length -= e, t;
	}
};
function s1(e) {
	let t = 0;
	for (;;) {
		if (e.length === 0) throw Error("parse ends prematurely");
		let n = e.shift();
		if (t = t << 7 | n & 127, !(n & 128)) break;
	}
	return t;
}
function $(e) {
	if (e === 0) return new Q(new Uint8Array([0]));
	let t = [];
	for (; e !== 0;) t.push(e & 127), e >>>= 7;
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new Q(new Uint8Array(t));
}
function c1(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var l1 = class {
	buf;
	constructor() {
		this.setToZero();
	}
	setToZero() {
		this.buf = new Uint8Array(X);
	}
	add(e) {
		let t = 0, n = 0, r = new DataView(this.buf.buffer), i = new DataView(e.buffer);
		for (let e = 0; e < 8; e++) {
			let a = e * 4, o = r.getUint32(a, !0), s = i.getUint32(a, !0), c = o;
			c += t, (c += s) > 0xffffffff && (n = 1), r.setUint32(a, c | 0, !0), t = n, n = 0;
		}
	}
	negate() {
		let e = new DataView(this.buf.buffer);
		for (let t = 0; t < 8; t++) {
			let n = t * 4;
			e.setUint32(n, ~e.getUint32(n, !0));
		}
		let t = new Uint8Array(X);
		t[0] = 1, this.add(t);
	}
	getFingerprint(e) {
		let t = new Q();
		return t.extend(this.buf), t.extend($(e)), o(t.unwrap()).subarray(0, o1);
	}
}, u1 = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		let n = l(t);
		if (n.byteLength !== X) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: n
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(p1);
		for (let e = 1; e < this.items.length; e++) if (p1(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
	}
	unseal() {
		this.sealed = !1;
	}
	size() {
		return this._checkSealed(), this.items.length;
	}
	getItem(e) {
		if (this._checkSealed(), e >= this.items.length) throw Error("out of range");
		return this.items[e];
	}
	iterate(e, t, n) {
		this._checkSealed(), this._checkBounds(e, t);
		for (let r = e; r < t && n(this.items[r], r); ++r);
	}
	findLowerBound(e, t, n) {
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => p1(e, n) < 0);
	}
	fingerprint(e, t) {
		let n = new l1();
		return n.setToZero(), this.iterate(e, t, (e) => (n.add(e.id), !0)), n.getFingerprint(t - e);
	}
	_checkSealed() {
		if (!this.sealed) throw Error("not sealed");
	}
	_checkBounds(e, t) {
		if (e > t || t > this.items.length) throw Error("bad range");
	}
	_binarySearch(e, t, n, r) {
		let i = n - t;
		for (; i > 0;) {
			let n = t, a = Math.floor(i / 2);
			n += a, r(e[n]) ? (t = ++n, i -= a + 1) : i = a;
		}
		return t;
	}
}, d1 = class {
	storage;
	frameSizeLimit;
	lastTimestampIn;
	lastTimestampOut;
	constructor(e, t = 6e4) {
		if (t < 4096) throw Error("frameSizeLimit too small");
		this.storage = e, this.frameSizeLimit = t, this.lastTimestampIn = 0, this.lastTimestampOut = 0;
	}
	_bound(e, t) {
		return {
			timestamp: e,
			id: t || /* @__PURE__ */ new Uint8Array()
		};
	}
	initiate() {
		let e = new Q();
		return e.extend(new Uint8Array([a1])), this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), N(e.unwrap());
	}
	reconcile(e, t, n) {
		let r = new Q(l(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let i = new Q();
		i.extend(new Uint8Array([a1]));
		let a = function(e) {
			return c1(e, 1)[0];
		}(r);
		if (a < 96 || a > 111) throw Error("invalid negentropy protocol version byte");
		if (a !== a1) throw Error("unsupported negentropy protocol version requested: " + (a - 96));
		let o = this.storage.size(), s = this._bound(0), c = 0, u = !1;
		for (; r.length !== 0;) {
			let e = new Q(), a = () => {
				u && (u = !1, e.extend(this.encodeBound(s)), e.extend($(Z.Skip)));
			}, l = this.decodeBound(r), g = s1(r), _ = c, p = this.storage.findLowerBound(c, o, l);
			if (g === Z.Skip) u = !0;
			else if (g === Z.Fingerprint) f1(c1(r, o1), this.storage.fingerprint(_, p)) === 0 ? u = !0 : (a(), this.splitRange(_, p, l, e));
			else if (g === Z.IdList) {
				let e = s1(r), i = {};
				for (let t = 0; t < e; t++) {
					let e = c1(r, X);
					i[N(e)] = e;
				}
				if (u = !0, this.storage.iterate(_, p, (e) => {
					let n = e.id, r = N(n);
					return i[r] ? delete i[N(n)] : t?.(r), !0;
				}), n) for (let e of Object.values(i)) n(N(e));
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(i.length + e.length)) {
				let e = this.storage.fingerprint(p, o);
				i.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), i.extend($(Z.Fingerprint)), i.extend(e);
				break;
			}
			i.extend(e), c = p, s = l;
		}
		return i.length === 1 ? null : N(i.unwrap());
	}
	splitRange(e, t, n, r) {
		let i = t - e;
		if (i < 32) r.extend(this.encodeBound(n)), r.extend($(Z.IdList)), r.extend($(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = this.storage.fingerprint(s, s + i), l;
				if ((s += i) === t) l = n;
				else {
					let e, t;
					this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
				}
				r.extend(this.encodeBound(l)), r.extend($(Z.Fingerprint)), r.extend(c);
			}
		}
	}
	exceededFrameSizeLimit(e) {
		return e > this.frameSizeLimit - 200;
	}
	decodeTimestampIn(e) {
		let t = s1(e);
		return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
	}
	decodeBound(e) {
		let t = this.decodeTimestampIn(e), n = s1(e);
		if (n > X) throw Error("bound key too long");
		return {
			timestamp: t,
			id: c1(e, n)
		};
	}
	encodeTimestampOut(e) {
		if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, $(0);
		let t = e;
		return e -= this.lastTimestampOut, this.lastTimestampOut = t, $(e + 1);
	}
	encodeBound(e) {
		let t = new Q();
		return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend($(e.id.length)), t.extend(e.id), t;
	}
	getMinimalBound(e, t) {
		if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
		{
			let n = 0, r = t.id, i = e.id;
			for (let e = 0; e < X && r[e] === i[e]; e++) n++;
			return this._bound(t.timestamp, t.id.subarray(0, n + 1));
		}
	}
};
function f1(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function p1(e, t) {
	return e.timestamp === t.timestamp ? f1(e.id, t.id) : e.timestamp - t.timestamp;
}
var m1 = class {
	relay;
	storage;
	neg;
	filter;
	subscription;
	onhave;
	onneed;
	constructor(e, t, n, r = {}) {
		this.relay = e, this.storage = t, this.neg = new d1(t), this.onhave = r.onhave, this.onneed = r.onneed, this.filter = n, this.subscription = this.relay.prepareSubscription([{}], { label: r.label || "negentropy" }), this.subscription.oncustom = (e) => {
			switch (e[0]) {
				case "NEG-MSG":
					e.length < 3 && console.warn(`got invalid NEG-MSG from ${this.relay.url}: ${e}`);
					try {
						let t = this.neg.reconcile(e[2], this.onhave, this.onneed);
						t ? this.relay.send(`["NEG-MSG", "${this.subscription.id}", "${t}"]`) : (this.close(), r.onclose?.());
					} catch (e) {
						console.error("negentropy reconcile error:", e), r?.onclose?.(`reconcile error: ${e}`);
					}
					break;
				case "NEG-CLOSE": {
					let t = e[2];
					console.warn("negentropy error:", t), r.onclose?.(t);
					break;
				}
				case "NEG-ERR": r.onclose?.(e[2]);
			}
		};
	}
	async start() {
		let e = this.neg.initiate();
		this.relay.send(`["NEG-OPEN","${this.subscription.id}",${JSON.stringify(this.filter)},"${e}"]`);
	}
	close() {
		this.relay.send(`["NEG-CLOSE","${this.subscription.id}"]`), this.subscription.close();
	}
};
r({}, {
	getToken: () => g1,
	hashPayload: () => a0,
	unpackEventFromToken: () => e0,
	validateEvent: () => s0,
	validateEventKind: () => n0,
	validateEventMethodTag: () => i0,
	validateEventPayloadTag: () => o0,
	validateEventTimestamp: () => t0,
	validateEventUrlTag: () => r0,
	validateToken: () => _1
});
var h1 = "Nostr ";
async function g1(e, t, n, r = !1, i) {
	let a = {
		kind: mc,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", a0(i)]);
	let o = await n(a);
	return (r ? h1 : "") + _.encode(F.encode(JSON.stringify(o)));
}
async function _1(e, t, n) {
	return await s0(await e0(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function e0(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(h1, "");
	let t = P.decode(_.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function t0(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function n0(e) {
	return e.kind === mc;
}
function r0(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function i0(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function a0(e) {
	let t = o(F.encode(JSON.stringify(e)));
	return N(t);
}
function o0(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = a0(t);
	return n.length > 0 && n[1] === r;
}
async function s0(e, t, n, r) {
	if (!U(e)) throw Error("Invalid nostr event, signature invalid");
	if (!n0(e)) throw Error("Invalid nostr event, kind invalid");
	if (!t0(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!r0(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!i0(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !o0(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
export { mf as a, U as c, of as i, me as l, V as n, om as o, st as r, R as s, z as t, fe as u };
