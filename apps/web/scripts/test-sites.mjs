import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const UA =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

try {
	const envPath = fileURLToPath(new URL("../.env", import.meta.url));
	for (const line of readFileSync(envPath, "utf-8").split("\n")) {
		const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
		if (match && !process.env[match[1]]) {
			process.env[match[1]] = match[2].trim();
		}
	}
} catch {
	// .env tidak ada — pakai default di bawah
}

const HOSTED = process.env.LIGHTPANDA_WS_ENDPOINT || "";
const FALLBACK = process.env.LIGHTPANDA_FALLBACK_WS_ENDPOINT || "";
const FALLBACK_AUTH = process.env.LIGHTPANDA_FALLBACK_AUTH || "";
const FALLBACK_HEADERS = FALLBACK_AUTH
	? { Authorization: FALLBACK_AUTH }
	: undefined;

const SITES = [
	{
		name: "JobStreet",
		url: "https://id.jobstreet.com/id/job/94972691?type=standard&ref=search-standalone",
	},
	{
		name: "Pintarnya",
		url: "https://pintarnya.com/lowongan/logistic-admin-1080768",
	},
	{
		name: "Toploker",
		url: "https://toploker.com/lowongan/2025-04-15!desk-collection1994!di!pt-colmitra-persada-indonesia-2025-04-15",
	},
	{
		name: "Indeed",
		url: "https://id.indeed.com/viewjob?jk=52e1e86935aa3983",
	},
	{
		name: "KitaLulus",
		url: "https://id.kitalulus.com/lowongan/detail/gardener-4jd9",
	},
	{
		name: "HiredToday",
		url: "https://www.hiredtoday.com/id/jobs/cities/central-java/18077-surakarta/",
	},
	{
		name: "LinkedIn",
		url: "https://id.linkedin.com/jobs/view/spontaneous-application-at-praim-4450394098",
	},
	{
		name: "Karir.com",
		url: "https://karir.com/",
	},
	{
		name: "GetRedy",
		url: "https://www.getredy.id/",
	},
	{
		name: "Glints",
		url: "https://glints.com/id/opportunities/jobs/part-time-pengajar-bahasa-inggris-praya/8ad3b753-f5ed-454c-8a74-990b07a49ddd",
	},
	{
		name: "Loker.id",
		url: "https://www.loker.id/cari-lowongan-kerja?jobid=15892988",
	},
	{
		name: "Karirhub Kemnaker",
		url: "https://karirhub.kemnaker.go.id/",
	},
	{
		name: "Dealls",
		url: "https://dealls.com/loker/it-sales-specialist~optimadayasolusicom",
	},
	{
		name: "Kalibrr",
		url: "https://www.kalibrr.id/c/pt-berkat-karimar-mandiri-bkm/jobs",
	},
];

const BLOCK_PATTERNS = [
	/Attention Required!\s*\|\s*Cloudflare/i,
	/Sorry, you have been blocked/i,
	/You are unable to access/i,
	/Just a moment\.\.\./i,
	/Tunggu sebentar\.\.\./i,
	/Enable JavaScript and cookies to continue/i,
	/cf-error-details/i,
	/Security Check - Indeed/i,
];

function looksBlocked(html) {
	return BLOCK_PATTERNS.some((pattern) => pattern.test(html));
}

function cspBlocksFraming(header) {
	const frameAncestors = /frame-ancestors\s+([^;]+)/i.exec(header)?.[1];
	if (!frameAncestors) return false;
	return frameAncestors
		.trim()
		.split(/\s+/)
		.some((t) => t === "'none'" || t === "'self'" || t.startsWith("http"));
}

async function canIframeRemote(url) {
	try {
		const res = await fetch(url, {
			method: "HEAD",
			redirect: "follow",
			headers: { "user-agent": UA },
			signal: AbortSignal.timeout(10_000),
		});
		const xfo = res.headers.get("x-frame-options");
		if (xfo && /deny|sameorigin/i.test(xfo)) return false;
		const csp = res.headers.get("content-security-policy");
		if (csp && cspBlocksFraming(csp)) return false;
		return true;
	} catch {
		return false;
	}
}

async function connectProvider(endpoint, headers, timeout) {
	return chromium.connectOverCDP(endpoint, {
		timeout,
		...(headers ? { headers } : {}),
	});
}

