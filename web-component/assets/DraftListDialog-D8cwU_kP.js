import { $ as e, A as t, B as n, Ct as r, D as i, Dt as a, F as o, J as s, K as c, M as l, Nt as u, Ot as d, Pt as f, Q as p, R as m, U as h, V as g, Z as _, a as v, bt as y, f as ee, ft as b, gt as te, ht as x, it as S, lt as C, mt as w, n as T, o as ne, pt as E, q as re, r as D, s as ie, t as ae, ut as oe, vt as O, x as se, z as ce } from "./index-client-CqCiFHFs.js";
import { Y as le } from "./create-id-Cd4xXLEB.js";
import { d as k, i as A } from "./nostrUtils-DRxQpqWo.js";
import { n as ue, t as j } from "./Button-CTMIHhRx.js";
import { t as de } from "./dialog-close-BcYDUwIe.js";
import { r as fe } from "./editorStore.svelte-C8fHZBfQ.js";
import { F as pe, I as me, L as M, M as he, N as ge, P as _e, j as ve, lt as ye } from "./App-DLNzR2tf.js";
import { t as be } from "./DialogWrapper-BkM7GJRd.js";
import { t as N } from "./domSanitizer-C8kgN5cU.js";
import { t as xe } from "./InfoPopoverButton-ABQlT_jE.js";
import { n as Se } from "./listEdgeObserver-CA9yoaAx.js";
function P(e) {
	return e ? N(e).trim() : "";
}
function F(e) {
	return e.length <= 16 ? e : k(e, 10, 4);
}
function I(e) {
	return e ? A(e) : "";
}
function L(e) {
	return e.authorDisplayName?.trim() || I(e.authorPubkey) || F(e.eventId);
}
function R(e) {
	let t = M(e);
	return t.name?.trim() || `ID: ${F(t.eventId)}`;
}
function z(e) {
	return "reply" in e || "quotes" in e;
}
function B(e) {
	return e ? z(e) ? e.reply ?? null : e.mode === "reply" ? e : null : null;
}
function V(e) {
	return e ? z(e) ? e.quotes : e.mode === "quote" ? [e] : [] : [];
}
function H(e, t, n) {
	let r = me(e.content, e.galleryItems, n), i = r.firstLine.trim(), a = [];
	r.hasImage && a.push(t.image), r.hasVideo && a.push(t.video);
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
		let n = M(e.channelData);
		r.push({
			kind: "channel",
			label: t.channel,
			name: R(e.channelData),
			detail: P(n.about)
		});
	}
	let i = B(e.replyQuoteData);
	i && r.push({
		kind: "reply",
		label: t.reply,
		name: L(i),
		detail: P(i.referencedEvent?.content)
	}), V(e.replyQuoteData).forEach((e) => {
		r.push({
			kind: "quote",
			label: t.quote,
			name: L(e),
			detail: P(e.referencedEvent?.content)
		});
	});
	let a = H(e, t, n);
	return {
		title: r.length > 0 ? r.map((e) => `${e.label}: ${e.name}`).join(" / ") : a || e.preview,
		bodyPreview: a,
		contexts: r
	};
}
var we = s("<div class=\"save-draft-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"btn-text\"> </span>", 1), Te = s("<div class=\"xmark-icon svg-icon svelte-1gnpyqn\"></div>"), Ee = s("<div class=\"dialog-footer-actions svelte-1gnpyqn\"><!></div> <!>", 1), De = s("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"delete-all-label\"> </span>", 1), Oe = s("<div class=\"load-error svelte-1gnpyqn\"><div role=\"alert\"> </div> <!></div>"), U = s("<div class=\"empty-message svelte-1gnpyqn\"> </div>"), ke = s("<div class=\"thumbtack-icon svg-icon svelte-1gnpyqn\"></div>"), Ae = s("<span class=\"context-detail svelte-1gnpyqn\"> </span>"), je = s("<span><span class=\"preview-mode-icon svg-icon svelte-1gnpyqn\"></span> <span class=\"context-name svelte-1gnpyqn\"> </span> <!></span>"), Me = s("<span class=\"draft-preview svelte-1gnpyqn\"> </span>"), Ne = s("<span class=\"draft-context-list svelte-1gnpyqn\"></span> <!>", 1), Pe = s("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div>"), Fe = s("<li class=\"draft-item svelte-1gnpyqn\"><!> <button type=\"button\" class=\"draft-content svelte-1gnpyqn\"><span class=\"draft-main svelte-1gnpyqn\"><!></span> <span class=\"draft-timestamp svelte-1gnpyqn\"> </span></button> <!></li>"), Ie = s("<div class=\"draft-list-sentinel svelte-1gnpyqn\" aria-hidden=\"true\"></div>"), Le = s("<ul class=\"draft-list svelte-1gnpyqn\"></ul> <!>", 1), Re = s("<div class=\"dialog-heading-container svelte-1gnpyqn\"><div class=\"dialog-heading-wrapper svelte-1gnpyqn\"><h3 class=\"dialog-heading svelte-1gnpyqn\"> </h3> <!></div> <!></div> <div class=\"draft-list-container svelte-1gnpyqn\"><!></div>", 1), ze = s("<div> </div>"), Be = s("<!> <!>", 1), Ve = {
	hash: "svelte-1gnpyqn",
	code: ".draft-list-dialog {max-height:calc(100svh - 32px);overflow:hidden;}.draft-list-dialog .dialog-content {padding:0;flex:1 1 auto;min-height:0;overflow:hidden;}.dialog-heading-container.svelte-1gnpyqn {display:flex;justify-content:space-between;align-items:center;margin:0;padding:18px 16px;font-size:1.25rem;font-weight:700;color:var(--text);width:100%;border-bottom:1px solid var(--border-hr);}.dialog-heading-wrapper.svelte-1gnpyqn {display:flex;align-items:center;}.dialog-heading.svelte-1gnpyqn {margin:0;}.draft-list-container.svelte-1gnpyqn {width:100%;flex:1 1 auto;min-height:0;overflow-y:auto;}.draft-list-sentinel.svelte-1gnpyqn {height:1px;}.dialog-footer-actions.svelte-1gnpyqn {display:flex;flex-direction:column;width:100%;}.save-draft-button {width:100%;height:50px;justify-content:center;}.save-draft-icon.svelte-1gnpyqn {width:24px;height:24px;mask-image:var(--ehagaki-icon-736176655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-message.svelte-1gnpyqn {display:flex;justify-content:center;align-items:center;height:100px;color:var(--text-muted);font-size:1rem;}.load-error.svelte-1gnpyqn {display:grid;justify-items:center;gap:12px;padding:24px 16px;color:var(--text-muted);text-align:center;}.draft-list.svelte-1gnpyqn {list-style:none;margin:0;padding:0;width:100%;}.draft-item.svelte-1gnpyqn {display:flex;align-items:stretch;min-height:50px;border-bottom:1px solid var(--border-hr);&:last-child {border-bottom:none;}.delete-button {width:50px;height:auto;--btn-bg: var(--dialog-bg);.trash-icon:where(.svelte-1gnpyqn) {width:24px;height:24px;}}.pin-button {width:44px;height:auto;--btn-bg: var(--dialog-bg);.thumbtack-icon:where(.svelte-1gnpyqn) {width:20px;height:20px;opacity:0.38;transition:opacity 0.15s ease;}&.pinned .thumbtack-icon {opacity:1;}}button.draft-content:where(.svelte-1gnpyqn) {flex:1;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;--btn-bg: var(--dialog-bg);border:none;cursor:pointer;text-align:start;color:var(--text);font-size:1rem;min-width:0;height:auto;}}.draft-main.svelte-1gnpyqn {flex:1;display:grid;gap:6px;min-width:0;}.draft-preview.svelte-1gnpyqn {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.draft-preview.svelte-1gnpyqn {font-size:1rem;color:var(--text);}.draft-context-list.svelte-1gnpyqn {display:grid;gap:4px;min-width:0;}.draft-context-row.svelte-1gnpyqn {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.9rem;line-height:1.3;}.preview-mode-icon.svelte-1gnpyqn {width:18px;height:18px;flex-shrink:0;color:inherit;--svg: currentColor;--icon-hover-color: currentColor;--icon-selected-hover-color: currentColor;}.channel-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.reply-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.quote-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.context-name.svelte-1gnpyqn,\n    .context-detail.svelte-1gnpyqn {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.context-name.svelte-1gnpyqn {flex:1 1 auto;min-width:3em;}.channel-context.svelte-1gnpyqn .context-name:where(.svelte-1gnpyqn) {flex:0 1 auto;min-width:0;}.context-detail.svelte-1gnpyqn {flex:0 1 auto;min-width:0;color:var(--text-muted);}.channel-context.svelte-1gnpyqn .context-detail:where(.svelte-1gnpyqn) {flex:1 1 0;}.draft-timestamp.svelte-1gnpyqn {flex-shrink:0;font-size:1rem;font-weight:400;color:var(--text-muted);}.trash-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.thumbtack-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function W(s, p) {
	d(p, !0), l(s, Ve);
	let k = () => ie(le, "$_", A), [A, me] = ne(), M = D(p, "show", 15, !1), N = D(p, "pubkeyHex", 3, null), P = typeof IntersectionObserver < "u", F = y(te([])), I = y(20), L = y(null), R = r(() => P ? S(F).slice(0, S(I)) : S(F)), z = y("idle"), B = y("loading"), V = y(void 0), H = y(!1), W, G = 0, K = 0, q = !1;
	function He() {
		return {
			channel: k()("channelComposer.selected_label") || "チャンネル",
			reply: k()("replyQuote.reply_label") || "返信",
			quote: k()("replyQuote.quote_label") || "引用",
			image: k()("draft.media.image") || "[画像]",
			video: k()("draft.media.video") || "[動画]"
		};
	}
	let Ue = r(() => fe.postStatus), We = r(() => fe.isUploading), J = r(() => S(B) === "ready" && S(V) !== void 0 && S(V) === N()), Ge = r(() => !p.canSaveDraft || S(Ue).sending || S(We) || S(z) !== "idle" || !S(J)), Y = r(() => S(z) !== "idle" || !S(J));
	function X() {
		M(!1), p.onClose?.();
	}
	ye(() => M(), X, !0);
	function Ke() {
		W !== void 0 && (clearTimeout(W), W = void 0);
	}
	function qe() {
		Ke(), O(H, !0), W = setTimeout(() => {
			q || (O(H, !1), W = void 0);
		}, 2e3);
	}
	async function Z(e, t = !1) {
		if (!M() || e !== N()) return;
		let n = ++G;
		O(B, "loading"), t && (O(F, [], !0), O(V, void 0));
		try {
			let t = await _e({ pubkeyHex: e });
			!q && M() && e === N() && n === G && (O(F, t, !0), O(V, e, !0), O(B, "ready"));
		} catch (t) {
			!q && M() && e === N() && n === G && (O(F, [], !0), O(V, void 0), O(B, "failed")), console.error("下書き一覧の読み込みに失敗:", t);
		}
	}
	function Je(e) {
		M() && e.pubkeyHex === N() && (qe(), Z(e.pubkeyHex));
	}
	T(() => p.subscribeToDraftSaveCompleted(Je)), ae(() => {
		q = !0, G += 1, K += 1, Ke();
	}), oe(() => {
		let e = N();
		O(I, 20), M() ? (K += 1, O(z, "idle"), Z(e, !0)) : (G += 1, K += 1, O(F, [], !0), O(V, void 0), O(B, "loading"), O(z, "idle"));
	});
	function Ye(e) {
		S(Y) || S(V) !== N() || (p.onApplyDraft(e), X());
	}
	async function Xe() {
		if (S(Ge)) return;
		let e = N(), t = ++K;
		O(z, "saving");
		try {
			await p.onSaveDraft();
		} finally {
			!q && t === K && e === N() && O(z, "idle");
		}
	}
	async function Q(e) {
		if (S(Y) || S(V) === void 0 || S(V) !== N()) return;
		let t = S(V), n = ++K;
		O(z, "mutating-list");
		try {
			if (await e({ pubkeyHex: t }), q || n !== K || t !== N()) return;
			await Z(t);
		} catch (e) {
			console.error("下書き一覧の更新に失敗:", e);
		} finally {
			!q && n === K && t === N() && O(z, "idle");
		}
	}
	async function Ze(e) {
		await Q((t) => he(e, t));
	}
	async function Qe(e) {
		await Q((t) => pe(e.id, !e.pinned, t));
	}
	async function $e() {
		await Q((e) => ve(e));
	}
	function et() {
		M() && S(B) === "failed" && Z(N(), !0);
	}
	function tt() {
		return !M() || !S(J) || S(I) >= S(F).length ? !1 : (O(I, S(I) + 20), !0);
	}
	var nt = Be(), $ = E(nt);
	{
		let a = (e) => {
			var t = Ee(), n = E(t), i = b(n);
			{
				let e = r(() => k()("draft.save") || "下書き保存");
				j(i, {
					className: "save-draft-button",
					variant: "primary",
					shape: "square",
					contentLayout: "iconText",
					get ariaLabel() {
						return S(e);
					},
					get disabled() {
						return S(Ge);
					},
					onClick: Xe,
					children: (e, t) => {
						var n = we(), r = x(E(n), 2), i = w(r, !0);
						C((e) => h(i, e), [() => k()("draft.save") || "下書き保存"]), c(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			f(n);
			var a = x(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = r(() => k()("global.close") || "閉じる");
						j(e, v(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return S(t);
							},
							children: (e, t) => {
								var n = Te();
								C((e) => se(n, "aria-label", e), [() => k()("global.close") || "閉じる"]), c(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				o(a, () => de, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			c(e, t);
		}, s = r(() => k()("draft.list_title") || "下書き一覧"), l = r(() => k()("draft.list_description") || "保存した下書きを選択して復元");
		be($, {
			onOpenChange: (e) => !e && X(),
			get title() {
				return S(s);
			},
			get description() {
				return S(l);
			},
			contentClass: "draft-list-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return M();
			},
			set open(e) {
				M(e);
			},
			footer: a,
			children: (a, o) => {
				var s = Re(), l = E(s), d = b(l), p = b(d), v = w(p, !0), y = x(p, 2);
				{
					let e = r(() => k()("draft.info") || "下書き情報");
					xe(y, {
						side: "bottom",
						sideOffset: 8,
						get ariaLabel() {
							return S(e);
						},
						children: (e, t) => {
							u();
							var n = _();
							C((e) => h(n, e), [() => k()("draft.info") || "下書きはブラウザに保存されます。ブラウザのデータを削除したり、ログアウトすると下書きは削除されます。"]), c(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				f(d);
				var te = x(d, 2);
				{
					let e = r(() => k()("draft.delete_all") || "全て削除");
					j(te, {
						className: "delete-all-button",
						variant: "default",
						shape: "rounded",
						get ariaLabel() {
							return S(e);
						},
						get disabled() {
							return S(Y);
						},
						onClick: $e,
						children: (e, t) => {
							var n = De(), r = x(E(n), 2), i = w(r, !0);
							C((e) => h(i, e), [() => k()("draft.delete_all") || "全て削除"]), c(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				f(l);
				var T = x(l, 2), ne = b(T), D = (e) => {
					var t = Oe(), n = b(t), i = w(n, !0), a = x(n, 2);
					{
						let e = r(() => k()("draft.retry_load") || "再試行");
						j(a, {
							className: "retry-load-button",
							variant: "secondary",
							shape: "square",
							get ariaLabel() {
								return S(e);
							},
							onClick: et,
							children: (e, t) => {
								u();
								var n = _();
								C((e) => h(n, e), [() => k()("draft.retry_load") || "再試行"]), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					f(t), C((e) => h(i, e), [() => k()("draft.load_failed") || "下書き一覧を読み込めませんでした。"]), c(e, t);
				}, ie = (e) => {
					var t = U(), n = w(t, !0);
					C((e) => h(n, e), [() => k()("loadingPlaceholder.loading") || "読み込み中..."]), c(e, t);
				}, ae = (e) => {
					var t = U(), n = w(t, !0);
					C((e) => h(n, e), [() => k()("draft.no_drafts") || "下書きがありません"]), c(e, t);
				}, oe = (a) => {
					var o = Le(), s = E(o);
					m(s, 21, () => S(R), (e) => e.id, (t, n) => {
						let a = r(() => Ce(S(n), He(), document));
						var o = Fe(), s = b(o);
						{
							let e = r(() => `pin-button ${S(n).pinned ? "pinned" : ""}`), t = r(() => S(n).pinned ? k()("draft.unpin") || "ピン留めを解除" : k()("draft.pin") || "ピン留め"), i = r(() => S(n).pinned ? "true" : "false");
							j(s, {
								get className() {
									return S(e);
								},
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return S(t);
								},
								get "aria-pressed"() {
									return S(i);
								},
								get disabled() {
									return S(Y);
								},
								onClick: () => void Qe(S(n)),
								children: (e, t) => {
									var n = ke();
									c(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						var l = x(s, 2), u = b(l), d = b(u), p = (e) => {
							var t = Ne(), n = E(t);
							m(n, 21, () => S(a).contexts, ce, (e, t) => {
								var n = je();
								let r;
								var a = x(b(n), 2), o = w(a, !0), s = x(a, 2), l = (e) => {
									var n = Ae(), r = w(n, !0);
									C(() => h(r, S(t).detail)), c(e, n);
								};
								g(s, (e) => {
									S(t).detail && e(l);
								}), f(n), C(() => {
									r = i(n, 1, "draft-context-row svelte-1gnpyqn", null, r, {
										"channel-context": S(t).kind === "channel",
										"reply-context": S(t).kind === "reply",
										"quote-context": S(t).kind === "quote"
									}), h(o, S(t).name);
								}), c(e, n);
							}), f(n);
							var r = x(n, 2), o = (e) => {
								var t = Me(), n = w(t, !0);
								C(() => h(n, S(a).bodyPreview)), c(e, t);
							};
							g(r, (e) => {
								S(a).bodyPreview && e(o);
							}), c(e, t);
						}, _ = (e) => {
							var t = Me(), n = w(t, !0);
							C(() => h(n, S(a).title)), c(e, t);
						};
						g(d, (e) => {
							S(a).contexts.length > 0 ? e(p) : e(_, -1);
						}), f(u);
						var v = x(u, 2), y = w(v, !0);
						f(l);
						var ee = x(l, 2);
						{
							let e = r(() => k()("draft.delete") || "削除");
							j(ee, {
								className: "delete-button",
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return S(e);
								},
								get disabled() {
									return S(Y);
								},
								onClick: () => void Ze(S(n).id),
								children: (e, t) => {
									var n = Pe();
									c(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						f(o), C((e) => {
							l.disabled = S(Y), h(y, e);
						}, [() => ge(S(n).timestamp)]), e("click", l, () => Ye(S(n))), c(t, o);
					}), f(s);
					var l = x(s, 2), u = (e) => {
						var r = re(), i = E(r);
						n(i, () => S(I), (e) => {
							var n = Ie();
							t(n, () => (e) => Se(S(L), e, tt)), c(e, n);
						}), c(e, r);
					};
					g(l, (e) => {
						M() && S(R).length < S(F).length && e(u);
					}), c(a, o);
				};
				g(ne, (e) => {
					S(B) === "failed" ? e(D) : S(B) === "loading" || S(V) !== N() ? e(ie, 1) : S(B) === "ready" && S(V) === N() && S(F).length === 0 ? e(ae, 2) : S(B) === "ready" && S(V) === N() && e(oe, 3);
				}), f(T), ee(T, (e) => O(L, e), () => S(L)), C((e) => h(v, e), [() => k()("draft.title") || "下書き"]), c(a, s);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var rt = x($, 2);
	ue(rt, {
		get show() {
			return S(H);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = ze(), r = w(n, !0);
			C((e) => h(r, e), [() => k()("draft.saved") || "下書きを保存しました"]), c(e, n);
		},
		$$slots: { default: !0 }
	}), c(s, nt), a(), me();
}
p(["click"]);
export { W as default };
