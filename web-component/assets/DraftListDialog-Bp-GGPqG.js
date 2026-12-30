import { Aa as b, Ac as A, Ja as K, La as r, Na as i, Pc as a, Qi as o, Ut as s, Ya as c, _a as l, at as u, et as d, it as f, ja as p, nt, ot as m, rt as h, tl as g, tt as _, uo as v, vr as y } from "./App-BWe8HNPG.js";
import { $ as e, A as te, C as ne, Et as x, F as S, H, Ht as w, J as re, M as ie, Ot as T, Pt as E, Q, R as ae, Rt as oe, St as se, V as ce, Vt as O, W, Y as t, _t as j, a as le, at as M, bt as N, et, f as de, k as ue, mt as tt, n as ee, o as rt, pt as P, q, r as I, s as it, t as at, vt as L, x as ot, xt as R, z as st, zt as ct } from "./index-client-w1jwvPgF.js";
import { t as lt } from "./EmptyStamp-BmVFK5Fp.js";
import { t as ut } from "./InfoPopoverButton-CamDggGK.js";
import { n as dt } from "./listEdgeObserver-CEOOeijb.js";
import { t as z } from "./domSanitizer-Cq_Fp8uF.js";
function B(e) {
	return e ? z(e).trim() : "";
}
function V(e) {
	return e.length <= 16 ? e : a(e, 10, 4);
}
function C(e) {
	var t;
	return p(e.referencedEvent?.kind) && !i(e.referencedEvent) ? V(e.eventId) : (b(e) ? e.authorDisplayName?.trim() : null) || ((t = r(e)) ? A(t) : "") || V(e.eventId);
}
function U(e) {
	return p(e.referencedEvent?.kind) ? B(i(e.referencedEvent)?.comment) : B(e.referencedEvent && o(e.referencedEvent));
}
function k(e) {
	return "reply" in e || "quotes" in e;
}
function en(e, t, n = document) {
	var r, i;
	let a = [];
	if (e.channelData) {
		let n = m(e.channelData);
		a.push({
			kind: "channel",
			label: t.channel,
			name: function(e) {
				let t = m(e);
				return t.name?.trim() || `ID: ${V(t.eventId)}`;
			}(e.channelData),
			detail: B(n.about)
		});
	}
	let o = (r = e.replyQuoteData) ? k(r) ? r.reply ?? null : r.mode === "reply" ? r : null : null;
	o && a.push({
		kind: "reply",
		label: t.reply,
		name: C(o),
		detail: U(o)
	}), ((i = e.replyQuoteData) ? k(i) ? i.quotes : i.mode === "quote" ? [i] : [] : []).forEach((e) => {
		a.push({
			kind: "quote",
			label: t.quote,
			name: C(e),
			detail: U(e)
		});
	});
	let s = function(e, t, n) {
		let r = u(e.content, e.galleryItems, n), i = r.firstLine.trim(), a = [];
		r.hasImage && a.push(t.image), r.hasVideo && a.push(t.video), r.hasAudio && a.push(t.audio);
		let o = a.join("");
		if (!i) return o;
		if (!o) return i.length > 50 ? `${i.substring(0, 50)}...` : i;
		let s = `${i} ${o}`;
		if (s.length <= 50) return s;
		let c = 50 - o.length - 4;
		return c > 0 ? `${i.substring(0, c)}... ${o}` : o;
	}(e, t, n);
	return {
		title: a.length > 0 ? a.map((e) => `${e.label}: ${e.name}`).join(" / ") : s || e.preview,
		bodyPreview: s,
		contexts: a
	};
}
var tn = t("<div class=\"save-draft-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"btn-text\"> </span>", 1), nn = t("<div class=\"xmark-icon svg-icon svelte-1gnpyqn\"></div>"), rn = t("<div class=\"dialog-footer-actions svelte-1gnpyqn\"><!></div> <!>", 1), an = t("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"delete-all-label\"> </span>", 1), on = t("<div class=\"load-error svelte-1gnpyqn\"><div role=\"alert\"> </div> <!></div>"), sn = t("<div class=\"empty-message svelte-1gnpyqn\"> </div>"), cn = t("<span class=\"empty-draft-icon svg-icon svelte-1gnpyqn\"></span>"), ln = t("<div class=\"thumbtack-icon svg-icon svelte-1gnpyqn\"></div>"), un = t("<span class=\"context-detail svelte-1gnpyqn\"> </span>"), dn = t("<span><span class=\"preview-mode-icon svg-icon svelte-1gnpyqn\"></span> <span class=\"context-name svelte-1gnpyqn\"> </span> <!></span>"), G = t("<span class=\"draft-preview svelte-1gnpyqn\"> </span>"), er = t("<span class=\"draft-context-list svelte-1gnpyqn\"></span> <!>", 1), tr = t("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div>"), nr = t("<li class=\"draft-item svelte-1gnpyqn\"><!> <button type=\"button\" class=\"draft-content svelte-1gnpyqn\"><span class=\"draft-main svelte-1gnpyqn\"><!></span> <span class=\"draft-timestamp svelte-1gnpyqn\"> </span></button> <!></li>"), rr = t("<div class=\"draft-list-sentinel svelte-1gnpyqn\" aria-hidden=\"true\"></div>"), ir = t("<ul class=\"draft-list svelte-1gnpyqn\"></ul> <!>", 1), ar = t("<div class=\"dialog-heading-container svelte-1gnpyqn\"><div class=\"dialog-heading-wrapper svelte-1gnpyqn\"><h3 class=\"dialog-heading svelte-1gnpyqn\"> </h3> <!></div> <!></div> <div class=\"draft-list-container svelte-1gnpyqn\"><!></div>", 1), or = t("<div> </div>"), sr = t("<!> <!>", 1), cr = {
	hash: "svelte-1gnpyqn",
	code: ".draft-list-dialog {max-height:calc(100svh - 32px);overflow:hidden;}.draft-list-dialog .dialog-content {padding:0;flex:1 1 auto;min-height:0;overflow:hidden;}.dialog-heading-container.svelte-1gnpyqn {display:flex;justify-content:space-between;align-items:center;margin:0;padding:18px 16px;font-size:1.25rem;font-weight:700;color:var(--text);width:100%;border-bottom:1px solid var(--border-hr);}.dialog-heading-wrapper.svelte-1gnpyqn {display:flex;align-items:center;}.dialog-heading.svelte-1gnpyqn {margin:0;}.draft-list-container.svelte-1gnpyqn {width:100%;flex:1 1 auto;min-height:0;overflow-y:auto;}.draft-list-sentinel.svelte-1gnpyqn {height:1px;}.dialog-footer-actions.svelte-1gnpyqn {display:flex;flex-direction:column;width:100%;}.save-draft-button {width:100%;height:50px;justify-content:center;}.save-draft-icon.svelte-1gnpyqn {width:24px;height:24px;mask-image:var(--ehagaki-icon-736176655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-message.svelte-1gnpyqn {display:flex;justify-content:center;align-items:center;height:100px;color:var(--text-muted);font-size:1rem;}.load-error.svelte-1gnpyqn {display:grid;justify-items:center;gap:12px;padding:24px 16px;color:var(--text-muted);text-align:center;}.draft-list.svelte-1gnpyqn {list-style:none;margin:0;padding:0;width:100%;}.draft-item.svelte-1gnpyqn {display:flex;align-items:stretch;min-height:50px;border-bottom:1px solid var(--border-hr);&:last-child {border-bottom:none;}.delete-button {width:50px;height:auto;--btn-bg: var(--dialog-bg);.trash-icon:where(.svelte-1gnpyqn) {width:24px;height:24px;}}.pin-button {width:44px;height:auto;--btn-bg: var(--dialog-bg);.thumbtack-icon:where(.svelte-1gnpyqn) {width:20px;height:20px;opacity:0.38;transition:opacity 0.15s ease;}&.pinned .thumbtack-icon {opacity:1;}}button.draft-content:where(.svelte-1gnpyqn) {flex:1;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;--btn-bg: var(--dialog-bg);border:none;cursor:pointer;text-align:start;color:var(--text);font-size:1rem;min-width:0;height:auto;}}.draft-main.svelte-1gnpyqn {flex:1;display:grid;gap:6px;min-width:0;}.draft-preview.svelte-1gnpyqn {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.draft-preview.svelte-1gnpyqn {font-size:1rem;color:var(--text);}.draft-context-list.svelte-1gnpyqn {display:grid;gap:4px;min-width:0;}.draft-context-row.svelte-1gnpyqn {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.9rem;line-height:1.3;}.preview-mode-icon.svelte-1gnpyqn {width:18px;height:18px;flex-shrink:0;color:inherit;--svg: currentColor;--icon-hover-color: currentColor;--icon-selected-hover-color: currentColor;}.channel-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.reply-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.quote-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.context-name.svelte-1gnpyqn,\n    .context-detail.svelte-1gnpyqn {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.context-name.svelte-1gnpyqn {flex:1 1 auto;min-width:3em;}.channel-context.svelte-1gnpyqn .context-name:where(.svelte-1gnpyqn) {flex:0 1 auto;min-width:0;}.context-detail.svelte-1gnpyqn {flex:0 1 auto;min-width:0;color:var(--text-muted);}.channel-context.svelte-1gnpyqn .context-detail:where(.svelte-1gnpyqn) {flex:1 1 0;}.draft-timestamp.svelte-1gnpyqn {flex-shrink:0;font-size:1rem;font-weight:400;color:var(--text-muted);}.trash-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-draft-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-656469745f6e6f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.thumbtack-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function n(e, t) {
	ct(t, !0), ie(e, cr);
	let n = () => it(g, "$_", r), [r, i] = rt(), a = I(t, "show", 15, !1), o = I(t, "pubkeyHex", 3, null), u = typeof IntersectionObserver < "u", p = T(se([])), m = T(20), b = T(null), A = E(() => u ? M(p).slice(0, M(m)) : M(p)), z = T("idle"), B = T("loading"), V = T(void 0), C = T(!1), U, k = 0, F = 0, J = !1, lr = E(() => y.postStatus), ur = E(() => y.isUploading), Y = E(() => M(B) === "ready" && M(V) !== void 0 && M(V) === o()), dr = E(() => !t.canSaveDraft || M(lr).sending || M(ur) || M(z) !== "idle" || !M(Y)), X = E(() => M(z) !== "idle" || !M(Y));
	function Z() {
		a(!1), t.onClose?.();
	}
	function ei() {
		U !== void 0 && (clearTimeout(U), U = void 0);
	}
	async function D(e, t = !1) {
		if (!a() || e !== o()) return;
		let n = ++k;
		x(B, "loading"), t && (x(p, [], !0), x(V, void 0));
		try {
			let t = await h({ pubkeyHex: e });
			!J && a() && e === o() && n === k && (x(p, t, !0), x(V, e, !0), x(B, "ready"));
		} catch (t) {
			!J && a() && e === o() && n === k && (x(p, [], !0), x(V, void 0), x(B, "failed")), console.error("下書き一覧の読み込みに失敗:", t);
		}
	}
	function ti(e) {
		a() && e.pubkeyHex === o() && (ei(), x(C, !0), U = setTimeout(() => {
			J || (x(C, !1), U = void 0);
		}, 2e3), D(e.pubkeyHex));
	}
	l(() => a(), Z, !0), ee(() => t.subscribeToDraftSaveCompleted(ti)), at(() => {
		J = !0, k += 1, F += 1, ei();
	}), tt(() => {
		let e = o();
		x(m, 20), a() ? (F += 1, x(z, "idle"), D(e, !0)) : (k += 1, F += 1, x(p, [], !0), x(V, void 0), x(B, "loading"), x(z, "idle"));
	});
	async function ni() {
		if (M(dr)) return;
		let e = o(), n = ++F;
		x(z, "saving");
		try {
			await t.onSaveDraft();
		} finally {
			!J && n === F && e === o() && x(z, "idle");
		}
	}
	async function $(e) {
		if (M(X) || M(V) === void 0 || M(V) !== o()) return;
		let t = M(V), n = ++F;
		x(z, "mutating-list");
		try {
			if (await e({ pubkeyHex: t }), J || n !== F || t !== o()) return;
			await D(t);
		} catch (e) {
			console.error("下書き一覧の更新に失敗:", e);
		} finally {
			!J && n === F && t === o() && x(z, "idle");
		}
	}
	async function ri(e) {
		await $((t) => _(e, t));
	}
	async function ii(e) {
		await $((t) => f(e.id, !e.pinned, t));
	}
	async function ai() {
		await $((e) => d(e));
	}
	function oi() {
		a() && M(B) === "failed" && D(o(), !0);
	}
	function si() {
		return !a() || !M(Y) || M(m) >= M(p).length ? !1 : (x(m, M(m) + 20), !0);
	}
	var ci = sr(), li = L(ci);
	{
		let e = (e) => {
			var t = rn(), r = L(t), i = j(r);
			{
				let e = E(() => n()("draft.save") || "下書き保存");
				K(i, {
					className: "save-draft-button",
					variant: "primary",
					shape: "square",
					contentLayout: "iconText",
					get ariaLabel() {
						return M(e);
					},
					get disabled() {
						return M(dr);
					},
					onClick: ni,
					children: (e, t) => {
						var r = tn(), i = R(L(r), 2), a = N(i, !0);
						P((e) => W(a, e), [() => n()("draft.save") || "下書き保存"]), q(e, r);
					},
					$$slots: { default: !0 }
				});
			}
			w(r);
			var a = R(r, 2);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = E(() => n()("global.close") || "閉じる");
						K(e, le(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return M(t);
							},
							children: (e, t) => {
								var r = nn();
								P((e) => ot(r, "aria-label", e), [() => n()("global.close") || "閉じる"]), q(e, r);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				S(a, () => v, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			q(e, t);
		}, r = E(() => n()("draft.list_title") || "下書き一覧"), i = E(() => n()("draft.list_description") || "保存した下書きを選択して復元");
		s(li, {
			onOpenChange: (e) => !e && Z(),
			get title() {
				return M(r);
			},
			get description() {
				return M(i);
			},
			contentClass: "draft-list-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return a();
			},
			set open(e) {
				a(e);
			},
			footer: e,
			children: (e, r) => {
				var i = ar(), s = L(i), c = j(s), l = j(c), u = N(l, !0), d = R(l, 2);
				{
					let e = E(() => n()("draft.info") || "下書き情報");
					ut(d, {
						side: "bottom",
						sideOffset: 8,
						get ariaLabel() {
							return M(e);
						},
						children: (e, t) => {
							O();
							var r = Q();
							P((e) => W(r, e), [() => n()("draft.info") || "下書きはブラウザに保存されます。ブラウザのデータを削除したり、ログアウトすると下書きは削除されます。"]), q(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				w(c);
				var f = R(c, 2);
				{
					let e = E(() => n()("draft.delete_all") || "全て削除");
					K(f, {
						className: "delete-all-button",
						variant: "default",
						shape: "rounded",
						get ariaLabel() {
							return M(e);
						},
						get disabled() {
							return M(X);
						},
						onClick: ai,
						children: (e, t) => {
							var r = an(), i = R(L(r), 2), a = N(i, !0);
							P((e) => W(a, e), [() => n()("draft.delete_all") || "全て削除"]), q(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				w(s);
				var h = R(s, 2), g = j(h), _ = (e) => {
					var t = on(), r = j(t), i = N(r, !0), a = R(r, 2);
					{
						let e = E(() => n()("draft.retry_load") || "再試行");
						K(a, {
							className: "retry-load-button",
							variant: "secondary",
							shape: "square",
							get ariaLabel() {
								return M(e);
							},
							onClick: oi,
							children: (e, t) => {
								O();
								var r = Q();
								P((e) => W(r, e), [() => n()("draft.retry_load") || "再試行"]), q(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					w(t), P((e) => W(i, e), [() => n()("draft.load_failed") || "下書き一覧を読み込めませんでした。"]), q(e, t);
				}, v = (e) => {
					var t = sn(), r = N(t, !0);
					P((e) => W(r, e), [() => n()("loadingPlaceholder.loading") || "読み込み中..."]), q(e, t);
				}, y = (e) => {
					lt(e, {
						icon: (e) => {
							var t = cn();
							q(e, t);
						},
						children: (e, t) => {
							O();
							var r = Q();
							P((e) => W(r, e), [() => n()("draft.no_drafts") || "下書きがありません"]), q(e, r);
						},
						$$slots: {
							icon: !0,
							default: !0
						}
					});
				}, S = (e) => {
					var r = ir(), i = L(r);
					ae(i, 21, () => M(A), (e) => e.id, (e, r) => {
						let i = E(() => en(M(r), {
							channel: n()("channelComposer.selected_label") || "チャンネル",
							reply: n()("replyQuote.reply_label") || "返信",
							quote: n()("replyQuote.quote_label") || "引用",
							image: n()("draft.media.image") || "[画像]",
							video: n()("draft.media.video") || "[動画]",
							audio: n()("draft.media.audio") || "[音声]"
						}, document));
						var a = nr(), s = j(a);
						{
							let e = E(() => `pin-button ${M(r).pinned ? "pinned" : ""}`), t = E(() => M(r).pinned ? n()("draft.unpin") || "ピン留めを解除" : n()("draft.pin") || "ピン留め"), i = E(() => M(r).pinned ? "true" : "false");
							K(s, {
								get className() {
									return M(e);
								},
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return M(t);
								},
								get "aria-pressed"() {
									return M(i);
								},
								get disabled() {
									return M(X);
								},
								onClick: () => void ii(M(r)),
								children: (e, t) => {
									var n = ln();
									q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						var c = R(s, 2), l = j(c), u = j(l), d = (e) => {
							var t = er(), n = L(t);
							ae(n, 21, () => M(i).contexts, st, (e, t) => {
								var n = dn();
								let r;
								var i = R(j(n), 2), a = N(i, !0), o = R(i, 2), s = (e) => {
									var n = un(), r = N(n, !0);
									P(() => W(r, M(t).detail)), q(e, n);
								};
								H(o, (e) => {
									M(t).detail && e(s);
								}), w(n), P(() => {
									r = ue(n, 1, "draft-context-row svelte-1gnpyqn", null, r, {
										"channel-context": M(t).kind === "channel",
										"reply-context": M(t).kind === "reply",
										"quote-context": M(t).kind === "quote"
									}), W(a, M(t).name);
								}), q(e, n);
							}), w(n);
							var r = R(n, 2), a = (e) => {
								var t = G(), n = N(t, !0);
								P(() => W(n, M(i).bodyPreview)), q(e, t);
							};
							H(r, (e) => {
								M(i).bodyPreview && e(a);
							}), q(e, t);
						}, f = (e) => {
							var t = G(), n = N(t, !0);
							P(() => W(n, M(i).title)), q(e, t);
						};
						H(u, (e) => {
							M(i).contexts.length > 0 ? e(d) : e(f, -1);
						}), w(l);
						var p = R(l, 2), m = N(p, !0);
						w(c);
						var h = R(c, 2);
						{
							let e = E(() => n()("draft.delete") || "削除");
							K(h, {
								className: "delete-button",
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return M(e);
								},
								get disabled() {
									return M(X);
								},
								onClick: () => void ri(M(r).id),
								children: (e, t) => {
									var n = tr();
									q(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						w(a), P((e) => {
							ne(c, "disabled", M(X)), W(m, e);
						}, [() => nt(M(r).timestamp)]), et("click", c, () => function(e) {
							M(X) || M(V) !== o() || (t.onApplyDraft(e), Z());
						}(M(r))), q(e, a);
					}), w(i);
					var s = R(i, 2), c = (e) => {
						var t = re(), n = L(t);
						ce(n, () => M(m), (e) => {
							var t = rr();
							te(t, () => (e) => dt(M(b), e, si)), q(e, t);
						}), q(e, t);
					};
					H(s, (e) => {
						a() && M(A).length < M(p).length && e(c);
					}), q(e, r);
				};
				H(g, (e) => {
					M(B) === "failed" ? e(_) : M(B) === "loading" || M(V) !== o() ? e(v, 1) : M(B) === "ready" && M(V) === o() && M(p).length === 0 ? e(y, 2) : M(B) === "ready" && M(V) === o() && e(S, 3);
				}), w(h), de(h, (e) => x(b, e), () => M(b)), P((e) => W(u, e), [() => n()("draft.title") || "下書き"]), q(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var ui = R(li, 2);
	c(ui, {
		get show() {
			return M(C);
		},
		variant: "top-right",
		children: (e, t) => {
			var r = or(), i = N(r, !0);
			P((e) => W(i, e), [() => n()("draft.saved") || "下書きを保存しました"]), q(e, r);
		},
		$$slots: { default: !0 }
	}), q(e, ci), oe(), i();
}
e(["click"]);
export { n as default };
