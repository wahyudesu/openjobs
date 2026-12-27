import {
	C as e,
	f,
	r as i,
	m,
	w as n,
	o,
	p,
	x as r,
	i as t,
} from "./index-BsWCib5v.js";
var l = n(e(), 1);
function u() {
	return typeof window < "u";
}
function d(e) {
	return c(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function s(e) {
	var t;
	return (
		(e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
		window
	);
}
function a(e) {
	return ((c(e) ? e.ownerDocument : e.document) || window.document)
		?.documentElement;
}
function c(e) {
	return u() ? e instanceof Node || e instanceof s(e).Node : !1;
}
function h(e) {
	return u() ? e instanceof Element || e instanceof s(e).Element : !1;
}
function g(e) {
	return u() ? e instanceof HTMLElement || e instanceof s(e).HTMLElement : !1;
}
function _(e) {
	return !u() || typeof ShadowRoot > "u"
		? !1
		: e instanceof ShadowRoot || e instanceof s(e).ShadowRoot;
}
function v(e) {
	const { overflow: t, overflowX: n, overflowY: r, display: o } = D(e);
	return (
		/auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
		o !== "inline" &&
		o !== "contents"
	);
}
function y(e) {
	return /^(table|td|th)$/.test(d(e));
}
var b = [":popover-open", ":modal"];
function x(e) {
	if (typeof e.matches != "function") return !1;
	for (let t = 0; t < b.length; )
		try {
			if (e.matches(b[t])) return !0;
			t++;
		} catch {
			b.splice(t, 1);
		}
	return !1;
}
var ee = /transform|translate|scale|rotate|perspective|filter/,
	te = /paint|layout|strict|content/,
	S = (e) => !!e && e !== "none",
	C;
function w(e) {
	const t = h(e) ? D(e) : e;
	return (
		S(t.transform) ||
		S(t.translate) ||
		S(t.scale) ||
		S(t.rotate) ||
		S(t.perspective) ||
		(!T() && (S(t.backdropFilter) || S(t.filter))) ||
		ee.test(t.willChange || "") ||
		te.test(t.contain || "")
	);
}
function ne(e) {
	let t = k(e);
	for (; g(t) && !E(t); ) {
		if (w(t)) return t;
		if (x(t)) return null;
		t = k(t);
	}
	return null;
}
function T() {
	return (C ??=
		typeof CSS < "u" &&
		CSS.supports &&
		CSS.supports("-webkit-backdrop-filter", "none"));
}
function E(e) {
	return /^(html|body|#document)$/.test(d(e));
}
function D(e) {
	return s(e).getComputedStyle(e);
}
function O(e) {
	return h(e)
		? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
		: { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function k(e) {
	if (d(e) === "html") return e;
	const t = e.assignedSlot || e.parentNode || (_(e) && e.host) || a(e);
	return _(t) ? t.host : t;
}
function A(e) {
	const t = k(e);
	return E(t) ? (e.ownerDocument || e).body || a(e) : g(t) && v(t) ? t : A(t);
}
function j(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	const r = A(e),
		o = r === e.ownerDocument?.body || r === a(e),
		p = s(r);
	if (o) {
		const e = M(p);
		return t.concat(
			p,
			p.visualViewport || [],
			r && v(r) ? r : [],
			e && n ? j(e) : [],
		);
	}
	return t.concat(r, j(r, [], n));
}
function M(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
var N = { ...l },
	P = N.useInsertionEffect,
	re = P && P !== N.useLayoutEffect ? P : (e) => e();
function F(e) {
	const t = f(I).current;
	return ((t.next = e), re(t.effect), t.trampoline);
}
function I() {
	const e = {
		next: void 0,
		callback: ie,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		},
	};
	return e;
}
function ie() {}
var L = typeof document < "u" ? l.useLayoutEffect : () => {},
	R = (
		(e, t) =>
		(n, ...r) => {
			const o = new URL(e);
			return (
				o.searchParams.set("code", n.toString()),
				r.forEach((e) => o.searchParams.append("args[]", e)),
				`${t} error #${n}; visit ${o} for the full message.`
			);
		}
	)("https://base-ui.com/production-error", "Base UI"),
	z = l.createContext(void 0);
function B(e) {
	const t = l.useContext(z);
	if (t === void 0 && !e) throw Error(R(16));
	return t;
}
var {
		userAgent: ae,
		platform: oe,
		maxTouchPoints: se,
	} = typeof navigator > "u"
		? { userAgent: "", platform: "", maxTouchPoints: 0 }
		: {
				userAgent: navigator.userAgent,
				platform: navigator.platform ?? "",
				maxTouchPoints: navigator.maxTouchPoints ?? 0,
			},
	V = ae.toLowerCase(),
	ce = oe.toLowerCase(),
	H = /jsdom|happydom/.test(V);
function U(e) {
	return e?.ownerDocument || document;
}
function W(e) {
	let t;
	if (h(e)) {
		const n = e.getRootNode();
		t = _(n) ? n : U(e);
	} else t = e;
	let n = t.activeElement;
	for (; n?.shadowRoot?.activeElement != null; ) n = n.shadowRoot.activeElement;
	return n;
}
function G(e, t) {
	if (!e || !t) return !1;
	const n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && _(n)) {
		let n = t;
		for (; n; ) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function K(e, t) {
	let n = e;
	for (; n; ) {
		if (h(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (_(n) ? n.host : null);
	}
	return null;
}
function le(e) {
	return "composedPath" in e ? (e.composedPath()[0] ?? e.target) : e.target;
}
var ue = "data-base-ui-focusable",
	de = `input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])`,
	et = "ArrowLeft",
	tt = "ArrowRight",
	nt = "ArrowUp",
	rt = "ArrowDown",
	it = "data-popup-open",
	at = "data-pressed",
	q = "data-trigger-disabled";
function ot(e, t) {
	if (!h(e)) return !1;
	if (t.hasElement(e)) return !e.hasAttribute(q);
	for (const [, n] of t.entries()) if (G(n, e)) return !n.hasAttribute(q);
	return !1;
}
function J(e, t) {
	return t == null
		? !1
		: "composedPath" in e
			? e.composedPath().includes(t)
			: e.target != null && G(t, e.target);
}
function Y(e) {
	return e.target === e.currentTarget || J(e.nativeEvent, e.currentTarget);
}
function st(e) {
	return e.matches("html,body");
}
function X(e) {
	return (
		g(e) &&
		e.matches(
			`input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])`,
		)
	);
}
function ct(e, t) {
	const n = K(
		e,
		`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${de}`,
	);
	return n ? !t || (n !== t && G(t, n)) : !1;
}
function lt(e) {
	return e ? e.getAttribute("role") === "combobox" && X(e) : !1;
}
function ut(e) {
	if (!e || H) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function dt(e) {
	return e
		? e.hasAttribute("data-base-ui-focusable")
			? e
			: e.querySelector("[data-base-ui-focusable]") || e
		: null;
}
function Z(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(
		new (s(e).PointerEvent)("click", {
			bubbles: !0,
			cancelable: !0,
			composed: !0,
			detail: n,
			pointerType: r,
			shiftKey: t.shiftKey,
			ctrlKey: t.ctrlKey,
			altKey: t.altKey,
			metaKey: t.metaKey,
		}),
	);
}
function Q(e = {}) {
	const {
			disabled: t = !1,
			focusableWhenDisabled: n,
			tabIndex: r = 0,
			native: o = !0,
			composite: i,
		} = e,
		f = l.useRef(null),
		u = B(!0),
		d = i ?? u !== void 0,
		{ props: s } = ((e) => {
			const {
					focusableWhenDisabled: t,
					disabled: n,
					composite: r = !1,
					disabledKeys: o = "all",
					tabIndex: p = 0,
					isNativeButton: i,
				} = e,
				f = r && t !== !1,
				m = r && t === !1;
			return {
				props: l.useMemo(() => {
					const e = {
						onKeyDown(e) {
							n &&
								t &&
								e.key !== "Tab" &&
								(o === "all" || e.key === " " || e.key === "Enter") &&
								Y(e) &&
								e.preventDefault();
						},
					};
					return (
						r || ((e.tabIndex = p), !i && n && (e.tabIndex = t ? p : -1)),
						((i && (t || f)) || (!i && n)) && (e["aria-disabled"] = n),
						i && (!t || m) && (e.disabled = n),
						e
					);
				}, [r, n, o, t, f, m, i, p]),
			};
		})({
			focusableWhenDisabled: n,
			disabledKeys: e.disabledKeys,
			disabled: t,
			composite: d,
			tabIndex: r,
			isNativeButton: o,
		}),
		a = l.useCallback(() => {
			const e = f.current;
			$(e) &&
				d &&
				t &&
				s.disabled === void 0 &&
				e.disabled &&
				(e.disabled = !1);
		}, [t, s.disabled, d]);
	return (
		L(a, [a]),
		{
			getButtonProps: l.useCallback(
				(e = {}) => {
					const {
						onClick: n,
						onMouseDown: r,
						onKeyUp: i,
						onKeyDown: f,
						onPointerDown: l,
						...u
					} = e;
					return m(
						{
							onClick(e) {
								t ? Y(e) && e.preventDefault() : n?.(e);
							},
							onMouseDown(e) {
								t || r?.(e);
							},
							onKeyDown(e) {
								if (t || (p(e), f?.(e), e.baseUIHandlerPrevented)) return;
								const n = e.target === e.currentTarget,
									r = e.currentTarget,
									i = $(r),
									m = !o && g(r) && r.tagName === "A" && !!r.href,
									l = e.key === "Enter",
									u = e.key === " ",
									s = r.getAttribute("role"),
									a =
										s?.startsWith("menuitem") ||
										s === "option" ||
										s === "gridcell";
								if (n && d && u) {
									if (e.defaultPrevented && a) return;
									e.preventDefault(),
										(!o || i) && (e.preventBaseUIHandler(), Z(r, e));
								} else
									o || !n || m || (!u && !l)
										? n && m && u && e.preventDefault()
										: e.defaultPrevented ||
											(e.preventDefault(),
											l && (e.preventBaseUIHandler(), Z(r, e)));
							},
							onKeyUp(e) {
								t ||
									(p(e),
									i?.(e),
									e.target === e.currentTarget &&
									o &&
									d &&
									$(e.currentTarget) &&
									e.key === " "
										? e.preventDefault()
										: e.baseUIHandlerPrevented ||
											e.target !== e.currentTarget ||
											o ||
											d ||
											e.defaultPrevented ||
											e.key !== " " ||
											(e.preventBaseUIHandler(), Z(e.currentTarget, e)));
							},
							onPointerDown(e) {
								t ? Y(e) && e.preventDefault() : l?.(e);
							},
						},
						o ? { type: "button" } : { role: "button" },
						s,
						u,
					);
				},
				[t, s, d, o],
			),
			buttonRef: F((e) => {
				(f.current = e), a();
			}),
		}
	);
}
function $(e) {
	return g(e) && e.tagName === "BUTTON";
}
var en = l.forwardRef((e, t) => {
		const {
				render: n,
				className: r,
				disabled: p = !1,
				focusableWhenDisabled: i = !1,
				nativeButton: f = !0,
				style: m,
				...l
			} = e,
			{ getButtonProps: u, buttonRef: d } = Q({
				disabled: p,
				focusableWhenDisabled: i,
				native: f,
			});
		return o("button", e, {
			state: { disabled: p },
			ref: [t, d],
			props: [l, u],
		});
	}),
	tn = r(),
	nn = t(
		`group/button focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
		{
			variants: {
				variant: {
					default: "bg-primary text-primary-foreground hover:bg-primary/80",
					outline:
						"border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
					secondary:
						"bg-secondary text-secondary-foreground aria-expanded:bg-secondary aria-expanded:text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
					ghost:
						"hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
					destructive:
						"bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
					link: "text-primary underline-offset-4 hover:underline",
				},
				size: {
					default:
						"h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
					xs: `h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3`,
					sm: `h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5`,
					lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
					icon: "size-8",
					"icon-xs": `size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3`,
					"icon-sm":
						"size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
					"icon-lg": "size-9",
				},
			},
			defaultVariants: { variant: "default", size: "default" },
		},
	);
function rn({
	className: e,
	variant: t = "default",
	size: n = "default",
	...r
}) {
	return tn.jsx(en, {
		"data-slot": "button",
		className: i(nn({ variant: t, size: n, className: e })),
		...r,
	});
}
export {
	_ as X,
	a as L,
	at as m,
	B as A,
	c as J,
	ce as E,
	ct as o,
	D as F,
	d as z,
	dt as i,
	E as q,
	et as g,
	F as N,
	G as S,
	g as K,
	H as T,
	h as G,
	it as p,
	J as a,
	j as V,
	K as x,
	k as H,
	L as M,
	le as C,
	lt as l,
	M as R,
	N as P,
	ne as I,
	nt as v,
	O as B,
	ot as c,
	Q as n,
	q as f,
	R as j,
	rn as t,
	rt as h,
	s as U,
	se as O,
	st as s,
	T as $,
	tt as _,
	U as w,
	ue as y,
	ut as d,
	V as D,
	v as Y,
	W as b,
	w as W,
	X as u,
	x as Q,
	y as Z,
	Z as r,
	z as k,
};
