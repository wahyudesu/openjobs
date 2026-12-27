import { createFileRoute } from "@tanstack/react-router";

import { hostnameAllowed, isAllowedPreviewUrl } from "@/lib/allowlist";
import { readSharedJson, writeSharedJson } from "@/lib/cache";
import { env } from "@/lib/env";
import { getRequestOrigin } from "@/lib/origin";
import { enforceRateLimit, parseLimit } from "@/lib/rate-limit";

const BROWSER_UA =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// Situs yang header-nya "jujur" (tanpa X-Frame-Options/CSP) tapi tetap memblokir
// embed lewat mekanisme lain (mis. Cloudflare menolak iframe). Dicantumkan manual.
const DENY_FRAME_HOSTS = ["glints.com"];

const CACHE_TTL_SECONDS = 60 * 60;

function deniedHost(hostname: string): string | null {
	const h = hostname.replace(/^www\./, "").toLowerCase();
	for (const d of DENY_FRAME_HOSTS) {
		if (h === d || h.endsWith(`.${d}`)) return d;
	}
	return null;
}

function cspBlocksFraming(header: string): boolean {
	const frameAncestors = /frame-ancestors\s+([^;]+)/i.exec(header)?.[1];
	if (!frameAncestors) return false;
	return frameAncestors
		.trim()
		.split(/\s+/)
		.some((t) => t === "'none'" || t === "'self'" || t.startsWith("http"));
}

function headerBlockReason(headers: Headers): string | null {
	const xfo = headers.get("x-frame-options");
	if (xfo && /deny|sameorigin/i.test(xfo)) return `x-frame-options: ${xfo}`;

	const csp = headers.get("content-security-policy");
	if (csp && cspBlocksFraming(csp)) return "csp frame-ancestors";

	return null;
}

async function fetchWithAllowedRedirects(
	target: URL,
	method: "HEAD" | "GET",
): Promise<Response | null> {
	let current = target;
	for (let hop = 0; hop < 5; hop += 1) {
		if (!isAllowedPreviewUrl(current.href)) return null;
		let response: Response;
		try {
			response = await fetch(current.href, {
				method,
				redirect: "manual",
				headers: { "user-agent": BROWSER_UA },
				signal: AbortSignal.timeout(8_000),
			});
		} catch {
			return null;
		}
		if (response.status >= 300 && response.status < 400) {
			const location = response.headers.get("location");
			if (!location) return response;
			try {
				current = new URL(location, current);
			} catch {
				return null;
			}
			continue;
		}
		return response;
	}
	return null;
}

async function resolveIframeAllowed(
	target: URL,
): Promise<{ allowed: boolean; reason: string }> {
	const denied = deniedHost(target.hostname);
	if (denied) {
		return { allowed: false, reason: `denylist: ${denied}` };
	}

	// HEAD dulu; kalau gagal/tanpa info, cek lewat GET (beberapa server tidak
	// mengirim X-Frame-Options/CSP pada HEAD).
	let resp = await fetchWithAllowedRedirects(target, "HEAD");
	if (!resp?.ok) {
		resp = await fetchWithAllowedRedirects(target, "GET");
	}

	if (!resp) {
		return { allowed: false, reason: "fetch gagal" };
	}

	const reason = headerBlockReason(resp.headers);
	return reason
		? { allowed: false, reason }
		: { allowed: true, reason: "header bersih" };
}

export const Route = createFileRoute("/api/can-iframe")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const limited = await enforceRateLimit(
					request,
					"can-iframe",
					parseLimit(env.RATE_LIMIT_PER_MINUTE, 120) * 3,
				);
				if (limited) return limited;

				const requestUrl = new URL(request.url);
				const url = requestUrl.searchParams.get("url");
				if (!url) {
					return Response.json(
						{ error: "Missing url parameter" },
						{ status: 400 },
					);
				}

				let target: URL;
				try {
					target = new URL(url);
				} catch {
					return Response.json({ allowed: false, reason: "url tidak valid" });
				}
				if (!["http:", "https:"].includes(target.protocol)) {
					return Response.json({
						allowed: false,
						reason: "protocol tidak didukung",
					});
				}
				if (!hostnameAllowed(target.hostname)) {
					return Response.json(
						{ error: "Host tidak diizinkan" },
						{ status: 403 },
					);
				}

				const hostKey = target.hostname.replace(/^www\./, "").toLowerCase();
				const cacheKey = `can-iframe:${hostKey}`;
				const cacheUrl = `${getRequestOrigin(request)}/api/can-iframe?host=${encodeURIComponent(hostKey)}`;

				const cached = await readSharedJson<{
					allowed: boolean;
					reason: string;
				}>(cacheKey, cacheUrl);
				if (cached) return Response.json(cached);

				const result = await resolveIframeAllowed(target);
				await writeSharedJson(cacheKey, result, CACHE_TTL_SECONDS, cacheUrl);
				return Response.json(result);
			},
		},
	},
});