async function testSiteOnBrowser(browser, url) {
	const started = Date.now();
	let context = null;
	try {
		context = await browser.newContext({ locale: "id-ID", userAgent: UA });
		await context.addInitScript(() => {
			Object.defineProperty(navigator, "webdriver", { get: () => undefined });
		});
		const page = await context.newPage();

		await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25_000 });

		const deadline = Date.now() + 1_500;
		let snapshot = null;
		while (true) {
			snapshot = await page
				.evaluate(() => {
					const anchors = [...document.querySelectorAll("a[href]")];
					const before = window.scrollY;
					window.scrollTo(
						0,
						Math.min(600, document.documentElement.scrollHeight),
					);
					const after = window.scrollY;
					window.scrollTo(0, before);

					let clickTarget = null;
					for (const el of anchors) {
						let rect = el.getBoundingClientRect();
						if (rect.width <= 4 || rect.height <= 4) continue;
						const inView =
							rect.top >= 0 &&
							rect.bottom <= window.innerHeight &&
							rect.left >= 0 &&
							rect.right <= window.innerWidth;
						if (!inView) {
							const absTop = rect.top + window.scrollY;
							window.scrollTo(0, Math.max(0, absTop - 200));
							rect = el.getBoundingClientRect();
						}
						if (
							rect.width > 4 &&
							rect.height > 4 &&
							rect.top >= 0 &&
							rect.bottom <= window.innerHeight &&
							rect.left >= 0 &&
							rect.right <= window.innerWidth
						) {
							clickTarget = {
								x: Math.min(
									Math.max(rect.left + rect.width / 2, 1),
									window.innerWidth - 1,
								),
								y: Math.min(
									Math.max(rect.top + rect.height / 2, 1),
									window.innerHeight - 1,
								),
							};
							break;
						}
					}
					return {
						html: document.documentElement.outerHTML,
						textLen: (document.body?.innerText ?? "").trim().length,
						links: anchors.length,
						buttons: document.querySelectorAll("button,[role=button]").length,
						inputs: document.querySelectorAll("input,textarea,select").length,
						scrollOk:
							after > before ||
							document.documentElement.scrollHeight <= window.innerHeight,
						clickTarget,
					};
				})
				.catch(() => null);
			if (!snapshot) break;
			if (snapshot.textLen > 50 || snapshot.links > 0) break;
			if (Date.now() >= deadline) break;
			await new Promise((resolve) => setTimeout(resolve, 80));
		}

		if (!snapshot) {
			return { ok: false, reason: "evaluate gagal", ms: Date.now() - started };
		}
		if (looksBlocked(snapshot.html)) {
			return { ok: false, reason: "blocked", ms: Date.now() - started };
		}
		const stats = snapshot;

		let clickOk = false;
		let clickError = "";
		if (stats.clickTarget) {
			try {
				await page.mouse.click(stats.clickTarget.x, stats.clickTarget.y);
				clickOk = true;
			} catch (error) {
				clickError = String(error).split("\n")[0];
			}
		} else {
			clickError = "no visible link";
		}

		const loadedOk = stats.textLen > 50 || stats.links > 0;
		const interactionOk = stats.scrollOk && clickOk;
		return {
			ok: loadedOk && interactionOk,
			reason: loadedOk ? (clickOk ? "" : `click: ${clickError}`) : "no content",
			stats,
			ms: Date.now() - started,
		};
	} catch (error) {
		return {
			ok: false,
			reason: `error: ${String(error).split("\n")[0]}`,
			ms: Date.now() - started,
		};
	} finally {
		await context?.close().catch(() => {});
	}
}

function cell(r) {
	if (r.ok) return `${r.ms}ms`;
	const reason = r.reason || "fail";
	return `FAIL ${r.ms}ms (${reason})`;
}

