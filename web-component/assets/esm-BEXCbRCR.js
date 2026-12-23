import { n as e, t } from "./secp256k1-Gp97csZ5.js";
import { a as n, c as r, d as i, g as a, i as o, n as s, o as c, p as l, r as u, s as d, t as f, u as p } from "./base-Bu2yXOfA.js";
import { a as m, c as h, d as g, i as _, l as v, o as y, r as ee, s as te, t as ne, u as b } from "./chacha-CMRhDXwr.js";
var x = 16, re = 283;
function ie(e) {
	return e << 1 ^ re & -(e >> 7);
}
function S(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(t & 1), e = ie(e);
	return n;
}
var C = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= ie(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
	}
	return _(e), t;
})(), ae = /* @__PURE__ */ C.map((e, t) => C.indexOf(t)), oe = (e) => e << 24 | e >>> 8, w = (e) => e << 8 | e >>> 24;
function se(e, t) {
	if (e.length !== 256) throw Error("Wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map((n, r) => t(e[r])), r = n.map(w), i = r.map(w), a = i.map(w), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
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
var ce = /* @__PURE__ */ se(C, (e) => S(e, 3) << 24 | e << 16 | e << 8 | S(e, 2)), le = /* @__PURE__ */ se(ae, (e) => S(e, 11) << 24 | S(e, 13) << 16 | S(e, 9) << 8 | S(e, 14)), ue = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = ie(n)) e[t] = n;
	return e;
})();
function de(e) {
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
	let { sbox2: n } = ce, r = [];
	v(e) || r.push(e = y(e));
	let i = b(e), a = i.length, o = (e) => E(n, e, e, e, e), s = new Uint32Array(t + 28);
	s.set(i);
	for (let e = a; e < s.length; e++) {
		let t = s[e - 1];
		e % a === 0 ? t = o(oe(t)) ^ ue[e / a - 1] : a > 6 && e % a === 4 && (t = o(t)), s[e] = s[e - a] ^ t;
	}
	return _(...r), s;
}
function fe(e) {
	let t = de(e), n = t.slice(), r = t.length, { sbox2: i } = ce, { T0: a, T1: o, T2: s, T3: c } = le;
	for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
	_(t);
	for (let e = 4; e < r - 4; e++) {
		let t = n[e], r = E(i, t, t, t, t);
		n[e] = a[r & 255] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
	}
	return n;
}
function T(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function E(e, t, n, r, i) {
	return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function pe(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = ce, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ T(o, s, t, n, r, i), l = e[c++] ^ T(o, s, n, r, i, t), u = e[c++] ^ T(o, s, r, i, t, n), d = e[c++] ^ T(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ E(a, t, n, r, i),
		s1: e[c++] ^ E(a, n, r, i, t),
		s2: e[c++] ^ E(a, r, i, t, n),
		s3: e[c++] ^ E(a, i, t, n, r)
	};
}
function me(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = le, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ T(o, s, t, i, r, n), l = e[c++] ^ T(o, s, n, t, i, r), u = e[c++] ^ T(o, s, r, n, t, i), d = e[c++] ^ T(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ E(a, t, i, r, n),
		s1: e[c++] ^ E(a, n, t, i, r),
		s2: e[c++] ^ E(a, r, n, t, i),
		s3: e[c++] ^ E(a, i, r, n, t)
	};
}
function he(e, t, n) {
	ee(e);
	let r = e.length, i = r % x;
	if (!t && i !== 0) throw Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
	v(e) || (e = y(e));
	let a = b(e);
	if (t) {
		let e = x - i;
		e ||= x, r += e;
	}
	return n = h(r, n), m(e, n), {
		b: a,
		o: b(n),
		out: n
	};
}
function ge(e, t) {
	if (!t) return e;
	let n = e.length;
	if (!n) throw Error("aes/pcks5: empty ciphertext not allowed");
	let r = e[n - 1];
	if (r <= 0 || r > 16) throw Error("aes/pcks5: wrong padding");
	let i = e.subarray(0, -r);
	for (let t = 0; t < r; t++) if (e[n - t - 1] !== r) throw Error("aes/pcks5: wrong padding");
	return i;
}
function _e(e) {
	let t = /* @__PURE__ */ new Uint8Array(16), n = b(t);
	t.set(e);
	let r = x - e.length;
	for (let e = x - r; e < x; e++) t[e] = r;
	return n;
}
var et = /* @__PURE__ */ g({
	blockSize: 16,
	nonceLength: 16
}, function(e, t, n = {}) {
	let r = !n.disablePadding;
	return {
		encrypt(n, i) {
			let a = de(e), { b: o, o: s, out: c } = he(n, r, i), l = t, u = [a];
			v(l) || u.push(l = y(l));
			let d = b(l), f = d[0], p = d[1], m = d[2], h = d[3], g = 0;
			for (; g + 4 <= o.length;) f ^= o[g + 0], p ^= o[g + 1], m ^= o[g + 2], h ^= o[g + 3], {s0: f, s1: p, s2: m, s3: h} = pe(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
			if (r) {
				let e = _e(n.subarray(g * 4));
				f ^= e[0], p ^= e[1], m ^= e[2], h ^= e[3], {s0: f, s1: p, s2: m, s3: h} = pe(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
			}
			return _(...u), c;
		},
		decrypt(n, i) {
			{
				let e = n;
				if (ee(e), e.length % x !== 0) throw Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size 16");
			}
			let a = fe(e), o = t, s = [a];
			v(o) || s.push(o = y(o));
			let c = b(o);
			i = h(n.length, i), v(n) || s.push(n = y(n)), m(n, i);
			let l = b(n), u = b(i), d = c[0], f = c[1], p = c[2], g = c[3];
			for (let e = 0; e + 4 <= l.length;) {
				let t = d, n = f, r = p, i = g;
				d = l[e + 0], f = l[e + 1], p = l[e + 2], g = l[e + 3];
				let { s0: o, s1: s, s2: c, s3: m } = me(a, d, f, p, g);
				u[e++] = o ^ t, u[e++] = s ^ n, u[e++] = c ^ r, u[e++] = m ^ i;
			}
			return _(...s), ge(i, r);
		}
	};
});
function tt(e, t, n) {
	return c(e), n === void 0 && (n = new Uint8Array(e.outputLen)), u(e, n, t);
}
var nt = /* @__PURE__ */ Uint8Array.of(0), rt = /* @__PURE__ */ Uint8Array.of();
function it(e, t, r, i = 32) {
	c(e), d(i, "length");
	let a = e.outputLen;
	if (i > 255 * a) throw Error("Length must be <= 255*HashLen");
	let o = Math.ceil(i / a);
	r === void 0 ? r = rt : n(r, void 0, "info");
	let s = new Uint8Array(o * a), l = u.create(e, t), f = l._cloneInto(), m = new Uint8Array(l.outputLen);
	for (let e = 0; e < o; e++) nt[0] = e + 1, f.update(e === 0 ? rt : m).update(r).update(nt).digestInto(m), s.set(m, a * e), l._cloneInto(f);
	return l.destroy(), f.destroy(), p(m, nt), s.slice(0, i);
}
var at = Object.defineProperty, D = (e, t) => {
	for (var n in t) at(e, n, {
		get: t[n],
		enumerable: !0
	});
};
D({}, {
	binarySearch: () => lt,
	bytesToHex: () => r,
	hexToBytes: () => l,
	insertEventIntoAscendingList: () => ct,
	insertEventIntoDescendingList: () => st,
	isHex32: () => A,
	mergeReverseSortedLists: () => ut,
	normalizeURL: () => ot,
	utf8Decoder: () => O,
	utf8Encoder: () => k
});
var O = new TextDecoder("utf-8"), k = new TextEncoder();
function ot(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function st(e, t) {
	let [n, r] = lt(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at);
	return r || e.splice(n, 0, t), e;
}
function ct(e, t) {
	let [n, r] = lt(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at);
	return r || e.splice(n, 0, t), e;
}
function lt(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
function ut(e, t) {
	let n = Array(e.length + t.length);
	n.length = 0;
	let r = 0, i = 0, a = [];
	for (; r < e.length && i < t.length;) {
		let o;
		if (e[r]?.created_at > t[i]?.created_at ? (o = e[r], r++) : (o = t[i], i++), n.length > 0 && n[n.length - 1].created_at === o.created_at) {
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
function A(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var j = Symbol("verified"), dt = (e) => e instanceof Object;
function M(e) {
	if (!dt(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !A(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function N(e) {
	let t = o(k.encode(function(e) {
		if (!M(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(e)));
	return r(t);
}
var P = new class {
	generateSecretKey() {
		return t.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return r(t.getPublicKey(e));
	}
	finalizeEvent(e, n) {
		let i = e;
		return i.pubkey = r(t.getPublicKey(n)), i.id = N(i), i.sig = r(t.sign(l(N(i)), n)), i[j] = !0, i;
	}
	verifyEvent(e) {
		if (typeof e[j] == "boolean") return e[j];
		try {
			let n = N(e);
			if (n !== e.id) return e[j] = !1, !1;
			let r = t.verify(l(e.sig), l(n), l(e.pubkey));
			return e[j] = r, r;
		} catch {
			return e[j] = !1, !1;
		}
	}
}(), ft = P.generateSecretKey, F = P.getPublicKey, I = P.finalizeEvent, L = P.verifyEvent, pt = {};
D(pt, {
	AIEmbeddings: () => ia,
	AppCurationSet: () => su,
	Application: () => au,
	AuthoredPodcasts: () => ac,
	BadgeAward: () => dn,
	BadgeDefinition: () => dl,
	Bid: () => hr,
	BidConfirmation: () => gr,
	BlobsAuth: () => tl,
	BlockedRelaysList: () => as,
	BlossomServerList: () => ec,
	BookmarkList: () => ns,
	Bookmarksets: () => ol,
	Calendar: () => od,
	CalendarEventRSVP: () => sd,
	CashuMintAnnouncement: () => ef,
	CashuWalletEvent: () => pc,
	CashuWalletHistory: () => ga,
	CashuWalletTokens: () => ha,
	ChannelCreation: () => or,
	ChannelHideMessage: () => lr,
	ChannelMessage: () => cr,
	ChannelMetadata: () => sr,
	ChannelMuteUser: () => ur,
	ChatMessage: () => fn,
	Chess: () => fr,
	ClassifiedListing: () => pu,
	ClientAuth: () => hc,
	CodeSnippet: () => si,
	CoinjoinPool: () => sa,
	Comment: () => ni,
	CommunitiesList: () => rs,
	CommunityDefinition: () => md,
	CommunityPostApproval: () => ua,
	ConferenceEvent: () => uu,
	Contacts: () => on,
	CreateOrUpdateProduct: () => ml,
	CreateOrUpdateStall: () => pl,
	CuratedVideoSets: () => cl,
	Curationsets: () => sl,
	Date: () => id,
	DecoupledEncryptionKeyDistribution: () => la,
	DecoupledKeyAnnouncement: () => hs,
	DecoupledKeyClientAnnouncement: () => ca,
	DirectMessageRelaysList: () => gs,
	DraftClassifiedListing: () => mu,
	DraftEvent: () => td,
	DraftLong: () => eu,
	Emojisets: () => tu,
	EncryptedDirectMessage: () => sn,
	EventDeletion: () => cn,
	FavoriteFollowSets: () => ps,
	FavoritePodcasts: () => _s,
	FavoriteRelays: () => cs,
	FedimintAnnouncement: () => tf,
	Feed: () => rd,
	FileMessage: () => _n,
	FileMetadata: () => ei,
	FileServerPreference: () => tc,
	Followsets: () => rl,
	ForumThread: () => mn,
	GenericRepost: () => er,
	Genericlists: () => il,
	GeocacheListing: () => gd,
	GeocacheLog: () => _a,
	GeocacheLogEntry: () => _d,
	GeocacheProofOfFind: () => eo,
	GiftWrap: () => z,
	GitPullRequest: () => li,
	GitPullRequestUpdate: () => ui,
	GoodWikiAuthorList: () => nc,
	GoodWikiRelayList: () => rc,
	GroupMetadata: () => rf,
	HTTPAuth: () => nl,
	Handlerinformation: () => ud,
	Handlerrecommendation: () => ld,
	Highlights: () => go,
	InteractiveRoom: () => lu,
	InterestsList: () => us,
	Interestsets: () => fl,
	Issue: () => di,
	JobFeedback: () => pa,
	JobRequest: () => da,
	JobResult: () => fa,
	Label: () => na,
	LegacyNsiteFile: () => fd,
	LightningPubRPC: () => mc,
	LinkSet: () => nd,
	LiveChatMessage: () => oi,
	LiveEvent: () => cu,
	LongFormArticle: () => _l,
	MarketplaceUI: () => hl,
	MediaFollows: () => fs,
	MediaStarterPacks: () => uf,
	MergeRequests: () => pr,
	Metadata: () => nn,
	ModularArticleContent: () => ru,
	ModularArticleHeader: () => nu,
	MuteSets: () => ll,
	Mutelist: () => _o,
	NWCWalletInfo: () => dc,
	NWCWalletRequest: () => gc,
	NWCWalletResponse: () => _c,
	NormalVideo: () => rr,
	NostrConnect: () => el,
	NsiteNamed: () => hd,
	NsiteRoot: () => fc,
	NutZap: () => fo,
	NutZapInfo: () => ds,
	OpenTimestamps: () => _r,
	Patch: () => ci,
	PeerToPeerOrderEvents: () => nf,
	Photo: () => nr,
	Pinlist: () => es,
	PodcastEpisode: () => dr,
	PodcastMetadata: () => ic,
	Poll: () => ti,
	PollResponse: () => mr,
	PrivateDirectMessage: () => gn,
	PrivateEventRelayList: () => ls,
	ProblemTracker: () => _i,
	ProductSoldAsAuction: () => gl,
	ProfileBadges: () => ul,
	ProxyAnnouncement: () => lc,
	PublicChatsList: () => is,
	PublicMessage: () => ar,
	Reaction: () => un,
	ReactionToWebsite: () => tr,
	RecommendRelay: () => an,
	Redirects: () => ed,
	RelayDiscovery: () => ou,
	RelayList: () => ts,
	RelayMonitorAnnouncement: () => oc,
	RelayReview: () => cd,
	RelayReviews: () => ra,
	Relaysets: () => al,
	ReleaseArtifactSets: () => iu,
	Reply: () => fi,
	Report: () => ea,
	Reporting: () => ta,
	RepositoryAnnouncement: () => hu,
	RepositoryState: () => gu,
	Repost: () => ln,
	ReservedCashuWalletTokens: () => ma,
	RoomPresence: () => sc,
	Scroll: () => ii,
	Seal: () => R,
	SearchRelaysList: () => os,
	ShortTextNote: () => rn,
	ShortVideo: () => ir,
	SimpleGroupAdmins: () => af,
	SimpleGroupCreateGroup: () => ao,
	SimpleGroupCreateInvite: () => so,
	SimpleGroupDeleteEvent: () => io,
	SimpleGroupDeleteGroup: () => oo,
	SimpleGroupEditMetadata: () => ro,
	SimpleGroupJoinRequest: () => co,
	SimpleGroupLeaveRequest: () => lo,
	SimpleGroupList: () => ss,
	SimpleGroupLiveKitParticipants: () => cf,
	SimpleGroupMembers: () => of,
	SimpleGroupPutUser: () => to,
	SimpleGroupRemoveUser: () => no,
	SimpleGroupReply: () => hn,
	SimpleGroupRoles: () => sf,
	SimpleGroupThreadedReply: () => pn,
	SlideSet: () => fu,
	SoftwareApplication: () => dd,
	StarterPacks: () => lf,
	StatusApplied: () => mi,
	StatusClosed: () => hi,
	StatusDraft: () => gi,
	StatusOpen: () => pi,
	TidalLogin: () => po,
	Time: () => ad,
	Torrent: () => aa,
	TorrentComment: () => oa,
	TransportMethodAnnouncement: () => uc,
	UserEmojiList: () => ms,
	UserGraspList: () => cc,
	UserStatuses: () => du,
	VideoViewEvent: () => pd,
	Voice: () => ri,
	VoiceComment: () => ai,
	WebBookmarks: () => df,
	WikiArticle: () => _u,
	Zap: () => ho,
	ZapGoal: () => uo,
	ZapRequest: () => mo,
	classifyKind: () => en,
	isAddressableKind: () => _t,
	isEphemeralKind: () => gt,
	isKind: () => tn,
	isRegularKind: () => mt,
	isReplaceableKind: () => ht
});
function mt(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function ht(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function gt(e) {
	return 2e4 <= e && e < 3e4;
}
function _t(e) {
	return 3e4 <= e && e < 4e4;
}
function en(e) {
	return mt(e) ? "regular" : ht(e) ? "replaceable" : gt(e) ? "ephemeral" : _t(e) ? "parameterized" : "unknown";
}
function tn(e, t) {
	let n = t instanceof Array ? t : [t];
	return M(e) && n.includes(e.kind) || !1;
}
var nn = 0, rn = 1, an = 2, on = 3, sn = 4, cn = 5, ln = 6, un = 7, dn = 8, fn = 9, pn = 10, mn = 11, hn = 12, R = 13, gn = 14, _n = 15, er = 16, tr = 17, nr = 20, rr = 21, ir = 22, ar = 24, or = 40, sr = 41, cr = 42, lr = 43, ur = 44, dr = 54, fr = 64, pr = 818, mr = 1018, hr = 1021, gr = 1022, _r = 1040, z = 1059, ei = 1063, ti = 1068, ni = 1111, ri = 1222, ii = 1227, ai = 1244, oi = 1311, si = 1337, ci = 1617, li = 1618, ui = 1619, di = 1621, fi = 1622, pi = 1630, mi = 1631, hi = 1632, gi = 1633, _i = 1971, ea = 1984, ta = 1984, na = 1985, ra = 1986, ia = 1987, aa = 2003, oa = 2004, sa = 2022, ca = 4454, la = 4455, ua = 4550, da = 5999, fa = 6999, pa = 7e3, ma = 7374, ha = 7375, ga = 7376, _a = 7516, eo = 7517, to = 9e3, no = 9001, ro = 9002, io = 9005, ao = 9007, oo = 9008, so = 9009, co = 9021, lo = 9022, uo = 9041, fo = 9321, po = 9467, mo = 9734, ho = 9735, go = 9802, _o = 1e4, es = 10001, ts = 10002, ns = 10003, rs = 10004, is = 10005, as = 10006, os = 10007, ss = 10009, cs = 10012, ls = 10013, us = 10015, ds = 10019, fs = 10020, ps = 10021, ms = 10030, hs = 10044, gs = 10050, _s = 10054, ec = 10063, tc = 10096, nc = 10101, rc = 10102, ic = 10154, ac = 10164, oc = 10166, sc = 10312, cc = 10317, lc = 10377, uc = 11111, dc = 13194, fc = 15128, pc = 17375, mc = 21e3, hc = 22242, gc = 23194, _c = 23195, el = 24133, tl = 24242, nl = 27235, rl = 3e4, il = 30001, al = 30002, ol = 30003, sl = 30004, cl = 30005, ll = 30007, ul = 30008, dl = 30009, fl = 30015, pl = 30017, ml = 30018, hl = 30019, gl = 30020, _l = 30023, eu = 30024, tu = 30030, nu = 30040, ru = 30041, iu = 30063, au = 30078, ou = 30166, su = 30267, cu = 30311, lu = 30312, uu = 30313, du = 30315, fu = 30388, pu = 30402, mu = 30403, hu = 30617, gu = 30618, _u = 30818, ed = 30819, td = 31234, nd = 31388, rd = 31890, id = 31922, ad = 31923, od = 31924, sd = 31925, cd = 31987, ld = 31989, ud = 31990, dd = 32267, fd = 34128, pd = 34237, md = 34550, hd = 35128, gd = 37515, _d = 37516, ef = 38172, tf = 38173, nf = 38383, rf = 39e3, af = 39001, of = 39002, sf = 39003, cf = 39004, lf = 39089, uf = 39092, df = 39701;
function ff(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
D({}, {
	getHex64: () => pf,
	getInt: () => mf,
	getSubscriptionId: () => hf,
	matchEventId: () => gf,
	matchEventKind: () => ep,
	matchEventPubkey: () => _f
});
function pf(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function mf(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function hf(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function gf(e, t) {
	return t === pf(e, "id");
}
function _f(e, t) {
	return t === pf(e, "pubkey");
}
function ep(e, t) {
	return t === mf(e, "kind");
}
D({}, { makeAuthEvent: () => tp });
function tp(e, t) {
	return {
		kind: hc,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
new TextEncoder();
var np = {};
D(np, {
	BECH32_REGEX: () => ip,
	Bech32MaxSize: () => B,
	NostrTypeGuard: () => rp,
	decode: () => V,
	decodeNostrURI: () => ap,
	encodeBytes: () => W,
	naddrEncode: () => dp,
	neventEncode: () => up,
	noteEncode: () => cp,
	nprofileEncode: () => lp,
	npubEncode: () => sp,
	nsecEncode: () => op
});
var rp = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, B = 5e3, ip = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function ap(e) {
	try {
		return e.startsWith("nostr:") && (e = e.substring(6)), V(e);
	} catch {
		return {
			type: "invalid",
			data: null
		};
	}
}
function V(e) {
	let { prefix: t, words: n } = s.decode(e, B), i = new Uint8Array(s.fromWords(n));
	switch (t) {
		case "nprofile": {
			let e = H(i);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: r(e[0][0]),
					relays: e[1] ? e[1].map((e) => O.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = H(i);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: r(e[0][0]),
					relays: e[1] ? e[1].map((e) => O.decode(e)) : [],
					author: e[2]?.[0] ? r(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(r(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = H(i);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: O.decode(e[0][0]),
					pubkey: r(e[2][0]),
					kind: parseInt(r(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => O.decode(e)) : []
				}
			};
		}
		case "nsec": return {
			type: t,
			data: i
		};
		case "npub":
		case "note": return {
			type: t,
			data: r(i)
		};
		default: throw Error(`unknown prefix ${t}`);
	}
}
function H(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function op(e) {
	return W("nsec", e);
}
function sp(e) {
	return W("npub", l(e));
}
function cp(e) {
	return W("note", l(e));
}
function U(e, t) {
	let n = s.toWords(t);
	return s.encode(e, n, B);
}
function W(e, t) {
	return U(e, t);
}
function lp(e) {
	return U("nprofile", fp({
		0: [l(e.pubkey)],
		1: (e.relays || []).map((e) => k.encode(e))
	}));
}
function up(e) {
	var t, n;
	let r;
	return e.kind !== void 0 && (r = (t = e.kind, n = /* @__PURE__ */ new Uint8Array(4), n[0] = t >> 24 & 255, n[1] = t >> 16 & 255, n[2] = t >> 8 & 255, n[3] = t & 255, n)), U("nevent", fp({
		0: [l(e.id)],
		1: (e.relays || []).map((e) => k.encode(e)),
		2: e.author ? [l(e.author)] : [],
		3: r ? [new Uint8Array(r)] : []
	}));
}
function dp(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), U("naddr", fp({
		0: [k.encode(e.identifier)],
		1: (e.relays || []).map((e) => k.encode(e)),
		2: [l(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function fp(e) {
	let t = [];
	return Object.entries(e).reverse().forEach(([e, n]) => {
		n.forEach((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), i(...t);
}
D({}, {
	decrypt: () => mp,
	encrypt: () => pp
});
function pp(t, n, r) {
	let i = t instanceof Uint8Array ? t : l(t), o = hp(e.getSharedSecret(i, l("02" + n))), s = Uint8Array.from(a(16)), c = k.encode(r), u = et(o, s).encrypt(c);
	return `${f.encode(new Uint8Array(u))}?iv=${f.encode(new Uint8Array(s.buffer))}`;
}
function mp(t, n, r) {
	let i = t instanceof Uint8Array ? t : l(t), [a, o] = r.split("?iv="), s = hp(e.getSharedSecret(i, l("02" + n))), c = f.decode(o), u = f.decode(a), d = et(s, c).decrypt(u);
	return O.decode(d);
}
function hp(e) {
	return e.slice(1, 33);
}
D({}, {
	NIP05_REGEX: () => gp,
	isNip05: () => _p,
	isValid: () => rm,
	queryProfile: () => nm,
	searchDomain: () => tm,
	useFetchImplementation: () => em
});
var gp = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, _p = (e) => gp.test(e || ""), G;
try {
	G = fetch;
} catch {}
function em(e) {
	G = e;
}
async function tm(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${t}`, r = await G(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function nm(e) {
	let t = e.match(gp);
	if (!t) return null;
	let [, n = "_", r] = t;
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${n}`, t = await G(e, { redirect: "manual" });
		if (t.status !== 200) throw Error("Wrong response code");
		let i = await t.json(), a = i.names[n];
		return a ? {
			pubkey: a,
			relays: i.relays?.[a]
		} : null;
	} catch {
		return null;
	}
}
async function rm(e, t) {
	let n = await nm(t);
	return n ? n.pubkey === e : !1;
}
D({}, { parse: () => im });
function im(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: [],
		quotes: []
	}, n, r;
	for (let i = e.tags.length - 1; i >= 0; i--) {
		let a = e.tags[i];
		if (a[0] === "e" && a[1] && A(a[1])) {
			let [e, i, o, s, c] = a, l = {
				id: i,
				relays: o ? [o] : [],
				author: c && A(c) ? c : void 0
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
			if (a[0] === "q" && a[1] && A(a[1])) {
				let [e, n, r] = a;
				t.quotes.push({
					id: n,
					relays: r ? [r] : []
				});
			}
			a[0] === "p" && a[1] && A(a[1]) && t.profiles.push({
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
D({}, {
	fetchRelayInformation: () => om,
	useFetchImplementation: () => am
});
function am(e) {}
async function om(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
D({}, {
	getPow: () => sm,
	minePow: () => lm
});
function sm(e) {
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
function cm(e) {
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
function lm(e, t) {
	let n = 0, i = e, a = [
		"nonce",
		n.toString(),
		t.toString()
	];
	for (i.tags.push(a);;) {
		let e = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
		e !== i.created_at && (n = 0, i.created_at = e), a[1] = (++n).toString();
		let s = o(k.encode(JSON.stringify([
			0,
			i.pubkey,
			i.created_at,
			i.kind,
			i.tags,
			i.content
		])));
		if (cm(s) >= t) {
			i.id = r(s);
			break;
		}
	}
	return i;
}
D({}, {
	unwrapEvent: () => ag,
	unwrapManyEvents: () => og,
	wrapEvent: () => rg,
	wrapManyEvents: () => ig
}), D({}, {
	createRumor: () => mh,
	createSeal: () => hh,
	createWrap: () => gh,
	unwrapEvent: () => eg,
	unwrapManyEvents: () => tg,
	wrapEvent: () => K,
	wrapManyEvents: () => _h
});
var um = {};
D(um, {
	decrypt: () => oh,
	encrypt: () => ah,
	getConversationKey: () => mm,
	v2: () => sh
});
var dm = 1, fm = 0xffffffff, pm = 65536;
function mm(t, n) {
	let r = e.getSharedSecret(t, l("02" + n)).subarray(1, 33);
	return tt(o, r, k.encode("nip44-v2"));
}
function hm(e, t) {
	let n = it(o, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function gm(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function _m(e) {
	if (!Number.isSafeInteger(e) || e < dm || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
	let t = /* @__PURE__ */ new Uint8Array(2);
	return new DataView(t.buffer).setUint16(0, e, !1), t;
}
function eh(e) {
	if (!Number.isSafeInteger(e) || e < pm || e > fm) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
	let t = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(t.buffer).setUint32(0, e, !1), t;
}
function th(e) {
	let t = k.encode(e), n = t.length;
	if (n < dm || n > fm) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	let r = n >= pm ? i(new Uint8Array([0, 0]), eh(n)) : _m(n), a = new Uint8Array(gm(n) - n);
	return i(r, t, a);
}
function nh(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if ((r = t.getUint32(2)) < pm) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < dm || r > fm || a.length !== r || e.length !== i + gm(r)) throw Error("invalid padding");
	return O.decode(a);
}
function rh(e, t, n) {
	if (n.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let r = i(n, t);
	return u(o, e, r);
}
function ih(e) {
	if (typeof e != "string") throw Error("payload must be a valid string");
	let t = e.length, n;
	if (t < 132) throw Error("invalid payload length: " + t);
	if (e[0] === "#") throw Error("unknown encryption version");
	try {
		n = f.decode(e);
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
}
function ah(e, t, n = a(32)) {
	let { chacha_key: r, chacha_nonce: o, hmac_key: s } = hm(t, n), c = th(e), l = ne(r, o, c), u = rh(s, l, n);
	return f.encode(i(new Uint8Array([2]), n, l, u));
}
function oh(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = ih(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = hm(t, n), c = rh(s, r, n);
	if (!te(c, i)) throw Error("invalid MAC");
	return nh(ne(a, o, r));
}
var sh = {
	utils: {
		getConversationKey: mm,
		calcPaddedLen: gm,
		pad: th,
		unpad: nh
	},
	encrypt: ah,
	decrypt: oh
}, ch = 172800, lh = () => Math.round(Date.now() / 1e3), uh = () => Math.round(lh() - Math.random() * ch), dh = (e, t) => mm(e, t), fh = (e, t, n) => ah(JSON.stringify(e), dh(t, n)), ph = (e, t) => JSON.parse(oh(e.content, dh(t, e.pubkey)));
function mh(e, t) {
	let n = {
		created_at: lh(),
		content: "",
		tags: [],
		...e,
		pubkey: F(t)
	};
	return n.id = N(n), n;
}
function hh(e, t, n) {
	return I({
		kind: R,
		content: fh(e, t, n),
		created_at: uh(),
		tags: []
	}, t);
}
function gh(e, t) {
	let n = ft();
	return I({
		kind: z,
		content: fh(e, n, t),
		created_at: uh(),
		tags: [["p", t]]
	}, n);
}
function K(e, t, n) {
	return gh(hh(mh(e, t), t, n), n);
}
function _h(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = [K(e, t, F(t))];
	return n.forEach((n) => {
		r.push(K(e, t, n));
	}), r;
}
function eg(e, t) {
	if (e.kind !== z) throw Error(`unexpected wrap kind ${e.kind}, expected ${z}`);
	let n = ph(e, t);
	if (n.kind !== R) throw Error(`unexpected seal kind ${n.kind}, expected ${R}`);
	if (!L(n)) throw Error("seal signature is invalid");
	let r = ph(n, t);
	if (r.pubkey !== n.pubkey) throw Error(`rumor pubkey ${r.pubkey} does not match seal pubkey ${n.pubkey}`);
	return r;
}
function tg(e, t) {
	let n = [];
	return e.forEach((e) => {
		try {
			n.push(eg(e, t));
		} catch {}
	}), n.sort((e, t) => e.created_at - t.created_at), n;
}
function ng(e, t, n, r) {
	let i = {
		created_at: Math.ceil(Date.now() / 1e3),
		kind: gn,
		tags: [],
		content: t
	};
	return (Array.isArray(e) ? e : [e]).forEach(({ publicKey: e, relayUrl: t }) => {
		i.tags.push(t ? [
			"p",
			e,
			t
		] : ["p", e]);
	}), r && i.tags.push([
		"e",
		r.eventId,
		r.relayUrl || "",
		"reply"
	]), n && i.tags.push(["subject", n]), i;
}
function rg(e, t, n, r, i) {
	return K(ng(t, n, r, i), e, t.publicKey);
}
function ig(e, t, n, r, i) {
	if (!t || t.length === 0) throw Error("At least one recipient is required.");
	return [{ publicKey: F(e) }, ...t].map((t) => rg(e, t, n, r, i));
}
var ag = eg, og = tg;
D({}, {
	finishRepostEvent: () => sg,
	getRepostedEvent: () => lg,
	getRepostedEventPointer: () => cg
});
function sg(e, t, n, r) {
	let i, a = [
		...e.tags ?? [],
		[
			"e",
			t.id,
			n
		],
		["p", t.pubkey]
	];
	return t.kind === rn ? i = ln : (i = er, a.push(["k", String(t.kind)])), I({
		kind: i,
		tags: a,
		content: e.content === "" || t.tags?.find((e) => e[0] === "-") ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function cg(e) {
	if (![ln, er].includes(e.kind)) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0) return {
		id: t[1],
		relays: [t[2], n?.[2]].filter((e) => typeof e == "string"),
		author: n?.[1]
	};
}
function lg(e, { skipVerification: t } = {}) {
	let n = cg(e), r;
	if (n !== void 0 && e.content !== "") {
		try {
			r = JSON.parse(e.content);
		} catch {
			return;
		}
		if (r.id === n.id && (t || L(r))) return r;
	}
}
D({}, {
	NOSTR_URI_REGEX: () => ug,
	parse: () => fg,
	test: () => dg
});
var ug = RegExp(`nostr:(${ip.source})`);
function dg(e) {
	return typeof e == "string" && RegExp(`^${ug.source}$`).test(e);
}
function fg(e) {
	let t = e.match(RegExp(`^${ug.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: V(t[1])
	};
}
D({}, { parse: () => t_ });
function pg(e) {
	if (e) return /^\d+$/.test(e) ? parseInt(e, 10) : e;
}
function mg(e, t) {
	let n = e.indexOf(":"), r = e.indexOf(":", n + 1);
	if (n === -1 || r === -1) return;
	let i = parseInt(e.slice(0, n), 10);
	if (Number.isNaN(i)) return;
	let a = e.slice(n + 1, r);
	if (A(a)) return {
		kind: i,
		pubkey: a,
		identifier: e.slice(r + 1),
		relays: t ? [t] : []
	};
}
function hg(e) {
	switch (e[0]) {
		case "E":
		case "e": return !e[1] || !A(e[1]) ? void 0 : {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && A(e[3]) ? e[3] : void 0
		};
		case "A":
		case "a": return e[1] ? mg(e[1], e[2]) : void 0;
		case "I":
		case "i": return e[1] ? {
			value: e[1],
			hint: e[2]
		} : void 0;
	}
}
function gg(e) {
	if (e[1]) {
		if (e[1].includes(":")) return mg(e[1], e[2]);
		if (A(e[1])) return {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && A(e[3]) ? e[3] : void 0
		};
	}
}
function _g(e) {
	return e.findLast((e) => e.tagName === "A" || e.tagName === "a")?.pointer || e.findLast((e) => e.tagName === "I" || e.tagName === "i")?.pointer || e.findLast((e) => e.tagName === "E" || e.tagName === "e")?.pointer;
}
function e_(e, t) {
	if (!e || !("id" in e) || !e.author) return;
	let n = t.find((t) => t.pubkey === e.author);
	n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
		e.relays.indexOf(t) === -1 && e.relays.push(t);
	}), n.relays = e.relays);
}
function t_(e) {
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
		let e = hg(i);
		e && n.push({
			tagName: i[0],
			pointer: e
		});
	} else if ((i[0] === "e" || i[0] === "a" || i[0] === "i") && i[1]) {
		let e = hg(i);
		e && r.push({
			tagName: i[0],
			pointer: e
		});
	} else if (i[0] === "K") t.rootKind = pg(i[1]);
	else if (i[0] === "k") t.replyKind = pg(i[1]);
	else if (i[0] === "q") {
		let e = gg(i);
		e && t.quotes.push(e);
	} else (i[0] === "P" || i[0] === "p") && i[1] && A(i[1]) && t.profiles.push({
		pubkey: i[1],
		relays: i[2] ? [i[2]] : []
	});
	return t.root = _g(n), t.reply = _g(r), e_(t.root, t.profiles), e_(t.reply, t.profiles), t.quotes.forEach((e) => e_(e, t.profiles)), t;
}
D({}, {
	finishReactionEvent: () => n_,
	getReactedEventPointer: () => r_
});
function n_(e, t, n) {
	let r = t.tags.filter((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p"));
	return I({
		...e,
		kind: un,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function r_(e) {
	if (e.kind !== un) return;
	let t, n;
	for (let r = e.tags.length - 1; r >= 0 && (t === void 0 || n === void 0); r--) {
		let i = e.tags[r];
		i.length >= 2 && (i[0] === "e" && t === void 0 ? t = i : i[0] === "p" && n === void 0 && (n = i));
	}
	if (t !== void 0 && n !== void 0) return {
		id: t[1],
		relays: [t[2], n[2]].filter((e) => e !== void 0),
		author: n[1]
	};
}
D({}, { parse: () => s_ });
var i_ = /\W/m, a_ = /[^\w\/] |[^\w\/]$|$|,| /m, o_ = 42;
function* s_(e) {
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
			if (o === 0 || e[o - 1].match(i_)) {
				let t = e.slice(o + 1, o + o_).match(i_), a = t ? o + 1 + t.index : n;
				yield {
					type: "text",
					text: e.slice(r, o),
					start: r,
					end: o
				}, yield {
					type: "hashtag",
					value: e.slice(o + 1, a),
					start: o,
					end: a
				}, r = i = a;
				continue;
			}
			i = o + 1;
		} else {
			if (e.slice(a - 5, a) === "nostr") {
				let t = e.slice(a + 60).match(i_), o = t ? a + 60 + t.index : n;
				try {
					let t, { data: n, type: s } = V(e.slice(a + 1, o));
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
				let t = e.slice(a + 4).match(a_), o = t ? a + 4 + t.index : n, s = e[a - 1] === "s" ? 5 : 4;
				try {
					let t = new URL(e.slice(a - s, o));
					if (t.hostname.indexOf(".") === -1) throw Error("invalid url");
					if (r !== a - s && (yield {
						type: "text",
						text: e.slice(r, a - s),
						start: r,
						end: a - s
					}), /\.(png|jpe?g|gif|webp|heic|svg)$/i.test(t.pathname)) {
						yield {
							type: "image",
							url: t.toString(),
							start: a - s,
							end: o
						}, r = i = o;
						continue;
					}
					if (/\.(mp4|avi|webm|mkv|mov)$/i.test(t.pathname)) {
						yield {
							type: "video",
							url: t.toString(),
							start: a - s,
							end: o
						}, r = i = o;
						continue;
					}
					if (/\.(mp3|aac|ogg|opus|wav|flac)$/i.test(t.pathname)) {
						yield {
							type: "audio",
							url: t.toString(),
							start: a - s,
							end: o
						}, r = i = o;
						continue;
					}
					yield {
						type: "url",
						url: t.toString(),
						start: a - s,
						end: o
					}, r = i = o;
					continue;
				} catch {
					i = o + 1;
					continue;
				}
			}
			if (e.slice(a - 3, a) === "wss" || e.slice(a - 2, a) === "ws") {
				let t = e.slice(a + 4).match(a_), o = t ? a + 4 + t.index : n, s = e[a - 1] === "s" ? 3 : 2;
				try {
					let t = new URL(e.slice(a - s, o));
					if (t.hostname.indexOf(".") === -1) throw Error("invalid ws url");
					r !== a - s && (yield {
						type: "text",
						text: e.slice(r, a - s),
						start: r,
						end: a - s
					}), yield {
						type: "relay",
						url: t.toString(),
						start: a - s,
						end: o
					}, r = i = o;
					continue;
				} catch {
					i = o + 1;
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
D({}, {
	channelCreateEvent: () => c_,
	channelHideMessageEvent: () => d_,
	channelMessageEvent: () => u_,
	channelMetadataEvent: () => l_,
	channelMuteUserEvent: () => f_
});
var c_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return I({
		kind: or,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, l_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return I({
		kind: sr,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, u_ = (e, t) => {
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
	]), I({
		kind: cr,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, d_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return I({
		kind: lr,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, f_ = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return I({
		kind: ur,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
};
D({}, {
	EMOJI_SHORTCODE_REGEX: () => p_,
	matchAll: () => h_,
	regex: () => m_,
	replaceAll: () => g_
});
var p_ = /:(\w+):/, m_ = () => RegExp(`\\B${p_.source}\\B`, "g");
function* h_(e) {
	let t = e.matchAll(m_());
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
function g_(e, t) {
	return e.replaceAll(m_(), (e, n) => t({
		shortcode: e,
		name: n
	}));
}
D({}, {
	useFetchImplementation: () => e1,
	validateGithub: () => t1
});
var __;
try {
	__ = fetch;
} catch {}
function e1(e) {
	__ = e;
}
async function t1(e, t, n) {
	try {
		return await (await __(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
D({}, {
	makeNwcRequestEvent: () => r1,
	parseConnectionString: () => n1
});
function n1(e) {
	let { host: t, pathname: n, searchParams: r } = new URL(e), i = n || t, a = r.getAll("relay"), o = r.get("secret");
	if (!i || a.length === 0 || !o) throw Error("invalid connection string");
	return {
		pubkey: i,
		relay: a[0],
		relays: a,
		secret: o
	};
}
async function r1(e, t, n) {
	let r = pp(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return I({
		kind: gc,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
D({}, { normalizeIdentifier: () => i1 });
function i1(e) {
	return e = e.trim().toLowerCase(), e = e.normalize("NFKC"), Array.from(e).map((e) => /\p{Letter}/u.test(e) || /\p{Number}/u.test(e) ? e : "-").join("");
}
D({}, {
	getSatoshisAmountFromBolt11: () => d1,
	getZapEndpoint: () => s1,
	makeZapReceipt: () => u1,
	makeZapRequest: () => c1,
	useFetchImplementation: () => o1,
	validateZapRequest: () => l1
});
var a1;
try {
	a1 = fetch;
} catch {}
function o1(e) {
	a1 = e;
}
async function s1(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (r) {
			let [e, n] = r.split("@");
			t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
		} else if (n) {
			let { words: e } = s.decode(n, 1e3), r = s.fromWords(e);
			t = O.decode(r);
		} else return null;
		let i = await (await a1(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function c1(e) {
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
		if (t.tags.push(["e", e.event.id]), ht(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (_t(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function l1(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!M(t)) return "Zap request is not a valid Nostr event.";
	if (!L(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!A(n[1])) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !A(r[1]) ? "Zap request 'e' tag is not valid hex." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function u1({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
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
function d1(e) {
	if (e.length < 50) return 0;
	e = e.substring(0, 50);
	let t = e.lastIndexOf("1");
	if (t === -1) return 0;
	let n = e.substring(0, t);
	if (!n.startsWith("lnbc")) return 0;
	let r = n.substring(4);
	if (r.length < 1) return 0;
	let i = r[r.length - 1], a = i.charCodeAt(0) - 48, o = a >= 0 && a <= 9, s = r.length - 1;
	if (o && s++, s < 1) return 0;
	let c = parseInt(r.substring(0, s));
	switch (i) {
		case "m": return c * 1e5;
		case "u": return c * 100;
		case "n": return c / 10;
		case "p": return c / 1e4;
		default: return c * 1e8;
	}
}
D({}, {
	Negentropy: () => g1,
	NegentropyStorageVector: () => h1,
	NegentropySync: () => t0
});
var q = 97, J = 32, f1 = 16, Y = {
	Skip: 0,
	Fingerprint: 1,
	IdList: 2
}, X = class {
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
		if (e instanceof X && (e = e.unwrap()), typeof e.length != "number") throw Error("bad length");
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
function Z(e) {
	let t = 0;
	for (;;) {
		if (e.length === 0) throw Error("parse ends prematurely");
		let n = e.shift();
		if (t = t << 7 | n & 127, !(n & 128)) break;
	}
	return t;
}
function Q(e) {
	if (e === 0) return new X(new Uint8Array([0]));
	let t = [];
	for (; e !== 0;) t.push(e & 127), e >>>= 7;
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new X(new Uint8Array(t));
}
function p1(e) {
	return $(e, 1)[0];
}
function $(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var m1 = class {
	buf;
	constructor() {
		this.setToZero();
	}
	setToZero() {
		this.buf = new Uint8Array(J);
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
		let t = new Uint8Array(J);
		t[0] = 1, this.add(t);
	}
	getFingerprint(e) {
		let t = new X();
		return t.extend(this.buf), t.extend(Q(e)), o(t.unwrap()).subarray(0, f1);
	}
}, h1 = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		let n = l(t);
		if (n.byteLength !== J) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: n
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(e0);
		for (let e = 1; e < this.items.length; e++) if (e0(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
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
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => e0(e, n) < 0);
	}
	fingerprint(e, t) {
		let n = new m1();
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
}, g1 = class {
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
		let e = new X();
		return e.extend(new Uint8Array([q])), this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), r(e.unwrap());
	}
	reconcile(e, t, n) {
		let i = new X(l(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let a = new X();
		a.extend(new Uint8Array([q]));
		let o = p1(i);
		if (o < 96 || o > 111) throw Error("invalid negentropy protocol version byte");
		if (o !== q) throw Error("unsupported negentropy protocol version requested: " + (o - 96));
		let s = this.storage.size(), c = this._bound(0), u = 0, d = !1;
		for (; i.length !== 0;) {
			let e = new X(), o = () => {
				d && (d = !1, e.extend(this.encodeBound(c)), e.extend(Q(Y.Skip)));
			}, l = this.decodeBound(i), f = Z(i), p = u, m = this.storage.findLowerBound(u, s, l);
			if (f === Y.Skip) d = !0;
			else if (f === Y.Fingerprint) _1($(i, f1), this.storage.fingerprint(p, m)) === 0 ? d = !0 : (o(), this.splitRange(p, m, l, e));
			else if (f === Y.IdList) {
				let e = Z(i), a = {};
				for (let t = 0; t < e; t++) {
					let e = $(i, J);
					a[r(e)] = e;
				}
				if (d = !0, this.storage.iterate(p, m, (e) => {
					let n = e.id, i = r(n);
					return a[i] ? delete a[r(n)] : t?.(i), !0;
				}), n) for (let e of Object.values(a)) n(r(e));
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(a.length + e.length)) {
				let e = this.storage.fingerprint(m, s);
				a.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), a.extend(Q(Y.Fingerprint)), a.extend(e);
				break;
			}
			a.extend(e), u = m, c = l;
		}
		return a.length === 1 ? null : r(a.unwrap());
	}
	splitRange(e, t, n, r) {
		let i = t - e;
		if (i < 32) r.extend(this.encodeBound(n)), r.extend(Q(Y.IdList)), r.extend(Q(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = this.storage.fingerprint(s, s + i), l;
				if ((s += i) === t) l = n;
				else {
					let e, t;
					this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
				}
				r.extend(this.encodeBound(l)), r.extend(Q(Y.Fingerprint)), r.extend(c);
			}
		}
	}
	exceededFrameSizeLimit(e) {
		return e > this.frameSizeLimit - 200;
	}
	decodeTimestampIn(e) {
		let t = Z(e);
		return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
	}
	decodeBound(e) {
		let t = this.decodeTimestampIn(e), n = Z(e);
		if (n > J) throw Error("bound key too long");
		return {
			timestamp: t,
			id: $(e, n)
		};
	}
	encodeTimestampOut(e) {
		if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, Q(0);
		let t = e;
		return e -= this.lastTimestampOut, this.lastTimestampOut = t, Q(e + 1);
	}
	encodeBound(e) {
		let t = new X();
		return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend(Q(e.id.length)), t.extend(e.id), t;
	}
	getMinimalBound(e, t) {
		if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
		{
			let n = 0, r = t.id, i = e.id;
			for (let e = 0; e < J && r[e] === i[e]; e++) n++;
			return this._bound(t.timestamp, t.id.subarray(0, n + 1));
		}
	}
};
function _1(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function e0(e, t) {
	return e.timestamp === t.timestamp ? _1(e.id, t.id) : e.timestamp - t.timestamp;
}
var t0 = class {
	relay;
	storage;
	neg;
	filter;
	subscription;
	onhave;
	onneed;
	constructor(e, t, n, r = {}) {
		this.relay = e, this.storage = t, this.neg = new g1(t), this.onhave = r.onhave, this.onneed = r.onneed, this.filter = n, this.subscription = this.relay.prepareSubscription([{}], { label: r.label || "negentropy" }), this.subscription.oncustom = (e) => {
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
				case "NEG-ERR": r.onclose?.();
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
D({}, {
	getToken: () => r0,
	hashPayload: () => u0,
	unpackEventFromToken: () => a0,
	validateEvent: () => f0,
	validateEventKind: () => s0,
	validateEventMethodTag: () => l0,
	validateEventPayloadTag: () => d0,
	validateEventTimestamp: () => o0,
	validateEventUrlTag: () => c0,
	validateToken: () => i0
});
var n0 = "Nostr ";
async function r0(e, t, n, r = !1, i) {
	let a = {
		kind: nl,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", u0(i)]);
	let o = await n(a);
	return (r ? n0 : "") + f.encode(k.encode(JSON.stringify(o)));
}
async function i0(e, t, n) {
	return await f0(await a0(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function a0(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(n0, "");
	let t = O.decode(f.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function o0(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function s0(e) {
	return e.kind === nl;
}
function c0(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function l0(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function u0(e) {
	let t = o(k.encode(JSON.stringify(e)));
	return r(t);
}
function d0(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = u0(t);
	return n.length > 0 && n[1] === r;
}
async function f0(e, t, n, r) {
	if (!L(e)) throw Error("Invalid nostr event, signature invalid");
	if (!s0(e)) throw Error("Invalid nostr event, kind invalid");
	if (!o0(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!c0(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!l0(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !d0(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
export { np as a, L as c, ff as i, it as l, F as n, um as o, pt as r, M as s, N as t, tt as u };
