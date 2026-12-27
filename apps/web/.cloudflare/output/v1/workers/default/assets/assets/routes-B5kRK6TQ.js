import { i, n, r, t } from "./ai-input-BRmWhP46.js";
import { t as s } from "./button-pILaK1e3.js";
import { x as a, _ as e, v as o } from "./index-BsWCib5v.js";
var c = a();
function l() {
	const a = o();
	return c.jsxs("main", {
		className:
			"flex h-full flex-col items-center justify-center gap-6 overflow-hidden px-4",
		children: [
			c.jsx("h1", {
				className: "text-5xl font-bold tracking-tight",
				children: "JobSearch",
			}),
			c.jsxs("div", {
				className: "flex w-full max-w-xl flex-col",
				children: [
					c.jsx(t, {
						onSubmit: (e) => {
							const o = e.trim();
							a({ to: "/search", search: o ? { q: o } : {} });
						},
						placeholder: "Cari lowongan kerja...",
					}),
					c.jsxs("div", {
						className: "flex items-center justify-center gap-2",
						children: [
							c.jsxs(s, {
								variant: "outline",
								size: "sm",
								nativeButton: !1,
								render: c.jsx(e, { to: "/search" }),
								children: [c.jsx(r, { className: "size-4" }), "Explore"],
							}),
							c.jsxs(s, {
								variant: "outline",
								size: "sm",
								nativeButton: !1,
								render: c.jsx(e, { to: "/search", search: { q: void 0 } }),
								children: [c.jsx(n, { className: "size-4" }), "Fresh"],
							}),
							c.jsxs(s, {
								variant: "outline",
								size: "sm",
								nativeButton: !1,
								render: c.jsx(e, { to: "/login" }),
								children: [c.jsx(i, { className: "size-4" }), "Bookmark"],
							}),
						],
					}),
				],
			}),
		],
	});
}
export { l as component };
