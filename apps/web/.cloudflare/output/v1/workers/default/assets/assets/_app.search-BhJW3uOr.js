import { r as _, n as g, i as h, t as v } from "./ai-input-BRmWhP46.js";
import {
	G as C,
	C as D,
	N as E,
	n as F,
	t as I,
	j,
	k,
	u as L,
	M,
	d as N,
	U as O,
	b as P,
	w as R,
	S,
	f as T,
	c as V,
	K as w,
	A as x,
	x as z,
} from "./button-pILaK1e3.js";
import {
	_ as a,
	o as c,
	t as d,
	C as e,
	v as f,
	f as i,
	r as l,
	x as m,
	i as n,
	c as o,
	d as p,
	w as r,
	m as s,
	h as t,
	s as u,
} from "./index-BsWCib5v.js";
import { r as b, n as y } from "./jobs-DtYphLQ6.js";
import {
	$,
	A,
	R as aa,
	Et as ae,
	o as ai,
	an,
	d as ar,
	N as at,
	xt as ca,
	Gt as ce,
	pt as ci,
	Xt as cn,
	ft as cr,
	ct,
	J as de,
	U as di,
	Z as dn,
	jt as dr,
	dt,
	M as ea,
	B as ee,
	k as ei,
	St as en,
	a as er,
	K as et,
	qt as H,
	u as ia,
	E as ie,
	n as ii,
	Q as ir,
	Mt as it,
	y as la,
	H as le,
	q as li,
	Y as ln,
	i as lr,
	Qt as lt,
	P as na,
	Ct as ne,
	l as ni,
	Tt as nn,
	b as nr,
	L as nt,
	wt as oa,
	F as oe,
	O as oi,
	W as on,
	S as or,
	ot,
	t as ra,
	Dt as re,
	mt as ri,
	rn,
	c as rr,
	rt,
	x as sa,
	Ft as se,
	p as si,
	Wt as sn,
	f as sr,
	st,
	s as ta,
	Bt as te,
	kt as ti,
	T as tn,
	V as tr,
	Kt as tt,
	zt as ua,
	I as ue,
	r as ui,
	Yt as un,
	j as ur,
	ut,
} from "./useHoverPopupInteraction-DL-qhSBu.js";
var da = {
	name: "map-pin",
	size: 24,
	node: [
		[
			"path",
			{
				d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
				key: "1r0f0z",
			},
		],
		["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
	],
};
da.node;
var eo = t(da),
	to = {
		name: "maximize",
		size: 24,
		node: [
			["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
			["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
			["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
			["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }],
		],
	};
to.node;
var no = t(to),
	ro = {
		name: "minimize",
		size: 24,
		node: [
			["path", { d: "M8 3v3a2 2 0 0 1-2 2H3", key: "hohbtr" }],
			["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3", key: "5jw1f3" }],
			["path", { d: "M3 16h3a2 2 0 0 1 2 2v3", key: "198tvr" }],
			["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3", key: "ph8mxp" }],
		],
	};
ro.node;
var io = t(ro),
	ao = {
		name: "panel-left-open",
		size: 24,
		node: [
			[
				"rect",
				{ width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
			],
			["path", { d: "M9 3v18", key: "fh3hqa" }],
			["path", { d: "m14 9 3 3-3 3", key: "8010ee" }],
		],
		aliases: ["sidebar-open"],
	};
ao.node;
var oo = t(ao),
	so = {
		name: "rectangle-horizontal",
		size: 24,
		node: [
			[
				"rect",
				{ x: "2", y: "5", width: "20", height: "14", rx: "2", key: "qneu4z" },
			],
		],
	};
so.node;
var co = t(so),
	lo = {
		name: "rotate-cw",
		size: 24,
		node: [
			[
				"path",
				{
					d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
					key: "1p45f6",
				},
			],
			["path", { d: "M21 3v5h-5", key: "1q7to0" }],
		],
	};
lo.node;
var uo = t(lo),
	es = {
		name: "x",
		size: 24,
		node: [
			["path", { d: "M18 6 6 18", key: "1bl5f8" }],
			["path", { d: "m6 6 12 12", key: "d8bk6v" }],
		],
	};
es.node;
var ts = t(es),
	U = r(e(), 1);
function ns({ active: e, cycleMsBase: t, speed: n = 1 }) {
	const [r, i] = U.useState(0);
	return (
		U.useEffect(() => {
			if (!e) {
				i(0);
				return;
			}
			let r = t / (n > 0 ? n : 1),
				a = r > 0 && Number.isFinite(r) ? r : 1e3,
				o = performance.now(),
				s = 0,
				c = (e) => {
					const t = (((e - o) % a) + a) % a;
					i(t / a), (s = requestAnimationFrame(c));
				};
			return ((s = requestAnimationFrame(c)), () => cancelAnimationFrame(s));
		}, [e, t, n]),
		r
	);
}
function rs({ animated: e = !1, hoverAnimated: t = !1, speed: n = 1 }) {
	const r = n > 0 ? n : 1,
		i = !(!e || t),
		[a, o] = U.useState("idle"),
		s = U.useRef([]),
		c = U.useRef(0),
		l = U.useCallback(() => {
			for (const e of s.current) window.clearTimeout(e);
			s.current = [];
		}, []);
	U.useEffect(() => ((c.current += 1), l(), l), [i, t, l]);
	const u = U.useCallback(() => {
			if (!t || i) return;
			l();
			const e = ++c.current;
			o("collapse");
			const n = Math.max(1, Math.round(300 / r)),
				a = window.setTimeout(() => {
					c.current === e && o("hoverRipple");
				}, n);
			s.current.push(a);
		}, [t, i, r, l]),
		d = U.useCallback(() => {
			t && !i && ((c.current += 1), l(), o("idle"));
		}, [t, i, l]),
		f = i ? "loadingRipple" : t ? a : "idle";
	return U.useMemo(
		() => ({ phase: f, onMouseEnter: u, onMouseLeave: d }),
		[f, u, d],
	);
}
var W = m(),
	is = {
		"solid-theme": { fill: "var(--color-dot-on)", glow: "var(--color-dot-on)" },
		"solid-mint": { fill: "#34d399", glow: "#34d399" },
		"grad-sunset": {
			fill: "linear-gradient(135deg, #ff5f6d 0%, #ffc371 52%, #ffe29a 100%)",
			glow: "#ff8b73",
		},
		"grad-ocean": {
			fill: "linear-gradient(140deg, #00c6ff 0%, #0072ff 48%, #4facfe 100%)",
			glow: "#2f8fff",
		},
		"grad-neon": {
			fill: "linear-gradient(145deg, #b4ff39 0%, #39ffb6 46%, #00d4ff 100%)",
			glow: "#59ffc8",
		},
		"grad-aurora": {
			fill: "linear-gradient(145deg, #ff3cac 0%, #784ba0 45%, #2b86c5 100%)",
			glow: "#9c64bf",
		},
		"grad-fire": {
			fill: "linear-gradient(145deg, #ff512f 0%, #dd2476 45%, #ffb347 100%)",
			glow: "#f96a5f",
		},
		"grad-prism": {
			fill: "linear-gradient(145deg, #12c2e9 0%, #c471ed 45%, #f64f59 100%)",
			glow: "#9e7de8",
		},
	};
function as(...e) {
	return e.filter(Boolean).join(" ");
}
var G = 2,
	os = Array.from({ length: 5 }, (e, t) => t),
	K = os.flatMap((e) => os.map((t) => q(e, t)));
function q(e, t) {
	return e * 5 + t;
}
function J(e) {
	return { row: Math.floor(e / 5), col: e % 5 };
}
K.filter((e) => {
	const { row: t, col: n } = J(e);
	return Math.abs(t - G) + Math.abs(n - G) <= 2;
}),
	K.filter((e) => {
		const { row: t, col: n } = J(e);
		return t === 0 || t === 4 || n === 0 || n === 4;
	}),
	K.filter((e) => {
		const { row: t, col: n } = J(e);
		return t === G || n === G;
	}),
	K.filter((e) => {
		const { row: t, col: n } = J(e),
			r = Math.hypot(t - G, n - G);
		return Math.round(r) === 1 || Math.round(r) === 2;
	}),
	K.filter((e) => {
		const { row: t, col: n } = J(e),
			r = n - G,
			i = t - G,
			a = Math.atan2(i, r),
			o = Math.hypot(r, i);
		return Math.abs(Math.sin(3 * a)) > 0.6 && o >= 1;
	}),
	(() => {
		let e = Array(25),
			t = (e, t) => q(e, t),
			n = 0;
		for (let r = 0; r < 5; r += 1)
			if (r % 2 == 0) for (let i = 0; i < 5; i += 1) (e[t(r, i)] = n), (n += 1);
			else for (let i = 4; i >= 0; --i) (e[t(r, i)] = n), (n += 1);
		return e;
	})(),
	(() => {
		let e = Array(25),
			t = 0,
			n = 4,
			r = 0,
			i = 4,
			a = 0;
		for (; t <= n && r <= i; ) {
			for (let n = r; n <= i; n += 1) (e[q(t, n)] = a), (a += 1);
			for (let r = t + 1; r <= n; r += 1) (e[q(r, i)] = a), (a += 1);
			if (t < n) for (let t = i - 1; t >= r; --t) (e[q(n, t)] = a), (a += 1);
			if (r < i) for (let i = n - 1; i > t; --i) (e[q(i, r)] = a), (a += 1);
			(t += 1), --n, (r += 1), --i;
		}
		return e;
	})(),
	(() => {
		const e = Array(25).fill(-1),
			t = [
				[0, 0],
				[0, 1],
				[0, 2],
				[0, 3],
				[0, 4],
				[1, 4],
				[2, 4],
				[3, 4],
				[4, 4],
				[4, 3],
				[4, 2],
				[4, 1],
				[4, 0],
				[3, 0],
				[2, 0],
				[1, 0],
			];
		for (let n = 0; n < t.length; n += 1) {
			const [r, i] = t[n];
			e[q(r, i)] = n;
		}
		return e;
	})(),
	(() => {
		const e = Array(25).fill(-1),
			t = [
				[1, 1],
				[2, 1],
				[3, 1],
				[3, 2],
				[3, 3],
				[2, 3],
				[1, 3],
				[1, 2],
			];
		for (let n = 0; n < t.length; n += 1) {
			const [r, i] = t[n];
			e[q(r, i)] = n;
		}
		return e;
	})(),
	(() => {
		let e = Array(25),
			t = 0;
		for (let n = 0; n <= 8; n += 1) {
			const r = Math.max(0, n - 4),
				i = Math.min(4, n);
			if (n % 2 == 0)
				for (let a = i; a >= r; --a) {
					const r = n - a;
					(e[q(a, r)] = t), (t += 1);
				}
			else
				for (let a = r; a <= i; a += 1) {
					const r = n - a;
					(e[q(a, r)] = t), (t += 1);
				}
		}
		return e;
	})();
var ss = (() => {
	let e = Array(25),
		t = [
			{ col: 0, dir: "up" },
			{ col: 2, dir: "down" },
			{ col: 1, dir: "up" },
			{ col: 3, dir: "down" },
			{ col: 2, dir: "up" },
			{ col: 4, dir: "down" },
		],
		n = 0;
	for (const r of t)
		if (r.dir === "up")
			for (let t = 4; t >= 0; --t) (e[q(t, r.col)] = n), (n += 1);
		else for (let t = 0; t < 5; t += 1) (e[q(t, r.col)] = n), (n += 1);
	return e;
})();
Math.max(...ss);
function cs(e) {
	return `${e}px`;
}
var ls = 0.08,
	us = 0.34,
	ds = 0.94;
function ec(e, t, n) {
	return e + (t - e) * n;
}
function tc(e, t, n) {
	const r = n - t;
	return Math.abs(r) < 2 ** -52 ? 0 : Math.min(1, Math.max(0, (e - t) / r));
}
function nc(e) {
	if (e != null && Number.isFinite(e)) return Math.min(1, Math.max(0, e));
}
function rc(e, t, n, r) {
	if (!Number.isFinite(e)) return e;
	const i = t !== void 0 || n !== void 0 || r !== void 0,
		a = Math.min(1, Math.max(0, e));
	if (!i) return a;
	const o = nc(t) ?? ls,
		s = nc(n) ?? us,
		c = nc(r) ?? ds;
	if (a <= ls) {
		const e = tc(a, 0, ls);
		return Math.min(1, Math.max(0, ec(0, o, e)));
	}
	if (a <= us) {
		const e = tc(a, ls, us);
		return Math.min(1, Math.max(0, ec(o, s, e)));
	}
	if (a <= ds) {
		const e = tc(a, us, ds);
		return Math.min(1, Math.max(0, ec(s, c, e)));
	}
	const l = tc(a, ds, 1);
	return Math.min(1, Math.max(0, ec(c, 1, l)));
}
var ic = 0.6;
function ac(e) {
	return e == null || !Number.isFinite(e) ? 0 : Math.min(1, Math.max(0, e));
}
var Y = 1,
	oc = Array.from({ length: 3 }, (e, t) => t),
	sc = oc.flatMap((e) => oc.map((t) => X(e, t)));
function X(e, t) {
	return e * 3 + t;
}
function cc(e) {
	return { row: Math.floor(e / 3), col: e % 3 };
}
sc.filter((e) => {
	const { row: t, col: n } = cc(e);
	return t === 0 || t === 2 || n === 0 || n === 2;
}),
	sc.filter((e) => {
		const { row: t, col: n } = cc(e);
		return Math.abs(t - Y) + Math.abs(n - Y) <= 1;
	}),
	sc.filter((e) => {
		const { row: t, col: n } = cc(e);
		return t === Y || n === Y;
	}),
	sc.filter((e) => {
		const { row: t, col: n } = cc(e);
		return Math.round(Math.hypot(t - Y, n - Y)) === 1;
	}),
	sc.filter((e) => {
		const { row: t, col: n } = cc(e),
			r = n - Y,
			i = t - Y,
			a = Math.atan2(i, r),
			o = Math.hypot(r, i);
		return Math.abs(Math.sin(3 * a)) > 0.55 && o >= 0.75;
	}),
	(() => {
		let e = Array(9),
			t = 0,
			n = 2,
			r = 0,
			i = 2,
			a = 0;
		for (; t <= n && r <= i; ) {
			for (let n = r; n <= i; n += 1) (e[X(t, n)] = a), (a += 1);
			for (let r = t + 1; r <= n; r += 1) (e[X(r, i)] = a), (a += 1);
			if (t < n) for (let t = i - 1; t >= r; --t) (e[X(n, t)] = a), (a += 1);
			if (r < i) for (let i = n - 1; i > t; --i) (e[X(i, r)] = a), (a += 1);
			(t += 1), --n, (r += 1), --i;
		}
		return e;
	})(),
	(() => {
		const e = Array(9).fill(-1);
		return (
			[
				[0, 0],
				[0, 1],
				[0, 2],
				[1, 2],
				[2, 2],
				[2, 1],
				[2, 0],
				[1, 0],
			].forEach(([t, n], r) => {
				e[X(t, n)] = r;
			}),
			e
		);
	})();
var Z = 7,
	lc = 0.06,
	uc = 0.38,
	dc = 0.96,
	el = new Set([
		"1,3",
		"2,2",
		"2,4",
		"3,1",
		"3,3",
		"3,5",
		"4,0",
		"4,2",
		"4,4",
		"4,6",
	]);
function tl({
	size: e = 30,
	dotSize: t = 6.5,
	color: n = "currentColor",
	colorPreset: r,
	ariaLabel: i = "Loading",
	className: a,
	muted: o = !1,
	bloom: s = !1,
	halo: c = 0,
	dotClassName: l,
	dotShape: u = "circle",
	speed: d = 1.65,
	animated: f = !0,
	hoverAnimated: p = !1,
	cellPadding: m,
	opacityBase: h,
	opacityMid: g,
	opacityPeak: _,
}) {
	const v = (() => {
			const [e, t] = U.useState(!1);
			return (
				U.useEffect(() => {
					const e = window.matchMedia("(prefers-reduced-motion: reduce)"),
						n = () => {
							t(e.matches);
						};
					return (
						n(),
						e.addEventListener("change", n),
						() => {
							e.removeEventListener("change", n);
						}
					);
				}, []),
				e
			);
		})(),
		{
			phase: y,
			onMouseEnter: b,
			onMouseLeave: x,
		} = rs({ animated: !(!f || v), hoverAnimated: !(!p || v), speed: d }),
		D = ns({ active: !v && y !== "idle", cycleMsBase: 2200, speed: d }),
		C = m ?? Math.max(1, Math.floor((e - t * Z) / 6)),
		w = t * Z + C * 6,
		{ resolvedColor: M, dotFill: E } = ((e, t) => {
			if (!t) return { resolvedColor: e, dotFill: e };
			const n = is[t];
			return n
				? { resolvedColor: n.glow, dotFill: n.fill }
				: { resolvedColor: e, dotFill: e };
		})(n, r),
		S = {
			width: cs(m == null ? e : w),
			height: cs(m == null ? e : w),
			"--dmx-dot-size": `${t}px`,
			"--dmx-halo-level": c,
			"--dmx-dot-fill": E,
			color: M,
		};
	return W.jsx("div", {
		role: "status",
		"aria-live": "polite",
		"aria-label": i,
		className: as(
			"dmx-root",
			`dmx-dot-shape-${u}`,
			o && "dmx-muted",
			(s || ac(c) > 0) && "dmx-bloom",
			a,
		),
		style: S,
		onMouseEnter: b,
		onMouseLeave: x,
		children: W.jsx("div", {
			className: "dmx-grid",
			style: {
				gap: C,
				gridTemplateColumns: `repeat(${Z}, minmax(0, 1fr))`,
				gridTemplateRows: `repeat(${Z}, minmax(0, 1fr))`,
			},
			children: Array.from({ length: 49 }).map((e, n) => {
				const r = Math.floor(n / Z),
					i = n % Z,
					a = r < 0 || r >= Z || i < 0 || i >= Z ? !1 : el.has(`${r},${i}`),
					o = a
						? ((e, t, n) => {
								let r = e + t,
									i = n * Math.PI * 2,
									a = r * 0.55 - i * 1.35,
									o = 0.5 + 0.5 * Math.cos(a),
									s = 0.5 + 0.5 * Math.cos(a * 2 + 0.4),
									c = o * o * 0.92 + Math.max(0, s - 0.35) * 0.28,
									l = lc + c * 0.8999999999999999;
								return (
									e === 3 &&
										t === 3 &&
										(l = Math.max(l, uc + (c - 0.25) * 0.35)),
									Math.min(dc, l)
								);
							})(r, i, v || y === "idle" ? 0.22 : D)
						: 0,
					u = ((e, t, n, r, i, a, o) => {
						const s = ac(r);
						if (!e) return { level: 0, bloomDot: !1 };
						const c = rc(t, i, a, o);
						return {
							level: n
								? ((e) => Math.max(0, Math.min(1, (e - ic) / 0.4)))(c)
								: 0,
							bloomDot: s > 0 || (n && c >= ic),
						};
					})(a, o, s, c, h, g, _);
				return W.jsx(
					"span",
					{
						"aria-hidden": "true",
						className: as(
							"dmx-dot",
							!a && "dmx-inactive",
							u.bloomDot && "dmx-bloom-dot",
							l,
						),
						style: {
							width: cs(t),
							height: cs(t),
							opacity: ((e) => Math.round(e * 1e6) / 1e6)(rc(o, h, g, _)),
							"--dmx-bloom-level": u.level,
						},
					},
					n,
				);
			}),
		}),
	});
}
var nl = new Set([
	"jobstreet.com",
	"indeed.com",
	"hiredtoday.com",
	"linkedin.com",
	"glints.com",
	"loker.id",
	"dealls.com",
	"kalibrr.id",
]);
async function rl(e) {
	let t;
	try {
		t = new URL(e).hostname.replace(/^www\./, "").toLowerCase();
	} catch {
		return !1;
	}
	if (
		((e, t) => {
			if (t.has(e)) return !0;
			for (const n of t) if (e.endsWith(`.${n}`)) return !0;
			return !1;
		})(t, nl)
	)
		return !1;
	try {
		return (
			(
				await (
					await fetch(`/api/can-iframe?url=${encodeURIComponent(e)}`)
				).json()
			).allowed === !0
		);
	} catch {
		return !1;
	}
}
var il =
	"allow-scripts allow-same-origin allow-forms allow-popups allow-downloads";
function al({ job: e }) {
	const [t, n] = U.useState("checking"),
		[r, i] = U.useState(!1),
		[a, o] = U.useState(0),
		[s, c] = U.useState(null),
		[u, d] = U.useState(null);
	U.useEffect(() => {
		if ((i(!1), o(0), e.mode === "proxy")) {
			n("proxy");
			return;
		}
		let t = !1;
		return (
			n("checking"),
			rl(e.url).then((e) => {
				t || n(e ? "iframe" : "proxy");
			}),
			() => {
				t = !0;
			}
		);
	}, [e.url, e.mode]),
		U.useEffect(() => {
			let t = null;
			try {
				(t = document.createElement("link")),
					(t.rel = "preconnect"),
					(t.href = new URL(e.url).origin),
					document.head.appendChild(t);
			} catch {}
			return () => {
				t?.remove();
			};
		}, [e.url]);
	const f =
		t === "checking"
			? null
			: t === "proxy"
				? ((e, t) => {
						const n = `/api/proxy?url=${encodeURIComponent(e)}`;
						return t > 0 ? `${n}&r=${t}` : n;
					})(e.url, a)
				: e.url;
	U.useEffect(() => {
		f &&
			s?.src !== f &&
			u?.src !== f &&
			d({ key: `${e.id}:${f}`, src: f, loaded: !1 });
	}, [f, s?.src, u?.src, e.id]),
		U.useEffect(() => {
			if (!u?.loaded) return;
			const e = setTimeout(() => {
				c(u), d(null);
			}, 160);
			return () => clearTimeout(e);
		}, [u]),
		U.useEffect(() => {
			if (t !== "iframe" || !f || s?.src === f) return;
			const e = setTimeout(() => {
				n("proxy");
			}, 5e3);
			return () => clearTimeout(e);
		}, [t, f, s?.src]),
		U.useEffect(() => {
			if (t !== "proxy" || !f || r || s?.src === f) return;
			const e = setTimeout(() => i(!0), 15e3);
			return () => clearTimeout(e);
		}, [t, f, s?.src, r]);
	const p = W.jsxs("button", {
			type: "button",
			onClick: () => {
				u && d(null), o((e) => e + 1), i(!1);
			},
			className:
				"border-border text-foreground hover:bg-muted inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors",
			children: [W.jsx(uo, { className: "size-3.5" }), "Coba lagi"],
		}),
		m = W.jsxs("a", {
			href: e.url,
			target: "_blank",
			rel: "noopener noreferrer",
			className:
				"border-border text-foreground hover:bg-muted inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors",
			children: [W.jsx(b, { className: "size-3.5" }), "Buka di tab baru"],
		});
	if (r)
		return W.jsxs("div", {
			className:
				"flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center",
			children: [
				W.jsx("p", {
					className: "text-muted-foreground max-w-md text-sm",
					children:
						"Gagal memuat preview situs ini. Situs mungkin menolak akses atau sedang tidak tersedia.",
				}),
				W.jsxs("div", {
					className: "flex items-center gap-2",
					children: [p, m],
				}),
			],
		});
	const h = [];
	s && h.push(s), u && h.push(u);
	const g = !s && !u?.loaded,
		_ = !!s && !(!u || u.loaded);
	return W.jsxs("div", {
		className:
			"relative min-h-0 flex-1 overflow-hidden bg-black/5 dark:bg-white/5",
		children: [
			h.map((t) => {
				const r = t.key === s?.key;
				return W.jsx(
					"iframe",
					{
						src: t.src,
						title: e.title,
						sandbox: il,
						onLoad: () =>
							((e) => {
								e.key === u?.key && d({ ...e, loaded: !0 });
							})(t),
						onError: () => n("proxy"),
						className: l(
							"absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-150",
							r || t.loaded ? "opacity-100" : "pointer-events-none opacity-0",
						),
					},
					t.key,
				);
			}),
			g &&
				W.jsx("div", {
					className:
						"bg-background absolute inset-0 flex items-center justify-center",
					children: W.jsxs("div", {
						className:
							"text-muted-foreground flex flex-col items-center gap-3 text-sm",
						children: [W.jsx(tl, { size: 44, muted: !0 }), "Memuat website..."],
					}),
				}),
			_ &&
				W.jsxs("div", {
					className:
						"border-border bg-background/90 text-muted-foreground pointer-events-none absolute top-2 left-2 z-30 flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-[11px]",
					children: [W.jsx(tl, { size: 16, muted: !0 }), "Memuat preview..."],
				}),
		],
	});
}
var ol = U.createContext(void 0);
function Q(e) {
	const t = U.useContext(ol);
	if (!e && t === void 0) throw Error(j(27));
	return t;
}
var sl = U.forwardRef((e, t) => {
		const { render: n, className: r, style: i, forceRender: a = !1, ...o } = e,
			s = Q(),
			l = s.useState("open"),
			u = s.useState("nested"),
			d = s.useState("mounted"),
			f = { open: l, transitionStatus: s.useState("transitionStatus") };
		return c("div", e, {
			state: f,
			ref: [s.context.backdropRef, t],
			stateAttributesMapping: cn,
			props: [
				{
					role: "presentation",
					hidden: !d,
					style: { userSelect: "none", WebkitUserSelect: "none" },
				},
				o,
			],
			enabled: a || !u,
		});
	}),
	cl = U.forwardRef((e, t) => {
		const {
				render: n,
				className: r,
				style: i,
				disabled: a = !1,
				nativeButton: o = !0,
				...s
			} = e,
			l = Q(),
			u = l.useState("open"),
			{ getButtonProps: d, buttonRef: f } = F({ disabled: a, native: o });
		return c("button", e, {
			state: { disabled: a },
			ref: [t, f],
			props: [
				{
					onClick: (e) => {
						u && l.setOpen(!1, H(dr, e.nativeEvent));
					},
				},
				s,
				d,
			],
		});
	}),
	ll = U.createContext(void 0),
	ul = "data-composite-item-active",
	dl = "data-base-ui-composite-root",
	eu = "--nested-dialogs",
	tu = "data-nested-dialog-open",
	nu = {
		...cn,
		nestedDialogOpen(e) {
			return e ? { [tu]: "" } : null;
		},
	},
	ru = U.forwardRef((e, t) => {
		const {
				render: n,
				className: r,
				style: i,
				finalFocus: a,
				initialFocus: o,
				id: s,
				...l
			} = e,
			u = Q(),
			d = (() => {
				const e = U.useContext(aa) != null;
				return (t) => {
					on.has(t.key) &&
						(e || z(t.currentTarget, "[data-base-ui-composite-root]")) &&
						t.stopPropagation();
				};
			})(),
			f = u.useState("descriptionElementId"),
			p = u.useState("disablePointerDismissal"),
			m = u.useState("popupProps"),
			h = u.useState("modal"),
			g = u.useState("mounted"),
			_ = u.useState("nested"),
			v = u.useState("nestedOpenDialogCount"),
			y = u.useState("open"),
			b = u.useState("openMethod"),
			x = u.useState("titleElementId"),
			D = u.useState("transitionStatus"),
			C = u.useState("role"),
			w = u.useState("defaultPopupId");
		(() => {
			const e = U.useContext(ll);
			if (e === void 0) throw Error(j(26));
			return e;
		})(),
			ln({
				open: y,
				ref: u.context.popupRef,
				onComplete() {
					y && u.context.onOpenChangeComplete?.(!0);
				},
			});
		const M = o === void 0 ? oe(u.context.popupRef) : o,
			E = v > 0,
			S = u.useStateSetter("popupElement"),
			O = c("div", e, {
				state: { open: y, nested: _, transitionStatus: D, nestedDialogOpen: E },
				props: [
					m,
					{
						id: s ?? w,
						"aria-labelledby": x,
						"aria-describedby": f,
						role: C,
						...na,
						hidden: !g,
						onKeyDown: d,
						style: { [eu]: v },
					},
					l,
				],
				ref: [t, u.context.popupRef, S],
				stateAttributesMapping: nu,
			});
		return W.jsx(dn, {
			store: u,
			openInteractionType: b,
			disabled: !g,
			closeOnFocusOut: !p,
			initialFocus: M,
			returnFocus: a,
			modal: h !== !1,
			restoreFocus: "popup",
			children: O,
		});
	}),
	iu = U.forwardRef((e, t) => {
		const { keepMounted: n = !1, ...r } = e,
			i = Q(),
			a = i.useState("mounted"),
			o = i.useState("modal"),
			s = i.useState("open");
		return !a && !n
			? null
			: W.jsx(ll.Provider, {
					value: n,
					children: W.jsxs(ir, {
						ref: t,
						...r,
						children: [
							a &&
								o === !0 &&
								W.jsx(ea, {
									ref: i.context.internalBackdropRef,
									inert: at(!s),
								}),
							e.children,
						],
					}),
				});
	});
function au({ store: e, parentContext: t, isDrawer: n }) {
	const r = e.useState("open"),
		i = e.useState("mounted"),
		a = e.useState("disablePointerDismissal"),
		o = e.useState("modal"),
		s = e.useState("popupElement"),
		[c, l] = U.useState(0),
		[u, d] = U.useState(0),
		f = c === 0,
		p = oi(e, {
			outsidePressEvent() {
				return e.context.internalBackdropRef.current ||
					e.context.backdropRef.current
					? "intentional"
					: {
							mouse: o === "trap-focus" ? "sloppy" : "intentional",
							touch: "sloppy",
						};
			},
			outsidePress(t) {
				if (
					!e.context.outsidePressEnabledRef.current ||
					("button" in t && t.button !== 0)
				)
					return !1;
				if ("touches" in t) {
					if (t.type === "touchend") {
						if (t.changedTouches.length !== 1 || t.touches.length !== 0)
							return !1;
					} else if (t.touches.length !== 1) return !1;
				}
				const n = D(t);
				if (f && !a) {
					if (o) {
						const t = e.context.internalBackdropRef.current,
							r = e.context.backdropRef.current;
						return t || r
							? t === n ||
									r === n ||
									(S(n, s) && !(C(n) && n.hasAttribute("data-base-ui-portal")))
							: !0;
					}
					return !0;
				}
				return !1;
			},
			escapeKey: f,
		});
	return (
		ei(r && o === !0, s),
		e.useContextCallback("onNestedDialogOpen", (t, n) => {
			(e.select("open") || e.select("mounted")) && (l(t), d(n));
		}),
		M(() => {
			!r && !i && (l(0), d(0));
		}, [r, i]),
		M(() => {
			if (r)
				return (
					t?.onNestedDialogOpen?.(c + 1, u + +!!n),
					() => t?.onNestedDialogOpen?.(0, 0)
				);
		}, [n, r, c, u, t]),
		ue(e, {
			activeTriggerProps: p.reference,
			inactiveTriggerProps: p.trigger,
			popupProps: p.floating,
			nestedOpenDialogCount: c,
			nestedOpenDrawerCount: u,
		}),
		null
	);
}
var ou = {
		...tn,
		modal: (e) => e.modal,
		nested: (e) => e.nested,
		nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
		nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
		disablePointerDismissal: (e) => e.disablePointerDismissal,
		openMethod: (e) => e.openMethod,
		descriptionElementId: (e) => e.descriptionElementId,
		titleElementId: (e) => e.titleElementId,
		viewportElement: (e) => e.viewportElement,
		role: (e) => e.role,
		positionerElement: (e) => e.popupElement,
	},
	su = class extends la {
		constructor(e, t) {
			super(
				{
					...nr(t),
					modal: !0,
					disablePointerDismissal: !1,
					viewportElement: null,
					descriptionElementId: void 0,
					titleElementId: void 0,
					openMethod: null,
					nested: !1,
					nestedOpenDialogCount: 0,
					nestedOpenDrawerCount: 0,
					role: "dialog",
					...e,
				},
				{
					...sa(),
					backdropRef: U.createRef(),
					internalBackdropRef: U.createRef(),
					outsidePressEnabledRef: { current: !0 },
				},
				ou,
			);
		}
	},
	cu = A((e) =>
		((e, t) => {
			const {
					children: n,
					disablePointerDismissal: r = !1,
					modal: i = !0,
					handle: a,
				} = t,
				o = i,
				s = r,
				c = Q(!0),
				l = {
					modal: o,
					disablePointerDismissal: s,
					nested: c != null,
					role: "dialog",
				},
				{
					store: u,
					open: d,
					mounted: f,
					payload: p,
				} = sr(t, (e, t) => new su({ ...e, ...l }, t));
			u.useSyncedValues(l), si(u, d);
			const m = d || f || a != null;
			return W.jsx(ol.Provider, {
				value: u,
				children: ar({
					store: u,
					handle: a,
					interactions:
						m &&
						W.jsx(au, { store: u, parentContext: c?.context, isDrawer: !1 }),
					children: n,
					payload: p,
				}),
			});
		})("dialog", e),
	),
	lu = U.forwardRef((e, t) => {
		const { render: n, className: r, style: i, id: a, ...o } = e,
			s = ((e, t) => {
				const n = ti(e.id),
					r = re(e, n) || void 0;
				return (
					M(() => {
						if (r !== void 0)
							return (
								t(r),
								() => {
									t((e) => (e === r ? void 0 : e));
								}
							);
					}, [r, t]),
					r
				);
			})(
				e,
				((e, t) =>
					E((n) => {
						const r = typeof n == "function" ? n(e.state[t]) : n;
						e.set(t, r);
					}))(Q(), "titleElementId"),
			);
		return c("h2", e, { ref: t, props: [{ id: s }, o] });
	});
function uu({ ...e }) {
	return W.jsx(cu, { "data-slot": "dialog", ...e });
}
function du({ ...e }) {
	return W.jsx(iu, { "data-slot": "dialog-portal", ...e });
}
function ed({ className: e, ...t }) {
	return W.jsx(sl, {
		"data-slot": "dialog-overlay",
		className: l(
			"data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs",
			e,
		),
		...t,
	});
}
function td({ className: e, children: t, showCloseButton: n = !0, ...r }) {
	return W.jsxs(du, {
		children: [
			W.jsx(ed, {}),
			W.jsxs(ru, {
				"data-slot": "dialog-content",
				className: l(
					"bg-popover text-popover-foreground ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl p-4 text-sm ring-1 duration-100 outline-none sm:max-w-sm",
					e,
				),
				...r,
				children: [
					t,
					n &&
						W.jsxs(cl, {
							"data-slot": "dialog-close",
							render: W.jsx(I, {
								variant: "ghost",
								className: "absolute top-2 right-2",
								size: "icon-sm",
							}),
							children: [
								W.jsx(ts, {}),
								W.jsx("span", { className: "sr-only", children: "Close" }),
							],
						}),
				],
			}),
		],
	});
}
function nd({ className: e, ...t }) {
	return W.jsx("div", {
		"data-slot": "dialog-header",
		className: l("flex flex-col gap-2", e),
		...t,
	});
}
function rd({ className: e, showCloseButton: t = !1, children: n, ...r }) {
	return W.jsxs("div", {
		"data-slot": "dialog-footer",
		className: l(
			"bg-muted/50 -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t p-4 sm:flex-row sm:justify-end",
			e,
		),
		...r,
		children: [
			n,
			t &&
				W.jsx(cl, {
					render: W.jsx(I, { variant: "outline" }),
					children: "Close",
				}),
		],
	});
}
function id({ className: e, ...t }) {
	return W.jsx(lu, {
		"data-slot": "dialog-title",
		className: l("font-heading text-base leading-none font-medium", e),
		...t,
	});
}
function ad({ controlled: e, default: t, name: n, state: r = "value" }) {
	const { current: i } = U.useRef(e !== void 0),
		[a, o] = U.useState(() => t);
	return [
		i && e !== void 0 ? e : a,
		U.useCallback((e) => {
			i || o(e);
		}, []),
	];
}
var od = U.createContext(void 0);
function sd() {
	const e = U.useContext(od);
	if (e === void 0) throw Error(j(64));
	return e;
}
var cd = "data-activation-direction",
	ld = { tabActivationDirection: (e) => ({ [cd]: e }) },
	ud = U.forwardRef((e, t) => {
		let {
				className: n,
				defaultValue: r = 0,
				onValueChange: i,
				orientation: a = "horizontal",
				render: o,
				value: s,
				style: l,
				...u
			} = e,
			d = e.defaultValue !== void 0,
			f = U.useRef([]),
			[p, m] = U.useState(() => new Map()),
			[h, g] = ad({ controlled: s, default: r, name: "Tabs", state: "value" }),
			_ = s !== void 0,
			[v, y] = U.useState(() => new Map()),
			b = U.useRef(void 0),
			x = U.useCallback((e) => B(v, e)?.[0] ?? null, [v]),
			[D, C] = U.useState(() => ({
				previousValue: h,
				tabActivationDirection: "none",
			})),
			{ previousValue: w, tabActivationDirection: S } = D,
			O = S,
			P = h;
		w !== h &&
			((O = dd(w, h, a, v)),
			w != null && h != null && B(v, h) == null && (P = w));
		const V = w !== P || S !== O;
		M(() => {
			V && C({ previousValue: P, tabActivationDirection: O });
		}, [P, V, O]);
		const N = E((e, t) => {
				(t.activationDirection = dd(h, e, a, v)),
					i?.(e, t),
					t.isCanceled || g(() => e);
			}),
			T = E((e, t) => {
				i?.(e, H(t, void 0, void 0, { activationDirection: "none" }));
			}),
			j = E(
				(e, t) => (
					m((n) => {
						const r = new Map(n);
						return (r.set(e, t), r);
					}),
					() => {
						m((n) => {
							if (n.get(e) !== t) return n;
							const r = new Map(n);
							return (r.delete(e), r);
						});
					}
				),
			),
			k = U.useCallback((e) => p.get(e), [p]),
			F = U.useCallback((e) => B(v, e)?.[1].id, [v]),
			I = U.useMemo(
				() => ({
					getTabElementBySelectedValue: x,
					getTabIdByPanelValue: F,
					getTabPanelIdByValue: k,
					onValueChange: N,
					orientation: a,
					registerMountedTabPanel: j,
					setTabMap: y,
					tabActivationDirection: O,
					value: h,
				}),
				[x, F, k, N, a, j, y, O, h],
			),
			L = U.useRef(!d),
			R = U.useRef(r),
			z = U.useRef(d);
		M(() => {
			if (_) return;
			function e(e, t) {
				g(() => e),
					C({ previousValue: e, tabActivationDirection: "none" }),
					T(e, t),
					(L.current = !1);
			}
			if (v.size === 0) {
				h !== null && b.current?.isConnected === !1 && e(null, ua);
				return;
			}
			b.current = v.keys().next().value;
			const t = B(v, h)?.[1],
				n = t?.disabled,
				r = t == null && h !== null;
			if (
				(!n && h === R.current && (z.current = !1),
				z.current && n && h === R.current)
			)
				return;
			const i = L.current;
			if (n || r) {
				let t = null;
				for (const e of v.values())
					if (!e.disabled) {
						t = e.value ?? null;
						break;
					}
				if (h === t) {
					L.current = !1;
					return;
				}
				let r = ua;
				i ? (r = se) : n && (r = it), e(t, r);
			} else i && t != null && (T(h, se), (L.current = !1));
		}, [_, T, g, v, h]);
		const $ = c("div", e, {
			state: { orientation: a, tabActivationDirection: O },
			ref: t,
			props: u,
			stateAttributesMapping: ld,
		});
		return W.jsx(od.Provider, {
			value: I,
			children: W.jsx(ni, { elementsRef: f, children: $ }),
		});
	});
function B(e, t) {
	for (const n of e) if (t === n[1].value) return n;
}
function dd(e, t, n, r) {
	if (e == null || t == null) return "none";
	const [i, a, o] =
			n === "horizontal" ? ["left", "left", "right"] : ["top", "up", "down"],
		s = B(r, e)?.[0],
		c = B(r, t)?.[0];
	if (s == null || c == null)
		return s !== c &&
			(typeof e == "number" || typeof e == "string") &&
			typeof e == typeof t
			? t > e
				? o
				: a
			: "none";
	const l = s.getBoundingClientRect()[i],
		u = c.getBoundingClientRect()[i];
	return u < l ? a : u > l ? o : "none";
}
function ef(e = {}) {
	const {
			highlightItemOnHover: t,
			highlightedIndex: n,
			onHighlightedIndexChange: r,
		} = x(),
		{ ref: i, index: a } = rr(e),
		o = n === a,
		s = U.useRef(null),
		c = p(i, s);
	return {
		compositeProps: {
			tabIndex: o ? 0 : -1,
			onFocus() {
				r(a);
			},
			onMouseMove() {
				const e = s.current;
				t && e && !o && !ci(e) && e.focus();
			},
		},
		compositeRef: c,
		index: a,
	};
}
var tf = U.createContext(void 0),
	nf = U.forwardRef((e, t) => {
		const {
				className: n,
				disabled: r = !1,
				render: i,
				value: a,
				id: o,
				nativeButton: s = !0,
				style: l,
				...u
			} = e,
			{
				value: d,
				getTabPanelIdByValue: f,
				onValueChange: p,
				orientation: m,
				tabActivationDirection: h,
			} = sd(),
			{
				activateOnFocus: g,
				registerTabResizeObserverElement: _,
				tabsListElement: v,
			} = (() => {
				const e = U.useContext(tf);
				if (e === void 0) throw Error(j(65));
				return e;
			})(),
			{ highlightedIndex: y, onHighlightedIndexChange: b } = x(),
			D = ti(o),
			C = re(e, D) || void 0,
			{
				compositeProps: w,
				compositeRef: O,
				index: V,
			} = ef({
				metadata: U.useMemo(
					() => ({ disabled: r, id: C, value: a }),
					[r, C, a],
				),
			}),
			N = a === d,
			T = U.useRef(!1),
			k = U.useRef(null),
			I = E((e) => {
				k.current?.(), (k.current = e ? _(e) : null);
			});
		M(() => {
			T.current
				? (T.current = !1)
				: N && V > -1 && y !== V && ((v != null && S(v, P(R(v)))) || r || b(V));
		}, [N, V, y, b, r, v]);
		const { getButtonProps: L, buttonRef: z } = F({
				disabled: r,
				native: s,
				focusableWhenDisabled: !0,
			}),
			$ = f(a),
			A = U.useRef(!1);
		function ee(e) {
			p(a, H(te, e.nativeEvent, void 0, { activationDirection: "none" }));
		}
		return c("button", e, {
			state: {
				disabled: r,
				active: N,
				orientation: m,
				tabActivationDirection: h,
			},
			ref: [t, z, O, I],
			props: [
				w,
				{
					role: "tab",
					"aria-controls": $,
					"aria-selected": N,
					id: C,
					onClick: (e) => {
						N || r || ee(e);
					},
					onFocus: (e) => {
						N || r || (g && !A.current && ee(e));
					},
					onPointerDown: (e) => {
						if (N || r) return;
						A.current = e.button !== 0;
						const t = R(e.currentTarget);
						function n() {
							(A.current = !1),
								t.removeEventListener("pointerup", n),
								t.removeEventListener("pointercancel", n);
						}
						t.addEventListener("pointerup", n),
							t.addEventListener("pointercancel", n);
					},
					[ul]: N ? "" : void 0,
					onKeyDownCapture() {
						T.current = !0;
					},
				},
				u,
				L,
			],
			stateAttributesMapping: ld,
		});
	});
function rf(e, t, n = 0, r = !1) {
	let i = -1;
	for (let n = 0; n < e.length; n += 1) {
		const a = e[n];
		if (a && !cr(e, n, t, r)) {
			if (a.hasAttribute("data-composite-item-active")) return n;
			i === -1 && (i = n);
		}
	}
	return i === -1 ? n : i;
}
function af(e) {
	const {
			render: t,
			className: n,
			style: r,
			refs: i = u,
			props: a = u,
			state: o,
			stateAttributesMapping: s,
			highlightedIndex: l,
			onHighlightedIndexChange: d,
			orientation: f,
			grid: m,
			loopFocus: h,
			onLoop: g,
			enableHomeAndEndKeys: _,
			onMapChange: v,
			stopEventPropagation: y = !0,
			rootRef: b,
			disabledIndices: x,
			modifierKeys: C,
			highlightItemOnHover: w = !1,
			tag: O = "div",
			...V
		} = e,
		{
			props: N,
			highlightedIndex: T,
			onHighlightedIndexChange: j,
			elementsRef: F,
			onMapChange: I,
			relayKeyboardEvent: L,
			syncTabStop: z,
		} = ((e) => {
			const {
					loopFocus: t = !0,
					orientation: n = "both",
					grid: r,
					onLoop: i,
					direction: a,
					highlightedIndex: o,
					onHighlightedIndexChange: s,
					rootRef: c,
					enableHomeAndEndKeys: l,
					stopEventPropagation: d,
					disabledIndices: f,
					modifierKeys: m = u,
				} = e,
				[h, g] = U.useState(0),
				_ = U.useRef(null),
				v = p(_, c),
				y = U.useRef([]),
				b = U.useRef(!1),
				x = U.useRef(null),
				C = o ?? h,
				w = E((e, t) => {
					if (((x.current = y.current[e] ?? null), (s ?? g)(e), t)) {
						const t = y.current[e];
						de(_.current, t, a, n);
					}
				}),
				O = E(() => {
					const e = y.current;
					if (e[C]?.isConnected === !1) return null;
					let t = P(R(_.current)),
						n =
							e.find((e) => e === t) ??
							e.find((e) => e?.hasAttribute("data-composite-item-active")) ??
							null,
						r = n ? e.indexOf(n) : -1,
						i = r;
					return (
						(!n || n !== t) &&
							cr(e, r === -1 ? C : r, f) &&
							(i = rf(e, f, -1)) === -1 &&
							(i = ut(_.current) ? r : rf(e, f, r, !0)),
						i !== -1 && w(i),
						n
					);
				}),
				V = E((e) => {
					if (e.size === 0) return;
					const t = P(R(_.current));
					if (b.current) {
						const e = y.current,
							n = e.indexOf(x.current),
							r = t ? e.indexOf(t) : -1;
						if (n === -1 && r !== -1) w(r);
						else if (n === -1) {
							const t = e[C];
							!t || cr(e, C, f) ? w(rf(e, f)) : (x.current = t);
						} else n !== C && w(n);
					} else (b.current = !0), de(_.current, O(), a, n);
				});
			M(() => {
				if (f == null || o != null || !b.current) return;
				const e = y.current;
				if (cr(e, C, f)) {
					const t = ot(e, { disabledIndices: f });
					dt(e, t) || w(t);
				}
			}, [f, o, C, y, w]);
			const N = E((e, t, n) => (i ? i(e, t, n, y) : n)),
				T = E((e) => {
					const o = e.key === "Home" || e.key === "End";
					if (
						!on.has(e.key) ||
						(!l && o) ||
						((e, t) => {
							for (const n of et)
								if (!t.includes(n) && e.getModifierState(n)) return !0;
							return !1;
						})(e, m) ||
						!_.current
					)
						return;
					const s = a === "rtl",
						c = s ? tr : le,
						u = s ? le : tr,
						p = n === "vertical" ? ee : c,
						h = n === "vertical" ? di : u,
						g = D(e.nativeEvent);
					if (g != null && li(g) && !ci(g)) {
						const t = g.selectionStart,
							n = g.selectionEnd,
							r = g.value;
						if (
							t == null ||
							e.shiftKey ||
							t !== n ||
							(e.key !== h && t < r.length) ||
							(e.key !== p && t > 0)
						)
							return;
					}
					let v = C,
						b = ct(y, f),
						x = st(y, f);
					r &&
						(v = r({
							disabledIndices: f,
							elementsRef: y,
							event: e,
							highlightedIndex: C,
							loopFocus: t,
							maxIndex: x,
							minIndex: b,
							onLoop: N,
							orientation: n,
							rtl: s,
						}));
					const M =
							(n !== "vertical" && e.key === c) ||
							(n !== "horizontal" && e.key === "ArrowDown"),
						E =
							(n !== "vertical" && e.key === u) ||
							(n !== "horizontal" && e.key === "ArrowUp");
					l && (e.key === "Home" ? (v = b) : e.key === "End" && (v = x)),
						v === C &&
							(M || E) &&
							(t && v === (M ? x : b)
								? ((v = M ? b : x), i && (v = i(e, C, v, y)))
								: (v = ot(y.current, {
										startingIndex: v,
										decrement: E,
										disabledIndices: f,
									}))),
						v !== C &&
							!dt(y.current, v) &&
							(d && e.stopPropagation(),
							(r || o || M || E) && e.preventDefault(),
							w(v, !0),
							queueMicrotask(() => {
								y.current[v]?.focus();
							}));
				});
			function j(e) {
				return !S(_.current, e.target);
			}
			return {
				props: {
					[dl]: "",
					ref: v,
					onFocus(e) {
						if (j(e)) return;
						const t = D(e.nativeEvent),
							n = y.current.indexOf(t);
						n !== -1 && w(n),
							t != null && li(t) && t.setSelectionRange(0, t.value.length);
					},
					onKeyDown(e) {
						j(e) || T(e);
					},
				},
				highlightedIndex: C,
				onHighlightedIndexChange: w,
				elementsRef: y,
				onMapChange: V,
				relayKeyboardEvent: T,
				syncTabStop: O,
			};
		})({
			grid: m,
			loopFocus: h,
			onLoop: g,
			orientation: f,
			highlightedIndex: l,
			onHighlightedIndexChange: d,
			rootRef: b,
			stopEventPropagation: y,
			enableHomeAndEndKeys: _,
			direction: ta(),
			disabledIndices: x,
			modifierKeys: C,
		}),
		$ = c(O, e, {
			state: o,
			ref: i,
			props: [N, ...a, V],
			stateAttributesMapping: s,
		}),
		A = U.useMemo(
			() => ({
				highlightedIndex: T,
				onHighlightedIndexChange: j,
				highlightItemOnHover: w,
				relayKeyboardEvent: L,
				syncTabStop: z,
			}),
			[T, j, w, L, z],
		);
	return W.jsx(k.Provider, {
		value: A,
		children: W.jsx(ni, {
			elementsRef: F,
			onMapChange: (e) => {
				v?.(e), I(e);
			},
			children: $,
		}),
	});
}
var of = U.forwardRef((e, t) => {
	const {
			activateOnFocus: n = !1,
			className: r,
			loopFocus: i = !0,
			render: a,
			style: o,
			...s
		} = e,
		{ orientation: c, setTabMap: l, tabActivationDirection: d } = sd(),
		[f, p] = U.useState(0),
		[m, h] = U.useState(null),
		g = U.useRef(new Set()),
		_ = U.useRef(new Set()),
		v = U.useRef(null);
	M(() => {
		if (typeof ResizeObserver > "u") return;
		const e = new ResizeObserver(() => {
			g.current.forEach((e) => {
				e();
			});
		});
		return (
			(v.current = e),
			m && e.observe(m),
			_.current.forEach((t) => {
				e.observe(t);
			}),
			() => {
				e.disconnect(), (v.current = null);
			}
		);
	}, [m]);
	const y = E(
			(e) => (
				g.current.add(e),
				() => {
					g.current.delete(e);
				}
			),
		),
		b = E(
			(e) => (
				_.current.add(e),
				v.current?.observe(e),
				() => {
					_.current.delete(e), v.current?.unobserve(e);
				}
			),
		),
		x = { orientation: c, tabActivationDirection: d },
		D = {
			"aria-orientation": c === "vertical" ? "vertical" : void 0,
			role: "tablist",
		},
		C = U.useMemo(
			() => ({
				activateOnFocus: n,
				registerIndicatorUpdateListener: y,
				registerTabResizeObserverElement: b,
				tabsListElement: m,
			}),
			[n, y, b, m],
		);
	return W.jsx(tf.Provider, {
		value: C,
		children: W.jsx(af, {
			render: a,
			className: r,
			style: o,
			state: x,
			refs: [t, h],
			props: [D, s],
			stateAttributesMapping: ld,
			highlightedIndex: f,
			enableHomeAndEndKeys: !0,
			loopFocus: i,
			orientation: c,
			onHighlightedIndexChange: p,
			onMapChange: l,
			disabledIndices: u,
		}),
	});
});
function sf({ className: e, orientation: t = "horizontal", ...n }) {
	return W.jsx(ud, {
		"data-slot": "tabs",
		"data-orientation": t,
		className: l("group/tabs flex gap-2 data-horizontal:flex-col", e),
		...n,
	});
}
var cf = n(
	"group/tabs-list text-muted-foreground inline-flex w-fit items-center justify-center rounded-lg p-[3px] group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
	{
		variants: {
			variant: { default: "bg-muted", line: "gap-1 bg-transparent" },
		},
		defaultVariants: { variant: "default" },
	},
);
function lf({ className: e, variant: t = "default", ...n }) {
	return W.jsx(of, {
		"data-slot": "tabs-list",
		"data-variant": t,
		className: l(cf({ variant: t }), e),
		...n,
	});
}
function uf({ className: e, ...t }) {
	return W.jsx(nf, {
		"data-slot": "tabs-trigger",
		className: l(
			`text-foreground/60 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:text-muted-foreground dark:hover:text-foreground relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
			"group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
			"data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
			"after:bg-foreground after:absolute after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
			e,
		),
		...t,
	});
}
var df = U.createContext(void 0);
function ep(e) {
	const t = U.useContext(df);
	if (t === void 0 && !e) throw Error(j(72));
	return t;
}
function tp(e) {
	return e != null && e.clientX != null;
}
function np(e, t = {}) {
	const { enabled: n = !0, axis: r = "both" } = t,
		i = e.useState("open"),
		a = e.useState("positionerElement"),
		o = e.useState("anchorElement"),
		s = e.context,
		c = U.useRef(!1),
		l = U.useRef(null),
		[u, d] = U.useState(),
		[f, p] = U.useState([]),
		m = E((t) => {
			e.set("anchorOverride", t);
		}),
		h = E((t, n, i) => {
			c.current ||
				((!s.openEvent || tp(s.openEvent)) &&
					e.set(
						"anchorOverride",
						((e, t) => {
							let n = null,
								r = null,
								i = !1;
							return {
								contextElement: e || void 0,
								getBoundingClientRect() {
									let a = e?.getBoundingClientRect() || {
											width: 0,
											height: 0,
											x: 0,
											y: 0,
										},
										o = t.axis === "x" || t.axis === "both",
										s = t.axis === "y" || t.axis === "both",
										c =
											["mouseenter", "mousemove"].includes(
												t.storeContext.openEvent?.type || "",
											) && t.pointerType !== "touch",
										l = t.axis === "y" ? a.width : 0,
										u = t.axis === "x" ? a.height : 0,
										d = a.x,
										f = a.y;
									return (
										n == null && t.x && o && (n = a.x - t.x),
										r == null && t.y && s && (r = a.y - t.y),
										(d -= n || 0),
										(f -= r || 0),
										(!i || c) &&
											((d = o && t.x != null ? t.x : d),
											(f = s && t.y != null ? t.y : f)),
										(i = !0),
										{
											width: l,
											height: u,
											x: d,
											y: f,
											top: f,
											right: d + l,
											bottom: f + u,
											left: d,
										}
									);
								},
							};
						})(i ?? o, {
							x: t,
							y: n,
							axis: r,
							storeContext: s,
							pointerType: u,
						}),
					));
		}),
		g = E((e) => {
			i
				? l.current || (h(e.clientX, e.clientY, e.currentTarget), p([]))
				: h(e.clientX, e.clientY, e.currentTarget);
		}),
		_ = ri(u) ? a : i;
	U.useEffect(() => {
		if (!n) {
			m(o);
			return;
		}
		if (!_) return;
		function e() {
			l.current?.(), (l.current = null);
		}
		const t = O(a);
		return (
			!s.openEvent || tp(s.openEvent)
				? (l.current = ae(t, "mousemove", (t) => {
						const n = D(t);
						S(a, n) ? e() : h(t.clientX, t.clientY);
					}))
				: m(o),
			e
		);
	}, [_, n, a, s, o, e, h, m, f]),
		U.useEffect(
			() => () => {
				e.set("anchorOverride", null);
			},
			[e],
		),
		U.useEffect(() => {
			n && !a && (c.current = !1);
		}, [n, a]),
		U.useEffect(() => {
			!n && i && (c.current = !0);
		}, [n, i]);
	const v = U.useMemo(() => {
		function e(e) {
			d(e.pointerType);
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove: g,
			onMouseEnter: g,
		};
	}, [g]);
	return U.useMemo(() => (n ? { reference: v } : {}), [n, v]);
}
var rp = {
		...tn,
		disabled: (e) => e.disabled,
		instantType: (e) => e.instantType,
		isInstantPhase: (e) => e.isInstantPhase,
		trackCursorAxis: (e) => e.trackCursorAxis,
		disableHoverablePopup: (e) => e.disableHoverablePopup,
		lastOpenChangeReason: (e) => e.openChangeReason,
		closeOnClick: (e) => e.closeOnClick,
		appliedTriggerProps: (e, t) => (t ? e.activeTriggerProps : void 0),
		closeDelay: (e) => e.closeDelay,
		adaptiveOrigin: (e) => e.adaptiveOrigin,
	},
	ip = class extends la {
		constructor(e, t) {
			super(
				{
					...nr(t),
					disabled: !1,
					instantType: void 0,
					isInstantPhase: !1,
					trackCursorAxis: "none",
					disableHoverablePopup: !1,
					openChangeReason: null,
					closeOnClick: !0,
					closeDelay: 0,
					adaptiveOrigin: void 0,
					...e,
				},
				sa(),
				rp,
			);
		}
		prepareOpenChange(e, t) {
			return or(e, t.reason);
		}
		closeForSibling = () => {
			!this.select("open") &&
				this.state.mounted &&
				this.set("openChangeReason", te),
				this.setOpen(!1, H(te));
		};
		cancelPendingOpen(e) {
			ie(this.context, this.select("open"), !1, H(tt, e));
		}
	},
	ap = A((e) => {
		const {
				disabled: t = !1,
				disableHoverablePopup: n = !1,
				trackCursorAxis: r = "none",
				handle: i,
				children: a,
			} = e,
			{
				store: o,
				open: s,
				mounted: c,
				payload: l,
				transitionStatus: u,
			} = sr(e, (e, t) => new ip(e, t), {
				closeOnActiveTriggerUnmount: !0,
				disabled: t,
			}),
			d = o.useState("open"),
			f = o.useState("activeTriggerId");
		o.useSyncedValues({
			trackCursorAxis: r,
			disableHoverablePopup: n,
			disabled: t,
		});
		const p = o.useState("isInstantPhase"),
			m = o.useState("instantType"),
			h = o.useState("lastOpenChangeReason"),
			g = U.useRef(null);
		M(() => {
			d && t && o.setOpen(!1, H(it));
		}, [d, t, o]),
			M(() => {
				(u === "ending" && h === "none") || (u !== "ending" && p)
					? (m !== "delay" && (g.current = m), o.set("instantType", "delay"))
					: g.current !== null &&
						(o.set("instantType", g.current), (g.current = null));
			}, [u, p, h, m, o]),
			M(() => {
				s && (f ?? o.set("payload", void 0));
			}, [o, f, s]);
		const _ = s || c || (!t && r !== "none");
		return W.jsx(df.Provider, {
			value: o,
			children: ar({
				store: o,
				handle: i,
				interactions:
					_ && W.jsx(op, { store: o, disabled: t, trackCursorAxis: r }),
				children: a,
				payload: l,
			}),
		});
	});
function op({ store: e, disabled: t, trackCursorAxis: n }) {
	const r = oi(e, {
			enabled: !t,
			referencePress: () => e.select("closeOnClick"),
		}),
		i = np(e, { enabled: !t && n !== "none", axis: n === "none" ? void 0 : n }),
		a = U.useMemo(
			() => s(i.reference, r.reference),
			[i.reference, r.reference],
		);
	return (
		ue(e, {
			activeTriggerProps: a,
			inactiveTriggerProps: a,
			popupProps: r.floating ?? o,
		}),
		null
	);
}
var sp = {
		delay: void 0,
		closeDelay: void 0,
		timeout: 0,
		timer: new ca(),
		current: null,
	},
	cp = U.createContext(sp);
function lp(e) {
	const t = () => {
		e.current = null;
	};
	e.timeout ? e.timer.start(e.timeout, t) : (e.timer.clear(), t());
}
var up = an && rn;
function dp(e, t = {}) {
	const { enabled: n = !0, delay: r } = t,
		i = e.context,
		{ events: a } = i,
		o = U.useRef(!1),
		s = U.useRef(null),
		c = U.useRef(!0),
		l = en();
	U.useEffect(() => {
		const t = e.select("anchorElement");
		if (!n) return;
		const r = O(t);
		return nn(
			ae(r, "blur", () => {
				const t = e.select("anchorElement");
				!e.select("open") &&
					w(t) &&
					t === P(R(t)) &&
					((o.current = !0), (s.current = t));
			}),
			up &&
				ae(
					r,
					"keydown",
					() => {
						c.current = !0;
					},
					!0,
				),
			up &&
				ae(
					r,
					"pointerdown",
					() => {
						c.current = !1;
					},
					!0,
				),
		);
	}, [e, n]),
		U.useEffect(() => {
			if (!n) return;
			function t(t) {
				if (t.reason === "trigger-press" || t.reason === "escape-key") {
					const t = e.select("anchorElement");
					C(t) && ((s.current = t), (o.current = !0));
				}
			}
			return (
				a.on("openChange", t),
				() => {
					a.off("openChange", t);
				}
			);
		}, [a, n, e]);
	const u = U.useMemo(() => {
		function t() {
			(o.current = !1), (s.current = null);
		}
		return {
			onMouseLeave() {
				t();
			},
			onFocus(n) {
				const i = n.currentTarget;
				if (o.current) {
					if (s.current === i) return;
					t();
				}
				const a = D(n.nativeEvent);
				if (C(a)) {
					if (up && !n.relatedTarget) {
						if (!c.current && !L(a)) return;
					} else if (!N(a)) return;
				}
				const u = V(n.relatedTarget, e.context.triggerElements),
					{ nativeEvent: d, currentTarget: f } = n;
				(e.select("open") && u) || !r
					? e.setOpen(!0, H(sn, d, f))
					: l.start(r, () => {
							o.current || e.setOpen(!0, H(sn, d, f));
						});
			},
			onBlur(n) {
				t();
				const r = n.relatedTarget,
					a = n.nativeEvent,
					o =
						C(r) &&
						r.hasAttribute(rt("focus-guard")) &&
						r.getAttribute("data-type") === "outside";
				l.start(0, () => {
					const t = e.select("anchorElement"),
						n = P(R(t));
					(!r && n === t) ||
						S(i.positioning?.refs.floating.current, n) ||
						S(t, n) ||
						o ||
						V(r ?? n, e.context.triggerElements) ||
						e.setOpen(!1, H(sn, a));
				});
			},
		};
	}, [i, r, e, l]);
	return U.useMemo(() => (n ? { reference: u } : {}), [n, u]);
}
var em = "data-base-ui-tooltip-trigger";
function tm(e) {
	const t = D(e);
	return C(t) ? t : null;
}
var nm = ur((e, t) => {
		const {
				render: n,
				className: r,
				style: i,
				handle: a,
				payload: o,
				disabled: s,
				delay: l,
				closeOnClick: u = !0,
				closeDelay: d,
				id: f,
				...p
			} = e,
			m = ep(!0),
			h = ia(a) ?? m;
		if (!h) throw Error(j(82));
		const g = ti(f),
			_ = h.useState("isTriggerActive", g),
			v = h.useState("isOpenedByTrigger", g),
			y = U.useRef(null),
			{ registerTrigger: b, isMountedByThisTrigger: x } = nt(g, y, h, {
				payload: o,
				closeOnClick: u,
				closeDelay: d ?? 0,
			}),
			D = ((e, t) => {
				const n = U.useContext(cp);
				return (
					M(() => {
						if (!t) return;
						const r = { store: e },
							i = n.current?.store,
							a = n.timer.isStarted() && i?.select("open");
						n.timer.clear(), (n.current = r);
						const o = i != null && i !== e;
						return (
							e.set("isInstantPhase", o),
							o && !a && (i.set("isInstantPhase", !0), i.closeForSibling()),
							() => {
								n.current === r &&
									(e.select("open")
										? (n.current = null)
										: (e.set("isInstantPhase", !1), lp(n)));
							}
						);
					}, [n, e, t]),
					n
				);
			})(h, v),
			C = er(h),
			w = h.useState("disabled"),
			E = s || w,
			O = oa(E),
			P = h.useState("trackCursorAxis"),
			V = h.useState("disableHoverablePopup"),
			N = U.useRef(!1),
			k = en(),
			F = U.useRef(void 0);
		function I() {
			return D !== sp && D.current ? 0 : (l ?? D.delay ?? 600);
		}
		function L(e) {
			const t = y.current,
				n = z(e, `[${em}]`);
			return n !== t && S(t, n);
		}
		const R = lr(h, {
				enabled: !E,
				mouseOnly: !0,
				move: !1,
				handleClose: !V && P !== "both" ? ai() : null,
				restMs: I,
				delay: () => ({ close: d ?? D.closeDelay }),
				triggerElementRef: y,
				isActiveTrigger: _,
				shouldOpen() {
					return !N.current;
				},
			}),
			$ = dp(h, { enabled: !E }).reference,
			A = (e) => {
				const t = N.current,
					n = tm(e),
					r = L(n),
					i = y.current;
				if (((N.current = r), r))
					C.cancelPendingOpen(),
						k.clear(),
						h.select("open") &&
							h.select("lastOpenChangeReason") === "trigger-hover" &&
							h.setOpen(!1, H(ce, e));
				else if (
					t &&
					i &&
					S(i, n) &&
					!O.current &&
					!h.select("open") &&
					ri(F.current)
				) {
					const t = () => {
							N.current ||
								O.current ||
								h.select("open") ||
								h.setOpen(!0, H(ce, e, i));
						},
						n = I();
					n === 0 ? (k.clear(), t()) : k.start(n, t);
				}
			},
			ee = h.useState("appliedTriggerProps", x || P !== "none");
		return c("button", e, {
			state: { open: v },
			ref: [t, b, y],
			props: [
				R,
				$,
				ee,
				{
					onMouseOver(e) {
						A(e.nativeEvent);
					},
					onFocus(e) {
						L(tm(e.nativeEvent)) && e.preventBaseUIHandler();
					},
					onMouseLeave() {
						(N.current = !1), k.clear(), (F.current = void 0);
					},
					onPointerEnter(e) {
						F.current = e.pointerType;
					},
					onPointerDown(e) {
						(F.current = e.pointerType),
							h.set("closeOnClick", u),
							u && !h.select("open") && h.cancelPendingOpen(e.nativeEvent);
					},
					onClick(e) {
						u && !h.select("open") && h.cancelPendingOpen(e.nativeEvent);
					},
					id: g,
					[T]: E ? "" : void 0,
					[em]: E ? void 0 : "",
				},
				p,
			],
			stateAttributesMapping: lt,
		});
	}),
	rm = U.createContext(void 0),
	im = U.forwardRef((e, t) => {
		const {
				children: n,
				container: r,
				className: i,
				render: a,
				style: o,
				...s
			} = e,
			{ subtree: c } = $({
				container: r,
				ref: t,
				componentProps: e,
				elementProps: s,
				children: n,
			});
		return c;
	}),
	am = U.forwardRef((e, t) => {
		const { keepMounted: n = !1, ...r } = e;
		return ep().useState("mounted") || n
			? W.jsx(rm.Provider, { value: n, children: W.jsx(im, { ref: t, ...r }) })
			: null;
	}),
	om = U.createContext(void 0);
function sm() {
	const e = U.useContext(om);
	if (e === void 0) throw Error(j(71));
	return e;
}
var cm = U.forwardRef((e, t) => {
		const n = ep(),
			r = (() => {
				const e = U.useContext(rm);
				if (e === void 0) throw Error(j(70));
				return e;
			})(),
			i = n.useState("open"),
			a = n.useState("trackCursorAxis"),
			o = n.useState("disableHoverablePopup"),
			s = n.useState("instantType"),
			{ element: c, positioning: l } = ii(n, e, {
				forwardedRef: t,
				keepMounted: r,
				positioning: { side: e.side ?? "top" },
				state: { instant: a === "none" ? s : "tracking-cursor" },
				inert: !i || a === "both" || o,
			});
		return W.jsx(om.Provider, { value: l, children: c });
	}),
	lm = U.forwardRef((e, t) => {
		const { render: n, className: r, style: i, ...a } = e,
			o = ep(),
			{ side: s, align: l } = sm(),
			u = o.useState("open"),
			d = o.useState("instantType"),
			f = o.useState("transitionStatus"),
			p = o.useState("popupProps"),
			m = o.useState("disabled"),
			h = o.useState("closeDelay");
		ln({
			open: u,
			ref: o.context.popupRef,
			onComplete() {
				u && o.context.onOpenChangeComplete?.(!0);
			},
		}),
			ra(o, { enabled: !m, closeDelay: h });
		const g = o.useStateSetter("popupElement");
		return c("div", e, {
			state: { open: u, side: s, align: l, instant: d, transitionStatus: f },
			ref: [t, o.context.popupRef, g],
			props: [na, p, ui(f), a],
			stateAttributesMapping: cn,
		});
	}),
	um = U.forwardRef((e, t) => {
		const { render: n, className: r, style: i, ...a } = e,
			o = ep(),
			{
				arrowRef: s,
				side: l,
				align: u,
				arrowUncentered: d,
				arrowStyles: f,
			} = sm(),
			p = {
				open: o.useState("open"),
				side: l,
				align: u,
				uncentered: d,
				instant: o.useState("instantType"),
			};
		return c("div", e, {
			state: p,
			ref: [t, s],
			props: [{ style: f, "aria-hidden": !0 }, a],
			stateAttributesMapping: un,
		});
	}),
	dm = (e) => {
		const { delay: t, closeDelay: n, timeout: r = 400 } = e,
			a = i(() => ({
				delay: t,
				closeDelay: n,
				timeout: r,
				timer: new ca(),
				current: null,
			})).current;
		return (
			ne(() => () => {
				a.timer.clear(), (a.current = null);
			}),
			M(() => {
				(a.delay = t),
					(a.closeDelay = n),
					a.timeout !== r && ((a.timeout = r), a.timer.isStarted() && lp(a));
			}, [a, t, n, r]),
			W.jsx(cp.Provider, { value: a, children: e.children })
		);
	};
function eh({ delay: e = 0, ...t }) {
	return W.jsx(dm, { "data-slot": "tooltip-provider", delay: e, ...t });
}
function th({ ...e }) {
	return W.jsx(ap, { "data-slot": "tooltip", ...e });
}
function nh({ ...e }) {
	return W.jsx(nm, { "data-slot": "tooltip-trigger", ...e });
}
function rh({
	className: e,
	side: t = "top",
	sideOffset: n = 4,
	align: r = "center",
	alignOffset: i = 0,
	children: a,
	...o
}) {
	return W.jsx(am, {
		children: W.jsx(cm, {
			align: r,
			alignOffset: i,
			side: t,
			sideOffset: n,
			className: "isolate z-50",
			children: W.jsxs(lm, {
				"data-slot": "tooltip-content",
				className: l(
					"bg-foreground text-background data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md px-3 py-1.5 text-xs has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm",
					e,
				),
				...o,
				children: [
					a,
					W.jsx(um, {
						className:
							"bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5",
					}),
				],
			}),
		}),
	});
}
function ih({ query: e, jobs: t }) {
	const n = f(),
		[r, i] = U.useState(null),
		[o, s] = U.useState(!1),
		[c, u] = U.useState(!1),
		[d, p] = U.useState(!1),
		m = U.useRef(null),
		y = U.useRef(e);
	return (
		y.current !== e &&
			((y.current = e), (r && t.some((e) => e.id === r.id)) || i(null)),
		U.useEffect(() => {
			function e() {
				s(!!document.fullscreenElement);
			}
			return (
				document.addEventListener("fullscreenchange", e),
				() => document.removeEventListener("fullscreenchange", e)
			);
		}, []),
		W.jsxs("main", {
			className: l(
				"relative grid h-full min-h-0 grid-cols-1 overflow-hidden md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]",
				c && "md:grid-cols-1",
			),
			children: [
				W.jsxs("section", {
					className: l("flex min-h-0 flex-col", c && "hidden"),
					children: [
						W.jsxs("div", {
							className: "p-3",
							children: [
								W.jsx(v, {
									defaultValue: e,
									placeholder: "Cari lowongan kerja...",
									className: "py-0",
									onSubmit: (e) => {
										const t = e.trim();
										n({ to: "/search", search: t ? { q: t } : {} });
									},
								}),
								W.jsx(sf, {
									defaultValue: "all",
									className: "mt-4",
									children: W.jsxs(lf, {
										className: "h-100 w-full px-2 py-6",
										children: [
											W.jsxs(uf, {
												value: "all",
												className: "h-8 flex-1",
												children: [W.jsx(_, { className: "size-4" }), "Search"],
											}),
											W.jsxs(uf, {
												value: "fresh",
												className: "h-8 flex-1",
												children: [W.jsx(g, { className: "size-4" }), "Fresh"],
											}),
											W.jsxs(uf, {
												value: "job",
												className: "h-8 flex-1",
												children: [W.jsx(eo, { className: "size-4" }), "Job"],
											}),
											W.jsxs(uf, {
												value: "bookmark",
												className: "h-8 flex-1",
												children: [
													W.jsx(h, { className: "size-4" }),
													"Bookmark",
												],
											}),
										],
									}),
								}),
								W.jsxs("p", {
									className: "text-muted-foreground mt-2 text-xs",
									children: [
										t.length,
										" lowongan ditemukan",
										e ? ` untuk "${e}"` : "",
									],
								}),
							],
						}),
						W.jsx("div", {
							className: "min-h-0 flex-1 overflow-y-auto px-3 py-2",
							children:
								t.length === 0
									? W.jsxs("div", {
											className: "text-muted-foreground p-6 text-sm",
											children: [
												`Tidak ada lowongan yang cocok dengan pencarian "`,
												e,
												`".`,
											],
										})
									: W.jsx("ul", {
											className: "flex flex-col gap-1",
											children: t.map((e) =>
												W.jsx(
													"li",
													{
														children: W.jsxs("div", {
															className: "relative rounded-lg",
															children: [
																W.jsxs("button", {
																	type: "button",
																	onClick: () => i(e),
																	className: l(
																		"hover:bg-muted w-full rounded-lg px-4 py-3 text-left transition-colors",
																		r?.id === e.id &&
																			"bg-accent hover:bg-accent",
																	),
																	children: [
																		W.jsx("p", {
																			className:
																				"text-foreground line-clamp-2 pr-7 text-sm font-medium",
																			children: e.title,
																		}),
																		W.jsx("p", {
																			className:
																				"text-muted-foreground mt-1 text-xs",
																			children: e.company,
																		}),
																		W.jsxs("p", {
																			className:
																				"text-muted-foreground mt-1 flex items-center gap-1 text-xs",
																			children: [
																				W.jsx(eo, {
																					className: "size-3 shrink-0",
																				}),
																				e.location,
																			],
																		}),
																		W.jsx("span", {
																			className:
																				"border-border text-muted-foreground mt-2 inline-block rounded-full border px-2 py-0.5 text-[11px]",
																			children: e.source,
																		}),
																	],
																}),
																W.jsx(I, {
																	variant: "ghost",
																	size: "icon-sm",
																	onClick: () => p(!0),
																	className:
																		"text-muted-foreground absolute right-2 bottom-2",
																	children: W.jsx(h, { className: "size-4" }),
																}),
															],
														}),
													},
													e.id,
												),
											),
										}),
						}),
					],
				}),
				W.jsxs("section", {
					className: "flex min-h-0 flex-col",
					children: [
						W.jsxs("div", {
							className:
								"border-border bg-muted flex items-center justify-between gap-2 border-b px-4 py-3",
							children: [
								W.jsx(eh, {
									children: W.jsxs(th, {
										children: [
											W.jsx(nh, {
												render: W.jsx(I, {
													variant: "outline",
													size: "icon-sm",
													onClick: () => u((e) => !e),
													children: c
														? W.jsx(oo, { className: "size-4" })
														: W.jsx(co, { className: "size-4" }),
												}),
											}),
											W.jsx(rh, {
												children: c ? "Tampilkan sidebar" : "Landscape view",
											}),
										],
									}),
								}),
								W.jsxs("div", {
									className: "flex items-center gap-2",
									children: [
										W.jsxs(I, {
											variant: "outline",
											size: "sm",
											onClick: () => {
												document.fullscreenElement
													? document.exitFullscreen()
													: m.current?.requestFullscreen();
											},
											disabled: !r,
											children: [
												o
													? W.jsx(io, { className: "size-3.5" })
													: W.jsx(no, { className: "size-3.5" }),
												"Fullscreen",
											],
										}),
										W.jsxs(I, {
											variant: "outline",
											size: "sm",
											disabled: !r,
											nativeButton: !1,
											render: r
												? W.jsx("a", {
														href: r.url,
														target: "_blank",
														rel: "noopener noreferrer",
													})
												: W.jsx("span", {}),
											children: [
												W.jsx(b, { className: "size-3.5" }),
												"Buka di tab baru",
											],
										}),
									],
								}),
							],
						}),
						W.jsx("div", {
							ref: m,
							className: "bg-muted/30 flex min-h-0 flex-1 flex-col",
							children: r
								? W.jsx(al, { job: r })
								: W.jsx("div", {
										className:
											"flex flex-1 items-center justify-center p-6 text-center",
										children: W.jsx("p", {
											className: "text-muted-foreground text-sm",
											children: "Pilih lowongan untuk melihat preview.",
										}),
									}),
						}),
					],
				}),
				W.jsx(uu, {
					open: d,
					onOpenChange: p,
					children: W.jsxs(td, {
						showCloseButton: !1,
						children: [
							W.jsxs(nd, {
								children: [
									W.jsx("div", {
										className:
											"bg-muted flex size-9 items-center justify-center rounded-full",
										children: W.jsx(h, { className: "size-4" }),
									}),
									W.jsx(id, { children: "Simpan lowongan" }),
									W.jsx("p", {
										className: "text-muted-foreground text-sm",
										children:
											"Kamu perlu login untuk menyimpan lowongan kerja.",
									}),
								],
							}),
							W.jsxs(rd, {
								children: [
									W.jsx(I, {
										variant: "outline",
										onClick: () => p(!1),
										children: "Batal",
									}),
									W.jsx(I, {
										nativeButton: !1,
										render: W.jsx(a, { to: "/login" }),
										children: "Login",
									}),
								],
							}),
						],
					}),
				}),
			],
		})
	);
}
function ah() {
	const { q: e = "" } = d.useSearch(),
		t = e.trim(),
		n = y(t);
	return W.jsx(ih, { query: t, jobs: n });
}
export { ah as component };
