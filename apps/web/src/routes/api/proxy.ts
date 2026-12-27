import { createFileRoute } from "@tanstack/react-router";

import { isAllowedPreviewUrl } from "@/lib/allowlist";
import {
	BrowserPoolBusyError,
	hasLightpandaFallback,
	loadHtml,
	withFallbackPage,
	withPage,
} from "@/lib/browser";
import {
	readHtmlCache,
	readSharedJson,
	writeHtmlCache,
	writeSharedJson,
} from "@/lib/cache";
import { env } from "@/lib/env";
import { getRequestOrigin } from "@/lib/origin";
import {
	proxyBusyPage,
	proxyErrorPage,
	sanitizeProxiedHtml,
} from "@/lib/proxy-html";
import { enforceRateLimit, parseLimit } from "@/lib/rate-limit";

const CACHE_TTL_SECONDS = 3600;
const RENDER_TIMEOUT = 45_000;
const HOST_PREF_TTL_SECONDS = 30 * 60;

const BLOCK_PAGE_PATTERNS = [
	/Attention Required!\s*\|\s*Cloudflare/i,
	/Sorry, you have been blocked/i,
	/You are unable to access/i,
	/Just a moment\.\.\./i,
	/Tunggu sebentar\.\.\./i,
	/Enable JavaScript and cookies to continue/i,
	/cf-error-details/i,
	/Security Check - Indeed/i,
];

// Host yang hasil benchmark-nya lebih stabil lewat Lightpanda WSS fallback.
const SEEDED_FALLBACK_HOSTS = [
	"toploker.com",
	"glints.com",
	"loker.id",
	"jobstreet.com",
	"jobstreet.co.id",
];

function seedPrefersFallback(hostname: string): boolean {
	const host = hostname.replace(/^www\./, "").toLowerCase();
	return SEEDED_FALLBACK_HOSTS.some(
		(entry) => host === entry || host.endsWith(`.${entry}`),
	);
}

function hostPreferenceCacheUrl(proxyOrigin: string, hostname: string): string {
	return `${proxyOrigin}/api/proxy?hostpref=${encodeURIComponent(hostname)}`;
}

async function prefersFallback(
	hostname: string,
	proxyOrigin: string,
): Promise<boolean> {
	if (!hasLightpandaFallback()) return false;
	const host = hostname.toLowerCase();
	const stored = await readSharedJson<"hosted" | "fallback">(
		`host-preference:${host}`,
		hostPreferenceCacheUrl(proxyOrigin, host),
	);
	if (stored === "fallback") return true;
	if (stored === "hosted") return false;
	return seedPrefersFallback(host);
}

async function rememberPreference(
	hostname: string,
	prefer: "hosted" | "fallback",
	proxyOrigin: string,
): Promise<void> {
	const host = hostname.toLowerCase();
	await writeSharedJson(
		`host-preference:${host}`,
		prefer,
		HOST_PREF_TTL_SECONDS,
		hostPreferenceCacheUrl(proxyOrigin, host),
	);
}

function looksBlocked(html: string): boolean {
	return BLOCK_PAGE_PATTERNS.some((pattern) => pattern.test(html));
}

function securityHeaders(): Record<string, string> {
	return {
		"X-Content-Type-Options": "nosniff",
		"Referrer-Policy": "no-referrer",
	};
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
	return new Promise<T>((resolve, reject) => {
		const timer = setTimeout(() => reject(new Error("timeout")), ms);
		promise
			.then((v) => {
				clearTimeout(timer);
				resolve(v);
			})
			.catch((e) => {
				clearTimeout(timer);
				reject(e);
			});
	});
}

async function htmlResponse(
	request: Request,
	html: string,
	init?: { status?: number; headers?: Record<string, string> },
): Promise<Response> {
	const headers: Record<string, string> = {
		"Content-Type": "text/html; charset=utf-8",
		"Cache-Control": `public, max-age=${CACHE_TTL_SECONDS}`,
		Vary: "Accept-Encoding",
		...securityHeaders(),
		...init?.headers,
	};
	const accept = request.headers.get("accept-encoding") ?? "";
	if (html.length > 1024 && accept.includes("gzip")) {
		const stream = new Blob([html])
			.stream()
			.pipeThrough(new CompressionStream("gzip"));
		return new Response(stream, {
			status: init?.status ?? 200,
			headers: { ...headers, "Content-Encoding": "gzip" },
		});
	}
	return new Response(html, { status: init?.status ?? 200, headers });
}

const inflight = new Map<string, Promise<string>>();

