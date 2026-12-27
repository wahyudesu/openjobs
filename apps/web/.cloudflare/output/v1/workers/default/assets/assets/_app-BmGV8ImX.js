import {
	_,
	l as A,
	w as ae,
	b,
	C,
	g as D,
	T as ee,
	G,
	A as g,
	v as ie,
	n as j,
	K,
	i as k,
	M,
	N,
	t as ne,
	h as O,
	q,
	u as re,
	S,
	j as te,
	U,
	r as x,
	H as y,
} from "./button-pILaK1e3.js";
import {
	d as a,
	_ as c,
	o as d,
	C as e,
	r as f,
	x as h,
	c as i,
	m as l,
	a as m,
	h as n,
	f as o,
	s as p,
	w as r,
	g as s,
	S as t,
	n as u,
} from "./index-BsWCib5v.js";
import {
	z as aa,
	t as ai,
	d as an,
	k as ar,
	X as at,
	Kt as B,
	It as ce,
	_t as ci,
	ft as cn,
	lt as cr,
	Z as ct,
	O as de,
	w as di,
	h as dn,
	n as dr,
	at as dt,
	St as E,
	wt as ea,
	nt as ei,
	b as en,
	ht as er,
	P as et,
	At as F,
	M as H,
	I,
	yt as ia,
	st as ii,
	j as ir,
	W as it,
	_ as J,
	Ht as L,
	L as le,
	v as li,
	g as ln,
	m as lr,
	Zt as lt,
	xt as na,
	rn as ni,
	c as nn,
	in as nr,
	Rt as nt,
	C as oe,
	tt as oi,
	dt as on,
	kt as or,
	Xt as ot,
	A as P,
	R,
	y as ra,
	s as ri,
	ct as rn,
	it as rr,
	Ut as rt,
	D as se,
	u as si,
	et as sn,
	l as sr,
	Y as st,
	T,
	x as ta,
	o as ti,
	bt as tn,
	i as tr,
	Pt as tt,
	N as ue,
	vt as ui,
	gt as un,
	mt as ur,
	ut,
	Lt as V,
	Bt as v,
	Q as W,
	Ot as w,
	qt as X,
	an as Y,
	r as Z,
	Jt as z,
} from "./useHoverPopupInteraction-DL-qhSBu.js";
var oa = {
	name: "moon",
	size: 24,
	node: [
		[
			"path",
			{
				d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
				key: "kfwtm",
			},
		],
	],
};
oa.node;
var sa = n(oa),
	ca = {
		name: "sun",
		size: 24,
		node: [
			["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
			["path", { d: "M12 2v2", key: "tus03m" }],
			["path", { d: "M12 20v2", key: "1lh1kg" }],
			["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
			["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
			["path", { d: "M2 12h2", key: "1t8f8n" }],
			["path", { d: "M20 12h2", key: "1q8mjw" }],
			["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
			["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
		],
	};
ca.node;
var la = n(ca),
	ua = class {
		nodes = [];
		events = se();
		addNode(e) {
			this.nodes.push(e);
		}
		removeNode(e) {
			const t = this.nodes.indexOf(e);
			t !== -1 && this.nodes.splice(t, 1);
		}
		getNode(e) {
			return this.nodes.find((t) => t.id === e);
		}
		descendants(e, t = !0) {
			return this.nodes
				.filter((t) => t.parentId === e)
				.flatMap((e) => [
					...(!t || e.context?.open ? [e] : []),
					...this.descendants(e.id, t),
				]);
		}
		ancestors(e) {
			let t = [],
				n = this.getNode(this.getNode(e)?.parentId);
			for (; n; ) t.push(n), (n = this.getNode(n.parentId));
			return t;
		}
		hasBlockingChild(e, t) {
			return this.descendants(e).some((e) => !e.context.rootStore.context[t]);
		}
		descendantContains(e, t, n = !1, r = !1) {
			return this.descendants(e, !n).some(
				(e) =>
					S(e.context?.elements.floating, t) ||
					(r && S(e.context?.elements.domReference, t)),
			);
		}
	},
	Q = r(e(), 1);
function da(e, t = {}) {
	const {
			enabled: n = !0,
			event: r = "click",
			toggle: a = !0,
			ignoreMouse: o = !1,
			stickIfOpen: s = !0,
			touchOpenDelay: c = 0,
			reason: l = B,
		} = t,
		u = e.context,
		d = Q.useRef(void 0),
		f = tn(),
		p = E(),
		m = Q.useMemo(() => {
			function t(t, n, r, i) {
				const a = X(l, n, r);
				t && i === "touch" && c > 0
					? p.start(c, () => {
							e.setOpen(!0, a);
						})
					: e.setOpen(t, a);
			}
			function n(t, n, r) {
				const i = u.openEvent,
					o = e.select("anchorElement") !== n;
				return (t && o) || !t || !a
					? !0
					: i && (typeof s == "function" ? s() : s)
						? !r(i.type)
						: !1;
			}
			return {
				onPointerDown(e) {
					d.current =
						ur(e.pointerType, !0) && ci(e.nativeEvent)
							? "virtual"
							: e.pointerType;
				},
				onMouseDown(i) {
					const a = d.current,
						s = i.nativeEvent,
						c = e.select("open");
					if (i.button !== 0 || r === "click" || (ur(a, !0) && o)) return;
					const l = n(
							c,
							i.currentTarget,
							(e) => e === "click" || e === "mousedown",
						),
						u = C(s),
						p = re(u);
					if (p || a === "virtual") {
						const e = p ? u : i.currentTarget;
						c || p || i.defaultPrevented || e.focus({ preventScroll: !0 }),
							t(l, s, e, a);
						return;
					}
					const m = i.currentTarget;
					f.request(() => {
						t(l, s, m, a);
					});
				},
				onClick(i) {
					if (r === "mousedown-only") return;
					const a = d.current;
					r === "mousedown" && a
						? (d.current = void 0)
						: (ur(a, !0) && o) ||
							t(
								n(
									e.select("open"),
									i.currentTarget,
									(e) =>
										e === "click" ||
										e === "mousedown" ||
										e === "keydown" ||
										e === "keyup",
								),
								i.nativeEvent,
								i.currentTarget,
								a,
							);
				},
				onKeyDown() {
					d.current = void 0;
				},
			};
		}, [u, r, o, l, e, s, a, f, p, c]);
	return Q.useMemo(() => (n ? { reference: m } : i), [n, m]);
}
var eo = Q.createContext(void 0),
	to = Q.createContext(!1);
function no(e) {
	const t = Q.useContext(eo);
	if (t === void 0 && !e) throw Error(te(36));
	return t;
}
var ro = Q.createContext(void 0);
function io(e = !0) {
	const t = Q.useContext(ro);
	if (t === void 0 && !e) throw Error(te(25));
	return t;
}
var ao = Q.createContext(null);
function oo(e = "root") {
	const t = Q.useContext(ao),
		n = Q.useContext(eo);
	return t === null || n === void 0
		? null
		: (
					e === "submenu-trigger"
						? n.virtualFocus || n.parentVirtualFocus
						: n.virtualFocus
				)
			? t
			: null;
}
var so = { visible: !0, ref: null };
function co() {
	return so;
}
function lo(e, t, n = "root") {
	const r = oo(n),
		i = ((n === "submenu-trigger" ? r?.useSubmenuTrigger : r?.useItem) ?? co)({
			label: e.label,
			children: e.children,
			render: e.render,
		}),
		o = a(t, i.ref);
	return { visible: i.visible, ref: o, props: i.props };
}
var uo = new WeakMap();
function es(e) {
	let t = uo.get(e);
	return (t || ((t = se()), uo.set(e, t)), t);
}
function ts(e) {
	e.preventDefault();
}
var $ = h(),
	ns = Q.forwardRef((e, t) => {
		const {
				render: n,
				className: r,
				id: i,
				label: o,
				nativeButton: s = !1,
				disabled: c = !1,
				closeOnClick: u = !0,
				style: f,
				...p
			} = e,
			{
				disabled: m,
				highlighted: h,
				itemProps: g,
				getItemProps: C,
				ref: G,
			} = ((e, t) => {
				const { store: n } = no(),
					r = nn({ guess: !0, label: e.label }),
					i = or(e.id),
					o = n.useState("disabled"),
					s = n.useState("isActive", r.index),
					c = n.useState("itemProps"),
					u = e.disabled || o,
					{ getItemProps: d, itemRef: f } = ((e) => {
						const {
								closeOnClick: t,
								disabled: n,
								highlighted: r,
								id: i,
								nativeButton: o,
								isSubmenuTrigger: s,
							} = e,
							c = Q.useRef(null),
							{ getButtonProps: u, buttonRef: d } = j({
								disabled: n,
								focusableWhenDisabled: !0,
								native: o,
								composite: !0,
							}),
							f = ((e) => {
								const {
										closeOnClick: t,
										highlighted: n,
										id: r,
										itemRef: i,
										isSubmenuTrigger: a,
									} = e,
									o = no(),
									s = io(!0),
									{ store: c } = o,
									l = a ? o.parentVirtualFocus : o.virtualFocus,
									u = a && o.parent.type === "menu" ? o.parent.store : c,
									d = u.useState("webkitAriaSelected", n),
									f = u.useState("popupNodeId"),
									p = u.context.typingRef,
									m = es(c.useState("popupTree")),
									h = c.useState("highlightedWhileOpen", n);
								return {
									id: r,
									role: "menuitem",
									tabIndex: !l && h ? 0 : -1,
									"aria-selected": d,
									onMouseDown: l ? ts : void 0,
									onKeyDown(e) {
										e.key === " " && p.current && e.preventDefault();
									},
									onMouseMove(e) {
										f &&
											m.emit("nodeItemHover", {
												nodeId: f,
												target: e.currentTarget,
											});
									},
									onClick(e) {
										t &&
											m.emit("treeClose", {
												domEvent: e.nativeEvent,
												reason: ce,
											});
									},
									onMouseUp(e) {
										if (s) {
											const t = s.initialCursorPointRef.current;
											if (
												((s.initialCursorPointRef.current = null),
												(t &&
													Math.abs(e.clientX - t.x) <= 1 &&
													Math.abs(e.clientY - t.y) <= 1) ||
													(!Y && e.button === 2))
											)
												return;
										}
										i.current &&
											!a &&
											c.context.allowMouseUpTriggerRef.current &&
											(!s || e.button === 2) &&
											(l || i.current.focus({ preventScroll: !0 }),
											x(i.current, e, { detail: 1, pointerType: "mouse" }));
									},
								};
							})({
								closeOnClick: t,
								highlighted: r,
								id: i,
								itemRef: c,
								isSubmenuTrigger: s,
							});
						return { getItemProps: (e) => l(f, e, u), itemRef: a(c, d) };
					})({
						closeOnClick: e.closeOnClick,
						disabled: u,
						highlighted: s,
						id: i,
						nativeButton: e.nativeButton,
					});
				return {
					disabled: u,
					highlighted: s,
					itemProps: c,
					getItemProps: d,
					ref: [f, t, r.ref],
				};
			})({ label: o, id: i, disabled: c, closeOnClick: u, nativeButton: s }, t);
		return d("div", e, {
			state: { disabled: m, highlighted: h },
			props: [g, p, C],
			ref: G,
		});
	}),
	rs = Q.forwardRef((e, t) => {
		const n = lo(e, t);
		return n.visible ? $.jsx(ns, { ...e, ref: n.ref }) : null;
	}),
	is = Q.createContext(void 0),
	as = Q.createContext(void 0),
	os = Q.forwardRef((e, t) => {
		let {
				render: n,
				className: r,
				style: i,
				finalFocus: a,
				id: o,
				initialFocus: s,
				...c
			} = e,
			{
				store: l,
				generatedPopupId: u,
				setRenderedPopupId: f,
				virtualFocus: p,
				orientation: h,
			} = no(),
			g = Q.useContext(as),
			{ side: C, align: G } = aa(),
			y = Q.useContext(is) != null,
			K = l.useState("open"),
			M = l.useState("transitionStatus"),
			N = l.useState("popupProps"),
			S = l.useState("mounted"),
			ee = l.useState("instantType"),
			U = l.useState("activeTriggerElement"),
			_ = l.useState("parent"),
			b = l.useState("lastOpenChangeReason"),
			D = l.useState("rootId"),
			O = l.useState("popupTree"),
			k = l.useState("closeDelay"),
			te = l.useState("hoverEnabled"),
			A = l.useState("disabled"),
			j = l.useState("openMethod"),
			q = l.useState("activeTriggerId"),
			x = l.useState("listElement"),
			[ne, re] = w(e, u, f),
			ie = ((e, t, n) => {
				let r = m(e.render),
					i = Q.isValidElement(r) ? r.props : void 0,
					a = e["aria-label"] ?? i?.["aria-label"],
					o = e["aria-labelledby"] ?? i?.["aria-labelledby"];
				return (o == null && !a && (o = t ? t.id || void 0 : n || void 0), o);
			})(e, U, q),
			ae = _.type === "menu" ? g : void 0,
			P = _.type === "context-menu",
			F = s ?? _.type !== "menu";
		s === void 0 &&
			x &&
			_.type !== "menu" &&
			(F = () => l.state.activeIndex === null && x),
			st({
				open: K,
				ref: l.context.popupRef,
				onComplete() {
					K && l.context.onOpenChangeComplete?.(!0);
				},
			}),
			Q.useEffect(() => {
				function e(e) {
					l.setOpen(!1, X(e.reason, e.domEvent));
				}
				const t = es(O);
				return (
					t.on("treeClose", e),
					() => {
						t.off("treeClose", e);
					}
				);
			}, [O, l]),
			ai(l, { enabled: te && !A && !P && _.type !== "menubar", closeDelay: k });
		const v = l.useStateSetter("popupElement"),
			{ parentVirtualFocusRef: oe, handleFocus: se } = (
				Q.useContext(ao)?.useParentHandoff ?? cs
			)(l, _, K, p),
			L = {
				transitionStatus: M,
				side: C,
				align: G,
				open: K,
				nested: _.type === "menu",
				instant: ee,
			},
			I = d("div", e, {
				state: L,
				ref: [t, l.context.popupRef, v, re],
				stateAttributesMapping: ot,
				props: [
					N,
					{
						id: ne,
						...(x
							? { role: "presentation" }
							: {
									role: "menu",
									"aria-orientation":
										h === "horizontal" ? "horizontal" : void 0,
									"aria-labelledby": ie,
								}),
						onKeyDown(e) {
							ae?.onPopupKeyDown?.(e),
								y && it.has(e.key) && e.stopPropagation();
						},
						onFocus: se,
					},
					Z(M),
					c,
					{ "data-rootownerid": D },
				],
			}),
			ce =
				_.type === void 0 ||
				P ||
				U != null ||
				(_.type === "menubar" && b !== "outside-press"),
			z = ae?.getReturnElement ?? oe;
		return $.jsx(ct, {
			store: l,
			openInteractionType: j,
			modal: P,
			disabled: !S,
			returnFocus: a ?? z ?? ce,
			explicitReturnFocus: a === void 0 && z ? !1 : void 0,
			initialFocus: F,
			restoreFocus: !0,
			getInsideElements:
				_.type === void 0
					? () => [l.context.beforeTriggerFocusGuardRef.current]
					: void 0,
			previousFocusableElement: U,
			nextFocusableElement:
				_.type === void 0 ? l.context.triggerFocusTargetRef : void 0,
			beforeContentFocusGuardRef: l.context.beforeContentFocusGuardRef,
			children: I,
		});
	}),
	ss = { parentVirtualFocusRef: void 0, handleFocus: void 0 };
function cs() {
	return ss;
}
var ls = Q.forwardRef((e, t) => {
		const n = oo()?.Popup ?? os;
		return $.jsx(n, { ...e, ref: t });
	}),
	us = Q.createContext(void 0),
	ds = Q.forwardRef((e, t) => {
		const { keepMounted: n = !1, ...r } = e,
			{ store: i, parent: a } = no();
		if (!(i.useState("mounted") || n)) return null;
		const o = a.type === "menu" || a.type === "menubar" ? "group" : void 0;
		return $.jsx(us.Provider, {
			value: n,
			children: $.jsx(W, { ref: t, ...r, portalOwnerRole: o }),
		});
	}),
	ec = 20,
	tc = Q.forwardRef((e, t) => {
		let { store: n, virtualFocus: r, syncHighlightedItem: i } = no(),
			a = (() => {
				const e = Q.useContext(us);
				if (e === void 0) throw Error(te(32));
				return e;
			})(),
			o = io(!0),
			s = n.useState("parent"),
			c = es(n.useState("popupTree")),
			l = n.useState("modal"),
			u = n.useState("openMethod"),
			d = n.useState("activeTriggerElement"),
			f = n.useState("positionerElement"),
			p = n.useState("lastOpenChangeReason"),
			m = n.useState("popupNodeId"),
			h = n.useState("popupParentNodeId"),
			g = n.useState("anchorElement"),
			{ anchor: C, side: G, sideOffset: y, align: K, alignOffset: N } = e;
		s.type !== void 0 && (K ??= "start"),
			s.type === "context-menu"
				? ((C ??= s.context?.anchor),
					!G && K !== "center" && ((N ??= 2), (y ??= -5)))
				: s.type === "menu"
					? (G ??= "inline-end")
					: s.type === "menubar" &&
						(G ??=
							s.context.orientation === "vertical" ? "inline-end" : "bottom");
		const S = s.type === "menu" ? oi : sn,
			ee = e.collisionAvoidance ?? S,
			U = s.type === "context-menu",
			{
				element: _,
				positioning: b,
				open: D,
				mounted: O,
			} = dr(n, e, {
				forwardedRef: t,
				keepMounted: a,
				positioning: {
					anchor: C,
					collisionAvoidance: ee,
					positionMethod: o ? "fixed" : e.positionMethod,
					side: G,
					sideOffset: y,
					align: K,
					alignOffset: N,
					arrowPadding: U ? 0 : e.arrowPadding,
					shift: U
						? {
								crossAxis: !("side" in ee && ee.side === "flip"),
								rootBoundary: "layoutViewport",
							}
						: void 0,
					lazyFlip: r ? "placement" : !1,
				},
				state: { nested: s.type === "menu" },
			});
		Q.useEffect(() => {
			function e(e) {
				e.open &&
					(e.parentNodeId === m && n.set("hoverEnabled", !1),
					e.nodeId !== m &&
						e.parentNodeId === n.select("popupParentNodeId") &&
						(n.state.open || n.state.openProp) &&
						n.setOpen(!1, X(rt)));
			}
			return (
				c.on("nodeOpenChange", e),
				() => {
					c.off("nodeOpenChange", e);
				}
			);
		}, [n, c, m]),
			Q.useEffect(() => {
				if (n.select("popupParentNodeId") == null) return;
				function e(e) {
					if (e.open || e.nodeId !== n.select("popupParentNodeId")) return;
					const t = e.reason ?? "sibling-open";
					n.setOpen(!1, X(t));
				}
				return (
					c.on("nodeOpenChange", e),
					() => {
						c.off("nodeOpenChange", e);
					}
				);
			}, [c, n]);
		const k = E();
		Q.useEffect(() => {
			D || k.clear();
		}, [D, k]),
			Q.useEffect(() => {
				function e(e) {
					if (D && e.nodeId === n.select("popupParentNodeId")) {
						if (e.target && d && d !== e.target) {
							const e = n.select("closeDelay");
							e > 0
								? k.isStarted() ||
									k.start(e, () => {
										n.setOpen(!1, X(rt));
									})
								: n.setOpen(!1, X(rt));
						} else k.clear();
					}
				}
				return (
					c.on("nodeItemHover", e),
					() => {
						c.off("nodeItemHover", e);
					}
				);
			}, [c, D, d, n, k]),
			Q.useEffect(() => {
				const e = {
					open: D,
					nodeId: m,
					parentNodeId: h,
					reason: n.select("lastOpenChangeReason"),
				};
				c.emit("nodeOpenChange", e);
			}, [c, D, n, m, h]),
			((e) => {
				const { store: t, domReference: n, positionerElement: r, open: i } = e,
					a = Q.useRef(null),
					o = Q.useRef(null),
					s = at(r);
				M(() => {
					i ||
						(o.current?.abort(),
						(o.current = null),
						t.state.instantType === "trigger-change" &&
							t.set("instantType", void 0));
				}, [i, t]),
					M(() => {
						const e = n,
							r = a.current;
						if (
							(e && (a.current = e), !r || !e || e === r || !t.select("open"))
						)
							return;
						t.set("instantType", void 0);
						const i = new AbortController();
						return (
							(o.current = i),
							s(() => {
								t.select("open") && t.set("instantType", "trigger-change");
							}, i.signal),
							() => {
								i.abort();
							}
						);
					}, [n, s, t]);
			})({ store: n, domReference: g, positionerElement: f, open: D });
		const A =
			(s.type === "menubar" && s.context.modal) || (l && p !== "trigger-hover");
		{
			const e = D && A,
				t = u === "touch",
				n = f,
				[r, i] = Q.useState(!1);
			M(() => {
				if (!e || !t || n == null) {
					i(!1);
					return;
				}
				const r = ae(n).documentElement.clientWidth,
					a = n.offsetWidth;
				i(r > 0 && a > 0 && a >= r - ec);
			}, [e, t, n]),
				ar(e && (!t || r), d);
		}
		let j = null;
		return (
			s.type === "menubar"
				? (j = s.context.contentElement)
				: s.type === void 0 && (j = d),
			$.jsxs(R.Provider, {
				value: b,
				children: [
					O &&
						A &&
						$.jsx(H, {
							ref:
								s.type === "context-menu"
									? s.context.internalBackdropRef
									: null,
							inert: ue(!D),
							cutout: j,
						}),
					$.jsx(ln, {
						id: m,
						children: $.jsx(sr, {
							elementsRef: n.context.itemDomElements,
							labelsRef: n.context.itemLabels,
							onMapChange: i,
							children: _,
						}),
					}),
				],
			})
		);
	});
function nc(e, t, n) {
	switch (e) {
		case "vertical":
			return t;
		case "horizontal":
			return n;
		default:
			return t || n;
	}
}
function rc(e, t) {
	return nc(
		t,
		e === "ArrowUp" || e === "ArrowDown",
		e === "ArrowLeft" || e === "ArrowRight",
	);
}
function ic(e, t, n) {
	return (
		nc(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") ||
		e === "Enter" ||
		e === " " ||
		e === ""
	);
}
var ac = Q.createContext(null),
	oc = {
		...T,
		disabled: (e) =>
			(e.parent.type === "menubar" && e.parent.context.disabled) || e.disabled,
		modal: (e) =>
			(e.parent.type === void 0 || e.parent.type === "context-menu") &&
			(e.modal ?? !0),
		openMethod: (e) => e.openMethod,
		keyboardOpen: (e) => e.keyboardOpen,
		allowMouseEnter: (e) => e.allowMouseEnter,
		highlightItemOnHover: (e) => e.highlightItemOnHover,
		parent: (e) => e.parent,
		rootId: (e) =>
			e.parent.type === "menu"
				? e.parent.store.select("rootId")
				: e.parent.type === void 0
					? e.rootId
					: e.parent.context.rootId,
		activeIndex: (e) => e.activeIndex,
		listElement: (e) => e.listElement,
		triggerControlsId: (e, t) => {
			const n = T.triggerPopupId(e, t);
			return n ? e.listElement?.id || n : void 0;
		},
		filterTriggerProps: (e) => e.filterTriggerProps,
		inputProps: (e) => e.inputProps,
		webkitAriaSelected: (e, t) => (ni && e.inputFocused && t ? !0 : void 0),
		highlightedItemId: (e) => e.highlightedItem?.id || void 0,
		isActive: (e, t) => e.activeIndex === t,
		highlightedWhileOpen: (e, t) => t && T.open(e),
		hoverEnabled: (e) => e.hoverEnabled,
		instantType: (e) =>
			e.instantType === "trigger-change" && !T.open(e) ? void 0 : e.instantType,
		lastOpenChangeReason: (e) => e.openChangeReason,
		popupTree: (e) =>
			e.parent.type === "menu"
				? e.parent.store.select("popupTree")
				: (e.activeTriggerElement && e.triggerTree) || e.ownTree,
		popupParentNodeId: (e) =>
			e.activeTriggerElement && e.triggerParentNodeId !== void 0
				? e.triggerParentNodeId
				: e.popupParentNodeId,
		itemProps: (e) => e.itemProps,
		closeDelay: (e) => e.closeDelay,
		adaptiveOrigin: (e) => e.adaptiveOrigin,
		keyboardEventRelay: (e) => {
			if (e.keyboardEventRelay) return e.keyboardEventRelay;
			if (e.parent.type === "menu")
				return e.parent.store.select("keyboardEventRelay");
		},
	},
	sc = class extends ra {
		constructor(e, t) {
			const n = {
				...en(t),
				disabled: !1,
				modal: !0,
				openMethod: null,
				keyboardOpen: !1,
				allowMouseEnter: !1,
				highlightItemOnHover: !0,
				parent: { type: void 0 },
				rootId: void 0,
				activeIndex: null,
				listElement: null,
				filterTriggerProps: i,
				inputProps: i,
				inputFocused: !1,
				highlightedItem: void 0,
				hoverEnabled: !0,
				instantType: void 0,
				openChangeReason: null,
				ownTree: new ua(),
				triggerTree: void 0,
				triggerParentNodeId: void 0,
				itemProps: i,
				keyboardEventRelay: void 0,
				closeDelay: 0,
				adaptiveOrigin: void 0,
				...e,
			};
			super(
				n,
				{
					...ta(),
					positionerRef: Q.createRef(),
					typingRef: { current: !1 },
					itemDomElements: { current: [] },
					itemLabels: { current: [] },
					highlightReason: "none",
					highlightEvent: void 0,
					reportedItem: void 0,
					allowMouseUpTriggerRef: { current: !1 },
					virtualFocusRef: void 0,
					triggerFocusTargetRef: Q.createRef(),
					beforeTriggerFocusGuardRef: Q.createRef(),
					beforeContentFocusGuardRef: Q.createRef(),
					lastOpenChangeEvent: void 0,
					allowTouchToClose: !0,
					allowTouchToCloseTimeout: new na(),
					getCommittedOpenState: void 0,
				},
				oc,
			),
				this.observe("parent", (e) => {
					e.type === "menu"
						? (this.context.allowMouseUpTriggerRef =
								e.store.context.allowMouseUpTriggerRef)
						: e.type !== void 0 &&
							(this.context.allowMouseUpTriggerRef =
								e.context.allowMouseUpTriggerRef);
				});
		}
		registerTreeNode(e) {
			let t = { id: e, parentId: null },
				n = null,
				r = () => {
					t.parentId = this.select("popupParentNodeId");
					const e = this.select("popupTree");
					e !== n && (n?.removeNode(t), e.addNode(t), (n = e));
				};
			r();
			const i = this.subscribe(r);
			return () => {
				i(), n?.removeNode(t);
			};
		}
		subscribeToParentMenu() {
			const e = this.state.parent;
			if (e.type !== "menu") return;
			let t = e.store.select("rootId"),
				n = e.store.select("popupTree"),
				r = e.store.select("keyboardEventRelay");
			return e.store.subscribe(() => {
				const i = e.store.select("rootId"),
					a = e.store.select("popupTree"),
					o = e.store.select("keyboardEventRelay");
				(t !== i || n !== a || r !== o) &&
					((t = i), (n = a), (r = o), this.notifyAll());
			});
		}
		isOpenChangeIgnored(e, t) {
			const n = this.context.getCommittedOpenState;
			if (!n) return !0;
			const r = t.event;
			if (
				!e &&
				t.reason !== "item-press" &&
				r?.type === "click" &&
				r.pointerType === "touch" &&
				!this.context.allowTouchToClose
			)
				return !0;
			const i = n();
			return (
				i.open === e &&
				t.trigger === i.activeTriggerElement &&
				i.openChangeReason === t.reason
			);
		}
		getCloseTrigger() {
			return this.context.getCommittedOpenState().activeTriggerElement;
		}
		isCommittedSynchronously() {
			return !1;
		}
		prepareOpenChange(e, t) {
			let n = t.reason,
				r = t.event,
				i;
			return (
				e && n === "trigger-focus"
					? ((this.context.allowTouchToClose = !1),
						this.context.allowTouchToCloseTimeout.start(300, () => {
							this.context.allowTouchToClose = !0;
						}))
					: ((this.context.allowTouchToClose = !0),
						this.context.allowTouchToCloseTimeout.clear()),
				(this.context.lastOpenChangeEvent = t.event),
				(i =
					this.state.parent.type === "menubar" &&
					(n === "trigger-focus" ||
						n === "focus-out" ||
						n === "trigger-hover" ||
						n === "list-navigation" ||
						n === "sibling-open")
						? "group"
						: oe(e, n, r)),
				{
					keyboardOpen: e && (n === "list-navigation" || di(n, r)),
					instantType: i,
				}
			);
		}
		prepareOpenPropChange() {
			return { instantType: void 0 };
		}
		prepareUnmount() {
			return { allowMouseEnter: !1 };
		}
		setActiveIndex(e, t, n) {
			if (this.state.activeIndex !== e) {
				const r =
					(e === null ? void 0 : this.context.itemDomElements.current[e]) ===
					this.context.reportedItem;
				(this.context.highlightReason = r ? "none" : t),
					(this.context.highlightEvent = r ? void 0 : n);
			}
			this.set("activeIndex", e);
		}
		highlightItem(e, t, n) {
			const r = this.context.itemDomElements.current.indexOf(e);
			r > -1 && this.setActiveIndex(r, t, n);
		}
	},
	cc = Q.createContext(null),
	lc = P((e) => {
		const {
				children: t,
				open: n,
				onItemHighlighted: r,
				defaultOpen: a = !1,
				disabled: s = !1,
				modal: c,
				loopFocus: u = !0,
				orientation: d = "vertical",
				closeParentOnEsc: f = !1,
				handle: m,
				highlightItemOnHover: h = !0,
				isSubmenu: g = !1,
				virtualFocus: y = !1,
				virtualFocusRef: ee,
				allowEscape: U = !0,
				resetOnPointerLeave: te = !0,
			} = e,
			j = io(!0),
			q = no(!0),
			x = Q.useContext(ac),
			ne = q?.store,
			P = q?.virtualFocus ?? !1,
			F = Q.useMemo(
				() =>
					g && ne
						? { type: "menu", store: ne }
						: x
							? x.parent
							: j && !ne
								? { type: "context-menu", context: j }
								: { type: void 0 },
				[j, ne, x, g],
			),
			oe = or(),
			se = or(),
			[ce, B] = Q.useState(void 0),
			le = (ce ?? se) || void 0,
			H = F.type === "menu" ? F.store : void 0,
			ue = (n ?? a) && H?.state.transitionStatus === "starting",
			w = o(() => (ue ? H?.state.instantType : void 0)).current,
			{
				store: W,
				open: R,
				payload: T,
				transitionStatus: rt,
			} = lr(
				e,
				(e, t) => {
					const n = new sc(
						{
							...e,
							parent: F,
							disabled: s,
							highlightItemOnHover: h,
							modal: F.type === void 0 ? c : void 0,
							rootId: oe,
							instantType: w,
						},
						t,
					);
					return ((n.context.virtualFocusRef = ee), n);
				},
				le,
				{ animateInitialOpen: ue, ownsTreeNode: !0 },
			),
			it = W.useState("popupTree"),
			ot = W.useState("activeTriggerElement"),
			st = W.useState("positionerElement"),
			ct = W.useState("hoverEnabled"),
			lt = W.useState("disabled"),
			J = W.useState("parent"),
			Y = W.useState("activeIndex"),
			dt = W.useState("keyboardOpen"),
			en = Q.useRef(J.type !== "context-menu"),
			nn = E(),
			{ openMethod: sn, triggerProps: ln } = ((e) => {
				const [t, n] = Q.useState(null),
					r = ((e, t) => {
						const { onClick: n, onPointerDown: r } = ((e) => {
							const t = Q.useRef(""),
								n = Q.useCallback(
									(n) => {
										n.defaultPrevented ||
											((t.current = n.pointerType), e(n, n.pointerType));
									},
									[e],
								);
							return {
								onClick: Q.useCallback(
									(n) => {
										n.detail === 0
											? e(n, "keyboard")
											: ("pointerType" in n
													? e(n, n.pointerType)
													: e(n, t.current),
												(t.current = ""));
									},
									[e],
								),
								onPointerDown: n,
							};
						})(
							N((n, r) => {
								(typeof e == "function" ? e() : e) ||
									t(r || (nr ? "touch" : ""));
							}),
						);
						return Q.useMemo(() => ({ onClick: n, onPointerDown: r }), [n, r]);
					})(e, n);
				return (
					((e, t) => {
						const n = Q.useRef(e),
							r = N(t);
						M(() => {
							n.current !== e && r(n.current), (n.current = e);
						}, [e, r]);
					})(e, (t) => {
						t && !e && n(null);
					}),
					Q.useMemo(() => ({ openMethod: t, triggerProps: r }), [t, r])
				);
			})(R);
		W.useSyncedValues({
			disabled: s,
			highlightItemOnHover: h,
			modal: J.type === void 0 ? c : void 0,
			openMethod: sn,
			rootId: oe,
		});
		const tr = W.useState("popupNodeId");
		M(() => {
			if (tr) return W.registerTreeNode(tr);
		}, [W, tr]);
		const rr = at(W.context.popupRef);
		Q.useEffect(() => {
			if (w === void 0) return;
			const e = () => {
				W.state.instantType === w && W.set("instantType", void 0);
			};
			if (!R) {
				e();
				return;
			}
			if (rt !== void 0) return;
			if (W.context.popupRef.current == null) {
				e();
				return;
			}
			const t = new AbortController();
			return (
				rr(e, t.signal),
				() => {
					t.abort();
				}
			);
		}, [w, R, rt, rr, W]),
			M(() => {
				j && !q && W.set("parent", { type: "context-menu", context: j });
			}, [j, q, W]),
			Q.useEffect(() => {
				R || (W.context.lastOpenChangeEvent = void 0),
					J.type === "context-menu" &&
						(R
							? nn.start(500, () => {
									en.current = !0;
								})
							: (nn.clear(), (en.current = !1)));
			}, [nn, R, J.type, W]),
			Q.useEffect(
				() => W.context.allowTouchToCloseTimeout.disposeEffect(),
				[W],
			),
			M(() => {
				!R && !ct && W.set("hoverEnabled", !0);
			}, [R, ct, W]),
			M(() => W.subscribeToParentMenu(), [W]);
		const ir = W.useState("lastOpenChangeReason"),
			ar = N(() => ({
				open: R,
				activeTriggerElement: ot,
				openChangeReason: ir,
			}));
		M(
			() => (
				(W.context.getCommittedOpenState = ar),
				() => {
					W.context.getCommittedOpenState = void 0;
				}
			),
			[W, ar],
		);
		const sr = J.type === "context-menu" ? J.context : void 0;
		Q.useImperativeHandle(sr?.positionerRef, () => st, [st]),
			Q.useImperativeHandle(sr?.actionsRef, () => ({ setOpen: W.setOpen }), [
				W,
			]);
		const ur = de(W, {
				enabled: !lt,
				bubbles: { escapeKey: f && J.type === "menu" },
				outsidePress() {
					return (
						J.type !== "context-menu" ||
						W.context.lastOpenChangeEvent?.type === "contextmenu" ||
						en.current
					);
				},
			}),
			dr = ri(),
			ti = J.type === "menubar" || (!y && J.type === "menu"),
			Z = ((e, t) => {
				const {
						listRef: n,
						activeIndex: r,
						onNavigate: i = () => {},
						enabled: a = !0,
						selectedIndex: o = null,
						allowEscape: s = !1,
						loopFocus: c = !1,
						nested: l = !1,
						rtl: u = !1,
						virtual: d = !1,
						focusItemOnOpen: f = "auto",
						focusItemOnHover: p = !0,
						openOnArrowKeyDown: m = !0,
						disabledIndices: h = void 0,
						orientation: g = "vertical",
						triggerOrientation: y = g,
						parentOrientation: ee,
						id: U,
						resetOnPointerLeave: te = !0,
						nestedReturnFocusRef: j,
						grid: q,
						closeOnTab: x = !1,
					} = t,
					ne = q != null,
					P = e.useState("open"),
					F = e.useState("positionerElement"),
					v = e.useState("anchorElement"),
					oe = e.context,
					se = k(F),
					L = A(v),
					I = ea(se),
					ce = e.useState("popupTree"),
					z = Q.useRef(f),
					B = Q.useRef(o ?? -1),
					le = Q.useRef(null),
					V = Q.useRef(!0),
					H = N((e) => {
						i(B.current === -1 ? null : B.current, e);
					}),
					ue = Q.useRef(!!F),
					de = Q.useRef(P),
					w = Q.useRef(!1),
					et = Q.useRef(!1),
					W = Q.useRef(null),
					R = ea(h),
					E = ea(P),
					T = ea(o),
					rt = ea(te),
					it = tn(),
					at = tn(),
					ot = N(() => {
						it.cancel();
						function e(e) {
							d || (W.current = ei(e, { sync: w.current, preventScroll: !0 }));
						}
						const t = n.current[B.current],
							r = et.current;
						t && e(t);
						const i = () => {
							const i = n.current[B.current] || t;
							i &&
								(t || e(i), r || !V.current) &&
								i.scrollIntoView?.({ block: "nearest", inline: "nearest" });
						};
						w.current ? i() : it.request(i);
					});
				M(() => {
					oe.orientation = g;
				}, [oe, g]),
					M(() => {
						P || (le.current = null);
					}, [P]),
					M(() => {
						(P && f === "auto") || (z.current = f);
					}, [P, f]),
					M(() => {
						a &&
							(P && F
								? ((B.current = o ?? -1),
									z.current && o != null && ((et.current = !0), H()))
								: ue.current && ((B.current = -1), H()));
					}, [a, P, F, o, H]),
					M(() => {
						if (a) {
							if (!P) w.current = !1;
							else if (F) {
								if (r == null) {
									if (((w.current = !1), T.current != null)) return;
									if (
										(ue.current && ((B.current = -1), ot()),
										(!de.current || !ue.current) &&
											z.current &&
											(le.current != null || z.current === !0))
									) {
										let e = 0,
											t = () => {
												n.current[0] == null
													? (e === 0
															? queueMicrotask(t)
															: e === 1 && at.request(t),
														(e += 1))
													: ((B.current =
															le.current == null || ic(le.current, y, u) || l
																? rn(n)
																: ii(n)),
														(le.current = null),
														H());
											};
										t();
									}
								} else
									on(n.current, r) ||
										((B.current = r), ot(), (et.current = !1));
							}
						}
					}, [a, P, F, r, T, l, n, y, u, H, ot, at]),
					M(() => {
						if (!a || F || !ce || d || !ue.current) return;
						const t = ce.getNode(e.select("popupParentNodeId"))?.context
								?.elements.floating,
							n = b(ae(v ?? t ?? null)),
							r = ce.nodes.some((e) => S(e.context?.elements.floating, n));
						t && !r && V.current && t.focus({ preventScroll: !0 });
					}, [a, F, v, ce, e, d]),
					M(() => {
						(de.current = P), (ue.current = !!F);
					});
				const st = r != null,
					ct = N((e) => {
						if (!E.current) return;
						const t = n.current.indexOf(e.currentTarget);
						t !== -1 && (B.current !== t || r !== t) && ((B.current = t), H(e));
					}),
					lt = N(
						() =>
							ee ??
							ce?.getNode(e.select("popupParentNodeId"))?.context?.rootStore
								.context.orientation,
					),
					J = N(() => rn(n, R.current)),
					Y = N((t) => {
						if (
							((V.current = !1),
							(w.current = !0),
							t.which === 229 || (!E.current && t.currentTarget === I.current))
						)
							return;
						if (
							l &&
							((e, t, n, r) =>
								t === "both" || (t === "horizontal" && r)
									? e === "Escape"
									: nc(t, n ? e === _ : e === D, e === ie))(t.key, g, u, ne)
						) {
							rc(t.key, lt()) || ui(t), e.setOpen(!1, X(nt, t.nativeEvent));
							const n = j?.current ?? v;
							K(n) && n.focus();
							return;
						}
						r != null &&
							r !== B.current &&
							!on(n.current, r) &&
							(B.current = r);
						const i = B.current,
							a = rn(n, h),
							o = ii(n, h);
						if (
							(L ||
								(t.key === "Home" && (ui(t), (B.current = a), H(t)),
								t.key === "End" && (ui(t), (B.current = o), H(t))),
							q != null)
						) {
							const e = q(t, B.current, n, g, c, u, h, a, o);
							if (
								(e != null && e !== B.current && ((B.current = e), H(t)),
								g === "both")
							)
								return;
						}
						if (rc(t.key, g)) {
							ui(t);
							const e = b(t.currentTarget.ownerDocument);
							if (
								P &&
								!d &&
								S(t.currentTarget, e) &&
								!n.current.some((t) => t != null && S(t, e))
							) {
								(B.current = ic(t.key, g, u) ? a : o),
									H(t),
									r === B.current && ot();
								return;
							}
							const { index: l, wrapped: f } = cr(n.current, i, {
								decrement: !ic(t.key, g, u),
								loopFocus: c,
								allowEscape: s,
								disabledIndices: h,
								minIndex: a,
								maxIndex: o,
							});
							f && (w.current = !1), (B.current = l), H(t);
						}
					}),
					dt = Q.useMemo(
						() => ({
							onFocus(e) {
								(w.current = !0), ct(e);
							},
							onMouseMove(e) {
								er(e) || ((w.current = !0), (et.current = !1), p && ct(e));
							},
							onPointerLeave(e) {
								if (
									!E.current ||
									!V.current ||
									e.pointerType === "touch" ||
									((w.current = !0), !rt.current)
								)
									return;
								const t = G(e.relatedTarget) ? e.relatedTarget : null;
								if (
									p &&
									!n.current.some((e) => S(e, t)) &&
									(W.current?.(),
									(W.current = null),
									(B.current = -1),
									H(e),
									!d)
								) {
									const e = I.current,
										t = b(ae(e));
									e && S(e, t) && e.focus({ preventScroll: !0 });
								}
							},
						}),
						[ct, E, I, p, n, H, rt, d],
					),
					en = Q.useMemo(
						() => d && P && st && { "aria-activedescendant": `${U}-${r}` },
						[d, P, st, U, r],
					),
					nn = Q.useMemo(
						() => ({
							...(L ? {} : en),
							onKeyDown(t) {
								if (t.key === "Tab" && (t.shiftKey || x) && P && !d) {
									const n = C(t.nativeEvent);
									if (n && !S(I.current, n)) return;
									ui(t);
									const r = X(tt, t.nativeEvent);
									e.setOpen(!1, r);
									const i = j?.current ?? v;
									!r.isCanceled && K(i) && i.focus();
								} else Y(t);
							},
							onPointerMove(e) {
								er(e) || (V.current = !0);
							},
						}),
						[en, Y, I, L, e, P, d, v, j, x],
					),
					an = Q.useMemo(() => {
						function t(t) {
							e.setOpen(!0, X(nt, t.nativeEvent, t.currentTarget));
						}
						function n(e) {
							f === "auto" && un(e.nativeEvent) && (z.current = !d);
						}
						function r(e) {
							(z.current = f),
								f === "auto" && ci(e.nativeEvent) && (z.current = !0);
						}
						return {
							onKeyDown(n) {
								const r = e.select("open");
								V.current = !1;
								const i = n.key.startsWith("Arrow"),
									a = ((e, t, n) => nc(t, n ? e === D : e === _, e === O))(
										n.key,
										lt(),
										u,
									),
									o = rc(n.key, r ? g : y),
									s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
								if (d && r && (!l || re(n.currentTarget))) return Y(n);
								if (r || m || !i) {
									if (s) {
										const e = rc(n.key, lt());
										le.current = l && e ? null : n.key;
									}
									l
										? a &&
											(ui(n),
											r
												? ((B.current = J()), H(n), d && I.current?.focus())
												: t(n))
										: o &&
											(T.current != null && (B.current = T.current),
											ui(n),
											!r && m ? t(n) : Y(n),
											r && H(n));
								}
							},
							onFocus(t) {
								t.target === t.currentTarget &&
									e.select("open") &&
									!d &&
									((B.current = -1), H(t));
							},
							onPointerDown: r,
							onPointerEnter: r,
							onMouseDown: n,
							onClick: n,
						};
					}, [Y, f, J, l, H, e, m, g, y, lt, u, T, d, I]),
					sn = Q.useMemo(() => ({ ...en, ...an }), [en, an]);
				return Q.useMemo(
					() =>
						a ? { reference: sn, floating: nn, item: dt, trigger: an } : {},
					[a, sn, nn, an, dt],
				);
			})(W, {
				enabled: !lt,
				listRef: W.context.itemDomElements,
				activeIndex: Y,
				virtual: y,
				nested: ti,
				parentOrientation:
					J.type === "menubar" ? J.context.orientation : void 0,
				loopFocus: u,
				focusItemOnOpen: y ? dt : void 0,
				allowEscape: y && u && U,
				orientation: d,
				triggerOrientation: y ? "vertical" : d,
				rtl: dr === "rtl",
				disabledIndices: p,
				onNavigate(e, t) {
					W.setActiveIndex(
						e,
						t == null
							? v
							: t.type.startsWith("key")
								? V
								: t.type.startsWith("mouse") || t.type.startsWith("pointer")
									? L
									: v,
						t?.nativeEvent,
					);
				},
				openOnArrowKeyDown: J.type !== "context-menu" && !(y && g),
				closeOnTab: J.type === "context-menu",
				nestedReturnFocusRef: H?.context.virtualFocusRef,
				focusItemOnHover: h,
				resetOnPointerLeave: te,
			}),
			ni = Q.useCallback(
				(e) => {
					W.context.typingRef.current = e;
				},
				[W],
			),
			ai = ((e, t) => {
				const {
						listRef: n,
						activeIndex: r,
						enabled: i = !0,
						selectedIndex: a = null,
						...o
					} = t,
					s = e.useState("open"),
					{
						onKeyDown: c,
						endSession: l,
						reset: u,
					} = ((e) => {
						const {
								getLabel: t,
								getCount: n,
								elementsRef: r,
								getActiveIndex: i,
								onMatch: a,
								disabledIndices: o,
								onTyping: s,
								resetMs: c = 750,
								selectedIndex: l = null,
								stopTypingKeys: u = !1,
							} = e,
							d = N(s),
							f = E(),
							m = Q.useRef(""),
							h = Q.useRef(-1),
							g = Q.useRef(null),
							C = N(() => m.current !== "");
						return {
							onKeyDown: N((e) => {
								function s(e) {
									const t = ((e) => r?.current[e])(e);
									return (t && !ut(t)) || t?.matches(":disabled")
										? !1
										: o == null || !cn(p, e, o);
								}
								function C(e, r = 0) {
									const i = n();
									if (i === 0) return -1;
									const a = ((r % i) + i) % i,
										o = e.toLowerCase();
									for (let e = 0; e < i; e += 1) {
										const n = (a + e) % i;
										if (t(n)?.toLowerCase().startsWith(o) && s(n)) return n;
									}
									return -1;
								}
								if (
									(m.current.length > 0 && e.key === " " && (ui(e), d?.(!0)),
									m.current.length > 0 &&
										m.current[0] !== " " &&
										C(m.current) === -1 &&
										e.key !== " " &&
										d?.(!1),
									e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey)
								)
									return;
								u && e.key !== " " && (ui(e), d?.(!0));
								const G = m.current === "";
								G && (h.current = l ?? i() ?? -1),
									m.current === e.key &&
										C(e.key + e.key) === -1 &&
										((m.current = ""), (h.current = g.current)),
									(m.current += e.key),
									f.start(c, () => {
										(m.current = ""), (h.current = g.current), d?.(!1);
									});
								const y = ((G ? (l ?? i() ?? -1) : h.current) ?? 0) + 1,
									K = C(m.current, y);
								K === -1
									? e.key !== " " && ((m.current = ""), d?.(!1))
									: (a?.(K, e), (g.current = K));
							}),
							isTyping: C,
							endSession: N(() => {
								f.clear(), (m.current = ""), (h.current = g.current), d?.(!1);
							}),
							reset: N(() => {
								f.clear(),
									(g.current = null),
									m.current !== "" && ((m.current = ""), d?.(!1));
							}),
						};
					})({
						...o,
						selectedIndex: a,
						getActiveIndex: () => r,
						getLabel: (e) => n.current[e],
						getCount: () => n.current.length,
						stopTypingKeys: s,
					}),
					d = N((t) => {
						const n = t.relatedTarget,
							r = e.select("anchorElement"),
							i = e.select("positionerElement");
						S(r, n) || S(i, n) || l();
					});
				M(() => {
					(s || a === null) && u();
				}, [s, a, u]);
				const f = Q.useMemo(() => ({ onKeyDown: c, onBlur: d }), [c, d]);
				return Q.useMemo(
					() => (i ? { reference: f, floating: f } : {}),
					[i, f],
				);
			})(W, {
				enabled: !lt && !y,
				listRef: W.context.itemLabels,
				elementsRef: W.context.itemDomElements,
				activeIndex: Y,
				resetMs: 500,
				onMatch: (e, t) => {
					R && e !== Y && W.setActiveIndex(e, V, t.nativeEvent);
				},
				onTyping: ni,
			}),
			oi = N(r),
			si = Q.useRef(-1),
			li = N(() => {
				const e = W.state.activeIndex,
					t =
						e === null
							? void 0
							: (W.context.itemDomElements.current[e] ?? void 0);
				if (t?.isConnected === !1) return;
				const n = t === void 0 ? -1 : e;
				if (si.current === n && W.context.reportedItem === t) return;
				(si.current = n),
					(W.context.reportedItem = t),
					y && W.set("highlightedItem", t);
				const { highlightReason: i, highlightEvent: a } = W.context;
				(W.context.highlightReason = v),
					(W.context.highlightEvent = void 0),
					r &&
						oi(
							t,
							z(i, a, {
								label:
									t === void 0
										? void 0
										: (W.context.itemLabels.current[n] ?? void 0),
							}),
						);
			});
		M(() => {
			li();
		}, [Y, li]);
		const di = Q.useMemo(() => {
			if (!y) return Z.reference;
			if (!Z.trigger) return i;
			const { onFocus: e, ...t } = Z.trigger;
			return t;
		}, [y, Z.reference, Z.trigger]);
		W.useSyncedValue("inputProps", y ? (Z.reference ?? i) : i);
		const ta = Q.useMemo(() => {
				const e = l(
					ai.reference,
					di,
					ur.reference,
					{
						onMouseMove() {
							W.set("allowMouseEnter", !0);
						},
					},
					ln,
				);
				return ((e["aria-haspopup"] = "menu"), (e["aria-expanded"] = R), e);
			}, [W, ai.reference, di, ur.reference, ln, R]),
			na = Q.useMemo(() => {
				const e = l(Z.trigger, ur.trigger, ln);
				return ((e["aria-haspopup"] = "menu"), (e["aria-expanded"] = !1), e);
			}, [Z.trigger, ur.trigger, ln]);
		o(() => (W.update({ inactiveTriggerProps: na }), null));
		const ra = Q.useMemo(
				() =>
					l(
						et,
						{
							onMouseMove() {
								W.set("allowMouseEnter", !0),
									J.type === "menu" && W.set("hoverEnabled", !1);
							},
							onClick() {
								W.select("hoverEnabled") && W.set("hoverEnabled", !1);
							},
							onKeyDown(e) {
								const t = W.select("keyboardEventRelay");
								t && !e.isPropagationStopped() && t(e);
							},
						},
						ai.floating,
						Z.floating,
						ur.floating,
					),
				[J.type, W, ai.floating, Z.floating, ur.floating],
			),
			ia = Z.item ?? i;
		I(W, {
			activeTriggerProps: ta,
			inactiveTriggerProps: na,
			popupProps: ra,
			itemProps: ia,
		});
		let aa = Q.useMemo(
				() => ({
					store: W,
					parent: F,
					orientation: d,
					loopFocus: u,
					allowEscape: U,
					generatedPopupId: se,
					setRenderedPopupId: B,
					virtualFocus: y,
					parentVirtualFocus: P,
					syncHighlightedItem: li,
				}),
				[W, F, d, u, U, se, y, P, li],
			),
			oa = $.jsx(eo.Provider, {
				value: aa,
				children: $.jsx(to.Provider, {
					value: s,
					children: an({ store: W, handle: m, children: t, payload: T }),
				}),
			});
		return (
			(J.type === void 0 || J.type === "context-menu") &&
				(oa = $.jsx(dn.Provider, { value: it, children: oa })),
			oa
		);
	});
function uc(e) {
	const t = Q.useContext(cc);
	if (t === null) return $.jsx(lc, { ...e });
	const n = t.Root;
	return $.jsx(cc.Provider, {
		value: null,
		children: $.jsx(n, { ...t.options, ...e }),
	});
}
var dc = 5;
function el(e) {
	if (K(e) && e.hasAttribute("data-rootownerid"))
		return e.getAttribute("data-rootownerid");
	if (!q(e)) return el(y(e));
}
var tl = r(t(), 1),
	nl = { type: void 0 },
	rl = ir((e, t) => {
		const {
				render: n,
				className: r,
				style: a,
				disabled: o = !1,
				nativeButton: s = !0,
				id: c,
				openOnHover: l,
				delay: u = 100,
				closeDelay: f = 0,
				handle: p,
				payload: m,
				...h
			} = e,
			G = no(!0),
			y = si(p) ?? G?.store;
		if (!y) throw Error(te(85));
		const K = or(c),
			_ = y.useState("isTriggerActive", K),
			b = y.useState("isOpenedByTrigger", K),
			D = y.useState("triggerControlsId", K),
			O = Q.useRef(null),
			k = Q.useContext(ac),
			A = k?.parent ?? nl,
			q = A.type === "menubar",
			x = g(!0),
			ne = li(),
			re = J(),
			{ registerTrigger: ie, isMountedByThisTrigger: P } = le(K, O, y, {
				payload: m,
				closeDelay: f,
				parent: A,
				triggerTree: ne,
				triggerParentNodeId: re,
				keyboardEventRelay: q ? x?.relayKeyboardEvent : void 0,
			}),
			v = y.useState("disabled"),
			oe = Q.useContext(to),
			se = G?.store === y ? oe : v,
			L = o || se || (q && A.context.disabled),
			{ getButtonProps: I, buttonRef: ce } = j({ disabled: L, native: s });
		Q.useEffect(() => {
			!b &&
				A.type === void 0 &&
				(y.context.allowMouseUpTriggerRef.current = !1);
		}, [y, b, A.type]);
		const z = E(),
			B = N((e) => {
				if (!O.current) return;
				z.clear(), (y.context.allowMouseUpTriggerRef.current = !1);
				const t = C(e);
				S(O.current, t) ||
					S(y.select("positionerElement"), t) ||
					t === O.current ||
					(t != null && el(t) === y.select("rootId")) ||
					((e, t) => {
						const n = ((e) => {
							const t = e.getBoundingClientRect(),
								n = U(e);
							if (ee) return t;
							const r = n.getComputedStyle(e, "::before"),
								i = n.getComputedStyle(e, "::after");
							if (r.content === "none" && i.content === "none") return t;
							const a = Number.parseFloat(r.width) || 0,
								o = Number.parseFloat(r.height) || 0,
								s = Number.parseFloat(i.width) || 0,
								c = Number.parseFloat(i.height) || 0,
								l = Math.max(t.width, a, s),
								u = Math.max(t.height, o, c),
								d = l - t.width,
								f = u - t.height;
							return {
								left: t.left - d / 2,
								right: t.right + d / 2,
								top: t.top - f / 2,
								bottom: t.bottom + f / 2,
							};
						})(t);
						return (
							e.clientX >= n.left - dc &&
							e.clientX <= n.right + dc &&
							e.clientY >= n.top - dc &&
							e.clientY <= n.bottom + dc
						);
					})(e, O.current) ||
					es(y.select("popupTree")).emit("treeClose", {
						domEvent: e,
						reason: F,
					});
			});
		Q.useEffect(() => {
			const e = ae(O.current);
			if (b && y.select("lastOpenChangeReason") === "trigger-hover")
				return (
					e.addEventListener("mouseup", B, { once: !0 }),
					() => {
						e.removeEventListener("mouseup", B);
					}
				);
		}, [b, B, y]);
		const V = q && A.context.hasSubmenuOpen,
			H = tr(y, {
				enabled: (l ?? V) && !L && (!q || (V && !P)),
				handleClose: ti({ blockPointerEvents: !q }),
				mouseOnly: !0,
				move: !1,
				restMs: A.type === void 0 ? u : void 0,
				delay: { close: f },
				triggerElementRef: O,
				isActiveTrigger: _,
			}),
			ue = ((e, t) => {
				const n = E(),
					[r, i] = Q.useState(!1);
				return (
					M(() => {
						e && t === "trigger-hover"
							? (i(!0),
								n.start(500, () => {
									i(!1);
								}))
							: e || (n.clear(), i(!1));
					}, [e, t, n]),
					r
				);
			})(b, y.select("lastOpenChangeReason")),
			de = da(y, {
				enabled: !L,
				event: b && q ? "click" : "mousedown",
				toggle: !0,
				ignoreMouse: !1,
				stickIfOpen: A.type === void 0 && ue,
			}),
			w = y.useState("triggerProps", P),
			et = y.useState("filterTriggerProps"),
			{ handlePreFocusGuardFocus: W, handleFocusTargetFocus: R } = ((e, t) => {
				function n(n, r, i) {
					const a = n.currentTarget;
					tl.flushSync(() => {
						e.setOpen(!1, X(tt, n.nativeEvent, a));
					}),
						rr(a.isConnected ? a : t.current, r, i)?.focus();
				}
				return {
					handlePreFocusGuardFocus: (t) => {
						n(t, -1, e.select("positionerElement"));
					},
					handleFocusTargetFocus: (t) => {
						const r = e.select("positionerElement");
						r && dt(t, r)
							? e.context.beforeContentFocusGuardRef.current?.focus()
							: n(t, 1, r);
					},
				};
			})(y, O),
			nt = { disabled: L, open: b },
			T = [t, ce, ie, O],
			rt = (e) => [
				de.reference,
				H ?? i,
				w,
				{
					"aria-haspopup": "menu",
					"aria-controls": D,
					id: K,
					onMouseDown: (e) => {
						y.select("open") ||
							(z.start(200, () => {
								y.context.allowMouseUpTriggerRef.current = !0;
							}),
							ae(e.currentTarget).addEventListener("mouseup", B, { once: !0 }));
					},
				},
				et,
				e,
				h,
				I,
			],
			it = d("button", e, {
				enabled: !q,
				stateAttributesMapping: lt,
				state: nt,
				ref: T,
				props: q ? void 0 : rt(),
			});
		return k
			? $.jsx(k.Trigger, {
					store: y,
					focusEnabled: !L && V,
					render: n,
					className: r,
					style: a,
					state: nt,
					refs: T,
					getProps: rt,
				})
			: $.jsxs(Q.Fragment, {
					children: [
						b &&
							$.jsx(ia, {
								ref: y.context.beforeTriggerFocusGuardRef,
								onFocus: W,
							}),
						it,
						b &&
							$.jsx(ia, { ref: y.context.triggerFocusTargetRef, onFocus: R }),
					],
				});
	});
function il({ ...e }) {
	return $.jsx(uc, { "data-slot": "dropdown-menu", ...e });
}
function al({ ...e }) {
	return $.jsx(rl, { "data-slot": "dropdown-menu-trigger", ...e });
}
function ol({
	align: e = "start",
	alignOffset: t = 0,
	side: n = "bottom",
	sideOffset: r = 4,
	className: i,
	...a
}) {
	return $.jsx(ds, {
		children: $.jsx(tc, {
			className: "isolate z-50 outline-none",
			align: e,
			alignOffset: t,
			side: n,
			sideOffset: r,
			children: $.jsx(ls, {
				"data-slot": "dropdown-menu-content",
				className: f(
					"bg-popover text-popover-foreground ring-foreground/10 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg p-1 shadow-md ring-1 duration-100 outline-none data-closed:overflow-hidden",
					i,
				),
				...a,
			}),
		}),
	});
}
function sl({ className: e, inset: t, variant: n = "default", ...r }) {
	return $.jsx(rs, {
		"data-slot": "dropdown-menu-item",
		"data-inset": t,
		"data-variant": n,
		className: f(
			`group/dropdown-menu-item focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
			e,
		),
		...r,
	});
}
function cl() {
	const { setTheme: e } = u();
	return $.jsxs(il, {
		children: [
			$.jsxs(al, {
				render: $.jsx(ne, { variant: "outline", size: "icon" }),
				children: [
					$.jsx(la, {
						className:
							"h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90",
					}),
					$.jsx(sa, {
						className:
							"absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0",
					}),
					$.jsx("span", { className: "sr-only", children: "Toggle theme" }),
				],
			}),
			$.jsxs(ol, {
				align: "end",
				children: [
					$.jsx(sl, { onClick: () => e("light"), children: "Light" }),
					$.jsx(sl, { onClick: () => e("dark"), children: "Dark" }),
					$.jsx(sl, { onClick: () => e("system"), children: "System" }),
				],
			}),
		],
	});
}
function ll() {
	return $.jsxs("div", {
		className: "flex items-center justify-between p-4",
		children: [
			$.jsx(c, {
				to: "/",
				className: "text-lg font-semibold tracking-tight",
				children: "openjobs",
			}),
			$.jsxs("div", {
				className: "flex items-center gap-2",
				children: [
					$.jsx(ne, {
						variant: "ghost",
						nativeButton: !1,
						render: $.jsx(c, { to: "/directory" }),
						children: "Directory",
					}),
					$.jsx(cl, {}),
					$.jsx(ne, {
						variant: "default",
						nativeButton: !1,
						render: $.jsx(c, { to: "/login" }),
						children: "Login",
					}),
				],
			}),
		],
	});
}
function ul() {
	return $.jsxs("div", {
		className: "grid h-svh grid-rows-[auto_minmax(0,1fr)] overflow-hidden",
		children: [$.jsx(ll, {}), $.jsx(s, {})],
	});
}
export { ul as component };
