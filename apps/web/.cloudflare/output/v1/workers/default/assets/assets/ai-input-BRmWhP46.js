import { C as e, h, x as i, w as n, r } from "./index-BsWCib5v.js";
var a = {
	name: "bookmark",
	size: 24,
	node: [
		[
			"path",
			{
				d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
				key: "oz39mx",
			},
		],
	],
};
a.node;
var o = h(a),
	s = {
		name: "corner-right-up",
		size: 24,
		node: [
			["path", { d: "m10 9 5-5 5 5", key: "9ctzwi" }],
			["path", { d: "M4 20h7a4 4 0 0 0 4-4V4", key: "1plgdj" }],
		],
	};
s.node;
var c = h(s),
	l = {
		name: "search",
		size: 24,
		node: [
			["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
			["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
		],
	};
l.node;
var u = h(l),
	d = {
		name: "star",
		size: 24,
		node: [
			[
				"path",
				{
					d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z",
					key: "1ijqcx",
				},
			],
		],
	};
d.node;
var f = h(d),
	p = n(e(), 1);
function m({ minHeight: e, maxHeight: h }) {
	const r = p.useRef(null),
		n = p.useCallback(
			(n) => {
				const i = r.current;
				if (!i) return;
				if (n) {
					i.style.height = `${e}px`;
					return;
				}
				i.style.height = `${e}px`;
				const a = Math.max(e, Math.min(i.scrollHeight, h ?? 1 / 0));
				i.style.height = `${a}px`;
			},
			[e, h],
		);
	return (
		p.useEffect(() => {
			const h = r.current;
			h && (h.style.height = `${e}px`);
		}, [e]),
		p.useEffect(() => {
			const e = () => n();
			return (
				window.addEventListener("resize", e),
				() => window.removeEventListener("resize", e)
			);
		}, [n]),
		{ textareaRef: r, adjustHeight: n }
	);
}
var t = i();
function g({ className: e, ...h }) {
	return t.jsx("textarea", {
		"data-slot": "textarea",
		className: r(
			"border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 flex field-sizing-content min-h-16 w-full rounded-lg border bg-transparent px-2.5 py-2 text-base transition-colors outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm",
			e,
		),
		...h,
	});
}
function _({
	id: e = "ai-input",
	placeholder: h = "Type your message...",
	minHeight: n = 52,
	maxHeight: i = 200,
	defaultValue: a = "",
	onSubmit: o,
	className: s,
}) {
	const { textareaRef: l, adjustHeight: u } = m({ minHeight: n, maxHeight: i }),
		[d, f] = p.useState(a),
		_ = () => {
			d.trim() && (o?.(d), f(""), u(!0));
		};
	return t.jsx("div", {
		className: r("w-full py-4", s),
		children: t.jsxs("div", {
			className: "relative mx-auto w-full max-w-xl",
			children: [
				t.jsx(g, {
					id: e,
					placeholder: h,
					className: r(
						"max-w-xl rounded-3xl bg-black/5 pr-16 pl-6 dark:bg-white/5",
						"placeholder:text-black/50 dark:placeholder:text-white/50",
						"border-none ring-black/20 dark:ring-white/20",
						"text-wrap text-black dark:text-white",
						"resize-none overflow-y-auto",
						"focus-visible:ring-0 focus-visible:ring-offset-0",
						"transition-[height] duration-100 ease-out",
						"py-[16px] leading-[1.2]",
						`min-h-[${n}px]`,
						`max-h-[${i}px]`,
						"[&::-webkit-resizer]:hidden",
					),
					ref: l,
					value: d,
					onChange: (e) => {
						f(e.target.value), u();
					},
					onKeyDown: (e) => {
						e.key === "Enter" && !e.shiftKey && (e.preventDefault(), _());
					},
				}),
				t.jsx("button", {
					onClick: _,
					type: "button",
					className: r(
						"absolute top-1/2 right-3 -translate-y-1/2",
						"rounded-xl bg-black/5 px-1 py-1 dark:bg-white/5",
						"transition-all duration-200",
						d
							? "scale-100 opacity-100"
							: "pointer-events-none scale-95 opacity-0",
					),
					children: t.jsx(c, {
						className: "h-4 w-4 text-black/70 dark:text-white/70",
					}),
				}),
			],
		}),
	});
}
export { _ as t, f as n, o as i, u as r };