// Dedupe request bersamaan untuk URL yang sama agar browser cuma render sekali.
function startRender(
	url: string,
	target: URL,
	proxyOrigin: string,
): Promise<string> {
	const pending = inflight.get(url);
	if (pending) return pending;

	const run = withTimeout(
		renderPage(url, target, proxyOrigin),
		RENDER_TIMEOUT,
	).finally(() => {
		inflight.delete(url);
	});
	inflight.set(url, run);
	return run;
}

async function renderAndCache(
	url: string,
	target: URL,
	proxyOrigin: string,
	cacheUrl: string,
): Promise<string> {
	const html = await startRender(url, target, proxyOrigin);
	if (!looksBlocked(html)) {
		await writeHtmlCache(url, html, cacheUrl);
	}
	return html;
}

function revalidateInBackground(
	url: string,
	target: URL,
	proxyOrigin: string,
	cacheUrl: string,
): void {
	void renderAndCache(url, target, proxyOrigin, cacheUrl).catch((error) => {
		console.warn("Revalidasi cache gagal:", String(error));
	});
}

export const Route = createFileRoute("/api/proxy")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const limited = await enforceRateLimit(
					request,
					"proxy",
					parseLimit(env.RATE_LIMIT_PER_MINUTE, 120),
				);
				if (limited) return limited;

				const requestUrl = new URL(request.url);
				const url = requestUrl.searchParams.get("url");
				const proxyOrigin = getRequestOrigin(request);

				if (!url) {
					return Response.json(
						{ error: "Missing url parameter" },
						{ status: 400 },
					);
				}

				if (!isAllowedPreviewUrl(url)) {
					return Response.json(
						{ error: "Host tidak diizinkan" },
						{ status: 403 },
					);
				}

				let target: URL;
				try {
					target = new URL(url);
				} catch {
					return Response.json({ error: "Invalid url" }, { status: 400 });
				}

				const cacheUrl = `${proxyOrigin}/api/proxy?url=${encodeURIComponent(url)}`;

				const cached = await readHtmlCache(url, cacheUrl);
				if (cached) {
					if (!cached.fresh) {
						revalidateInBackground(url, target, proxyOrigin, cacheUrl);
					}
					return htmlResponse(request, cached.entry.html);
				}

				try {
					const html = await renderAndCache(url, target, proxyOrigin, cacheUrl);
					return htmlResponse(request, html);
				} catch (error) {
					if (error instanceof BrowserPoolBusyError) {
						return htmlResponse(request, proxyBusyPage(), {
							status: 503,
							headers: {
								"Retry-After": "2",
								"Cache-Control": "no-store",
							},
						});
					}
					console.error("Proxy render failed:", error);
					return htmlResponse(request, proxyErrorPage(url, proxyOrigin), {
						headers: { "Cache-Control": "no-store" },
					});
				}
			},
		},
	},
});

function renderPrimary(url: string, target: URL, proxyOrigin: string) {
	return withPage(async (page) => {
		const rawHtml = await loadHtml(page, url);
		return sanitizeProxiedHtml(rawHtml, target, proxyOrigin);
	});
}

function renderFallback(url: string, target: URL, proxyOrigin: string) {
	return withFallbackPage(async (page) => {
		const rawHtml = await loadHtml(page, url);
		return sanitizeProxiedHtml(rawHtml, target, proxyOrigin);
	});
}

async function renderPage(url: string, target: URL, proxyOrigin: string) {
	const host = target.hostname.toLowerCase();
	const preferFallbackFirst = await prefersFallback(host, proxyOrigin);

	if (preferFallbackFirst) {
		try {
			const fallback = await renderFallback(url, target, proxyOrigin);
			if (!looksBlocked(fallback)) return fallback;
		} catch (error) {
			console.warn("Lightpanda fallback gagal, coba primary:", String(error));
		}
	}

	try {
		const primary = await renderPrimary(url, target, proxyOrigin);
		if (!looksBlocked(primary)) {
			if (preferFallbackFirst && !seedPrefersFallback(host)) {
				await rememberPreference(host, "hosted", proxyOrigin);
			}
			return primary;
		}
		if (preferFallbackFirst) return primary;
		if (!hasLightpandaFallback()) return primary;

		await rememberPreference(host, "fallback", proxyOrigin);
		console.warn(
			"Primary browser mendapat halaman block/challenge, coba Lightpanda fallback:",
			url,
		);
		try {
			const fallback = await renderFallback(url, target, proxyOrigin);
			if (!looksBlocked(fallback)) return fallback;
		} catch (error) {
			console.warn("Fallback browser gagal:", String(error));
		}
		return primary;
	} catch (error) {
		if (preferFallbackFirst) throw error;
		if (!hasLightpandaFallback()) throw error;
		console.warn(
			"Primary browser gagal, coba Lightpanda fallback:",
			String(error),
		);
		return renderFallback(url, target, proxyOrigin);
	}
}
