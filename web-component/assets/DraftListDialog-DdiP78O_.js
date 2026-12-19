import { $ as e, A as t, At as n, B as r, D as i, F as a, Ft as o, It as s, J as c, K as l, M as u, Q as d, R as ee, U as f, V as p, Z as m, _t as h, a as g, f as te, gt as _, ht as v, it as y, kt as b, lt as x, mt as S, n as ne, o as C, pt as w, q as re, r as T, s as E, t as ie, ut as ae, wt as D, x as oe, xt as O, yt as k, z as se } from "./index-client-BT0G1IZp.js";
import { Y as ce } from "./create-id-CKC7oW-9.js";
import { a as A, f as le } from "./nostrUtils-CQaga5_m.js";
import { n as ue, t as j } from "./Button-9_UETx-2.js";
import { a as M, d as N, i as P, s as F } from "./zapReceipt-B7TKK55k.js";
import { r as de } from "./editorStore.svelte-CaoHZDjM.js";
import { B as I, F as fe, I as pe, L as me, R as he, V as L, X as ge, _t as _e, xt as ve, z as ye } from "./App-CJLvP9Ut.js";
import { t as R } from "./domSanitizer-C8kgN5cU.js";
import { t as be } from "./InfoPopoverButton-De2MX-1V.js";
import { n as xe } from "./listEdgeObserver-CA9yoaAx.js";
function z(e) {
	return e ? R(e).trim() : "";
}
function B(e) {
	return e.length <= 16 ? e : le(e, 10, 4);
}
function V(e) {
	return e ? A(e) : "";
}
function H(e) {
	return M(e.referencedEvent?.kind) && !F(e.referencedEvent) ? B(e.eventId) : (P(e) ? e.authorDisplayName?.trim() : null) || V(N(e)) || B(e.eventId);
}
function U(e) {
	return M(e.referencedEvent?.kind) ? z(F(e.referencedEvent)?.comment) : z(e.referencedEvent?.content);
}
function W(e) {
	let t = L(e);
	return t.name?.trim() || `ID: ${B(t.eventId)}`;
}
function G(e) {
	return "reply" in e || "quotes" in e;
}
function K(e) {
	return e ? G(e) ? e.reply ?? null : e.mode === "reply" ? e : null : null;
}
function q(e) {
	return e ? G(e) ? e.quotes : e.mode === "quote" ? [e] : [] : [];
}
function Se(e, t, n) {
	let r = I(e.content, e.galleryItems, n), i = r.firstLine.trim(), a = [];
	r.hasImage && a.push(t.image), r.hasVideo && a.push(t.video), r.hasAudio && a.push(t.audio);
	let o = a.join("");
	if (!i) return o;
	if (!o) return i.length > 50 ? `${i.substring(0, 50)}...` : i;
	let s = `${i} ${o}`;
	if (s.length <= 50) return s;
	let c = 50 - o.length - 4;
	return c > 0 ? `${i.substring(0, c)}... ${o}` : o;
}
function Ce(e, t, n = document) {
	let r = [];
	if (e.channelData) {
		let n = L(e.channelData);
		r.push({
			kind: "channel",
			label: t.channel,
			name: W(e.channelData),
			detail: z(n.about)
		});
	}
	let i = K(e.replyQuoteData);
	i && r.push({
		kind: "reply",
		label: t.reply,
		name: H(i),
		detail: U(i)
	}), q(e.replyQuoteData).forEach((e) => {
		r.push({
			kind: "quote",
			label: t.quote,
			name: H(e),
			detail: U(e)
		});
	});
	let a = Se(e, t, n);
	return {
		title: r.length > 0 ? r.map((e) => `${e.label}: ${e.name}`).join(" / ") : a || e.preview,
		bodyPreview: a,
		contexts: r
	};
}
var we = c("<div class=\"save-draft-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"btn-text\"> </span>", 1), Te = c("<div class=\"xmark-icon svg-icon svelte-1gnpyqn\"></div>"), Ee = c("<div class=\"dialog-footer-actions svelte-1gnpyqn\"><!></div> <!>", 1), De = c("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"delete-all-label\"> </span>", 1), Oe = c("<div class=\"load-error svelte-1gnpyqn\"><div role=\"alert\"> </div> <!></div>"), ke = c("<div class=\"empty-message svelte-1gnpyqn\"> </div>"), Ae = c("<div class=\"thumbtack-icon svg-icon svelte-1gnpyqn\"></div>"), je = c("<span class=\"context-detail svelte-1gnpyqn\"> </span>"), Me = c("<span><span class=\"preview-mode-icon svg-icon svelte-1gnpyqn\"></span> <span class=\"context-name svelte-1gnpyqn\"> </span> <!></span>"), Ne = c("<span class=\"draft-preview svelte-1gnpyqn\"> </span>"), Pe = c("<span class=\"draft-context-list svelte-1gnpyqn\"></span> <!>", 1), Fe = c("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div>"), Ie = c("<li class=\"draft-item svelte-1gnpyqn\"><!> <button type=\"button\" class=\"draft-content svelte-1gnpyqn\"><span class=\"draft-main svelte-1gnpyqn\"><!></span> <span class=\"draft-timestamp svelte-1gnpyqn\"> </span></button> <!></li>"), Le = c("<div class=\"draft-list-sentinel svelte-1gnpyqn\" aria-hidden=\"true\"></div>"), Re = c("<ul class=\"draft-list svelte-1gnpyqn\"></ul> <!>", 1), ze = c("<div class=\"dialog-heading-container svelte-1gnpyqn\"><div class=\"dialog-heading-wrapper svelte-1gnpyqn\"><h3 class=\"dialog-heading svelte-1gnpyqn\"> </h3> <!></div> <!></div> <div class=\"draft-list-container svelte-1gnpyqn\"><!></div>", 1), Be = c("<div> </div>"), Ve = c("<!> <!>", 1), He = {
	hash: "svelte-1gnpyqn",
	code: ".draft-list-dialog {max-height:calc(100svh - 32px);overflow:hidden;}.draft-list-dialog .dialog-content {padding:0;flex:1 1 auto;min-height:0;overflow:hidden;}.dialog-heading-container.svelte-1gnpyqn {display:flex;justify-content:space-between;align-items:center;margin:0;padding:18px 16px;font-size:1.25rem;font-weight:700;color:var(--text);width:100%;border-bottom:1px solid var(--border-hr);}.dialog-heading-wrapper.svelte-1gnpyqn {display:flex;align-items:center;}.dialog-heading.svelte-1gnpyqn {margin:0;}.draft-list-container.svelte-1gnpyqn {width:100%;flex:1 1 auto;min-height:0;overflow-y:auto;}.draft-list-sentinel.svelte-1gnpyqn {height:1px;}.dialog-footer-actions.svelte-1gnpyqn {display:flex;flex-direction:column;width:100%;}.save-draft-button {width:100%;height:50px;justify-content:center;}.save-draft-icon.svelte-1gnpyqn {width:24px;height:24px;mask-image:var(--ehagaki-icon-736176655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-message.svelte-1gnpyqn {display:flex;justify-content:center;align-items:center;height:100px;color:var(--text-muted);font-size:1rem;}.load-error.svelte-1gnpyqn {display:grid;justify-items:center;gap:12px;padding:24px 16px;color:var(--text-muted);text-align:center;}.draft-list.svelte-1gnpyqn {list-style:none;margin:0;padding:0;width:100%;}.draft-item.svelte-1gnpyqn {display:flex;align-items:stretch;min-height:50px;border-bottom:1px solid var(--border-hr);&:last-child {border-bottom:none;}.delete-button {width:50px;height:auto;--btn-bg: var(--dialog-bg);.trash-icon:where(.svelte-1gnpyqn) {width:24px;height:24px;}}.pin-button {width:44px;height:auto;--btn-bg: var(--dialog-bg);.thumbtack-icon:where(.svelte-1gnpyqn) {width:20px;height:20px;opacity:0.38;transition:opacity 0.15s ease;}&.pinned .thumbtack-icon {opacity:1;}}button.draft-content:where(.svelte-1gnpyqn) {flex:1;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;--btn-bg: var(--dialog-bg);border:none;cursor:pointer;text-align:start;color:var(--text);font-size:1rem;min-width:0;height:auto;}}.draft-main.svelte-1gnpyqn {flex:1;display:grid;gap:6px;min-width:0;}.draft-preview.svelte-1gnpyqn {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.draft-preview.svelte-1gnpyqn {font-size:1rem;color:var(--text);}.draft-context-list.svelte-1gnpyqn {display:grid;gap:4px;min-width:0;}.draft-context-row.svelte-1gnpyqn {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.9rem;line-height:1.3;}.preview-mode-icon.svelte-1gnpyqn {width:18px;height:18px;flex-shrink:0;color:inherit;--svg: currentColor;--icon-hover-color: currentColor;--icon-selected-hover-color: currentColor;}.channel-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.reply-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.quote-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.context-name.svelte-1gnpyqn,\n    .context-detail.svelte-1gnpyqn {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.context-name.svelte-1gnpyqn {flex:1 1 auto;min-width:3em;}.channel-context.svelte-1gnpyqn .context-name:where(.svelte-1gnpyqn) {flex:0 1 auto;min-width:0;}.context-detail.svelte-1gnpyqn {flex:0 1 auto;min-width:0;color:var(--text-muted);}.channel-context.svelte-1gnpyqn .context-detail:where(.svelte-1gnpyqn) {flex:1 1 0;}.draft-timestamp.svelte-1gnpyqn {flex-shrink:0;font-size:1rem;font-weight:400;color:var(--text-muted);}.trash-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.thumbtack-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function Ue(c, d) {
	n(d, !0), u(c, He);
	let A = () => E(ce, "$_", le), [le, M] = C(), N = T(d, "show", 15, !1), P = T(d, "pubkeyHex", 3, null), F = typeof IntersectionObserver < "u", I = O(h([])), L = O(20), R = O(null), z = D(() => F ? y(I).slice(0, y(L)) : y(I)), B = O("idle"), V = O("loading"), H = O(void 0), U = O(!1), W, G = 0, K = 0, q = !1;
	function Se() {
		return {
			channel: A()("channelComposer.selected_label") || "チャンネル",
			reply: A()("replyQuote.reply_label") || "返信",
			quote: A()("replyQuote.quote_label") || "引用",
			image: A()("draft.media.image") || "[画像]",
			video: A()("draft.media.video") || "[動画]",
			audio: A()("draft.media.audio") || "[音声]"
		};
	}
	let Ue = D(() => de.postStatus), We = D(() => de.isUploading), J = D(() => y(V) === "ready" && y(H) !== void 0 && y(H) === P()), Y = D(() => !d.canSaveDraft || y(Ue).sending || y(We) || y(B) !== "idle" || !y(J)), X = D(() => y(B) !== "idle" || !y(J));
	function Z() {
		N(!1), d.onClose?.();
	}
	_e(() => N(), Z, !0);
	function Ge() {
		W !== void 0 && (clearTimeout(W), W = void 0);
	}
	function Ke() {
		Ge(), k(U, !0), W = setTimeout(() => {
			q || (k(U, !1), W = void 0);
		}, 2e3);
	}
	async function Q(e, t = !1) {
		if (!N() || e !== P()) return;
		let n = ++G;
		k(V, "loading"), t && (k(I, [], !0), k(H, void 0));
		try {
			let t = await he({ pubkeyHex: e });
			!q && N() && e === P() && n === G && (k(I, t, !0), k(H, e, !0), k(V, "ready"));
		} catch (t) {
			!q && N() && e === P() && n === G && (k(I, [], !0), k(H, void 0), k(V, "failed")), console.error("下書き一覧の読み込みに失敗:", t);
		}
	}
	function qe(e) {
		N() && e.pubkeyHex === P() && (Ke(), Q(e.pubkeyHex));
	}
	ne(() => d.subscribeToDraftSaveCompleted(qe)), ie(() => {
		q = !0, G += 1, K += 1, Ge();
	}), ae(() => {
		let e = P();
		k(L, 20), N() ? (K += 1, k(B, "idle"), Q(e, !0)) : (G += 1, K += 1, k(I, [], !0), k(H, void 0), k(V, "loading"), k(B, "idle"));
	});
	function Je(e) {
		y(X) || y(H) !== P() || (d.onApplyDraft(e), Z());
	}
	async function Ye() {
		if (y(Y)) return;
		let e = P(), t = ++K;
		k(B, "saving");
		try {
			await d.onSaveDraft();
		} finally {
			!q && t === K && e === P() && k(B, "idle");
		}
	}
	async function $(e) {
		if (y(X) || y(H) === void 0 || y(H) !== P()) return;
		let t = y(H), n = ++K;
		k(B, "mutating-list");
		try {
			if (await e({ pubkeyHex: t }), q || n !== K || t !== P()) return;
			await Q(t);
		} catch (e) {
			console.error("下書き一覧の更新に失敗:", e);
		} finally {
			!q && n === K && t === P() && k(B, "idle");
		}
	}
	async function Xe(e) {
		await $((t) => pe(e, t));
	}
	async function Ze(e) {
		await $((t) => ye(e.id, !e.pinned, t));
	}
	async function Qe() {
		await $((e) => fe(e));
	}
	function $e() {
		N() && y(V) === "failed" && Q(P(), !0);
	}
	function et() {
		return !N() || !y(J) || y(L) >= y(I).length ? !1 : (k(L, y(L) + 20), !0);
	}
	var tt = Ve(), nt = S(tt);
	{
		let n = (e) => {
			var t = Ee(), n = S(t), r = w(n);
			{
				let e = D(() => A()("draft.save") || "下書き保存");
				j(r, {
					className: "save-draft-button",
					variant: "primary",
					shape: "square",
					contentLayout: "iconText",
					get ariaLabel() {
						return y(e);
					},
					get disabled() {
						return y(Y);
					},
					onClick: Ye,
					children: (e, t) => {
						var n = we(), r = _(S(n), 2), i = v(r, !0);
						x((e) => f(i, e), [() => A()("draft.save") || "下書き保存"]), l(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			s(n);
			var i = _(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = D(() => A()("global.close") || "閉じる");
						j(e, g(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return y(t);
							},
							children: (e, t) => {
								var n = Te();
								x((e) => oe(n, "aria-label", e), [() => A()("global.close") || "閉じる"]), l(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				a(i, () => ve, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			l(e, t);
		}, c = D(() => A()("draft.list_title") || "下書き一覧"), u = D(() => A()("draft.list_description") || "保存した下書きを選択して復元");
		ge(nt, {
			onOpenChange: (e) => !e && Z(),
			get title() {
				return y(c);
			},
			get description() {
				return y(u);
			},
			contentClass: "draft-list-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return N();
			},
			set open(e) {
				N(e);
			},
			footer: n,
			children: (n, a) => {
				var c = ze(), u = S(c), d = w(u), h = w(d), g = v(h, !0), b = _(h, 2);
				{
					let e = D(() => A()("draft.info") || "下書き情報");
					be(b, {
						side: "bottom",
						sideOffset: 8,
						get ariaLabel() {
							return y(e);
						},
						children: (e, t) => {
							o();
							var n = m();
							x((e) => f(n, e), [() => A()("draft.info") || "下書きはブラウザに保存されます。ブラウザのデータを削除したり、ログアウトすると下書きは削除されます。"]), l(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				s(d);
				var ne = _(d, 2);
				{
					let e = D(() => A()("draft.delete_all") || "全て削除");
					j(ne, {
						className: "delete-all-button",
						variant: "default",
						shape: "rounded",
						get ariaLabel() {
							return y(e);
						},
						get disabled() {
							return y(X);
						},
						onClick: Qe,
						children: (e, t) => {
							var n = De(), r = _(S(n), 2), i = v(r, !0);
							x((e) => f(i, e), [() => A()("draft.delete_all") || "全て削除"]), l(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				s(u);
				var C = _(u, 2), T = w(C), E = (e) => {
					var t = Oe(), n = w(t), r = v(n, !0), i = _(n, 2);
					{
						let e = D(() => A()("draft.retry_load") || "再試行");
						j(i, {
							className: "retry-load-button",
							variant: "secondary",
							shape: "square",
							get ariaLabel() {
								return y(e);
							},
							onClick: $e,
							children: (e, t) => {
								o();
								var n = m();
								x((e) => f(n, e), [() => A()("draft.retry_load") || "再試行"]), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					s(t), x((e) => f(r, e), [() => A()("draft.load_failed") || "下書き一覧を読み込めませんでした。"]), l(e, t);
				}, ie = (e) => {
					var t = ke(), n = v(t, !0);
					x((e) => f(n, e), [() => A()("loadingPlaceholder.loading") || "読み込み中..."]), l(e, t);
				}, ae = (e) => {
					var t = ke(), n = v(t, !0);
					x((e) => f(n, e), [() => A()("draft.no_drafts") || "下書きがありません"]), l(e, t);
				}, oe = (n) => {
					var a = Re(), o = S(a);
					ee(o, 21, () => y(z), (e) => e.id, (t, n) => {
						let r = D(() => Ce(y(n), Se(), document));
						var a = Ie(), o = w(a);
						{
							let e = D(() => `pin-button ${y(n).pinned ? "pinned" : ""}`), t = D(() => y(n).pinned ? A()("draft.unpin") || "ピン留めを解除" : A()("draft.pin") || "ピン留め"), r = D(() => y(n).pinned ? "true" : "false");
							j(o, {
								get className() {
									return y(e);
								},
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return y(t);
								},
								get "aria-pressed"() {
									return y(r);
								},
								get disabled() {
									return y(X);
								},
								onClick: () => void Ze(y(n)),
								children: (e, t) => {
									var n = Ae();
									l(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						var c = _(o, 2), u = w(c), d = w(u), m = (e) => {
							var t = Pe(), n = S(t);
							ee(n, 21, () => y(r).contexts, se, (e, t) => {
								var n = Me();
								let r;
								var a = _(w(n), 2), o = v(a, !0), c = _(a, 2), u = (e) => {
									var n = je(), r = v(n, !0);
									x(() => f(r, y(t).detail)), l(e, n);
								};
								p(c, (e) => {
									y(t).detail && e(u);
								}), s(n), x(() => {
									r = i(n, 1, "draft-context-row svelte-1gnpyqn", null, r, {
										"channel-context": y(t).kind === "channel",
										"reply-context": y(t).kind === "reply",
										"quote-context": y(t).kind === "quote"
									}), f(o, y(t).name);
								}), l(e, n);
							}), s(n);
							var a = _(n, 2), o = (e) => {
								var t = Ne(), n = v(t, !0);
								x(() => f(n, y(r).bodyPreview)), l(e, t);
							};
							p(a, (e) => {
								y(r).bodyPreview && e(o);
							}), l(e, t);
						}, h = (e) => {
							var t = Ne(), n = v(t, !0);
							x(() => f(n, y(r).title)), l(e, t);
						};
						p(d, (e) => {
							y(r).contexts.length > 0 ? e(m) : e(h, -1);
						}), s(u);
						var g = _(u, 2), te = v(g, !0);
						s(c);
						var b = _(c, 2);
						{
							let e = D(() => A()("draft.delete") || "削除");
							j(b, {
								className: "delete-button",
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return y(e);
								},
								get disabled() {
									return y(X);
								},
								onClick: () => void Xe(y(n).id),
								children: (e, t) => {
									var n = Fe();
									l(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						s(a), x((e) => {
							c.disabled = y(X), f(te, e);
						}, [() => me(y(n).timestamp)]), e("click", c, () => Je(y(n))), l(t, a);
					}), s(o);
					var c = _(o, 2), u = (e) => {
						var n = re(), i = S(n);
						r(i, () => y(L), (e) => {
							var n = Le();
							t(n, () => (e) => xe(y(R), e, et)), l(e, n);
						}), l(e, n);
					};
					p(c, (e) => {
						N() && y(z).length < y(I).length && e(u);
					}), l(n, a);
				};
				p(T, (e) => {
					y(V) === "failed" ? e(E) : y(V) === "loading" || y(H) !== P() ? e(ie, 1) : y(V) === "ready" && y(H) === P() && y(I).length === 0 ? e(ae, 2) : y(V) === "ready" && y(H) === P() && e(oe, 3);
				}), s(C), te(C, (e) => k(R, e), () => y(R)), x((e) => f(g, e), [() => A()("draft.title") || "下書き"]), l(n, c);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var rt = _(nt, 2);
	ue(rt, {
		get show() {
			return y(U);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = Be(), r = v(n, !0);
			x((e) => f(r, e), [() => A()("draft.saved") || "下書きを保存しました"]), l(e, n);
		},
		$$slots: { default: !0 }
	}), l(c, tt), b(), M();
}
d(["click"]);
export { Ue as default };
