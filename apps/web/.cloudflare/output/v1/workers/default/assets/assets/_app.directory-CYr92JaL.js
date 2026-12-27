import { x as e, h as n } from "./index-BsWCib5v.js";
import { r, t } from "./jobs-DtYphLQ6.js";
var i = {
	name: "globe",
	size: 24,
	node: [
		["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
		[
			"path",
			{ d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
		],
		["path", { d: "M2 12h20", key: "9i4pu4" }],
	],
};
i.node;
var a = n(i),
	o = e();
function s() {
	return o.jsxs("div", {
		className:
			"mx-auto flex w-full max-w-3xl flex-col gap-6 overflow-y-auto p-6",
		children: [
			o.jsxs("header", {
				children: [
					o.jsx("h1", {
						className: "text-2xl font-semibold tracking-tight",
						children: "Directory Sumber Lowongan",
					}),
					o.jsx("p", {
						className: "text-muted-foreground mt-1 text-sm",
						children:
							"Daftar website yang digunakan sebagai sumber data lowongan kerja di OpenJobs.",
					}),
				],
			}),
			o.jsx("ul", {
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
				children: t.map((t) =>
					o.jsx(
						"li",
						{
							children: o.jsxs("a", {
								href: t.url,
								target: "_blank",
								rel: "noopener noreferrer",
								className:
									"border-border hover:bg-muted flex items-center gap-3 rounded-lg border p-4 text-sm transition-colors",
								children: [
									o.jsx(a, {
										className: "text-muted-foreground size-5 shrink-0",
									}),
									o.jsx("span", {
										className: "text-foreground flex-1 font-medium",
										children: t.name,
									}),
									o.jsx(r, {
										className: "text-muted-foreground size-4 shrink-0",
									}),
								],
							}),
						},
						t.name,
					),
				),
			}),
		],
	});
}
export { s as component };