async function main() {
	let vpsBrowser = null;
	let wssBrowser = null;
	if (HOSTED) {
		try {
			vpsBrowser = await connectProvider(HOSTED, undefined, 8_000);
		} catch (error) {
			console.warn(`Primary connect gagal: ${String(error).split("\n")[0]}`);
		}
	} else {
		console.warn("LIGHTPANDA_WS_ENDPOINT belum diset, skip primary");
	}
	if (FALLBACK) {
		try {
			wssBrowser = await connectProvider(FALLBACK, FALLBACK_HEADERS, 20_000);
		} catch (error) {
			console.warn(`Fallback connect gagal: ${String(error).split("\n")[0]}`);
		}
	} else {
		console.warn("LIGHTPANDA_FALLBACK_WS_ENDPOINT belum diset, skip fallback");
	}

	const rows = [];
	for (const site of SITES) {
		process.stdout.write(`Testing ${site.name}... `);
		const iframeAllowed = await canIframeRemote(site.url);

		let vps;
		if (vpsBrowser?.isConnected()) {
			vps = await testSiteOnBrowser(vpsBrowser, site.url);
		} else {
			vps = { ok: false, reason: "connect gagal", ms: 0 };
		}

		let wss;
		if (wssBrowser?.isConnected()) {
			wss = await testSiteOnBrowser(wssBrowser, site.url);
		} else {
			wss = { ok: false, reason: "connect gagal", ms: 0 };
		}

		console.log(
			`VPS ${vps.ok ? "OK" : "FAIL"} ${vps.ms}ms; WSS ${wss.ok ? "OK" : "FAIL"} ${wss.ms}ms`,
		);

		const mode = iframeAllowed ? "iframe" : "proxy";
		let chosen = "-";
		if (vps.ok && wss.ok) {
			chosen = vps.ms <= wss.ms ? "vps" : "wss";
		} else if (vps.ok) {
			chosen = "vps";
		} else if (wss.ok) {
			chosen = "wss";
		}

		const previewOk =
			mode === "iframe" ? iframeAllowed && (vps.ok || wss.ok) : chosen !== "-";
		rows.push({ site, iframeAllowed, mode, vps, wss, chosen, previewOk });
	}

	await vpsBrowser?.close().catch(() => {});
	await wssBrowser?.close().catch(() => {});

	const lines = [
		"# Website Test Results",
		"",
		`Generated: ${new Date().toISOString()}`,
		"",
		"| Website | URL | Mode | VPS | WSS fallback | Chosen provider | Preview |",
		"|---|---|---|---|---|---|---|",
		...rows.map(
			(r) =>
				`| ${r.site.name} | ${r.site.url} | ${r.mode} | ${cell(r.vps)} | ${cell(r.wss)} | ${r.chosen} | ${r.previewOk ? "PASS" : "FAIL"} |`,
		),
		"",
	];

	const summary = [];
	for (const label of ["vps", "wss"]) {
		const all = rows.map((r) => r[label]);
		const okRows = all.filter((r) => r.ok);
		const avg = okRows.length
			? Math.round(okRows.reduce((sum, r) => sum + r.ms, 0) / okRows.length)
			: 0;
		summary.push(
			`- **${label.toUpperCase()}**: ${okRows.length}/${rows.length} OK, avg ${avg}ms`,
		);
	}
	lines.push("## Provider summary", "", ...summary, "");

	const failures = rows
		.filter((r) => !r.vps.ok || !r.wss.ok)
		.map((r) => {
			const parts = [];
			if (!r.vps.ok) parts.push(`VPS: ${r.vps.reason}`);
			if (!r.wss.ok) parts.push(`WSS: ${r.wss.reason}`);
			return `- ${r.site.name}: ${parts.join("; ")}`;
		});
	if (failures.length) {
		lines.push("## Failures", "", ...failures, "");
	}

	const fallbackHosts = [
		...new Set(
			rows
				.filter((r) => r.mode === "proxy" && r.chosen === "wss")
				.map((r) => new URL(r.site.url).hostname),
		),
	];
	const failedBoth = rows
		.filter((r) => !r.vps.ok && !r.wss.ok)
		.map((r) => r.site.name);
	lines.push(
		"## Production recommendation",
		"",
		"- Primary: **Lightpanda VPS** (paling cepat untuk mayoritas host).",
		`- Per-host WSS fallback (VPS diblokir Cloudflare): ${fallbackHosts.join(", ") || "-"}.`,
		`- Butuh provider stealth tambahan (Steel/camoufox): ${failedBoth.join(", ") || "-"}.`,
		"- Konteks browser baru per request untuk isolasi session; koneksi CDP dipakai ulang; cache HTML 1 jam (halaman block/challenge tidak di-cache).",
		"",
	);

	const reportPath = fileURLToPath(
		new URL("../../../TESTING.md", import.meta.url),
	);
	writeFileSync(reportPath, `${lines.join("\n")}\n`);

	console.log(`\n${summary.join("\n")}`);
	console.log(`Report: ${reportPath}`);

	const previewFailed = rows.filter((r) => !r.previewOk).length;
	console.log(
		`Summary: ${rows.length - previewFailed}/${rows.length} preview PASS`,
	);
	process.exit(previewFailed ? 1 : 0);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
