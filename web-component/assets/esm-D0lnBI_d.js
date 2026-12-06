import { a as e, c as t, d as n, g as r, i, n as a, o, p as s, r as c, s as l, t as u, u as d } from "./base-C4OMcPUH.js";
import { n as f, t as p } from "./secp256k1-BxKe8juM.js";
import { a as m, c as h, d as g, i as _, l as v, o as y, r as ee, s as te, t as ne, u as b } from "./chacha-CeqSwkV3.js";
var re = /^[0-9a-f]{64}$/i, ie = /^[0-9a-f]{64}$/;
function ae(e) {
	return typeof e == "string" && re.test(e);
}
function oe(e) {
	return typeof e == "string" && ie.test(e);
}
var x = 16, se = 283;
function ce(e) {
	if (![
		16,
		24,
		32
	].includes(e.length)) throw Error("\"aes key\" expected Uint8Array of length 16/24/32, got length=" + e.length);
}
function le(e) {
	return e << 1 ^ se & -(e >> 7);
}
function S(e, t) {
	let n = 0;
	for (; t > 0; t >>= 1) n ^= e & -(t & 1), e = le(e);
	return n;
}
var ue = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(256);
	for (let t = 0, n = 1; t < 256; t++, n ^= le(n)) e[t] = n;
	let t = /* @__PURE__ */ new Uint8Array(256);
	t[0] = 99;
	for (let n = 0; n < 255; n++) {
		let r = e[255 - n];
		r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
	}
	return _(e), t;
})(), de = /* @__PURE__ */ ue.map((e, t) => ue.indexOf(t)), fe = (e) => e << 24 | e >>> 8, pe = (e) => e << 8 | e >>> 24;
function me(e, t) {
	if (e.length !== 256) throw Error("Wrong sbox length");
	let n = (/* @__PURE__ */ new Uint32Array(256)).map((n, r) => t(e[r])), r = n.map(pe), i = r.map(pe), a = i.map(pe), o = /* @__PURE__ */ new Uint32Array(65536), s = /* @__PURE__ */ new Uint32Array(65536), c = /* @__PURE__ */ new Uint16Array(65536);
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
var he = /* @__PURE__ */ me(ue, (e) => S(e, 3) << 24 | e << 16 | e << 8 | S(e, 2)), ge = /* @__PURE__ */ me(de, (e) => S(e, 11) << 24 | S(e, 13) << 16 | S(e, 9) << 8 | S(e, 14)), _e = /* @__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(16);
	for (let t = 0, n = 1; t < 16; t++, n = le(n)) e[t] = n;
	return e;
})();
function ve(e) {
	ee(e);
	let t = e.length;
	ce(e);
	let { sbox2: n } = he, r = [];
	v(e) || r.push(e = y(e));
	let i = b(e), a = i.length, o = (e) => w(n, e, e, e, e), s = new Uint32Array(t + 28);
	s.set(i);
	for (let e = a; e < s.length; e++) {
		let t = s[e - 1];
		e % a === 0 ? t = o(fe(t)) ^ _e[e / a - 1] : a > 6 && e % a === 4 && (t = o(t)), s[e] = s[e - a] ^ t;
	}
	return _(...r), s;
}
function ye(e) {
	let t = ve(e), n = t.slice(), r = t.length, { sbox2: i } = he, { T0: a, T1: o, T2: s, T3: c } = ge;
	for (let e = 0; e < r; e += 4) for (let i = 0; i < 4; i++) n[e + i] = t[r - e - 4 + i];
	_(t);
	for (let e = 4; e < r - 4; e++) {
		let t = n[e], r = w(i, t, t, t, t);
		n[e] = a[r & 255] ^ o[r >>> 8 & 255] ^ s[r >>> 16 & 255] ^ c[r >>> 24];
	}
	return n;
}
function C(e, t, n, r, i, a) {
	return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function w(e, t, n, r, i) {
	return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function be(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = he, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ C(o, s, t, n, r, i), l = e[c++] ^ C(o, s, n, r, i, t), u = e[c++] ^ C(o, s, r, i, t, n), d = e[c++] ^ C(o, s, i, t, n, r);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ w(a, t, n, r, i),
		s1: e[c++] ^ w(a, n, r, i, t),
		s2: e[c++] ^ w(a, r, i, t, n),
		s3: e[c++] ^ w(a, i, t, n, r)
	};
}
function xe(e, t, n, r, i) {
	let { sbox2: a, T01: o, T23: s } = ge, c = 0;
	t ^= e[c++], n ^= e[c++], r ^= e[c++], i ^= e[c++];
	let l = e.length / 4 - 2;
	for (let a = 0; a < l; a++) {
		let a = e[c++] ^ C(o, s, t, i, r, n), l = e[c++] ^ C(o, s, n, t, i, r), u = e[c++] ^ C(o, s, r, n, t, i), d = e[c++] ^ C(o, s, i, r, n, t);
		t = a, n = l, r = u, i = d;
	}
	return {
		s0: e[c++] ^ w(a, t, i, r, n),
		s1: e[c++] ^ w(a, n, t, i, r),
		s2: e[c++] ^ w(a, r, n, t, i),
		s3: e[c++] ^ w(a, i, r, n, t)
	};
}
function Se(e) {
	if (ee(e), e.length % x !== 0) throw Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size 16");
}
function Ce(e, t, n) {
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
function we(e, t) {
	if (!t) return e;
	let n = e.length;
	if (!n) throw Error("aes/pcks5: empty ciphertext not allowed");
	let r = e[n - 1];
	if (r <= 0 || r > 16) throw Error("aes/pcks5: wrong padding");
	let i = e.subarray(0, -r);
	for (let t = 0; t < r; t++) if (e[n - t - 1] !== r) throw Error("aes/pcks5: wrong padding");
	return i;
}
function Te(e) {
	let t = /* @__PURE__ */ new Uint8Array(16), n = b(t);
	t.set(e);
	let r = x - e.length;
	for (let e = x - r; e < x; e++) t[e] = r;
	return n;
}
var Ee = /* @__PURE__ */ g({
	blockSize: 16,
	nonceLength: 16
}, function(e, t, n = {}) {
	let r = !n.disablePadding;
	return {
		encrypt(n, i) {
			let a = ve(e), { b: o, o: s, out: c } = Ce(n, r, i), l = t, u = [a];
			v(l) || u.push(l = y(l));
			let d = b(l), f = d[0], p = d[1], m = d[2], h = d[3], g = 0;
			for (; g + 4 <= o.length;) f ^= o[g + 0], p ^= o[g + 1], m ^= o[g + 2], h ^= o[g + 3], {s0: f, s1: p, s2: m, s3: h} = be(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
			if (r) {
				let e = Te(n.subarray(g * 4));
				f ^= e[0], p ^= e[1], m ^= e[2], h ^= e[3], {s0: f, s1: p, s2: m, s3: h} = be(a, f, p, m, h), s[g++] = f, s[g++] = p, s[g++] = m, s[g++] = h;
			}
			return _(...u), c;
		},
		decrypt(n, i) {
			Se(n);
			let a = ye(e), o = t, s = [a];
			v(o) || s.push(o = y(o));
			let c = b(o);
			i = h(n.length, i), v(n) || s.push(n = y(n)), m(n, i);
			let l = b(n), u = b(i), d = c[0], f = c[1], p = c[2], g = c[3];
			for (let e = 0; e + 4 <= l.length;) {
				let t = d, n = f, r = p, i = g;
				d = l[e + 0], f = l[e + 1], p = l[e + 2], g = l[e + 3];
				let { s0: o, s1: s, s2: c, s3: m } = xe(a, d, f, p, g);
				u[e++] = o ^ t, u[e++] = s ^ n, u[e++] = c ^ r, u[e++] = m ^ i;
			}
			return _(...s), we(i, r);
		}
	};
});
function De(e, t, n) {
	return o(e), n === void 0 && (n = new Uint8Array(e.outputLen)), c(e, n, t);
}
var Oe = /* @__PURE__ */ Uint8Array.of(0), ke = /* @__PURE__ */ Uint8Array.of();
function Ae(t, n, r, i = 32) {
	o(t), l(i, "length");
	let a = t.outputLen;
	if (i > 255 * a) throw Error("Length must be <= 255*HashLen");
	let s = Math.ceil(i / a);
	r === void 0 ? r = ke : e(r, void 0, "info");
	let u = new Uint8Array(s * a), f = c.create(t, n), p = f._cloneInto(), m = new Uint8Array(f.outputLen);
	for (let e = 0; e < s; e++) Oe[0] = e + 1, p.update(e === 0 ? ke : m).update(r).update(Oe).digestInto(m), u.set(m, a * e), f._cloneInto(p);
	return f.destroy(), p.destroy(), d(m, Oe), u.slice(0, i);
}
var je = Object.defineProperty, T = (e, t) => {
	for (var n in t) je(e, n, {
		get: t[n],
		enumerable: !0
	});
};
T({}, {
	binarySearch: () => Fe,
	bytesToHex: () => t,
	hexToBytes: () => s,
	insertEventIntoAscendingList: () => Pe,
	insertEventIntoDescendingList: () => Ne,
	isHex32: () => O,
	mergeReverseSortedLists: () => Ie,
	normalizeURL: () => Me,
	utf8Decoder: () => E,
	utf8Encoder: () => D
});
var E = new TextDecoder("utf-8"), D = new TextEncoder();
function Me(e) {
	try {
		e.indexOf("://") === -1 && (e = "wss://" + e);
		let t = new URL(e);
		return t.protocol === "http:" ? t.protocol = "ws:" : t.protocol === "https:" && (t.protocol = "wss:"), t.pathname = t.pathname.replace(/\/+/g, "/"), t.pathname.endsWith("/") && (t.pathname = t.pathname.slice(0, -1)), (t.port === "80" && t.protocol === "ws:" || t.port === "443" && t.protocol === "wss:") && (t.port = ""), t.searchParams.sort(), t.hash = "", t.toString();
	} catch {
		throw Error(`Invalid URL: ${e}`);
	}
}
function Ne(e, t) {
	let [n, r] = Fe(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : e.created_at - t.created_at);
	return r || e.splice(n, 0, t), e;
}
function Pe(e, t) {
	let [n, r] = Fe(e, (e) => t.id === e.id ? 0 : t.created_at === e.created_at ? -1 : t.created_at - e.created_at);
	return r || e.splice(n, 0, t), e;
}
function Fe(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = Math.floor((n + r) / 2), a = t(e[i]);
		if (a === 0) return [i, !0];
		a < 0 ? r = i - 1 : n = i + 1;
	}
	return [n, !1];
}
function Ie(e, t) {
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
function O(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var k = Symbol("verified"), Le = (e) => e instanceof Object;
function A(e) {
	if (!Le(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !O(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var Re = class {
	generateSecretKey() {
		return p.utils.randomSecretKey();
	}
	getPublicKey(e) {
		return t(p.getPublicKey(e));
	}
	finalizeEvent(e, n) {
		let r = e;
		return r.pubkey = t(p.getPublicKey(n)), r.id = j(r), r.sig = t(p.sign(s(j(r)), n)), r[k] = !0, r;
	}
	verifyEvent(e) {
		if (typeof e[k] == "boolean") return e[k];
		try {
			let t = j(e);
			if (t !== e.id) return e[k] = !1, !1;
			let n = p.verify(s(e.sig), s(t), s(e.pubkey));
			return e[k] = n, n;
		} catch {
			return e[k] = !1, !1;
		}
	}
};
function ze(e) {
	if (!A(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function j(e) {
	let n = i(D.encode(ze(e)));
	return t(n);
}
var M = new Re(), Be = M.generateSecretKey, N = M.getPublicKey, P = M.finalizeEvent, F = M.verifyEvent, Ve = {};
T(Ve, {
	AIEmbeddings: () => Gt,
	AppCurationSet: () => Ar,
	Application: () => Or,
	AuthoredPodcasts: () => Kn,
	BadgeAward: () => Qe,
	BadgeDefinition: () => gr,
	Bid: () => bt,
	BidConfirmation: () => xt,
	BlobsAuth: () => or,
	BlockedRelaysList: () => On,
	BlossomServerList: () => Vn,
	BookmarkList: () => Tn,
	Bookmarksets: () => dr,
	Calendar: () => qr,
	CalendarEventRSVP: () => Jr,
	CashuMintAnnouncement: () => ai,
	CashuWalletEvent: () => er,
	CashuWalletHistory: () => rn,
	CashuWalletTokens: () => nn,
	ChannelCreation: () => dt,
	ChannelHideMessage: () => mt,
	ChannelMessage: () => pt,
	ChannelMetadata: () => ft,
	ChannelMuteUser: () => ht,
	ChatMessage: () => $e,
	Chess: () => _t,
	ClassifiedListing: () => Ir,
	ClientAuth: () => nr,
	CodeSnippet: () => At,
	CoinjoinPool: () => Jt,
	Comment: () => Tt,
	CommunitiesList: () => En,
	CommunityDefinition: () => ti,
	CommunityPostApproval: () => Zt,
	ConferenceEvent: () => Nr,
	Contacts: () => Ye,
	CreateOrUpdateProduct: () => yr,
	CreateOrUpdateStall: () => vr,
	CuratedVideoSets: () => pr,
	Curationsets: () => fr,
	Date: () => Gr,
	DecoupledEncryptionKeyDistribution: () => Xt,
	DecoupledKeyAnnouncement: () => Rn,
	DecoupledKeyClientAnnouncement: () => Yt,
	DirectMessageRelaysList: () => zn,
	DraftClassifiedListing: () => Lr,
	DraftEvent: () => Hr,
	DraftLong: () => Cr,
	Emojisets: () => wr,
	EncryptedDirectMessage: () => Xe,
	EventDeletion: () => Ze,
	FavoriteFollowSets: () => In,
	FavoritePodcasts: () => Bn,
	FavoriteRelays: () => jn,
	FedimintAnnouncement: () => oi,
	Feed: () => Wr,
	FileMessage: () => it,
	FileMetadata: () => Ct,
	FileServerPreference: () => Hn,
	Followsets: () => cr,
	ForumThread: () => tt,
	GenericRepost: () => at,
	Genericlists: () => lr,
	GeocacheListing: () => ri,
	GeocacheLog: () => an,
	GeocacheLogEntry: () => ii,
	GeocacheProofOfFind: () => on,
	GiftWrap: () => V,
	GitPullRequest: () => Mt,
	GitPullRequestUpdate: () => Nt,
	GoodWikiAuthorList: () => Un,
	GoodWikiRelayList: () => Wn,
	GroupMetadata: () => ci,
	HTTPAuth: () => sr,
	Handlerinformation: () => Zr,
	Handlerrecommendation: () => Xr,
	Highlights: () => xn,
	InteractiveRoom: () => Mr,
	InterestsList: () => Nn,
	Interestsets: () => _r,
	Issue: () => Pt,
	JobFeedback: () => en,
	JobRequest: () => Qt,
	JobResult: () => $t,
	Label: () => Ut,
	LegacyNsiteFile: () => $r,
	LightningPubRPC: () => tr,
	LinkSet: () => Ur,
	LiveChatMessage: () => kt,
	LiveEvent: () => jr,
	LongFormArticle: () => Sr,
	MarketplaceUI: () => br,
	MediaFollows: () => Fn,
	MediaStarterPacks: () => mi,
	MergeRequests: () => vt,
	Metadata: () => Ke,
	ModularArticleContent: () => Er,
	ModularArticleHeader: () => Tr,
	MuteSets: () => mr,
	Mutelist: () => Sn,
	NWCWalletInfo: () => Qn,
	NWCWalletRequest: () => rr,
	NWCWalletResponse: () => ir,
	NormalVideo: () => ct,
	NostrConnect: () => ar,
	NsiteNamed: () => ni,
	NsiteRoot: () => $n,
	NutZap: () => _n,
	NutZapInfo: () => Pn,
	OpenTimestamps: () => St,
	Patch: () => jt,
	PeerToPeerOrderEvents: () => si,
	Photo: () => st,
	Pinlist: () => Cn,
	PodcastEpisode: () => gt,
	PodcastMetadata: () => Gn,
	Poll: () => wt,
	PollResponse: () => yt,
	PrivateDirectMessage: () => rt,
	PrivateEventRelayList: () => Mn,
	ProblemTracker: () => Bt,
	ProductSoldAsAuction: () => xr,
	ProfileBadges: () => hr,
	ProxyAnnouncement: () => Xn,
	PublicChatsList: () => Dn,
	PublicMessage: () => ut,
	Reaction: () => z,
	ReactionToWebsite: () => ot,
	RecommendRelay: () => Je,
	Redirects: () => Vr,
	RelayDiscovery: () => kr,
	RelayList: () => wn,
	RelayMonitorAnnouncement: () => qn,
	RelayReview: () => Yr,
	RelayReviews: () => Wt,
	Relaysets: () => ur,
	ReleaseArtifactSets: () => Dr,
	Reply: () => Ft,
	Report: () => Vt,
	Reporting: () => Ht,
	RepositoryAnnouncement: () => Rr,
	RepositoryState: () => zr,
	Repost: () => R,
	ReservedCashuWalletTokens: () => tn,
	RoomPresence: () => Jn,
	Scroll: () => Dt,
	Seal: () => B,
	SearchRelaysList: () => kn,
	ShortTextNote: () => qe,
	ShortVideo: () => lt,
	SimpleGroupAdmins: () => li,
	SimpleGroupCreateGroup: () => dn,
	SimpleGroupCreateInvite: () => pn,
	SimpleGroupDeleteEvent: () => un,
	SimpleGroupDeleteGroup: () => fn,
	SimpleGroupEditMetadata: () => ln,
	SimpleGroupJoinRequest: () => mn,
	SimpleGroupLeaveRequest: () => hn,
	SimpleGroupList: () => An,
	SimpleGroupLiveKitParticipants: () => fi,
	SimpleGroupMembers: () => ui,
	SimpleGroupPutUser: () => sn,
	SimpleGroupRemoveUser: () => cn,
	SimpleGroupReply: () => nt,
	SimpleGroupRoles: () => di,
	SimpleGroupThreadedReply: () => et,
	SlideSet: () => Fr,
	SoftwareApplication: () => Qr,
	StarterPacks: () => pi,
	StatusApplied: () => Lt,
	StatusClosed: () => Rt,
	StatusDraft: () => zt,
	StatusOpen: () => It,
	TidalLogin: () => vn,
	Time: () => Kr,
	Torrent: () => Kt,
	TorrentComment: () => qt,
	TransportMethodAnnouncement: () => Zn,
	UserEmojiList: () => Ln,
	UserGraspList: () => Yn,
	UserStatuses: () => Pr,
	VideoViewEvent: () => ei,
	Voice: () => Et,
	VoiceComment: () => Ot,
	WebBookmarks: () => hi,
	WikiArticle: () => Br,
	Zap: () => bn,
	ZapGoal: () => gn,
	ZapRequest: () => yn,
	classifyKind: () => We,
	isAddressableKind: () => L,
	isEphemeralKind: () => Ue,
	isKind: () => Ge,
	isRegularKind: () => He,
	isReplaceableKind: () => I
});
function He(e) {
	return e < 1e4 && e !== 0 && e !== 3;
}
function I(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function Ue(e) {
	return 2e4 <= e && e < 3e4;
}
function L(e) {
	return 3e4 <= e && e < 4e4;
}
function We(e) {
	return He(e) ? "regular" : I(e) ? "replaceable" : Ue(e) ? "ephemeral" : L(e) ? "parameterized" : "unknown";
}
function Ge(e, t) {
	let n = t instanceof Array ? t : [t];
	return A(e) && n.includes(e.kind) || !1;
}
var Ke = 0, qe = 1, Je = 2, Ye = 3, Xe = 4, Ze = 5, R = 6, z = 7, Qe = 8, $e = 9, et = 10, tt = 11, nt = 12, B = 13, rt = 14, it = 15, at = 16, ot = 17, st = 20, ct = 21, lt = 22, ut = 24, dt = 40, ft = 41, pt = 42, mt = 43, ht = 44, gt = 54, _t = 64, vt = 818, yt = 1018, bt = 1021, xt = 1022, St = 1040, V = 1059, Ct = 1063, wt = 1068, Tt = 1111, Et = 1222, Dt = 1227, Ot = 1244, kt = 1311, At = 1337, jt = 1617, Mt = 1618, Nt = 1619, Pt = 1621, Ft = 1622, It = 1630, Lt = 1631, Rt = 1632, zt = 1633, Bt = 1971, Vt = 1984, Ht = 1984, Ut = 1985, Wt = 1986, Gt = 1987, Kt = 2003, qt = 2004, Jt = 2022, Yt = 4454, Xt = 4455, Zt = 4550, Qt = 5999, $t = 6999, en = 7e3, tn = 7374, nn = 7375, rn = 7376, an = 7516, on = 7517, sn = 9e3, cn = 9001, ln = 9002, un = 9005, dn = 9007, fn = 9008, pn = 9009, mn = 9021, hn = 9022, gn = 9041, _n = 9321, vn = 9467, yn = 9734, bn = 9735, xn = 9802, Sn = 1e4, Cn = 10001, wn = 10002, Tn = 10003, En = 10004, Dn = 10005, On = 10006, kn = 10007, An = 10009, jn = 10012, Mn = 10013, Nn = 10015, Pn = 10019, Fn = 10020, In = 10021, Ln = 10030, Rn = 10044, zn = 10050, Bn = 10054, Vn = 10063, Hn = 10096, Un = 10101, Wn = 10102, Gn = 10154, Kn = 10164, qn = 10166, Jn = 10312, Yn = 10317, Xn = 10377, Zn = 11111, Qn = 13194, $n = 15128, er = 17375, tr = 21e3, nr = 22242, rr = 23194, ir = 23195, ar = 24133, or = 24242, sr = 27235, cr = 3e4, lr = 30001, ur = 30002, dr = 30003, fr = 30004, pr = 30005, mr = 30007, hr = 30008, gr = 30009, _r = 30015, vr = 30017, yr = 30018, br = 30019, xr = 30020, Sr = 30023, Cr = 30024, wr = 30030, Tr = 30040, Er = 30041, Dr = 30063, Or = 30078, kr = 30166, Ar = 30267, jr = 30311, Mr = 30312, Nr = 30313, Pr = 30315, Fr = 30388, Ir = 30402, Lr = 30403, Rr = 30617, zr = 30618, Br = 30818, Vr = 30819, Hr = 31234, Ur = 31388, Wr = 31890, Gr = 31922, Kr = 31923, qr = 31924, Jr = 31925, Yr = 31987, Xr = 31989, Zr = 31990, Qr = 32267, $r = 34128, ei = 34237, ti = 34550, ni = 35128, ri = 37515, ii = 37516, ai = 38172, oi = 38173, si = 38383, ci = 39e3, li = 39001, ui = 39002, di = 39003, fi = 39004, pi = 39089, mi = 39092, hi = 39701;
function gi(e, t) {
	if (e.ids && e.ids.indexOf(t.id) === -1 || e.kinds && e.kinds.indexOf(t.kind) === -1 || e.authors && e.authors.indexOf(t.pubkey) === -1) return !1;
	for (let n in e) if (n[0] === "#") {
		let r = e[`#${n.slice(1)}`];
		if (r && !t.tags.find(([e, t]) => e === n.slice(1) && r.indexOf(t) !== -1)) return !1;
	}
	return !(e.since && t.created_at < e.since || e.until && t.created_at > e.until);
}
T({}, {
	getHex64: () => H,
	getInt: () => _i,
	getSubscriptionId: () => vi,
	matchEventId: () => yi,
	matchEventKind: () => xi,
	matchEventPubkey: () => bi
});
function H(e, t) {
	let n = t.length + 3, r = e.indexOf(`"${t}":`) + n, i = e.slice(r).indexOf("\"") + r + 1;
	return e.slice(i, i + 64);
}
function _i(e, t) {
	let n = t.length, r = e.indexOf(`"${t}":`) + n + 3, i = e.slice(r), a = Math.min(i.indexOf(","), i.indexOf("}"));
	return parseInt(i.slice(0, a), 10);
}
function vi(e) {
	let t = e.slice(0, 22).indexOf("\"EVENT\"");
	if (t === -1) return null;
	let n = e.slice(t + 7 + 1).indexOf("\"");
	if (n === -1) return null;
	let r = t + 7 + 1 + n, i = e.slice(r + 1, 80).indexOf("\"");
	if (i === -1) return null;
	let a = r + 1 + i;
	return e.slice(r + 1, a);
}
function yi(e, t) {
	return t === H(e, "id");
}
function bi(e, t) {
	return t === H(e, "pubkey");
}
function xi(e, t) {
	return t === _i(e, "kind");
}
T({}, { makeAuthEvent: () => Si });
function Si(e, t) {
	return {
		kind: nr,
		created_at: Math.floor(Date.now() / 1e3),
		tags: [["relay", e], ["challenge", t]],
		content: ""
	};
}
new TextEncoder();
var Ci = {};
T(Ci, {
	BECH32_REGEX: () => Ei,
	Bech32MaxSize: () => Ti,
	NostrTypeGuard: () => wi,
	decode: () => U,
	decodeNostrURI: () => Oi,
	encodeBytes: () => G,
	naddrEncode: () => Fi,
	neventEncode: () => Pi,
	noteEncode: () => Mi,
	nprofileEncode: () => Ni,
	npubEncode: () => ji,
	nsecEncode: () => Ai
});
var wi = {
	isNProfile: (e) => /^nprofile1[a-z\d]+$/.test(e || ""),
	isNEvent: (e) => /^nevent1[a-z\d]+$/.test(e || ""),
	isNAddr: (e) => /^naddr1[a-z\d]+$/.test(e || ""),
	isNSec: (e) => /^nsec1[a-z\d]{58}$/.test(e || ""),
	isNPub: (e) => /^npub1[a-z\d]{58}$/.test(e || ""),
	isNote: (e) => /^note1[a-z\d]+$/.test(e || ""),
	isNcryptsec: (e) => /^ncryptsec1[a-z\d]+$/.test(e || "")
}, Ti = 5e3, Ei = /[\x21-\x7E]{1,83}1[023456789acdefghjklmnpqrstuvwxyz]{6,}/;
function Di(e) {
	let t = /* @__PURE__ */ new Uint8Array(4);
	return t[0] = e >> 24 & 255, t[1] = e >> 16 & 255, t[2] = e >> 8 & 255, t[3] = e & 255, t;
}
function Oi(e) {
	try {
		return e.startsWith("nostr:") && (e = e.substring(6)), U(e);
	} catch {
		return {
			type: "invalid",
			data: null
		};
	}
}
function U(e) {
	let { prefix: n, words: r } = a.decode(e, Ti), i = new Uint8Array(a.fromWords(r));
	switch (n) {
		case "nprofile": {
			let e = ki(i);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nprofile");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			return {
				type: "nprofile",
				data: {
					pubkey: t(e[0][0]),
					relays: e[1] ? e[1].map((e) => E.decode(e)) : []
				}
			};
		}
		case "nevent": {
			let e = ki(i);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for nevent");
			if (e[0][0].length !== 32) throw Error("TLV 0 should be 32 bytes");
			if (e[2] && e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (e[3] && e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "nevent",
				data: {
					id: t(e[0][0]),
					relays: e[1] ? e[1].map((e) => E.decode(e)) : [],
					author: e[2]?.[0] ? t(e[2][0]) : void 0,
					kind: e[3]?.[0] ? parseInt(t(e[3][0]), 16) : void 0
				}
			};
		}
		case "naddr": {
			let e = ki(i);
			if (!e[0]?.[0]) throw Error("missing TLV 0 for naddr");
			if (!e[2]?.[0]) throw Error("missing TLV 2 for naddr");
			if (e[2][0].length !== 32) throw Error("TLV 2 should be 32 bytes");
			if (!e[3]?.[0]) throw Error("missing TLV 3 for naddr");
			if (e[3][0].length !== 4) throw Error("TLV 3 should be 4 bytes");
			return {
				type: "naddr",
				data: {
					identifier: E.decode(e[0][0]),
					pubkey: t(e[2][0]),
					kind: parseInt(t(e[3][0]), 16),
					relays: e[1] ? e[1].map((e) => E.decode(e)) : []
				}
			};
		}
		case "nsec": return {
			type: n,
			data: i
		};
		case "npub":
		case "note": return {
			type: n,
			data: t(i)
		};
		default: throw Error(`unknown prefix ${n}`);
	}
}
function ki(e) {
	let t = {}, n = e;
	for (; n.length > 0;) {
		if (n.length < 2) throw Error("not enough data to read TLV");
		let e = n[0], r = n[1], i = n.slice(2, 2 + r);
		if (n = n.slice(2 + r), i.length < r) throw Error(`not enough data to read on TLV ${e}`);
		t[e] = t[e] || [], t[e].push(i);
	}
	return t;
}
function Ai(e) {
	return G("nsec", e);
}
function ji(e) {
	return G("npub", s(e));
}
function Mi(e) {
	return G("note", s(e));
}
function W(e, t) {
	let n = a.toWords(t);
	return a.encode(e, n, Ti);
}
function G(e, t) {
	return W(e, t);
}
function Ni(e) {
	return W("nprofile", Ii({
		0: [s(e.pubkey)],
		1: (e.relays || []).map((e) => D.encode(e))
	}));
}
function Pi(e) {
	let t;
	return e.kind !== void 0 && (t = Di(e.kind)), W("nevent", Ii({
		0: [s(e.id)],
		1: (e.relays || []).map((e) => D.encode(e)),
		2: e.author ? [s(e.author)] : [],
		3: t ? [new Uint8Array(t)] : []
	}));
}
function Fi(e) {
	let t = /* @__PURE__ */ new ArrayBuffer(4);
	return new DataView(t).setUint32(0, e.kind, !1), W("naddr", Ii({
		0: [D.encode(e.identifier)],
		1: (e.relays || []).map((e) => D.encode(e)),
		2: [s(e.pubkey)],
		3: [new Uint8Array(t)]
	}));
}
function Ii(e) {
	let t = [];
	return Object.entries(e).reverse().forEach(([e, n]) => {
		n.forEach((n) => {
			let r = new Uint8Array(n.length + 2);
			r.set([parseInt(e)], 0), r.set([n.length], 1), r.set(n, 2), t.push(r);
		});
	}), n(...t);
}
T({}, {
	decrypt: () => Ri,
	encrypt: () => Li
});
function Li(e, t, n) {
	let i = e instanceof Uint8Array ? e : s(e), a = zi(f.getSharedSecret(i, s("02" + t))), o = Uint8Array.from(r(16)), c = D.encode(n), l = Ee(a, o).encrypt(c);
	return `${u.encode(new Uint8Array(l))}?iv=${u.encode(new Uint8Array(o.buffer))}`;
}
function Ri(e, t, n) {
	let r = e instanceof Uint8Array ? e : s(e), [i, a] = n.split("?iv="), o = zi(f.getSharedSecret(r, s("02" + t))), c = u.decode(a), l = u.decode(i), d = Ee(o, c).decrypt(l);
	return E.decode(d);
}
function zi(e) {
	return e.slice(1, 33);
}
T({}, {
	NIP05_REGEX: () => Bi,
	isNip05: () => Vi,
	isValid: () => Gi,
	queryProfile: () => Wi,
	searchDomain: () => Ui,
	useFetchImplementation: () => Hi
});
var Bi = /^(?:([\w.+-]+)@)?([\w_-]+(\.[\w_-]+)+)$/, Vi = (e) => Bi.test(e || ""), K;
try {
	K = fetch;
} catch {}
function Hi(e) {
	K = e;
}
async function Ui(e, t = "") {
	try {
		let n = `https://${e}/.well-known/nostr.json?name=${t}`, r = await K(n, { redirect: "manual" });
		if (r.status !== 200) throw Error("Wrong response code");
		return (await r.json()).names;
	} catch {
		return {};
	}
}
async function Wi(e) {
	let t = e.match(Bi);
	if (!t) return null;
	let [, n = "_", r] = t;
	try {
		let e = `https://${r}/.well-known/nostr.json?name=${n}`, t = await K(e, { redirect: "manual" });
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
async function Gi(e, t) {
	let n = await Wi(t);
	return n ? n.pubkey === e : !1;
}
T({}, { parse: () => Ki });
function Ki(e) {
	let t = {
		reply: void 0,
		root: void 0,
		mentions: [],
		profiles: [],
		quotes: []
	}, n, r;
	for (let i = e.tags.length - 1; i >= 0; i--) {
		let a = e.tags[i];
		if (a[0] === "e" && a[1] && O(a[1])) {
			let [e, i, o, s, c] = a, l = {
				id: i,
				relays: o ? [o] : [],
				author: c && O(c) ? c : void 0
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
			if (a[0] === "q" && a[1] && O(a[1])) {
				let [e, n, r] = a;
				t.quotes.push({
					id: n,
					relays: r ? [r] : []
				});
			}
			a[0] === "p" && a[1] && O(a[1]) && t.profiles.push({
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
T({}, {
	fetchRelayInformation: () => Ji,
	useFetchImplementation: () => qi
});
function qi(e) {}
async function Ji(e) {
	return await (await fetch(e.replace("ws://", "http://").replace("wss://", "https://"), { headers: { Accept: "application/nostr+json" } })).json();
}
T({}, {
	getPow: () => Yi,
	minePow: () => Zi
});
function Yi(e) {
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
function Xi(e) {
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
function Zi(e, n) {
	let r = 0, a = e, o = [
		"nonce",
		r.toString(),
		n.toString()
	];
	for (a.tags.push(o);;) {
		let e = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
		e !== a.created_at && (r = 0, a.created_at = e), o[1] = (++r).toString();
		let s = i(D.encode(JSON.stringify([
			0,
			a.pubkey,
			a.created_at,
			a.kind,
			a.tags,
			a.content
		])));
		if (Xi(s) >= n) {
			a.id = t(s);
			break;
		}
	}
	return a;
}
T({}, {
	unwrapEvent: () => ka,
	unwrapManyEvents: () => Aa,
	wrapEvent: () => Da,
	wrapManyEvents: () => Oa
}), T({}, {
	createRumor: () => ba,
	createSeal: () => xa,
	createWrap: () => Sa,
	unwrapEvent: () => wa,
	unwrapManyEvents: () => Ta,
	wrapEvent: () => q,
	wrapManyEvents: () => Ca
});
var Qi = {};
T(Qi, {
	decrypt: () => fa,
	encrypt: () => da,
	getConversationKey: () => na,
	v2: () => pa
});
var $i = 1, ea = 4294967295, ta = 65536;
function na(e, t) {
	let n = f.getSharedSecret(e, s("02" + t)).subarray(1, 33);
	return De(i, n, D.encode("nip44-v2"));
}
function ra(e, t) {
	let n = Ae(i, e, t, 76);
	return {
		chacha_key: n.subarray(0, 32),
		chacha_nonce: n.subarray(32, 44),
		hmac_key: n.subarray(44, 76)
	};
}
function ia(e) {
	if (!Number.isSafeInteger(e) || e < 1) throw Error("expected positive integer");
	if (e <= 32) return 32;
	let t = 2 ** (Math.floor(Math.log2(e - 1)) + 1), n = t <= 256 ? 32 : t / 8;
	return n * (Math.floor((e - 1) / n) + 1);
}
function aa(e) {
	if (!Number.isSafeInteger(e) || e < $i || e > 65535) throw Error("invalid plaintext size: must be between 1 and 65535 bytes");
	let t = /* @__PURE__ */ new Uint8Array(2);
	return new DataView(t.buffer).setUint16(0, e, !1), t;
}
function oa(e) {
	if (!Number.isSafeInteger(e) || e < ta || e > ea) throw Error("invalid plaintext size: must be between 65536 and 4294967295 bytes");
	let t = /* @__PURE__ */ new Uint8Array(4);
	return new DataView(t.buffer).setUint32(0, e, !1), t;
}
function sa(e) {
	let t = D.encode(e), r = t.length;
	if (r < $i || r > ea) throw Error("invalid plaintext size: must be between 1 and 4294967295 bytes");
	let i = r >= ta ? n(new Uint8Array([0, 0]), oa(r)) : aa(r), a = new Uint8Array(ia(r) - r);
	return n(i, t, a);
}
function ca(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint16(0), r, i;
	if (n === 0) {
		if (r = t.getUint32(2), r < ta) throw Error("invalid padding");
		i = 6;
	} else r = n, i = 2;
	let a = e.subarray(i, i + r);
	if (r < $i || r > ea || a.length !== r || e.length !== i + ia(r)) throw Error("invalid padding");
	return E.decode(a);
}
function la(e, t, r) {
	if (r.length !== 32) throw Error("AAD associated data must be 32 bytes");
	let a = n(r, t);
	return c(i, e, a);
}
function ua(e) {
	if (typeof e != "string") throw Error("payload must be a valid string");
	let t = e.length;
	if (t < 132) throw Error("invalid payload length: " + t);
	if (e[0] === "#") throw Error("unknown encryption version");
	let n;
	try {
		n = u.decode(e);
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
function da(e, t, i = r(32)) {
	let { chacha_key: a, chacha_nonce: o, hmac_key: s } = ra(t, i), c = sa(e), l = ne(a, o, c), d = la(s, l, i);
	return u.encode(n(new Uint8Array([2]), i, l, d));
}
function fa(e, t) {
	let { nonce: n, ciphertext: r, mac: i } = ua(e), { chacha_key: a, chacha_nonce: o, hmac_key: s } = ra(t, n), c = la(s, r, n);
	if (!te(c, i)) throw Error("invalid MAC");
	return ca(ne(a, o, r));
}
var pa = {
	utils: {
		getConversationKey: na,
		calcPaddedLen: ia,
		pad: sa,
		unpad: ca
	},
	encrypt: da,
	decrypt: fa
}, ma = 172800, ha = () => Math.round(Date.now() / 1e3), ga = () => Math.round(ha() - Math.random() * ma), _a = (e, t) => na(e, t), va = (e, t, n) => da(JSON.stringify(e), _a(t, n)), ya = (e, t) => JSON.parse(fa(e.content, _a(t, e.pubkey)));
function ba(e, t) {
	let n = {
		created_at: ha(),
		content: "",
		tags: [],
		...e,
		pubkey: N(t)
	};
	return n.id = j(n), n;
}
function xa(e, t, n) {
	return P({
		kind: B,
		content: va(e, t, n),
		created_at: ga(),
		tags: []
	}, t);
}
function Sa(e, t) {
	let n = Be();
	return P({
		kind: V,
		content: va(e, n, t),
		created_at: ga(),
		tags: [["p", t]]
	}, n);
}
function q(e, t, n) {
	return Sa(xa(ba(e, t), t, n), n);
}
function Ca(e, t, n) {
	if (!n || n.length === 0) throw Error("At least one recipient is required.");
	let r = [q(e, t, N(t))];
	return n.forEach((n) => {
		r.push(q(e, t, n));
	}), r;
}
function wa(e, t) {
	if (e.kind !== V) throw Error(`unexpected wrap kind ${e.kind}, expected ${V}`);
	let n = ya(e, t);
	if (n.kind !== B) throw Error(`unexpected seal kind ${n.kind}, expected ${B}`);
	if (!F(n)) throw Error("seal signature is invalid");
	let r = ya(n, t);
	if (r.pubkey !== n.pubkey) throw Error(`rumor pubkey ${r.pubkey} does not match seal pubkey ${n.pubkey}`);
	return r;
}
function Ta(e, t) {
	let n = [];
	return e.forEach((e) => {
		try {
			n.push(wa(e, t));
		} catch {}
	}), n.sort((e, t) => e.created_at - t.created_at), n;
}
function Ea(e, t, n, r) {
	let i = {
		created_at: Math.ceil(Date.now() / 1e3),
		kind: rt,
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
function Da(e, t, n, r, i) {
	return q(Ea(t, n, r, i), e, t.publicKey);
}
function Oa(e, t, n, r, i) {
	if (!t || t.length === 0) throw Error("At least one recipient is required.");
	return [{ publicKey: N(e) }, ...t].map((t) => Da(e, t, n, r, i));
}
var ka = wa, Aa = Ta;
T({}, {
	finishRepostEvent: () => ja,
	getRepostedEvent: () => Na,
	getRepostedEventPointer: () => Ma
});
function ja(e, t, n, r) {
	let i, a = [
		...e.tags ?? [],
		[
			"e",
			t.id,
			n
		],
		["p", t.pubkey]
	];
	return t.kind === qe ? i = R : (i = at, a.push(["k", String(t.kind)])), P({
		kind: i,
		tags: a,
		content: e.content === "" || t.tags?.find((e) => e[0] === "-") ? "" : JSON.stringify(t),
		created_at: e.created_at
	}, r);
}
function Ma(e) {
	if (![R, at].includes(e.kind)) return;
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
function Na(e, { skipVerification: t } = {}) {
	let n = Ma(e);
	if (n === void 0 || e.content === "") return;
	let r;
	try {
		r = JSON.parse(e.content);
	} catch {
		return;
	}
	if (r.id === n.id && (t || F(r))) return r;
}
T({}, {
	NOSTR_URI_REGEX: () => Pa,
	parse: () => Ia,
	test: () => Fa
});
var Pa = RegExp(`nostr:(${Ei.source})`);
function Fa(e) {
	return typeof e == "string" && RegExp(`^${Pa.source}$`).test(e);
}
function Ia(e) {
	let t = e.match(RegExp(`^${Pa.source}$`));
	if (!t) throw Error(`Invalid Nostr URI: ${e}`);
	return {
		uri: t[0],
		value: t[1],
		decoded: U(t[1])
	};
}
T({}, { parse: () => Ua });
function La(e) {
	if (e) return /^\d+$/.test(e) ? parseInt(e, 10) : e;
}
function Ra(e, t) {
	let n = e.indexOf(":"), r = e.indexOf(":", n + 1);
	if (n === -1 || r === -1) return;
	let i = parseInt(e.slice(0, n), 10);
	if (Number.isNaN(i)) return;
	let a = e.slice(n + 1, r);
	if (O(a)) return {
		kind: i,
		pubkey: a,
		identifier: e.slice(r + 1),
		relays: t ? [t] : []
	};
}
function za(e) {
	switch (e[0]) {
		case "E":
		case "e": return !e[1] || !O(e[1]) ? void 0 : {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && O(e[3]) ? e[3] : void 0
		};
		case "A":
		case "a": return e[1] ? Ra(e[1], e[2]) : void 0;
		case "I":
		case "i": return e[1] ? {
			value: e[1],
			hint: e[2]
		} : void 0;
	}
}
function Ba(e) {
	if (e[1]) {
		if (e[1].includes(":")) return Ra(e[1], e[2]);
		if (O(e[1])) return {
			id: e[1],
			relays: e[2] ? [e[2]] : [],
			author: e[3] && O(e[3]) ? e[3] : void 0
		};
	}
}
function Va(e) {
	return e.findLast((e) => e.tagName === "A" || e.tagName === "a")?.pointer || e.findLast((e) => e.tagName === "I" || e.tagName === "i")?.pointer || e.findLast((e) => e.tagName === "E" || e.tagName === "e")?.pointer;
}
function Ha(e, t) {
	if (!e || !("id" in e) || !e.author) return;
	let n = t.find((t) => t.pubkey === e.author);
	n && n.relays && (e.relays ||= [], n.relays.forEach((t) => {
		e.relays.indexOf(t) === -1 && e.relays.push(t);
	}), n.relays = e.relays);
}
function Ua(e) {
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
		let e = za(i);
		e && n.push({
			tagName: i[0],
			pointer: e
		});
	} else if ((i[0] === "e" || i[0] === "a" || i[0] === "i") && i[1]) {
		let e = za(i);
		e && r.push({
			tagName: i[0],
			pointer: e
		});
	} else if (i[0] === "K") t.rootKind = La(i[1]);
	else if (i[0] === "k") t.replyKind = La(i[1]);
	else if (i[0] === "q") {
		let e = Ba(i);
		e && t.quotes.push(e);
	} else (i[0] === "P" || i[0] === "p") && i[1] && O(i[1]) && t.profiles.push({
		pubkey: i[1],
		relays: i[2] ? [i[2]] : []
	});
	return t.root = Va(n), t.reply = Va(r), Ha(t.root, t.profiles), Ha(t.reply, t.profiles), t.quotes.forEach((e) => Ha(e, t.profiles)), t;
}
T({}, {
	finishReactionEvent: () => Wa,
	getReactedEventPointer: () => Ga
});
function Wa(e, t, n) {
	let r = t.tags.filter((e) => e.length >= 2 && (e[0] === "e" || e[0] === "p"));
	return P({
		...e,
		kind: z,
		tags: [
			...e.tags ?? [],
			...r,
			["e", t.id],
			["p", t.pubkey]
		],
		content: e.content ?? "+"
	}, n);
}
function Ga(e) {
	if (e.kind !== z) return;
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
T({}, { parse: () => Ya });
var Ka = /\W/m, qa = /[^\w\/] |[^\w\/]$|$|,| /m, Ja = 42;
function* Ya(e) {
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
	mainloop: for (; i < n;) {
		let a = e.indexOf(":", i), o = e.indexOf("#", i);
		if (a === -1 && o === -1) break mainloop;
		if (a === -1 || o >= 0 && o < a) {
			if (o === 0 || e[o - 1].match(Ka)) {
				let t = e.slice(o + 1, o + Ja).match(Ka), a = t ? o + 1 + t.index : n;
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
				}, i = a, r = i;
				continue mainloop;
			}
			i = o + 1;
			continue mainloop;
		}
		if (e.slice(a - 5, a) === "nostr") {
			let t = e.slice(a + 60).match(Ka), o = t ? a + 60 + t.index : n;
			try {
				let t, { data: n, type: s } = U(e.slice(a + 1, o));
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
				}, i = o, r = i;
				continue mainloop;
			} catch {
				i = a + 1;
				continue mainloop;
			}
		}
		if (e.slice(a - 5, a) === "https" || e.slice(a - 4, a) === "http") {
			let t = e.slice(a + 4).match(qa), o = t ? a + 4 + t.index : n, s = e[a - 1] === "s" ? 5 : 4;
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
					}, i = o, r = i;
					continue mainloop;
				}
				if (/\.(mp4|avi|webm|mkv|mov)$/i.test(t.pathname)) {
					yield {
						type: "video",
						url: t.toString(),
						start: a - s,
						end: o
					}, i = o, r = i;
					continue mainloop;
				}
				if (/\.(mp3|aac|ogg|opus|wav|flac)$/i.test(t.pathname)) {
					yield {
						type: "audio",
						url: t.toString(),
						start: a - s,
						end: o
					}, i = o, r = i;
					continue mainloop;
				}
				yield {
					type: "url",
					url: t.toString(),
					start: a - s,
					end: o
				}, i = o, r = i;
				continue mainloop;
			} catch {
				i = o + 1;
				continue mainloop;
			}
		}
		if (e.slice(a - 3, a) === "wss" || e.slice(a - 2, a) === "ws") {
			let t = e.slice(a + 4).match(qa), o = t ? a + 4 + t.index : n, s = e[a - 1] === "s" ? 3 : 2;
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
				}, i = o, r = i;
				continue mainloop;
			} catch {
				i = o + 1;
				continue mainloop;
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
				}, i = a + o.shortcode.length + 2, r = i;
				continue mainloop;
			}
		}
		i = a + 1;
		continue mainloop;
	}
	r !== n && (yield {
		type: "text",
		text: e.slice(r),
		start: r,
		end: n
	});
}
T({}, {
	channelCreateEvent: () => Xa,
	channelHideMessageEvent: () => $a,
	channelMessageEvent: () => Qa,
	channelMetadataEvent: () => Za,
	channelMuteUserEvent: () => eo
});
var Xa = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return P({
		kind: dt,
		tags: [...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, Za = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return P({
		kind: ft,
		tags: [["e", e.channel_create_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, Qa = (e, t) => {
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
	]), P({
		kind: pt,
		tags: [...n, ...e.tags ?? []],
		content: e.content,
		created_at: e.created_at
	}, t);
}, $a = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return P({
		kind: mt,
		tags: [["e", e.channel_message_event_id], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
}, eo = (e, t) => {
	let n;
	if (typeof e.content == "object") n = JSON.stringify(e.content);
	else if (typeof e.content == "string") n = e.content;
	else return;
	return P({
		kind: ht,
		tags: [["p", e.pubkey_to_mute], ...e.tags ?? []],
		content: n,
		created_at: e.created_at
	}, t);
};
T({}, {
	EMOJI_SHORTCODE_REGEX: () => to,
	matchAll: () => ro,
	regex: () => no,
	replaceAll: () => io
});
var to = /:(\w+):/, no = () => RegExp(`\\B${to.source}\\B`, "g");
function* ro(e) {
	let t = e.matchAll(no());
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
function io(e, t) {
	return e.replaceAll(no(), (e, n) => t({
		shortcode: e,
		name: n
	}));
}
T({}, {
	useFetchImplementation: () => oo,
	validateGithub: () => so
});
var ao;
try {
	ao = fetch;
} catch {}
function oo(e) {
	ao = e;
}
async function so(e, t, n) {
	try {
		return await (await ao(`https://gist.github.com/${t}/${n}/raw`)).text() === `Verifying that I control the following Nostr public key: ${e}`;
	} catch {
		return !1;
	}
}
T({}, {
	makeNwcRequestEvent: () => lo,
	parseConnectionString: () => co
});
function co(e) {
	let { host: t, pathname: n, searchParams: r } = new URL(e), i = n || t, a = r.getAll("relay"), o = r.get("secret");
	if (!i || a.length === 0 || !o) throw Error("invalid connection string");
	return {
		pubkey: i,
		relay: a[0],
		relays: a,
		secret: o
	};
}
async function lo(e, t, n) {
	let r = Li(t, e, JSON.stringify({
		method: "pay_invoice",
		params: { invoice: n }
	}));
	return P({
		kind: rr,
		created_at: Math.round(Date.now() / 1e3),
		content: r,
		tags: [["p", e]]
	}, t);
}
T({}, { normalizeIdentifier: () => uo });
function uo(e) {
	return e = e.trim().toLowerCase(), e = e.normalize("NFKC"), Array.from(e).map((e) => /\p{Letter}/u.test(e) || /\p{Number}/u.test(e) ? e : "-").join("");
}
T({}, {
	getSatoshisAmountFromBolt11: () => vo,
	getZapEndpoint: () => mo,
	makeZapReceipt: () => _o,
	makeZapRequest: () => ho,
	useFetchImplementation: () => po,
	validateZapRequest: () => go
});
var fo;
try {
	fo = fetch;
} catch {}
function po(e) {
	fo = e;
}
async function mo(e) {
	try {
		let t = "", { lud06: n, lud16: r } = JSON.parse(e.content);
		if (r) {
			let [e, n] = r.split("@");
			t = new URL(`/.well-known/lnurlp/${e}`, `https://${n}`).toString();
		} else if (n) {
			let { words: e } = a.decode(n, 1e3), r = a.fromWords(e);
			t = E.decode(r);
		} else return null;
		let i = await (await fo(t)).json();
		if (i.allowsNostr && i.nostrPubkey) return i.callback;
	} catch {}
	return null;
}
function ho(e) {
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
		if (t.tags.push(["e", e.event.id]), I(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (L(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function go(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return "Invalid zap request JSON.";
	}
	if (!A(t)) return "Zap request is not a valid Nostr event.";
	if (!F(t)) return "Invalid signature on zap request.";
	let n = t.tags.find(([e, t]) => e === "p" && t);
	if (!n) return "Zap request doesn't have a 'p' tag.";
	if (!O(n[1])) return "Zap request 'p' tag is not valid hex.";
	let r = t.tags.find(([e, t]) => e === "e" && t);
	return r && !O(r[1]) ? "Zap request 'e' tag is not valid hex." : t.tags.find(([e, t]) => e === "relays" && t) ? null : "Zap request doesn't have a 'relays' tag.";
}
function _o({ zapRequest: e, preimage: t, bolt11: n, paidAt: r }) {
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
function vo(e) {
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
T({}, {
	Negentropy: () => wo,
	NegentropyStorageVector: () => Co,
	NegentropySync: () => Do
});
var yo = 97, J = 32, bo = 16, Y = {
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
function xo(e) {
	return $(e, 1)[0];
}
function $(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var So = class {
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
			c += t, c += s, c > 4294967295 && (n = 1), r.setUint32(a, c | 0, !0), t = n, n = 0;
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
		return t.extend(this.buf), t.extend(Q(e)), i(t.unwrap()).subarray(0, bo);
	}
}, Co = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		let n = s(t);
		if (n.byteLength !== J) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: n
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(Eo);
		for (let e = 1; e < this.items.length; e++) if (Eo(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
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
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => Eo(e, n) < 0);
	}
	fingerprint(e, t) {
		let n = new So();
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
}, wo = class {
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
		return e.extend(new Uint8Array([yo])), this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), t(e.unwrap());
	}
	reconcile(e, n, r) {
		let i = new X(s(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let a = new X();
		a.extend(new Uint8Array([yo]));
		let o = xo(i);
		if (o < 96 || o > 111) throw Error("invalid negentropy protocol version byte");
		if (o !== yo) throw Error("unsupported negentropy protocol version requested: " + (o - 96));
		let c = this.storage.size(), l = this._bound(0), u = 0, d = !1;
		for (; i.length !== 0;) {
			let e = new X(), o = () => {
				d && (d = !1, e.extend(this.encodeBound(l)), e.extend(Q(Y.Skip)));
			}, s = this.decodeBound(i), f = Z(i), p = u, m = this.storage.findLowerBound(u, c, s);
			if (f === Y.Skip) d = !0;
			else if (f === Y.Fingerprint) To($(i, bo), this.storage.fingerprint(p, m)) === 0 ? d = !0 : (o(), this.splitRange(p, m, s, e));
			else if (f === Y.IdList) {
				let e = Z(i), a = {};
				for (let n = 0; n < e; n++) {
					let e = $(i, J);
					a[t(e)] = e;
				}
				if (d = !0, this.storage.iterate(p, m, (e) => {
					let r = e.id, i = t(r);
					return a[i] ? delete a[t(r)] : n?.(i), !0;
				}), r) for (let e of Object.values(a)) r(t(e));
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(a.length + e.length)) {
				let e = this.storage.fingerprint(m, c);
				a.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), a.extend(Q(Y.Fingerprint)), a.extend(e);
				break;
			}
			a.extend(e), u = m, l = s;
		}
		return a.length === 1 ? null : t(a.unwrap());
	}
	splitRange(e, t, n, r) {
		let i = t - e;
		if (i < 32) r.extend(this.encodeBound(n)), r.extend(Q(Y.IdList)), r.extend(Q(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = this.storage.fingerprint(s, s + i);
				s += i;
				let l;
				if (s === t) l = n;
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
function To(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function Eo(e, t) {
	return e.timestamp === t.timestamp ? To(e.id, t.id) : e.timestamp - t.timestamp;
}
var Do = class {
	relay;
	storage;
	neg;
	filter;
	subscription;
	onhave;
	onneed;
	constructor(e, t, n, r = {}) {
		this.relay = e, this.storage = t, this.neg = new wo(t), this.onhave = r.onhave, this.onneed = r.onneed, this.filter = n, this.subscription = this.relay.prepareSubscription([{}], { label: r.label || "negentropy" }), this.subscription.oncustom = (e) => {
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
T({}, {
	getToken: () => ko,
	hashPayload: () => Io,
	unpackEventFromToken: () => jo,
	validateEvent: () => Ro,
	validateEventKind: () => No,
	validateEventMethodTag: () => Fo,
	validateEventPayloadTag: () => Lo,
	validateEventTimestamp: () => Mo,
	validateEventUrlTag: () => Po,
	validateToken: () => Ao
});
var Oo = "Nostr ";
async function ko(e, t, n, r = !1, i) {
	let a = {
		kind: sr,
		tags: [["u", e], ["method", t]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	i && a.tags.push(["payload", Io(i)]);
	let o = await n(a);
	return (r ? Oo : "") + u.encode(D.encode(JSON.stringify(o)));
}
async function Ao(e, t, n) {
	return await Ro(await jo(e).catch((e) => {
		throw e;
	}), t, n).catch((e) => {
		throw e;
	});
}
async function jo(e) {
	if (!e) throw Error("Missing token");
	e = e.replace(Oo, "");
	let t = E.decode(u.decode(e));
	if (!t || t.length === 0 || !t.startsWith("{")) throw Error("Invalid token");
	return JSON.parse(t);
}
function Mo(e) {
	return e.created_at ? Math.abs(Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) - e.created_at) < 60 : !1;
}
function No(e) {
	return e.kind === sr;
}
function Po(e, t) {
	let n = e.tags.find((e) => e[0] === "u");
	return n ? n.length > 0 && n[1] === t : !1;
}
function Fo(e, t) {
	let n = e.tags.find((e) => e[0] === "method");
	return n ? n.length > 0 && n[1].toLowerCase() === t.toLowerCase() : !1;
}
function Io(e) {
	let n = i(D.encode(JSON.stringify(e)));
	return t(n);
}
function Lo(e, t) {
	let n = e.tags.find((e) => e[0] === "payload");
	if (!n) return !1;
	let r = Io(t);
	return n.length > 0 && n[1] === r;
}
async function Ro(e, t, n, r) {
	if (!F(e)) throw Error("Invalid nostr event, signature invalid");
	if (!No(e)) throw Error("Invalid nostr event, kind invalid");
	if (!Mo(e)) throw Error("Invalid nostr event, created_at timestamp invalid");
	if (!Po(e, t)) throw Error("Invalid nostr event, url tag invalid");
	if (!Fo(e, n)) throw Error("Invalid nostr event, method tag invalid");
	if (r && typeof r == "object" && Object.keys(r).length > 0 && !Lo(e, r)) throw Error("Invalid nostr event, payload tag does not match request body hash");
	return !0;
}
export { Ci as a, F as c, ae as d, oe as f, gi as i, Ae as l, N as n, Qi as o, Ve as r, A as s, j as t, De as u };
