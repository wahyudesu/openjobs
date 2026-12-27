import { createFileRoute } from "@tanstack/react-router";

import { isAllowedPreviewUrl } from "@/lib/allowlist";
import { rewriteCssUrls } from "@/lib/asset-rewrite";
import { env } from "@/lib/env";
import { getRequestOrigin } from "@/lib/origin";
import { enforceRateLimit, parseLimit } from "@/lib/rate-limit";

const BROWSER_UA =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const MAX_ASSET_BYTES = 16 * 1024 * 1024;
const MAX_REDIRECTS = 5;

const ALLOWED_EXACT_TYPES = new Set([
	"application/font-woff",
	"application/font-woff2",
	"application/octet-stream",
	"binary/octet-stream",
	"application/vnd.ms-fontobject",
]);

function isAllowedAssetType(contentType: string): boolean {
	const type = contentType.split(";")[0]?.trim().toLowerCase() ?? "";
	if (!type) return false;
	if (ALLOWED_EXACT_TYPES.has(type)) return true;
	return type.startsWith("image/") || type.startsWith("font/");
}

async function fetchAsset(
	target: URL,
): Promise<{ response: Response; finalUrl: URL } | null> {
	let current = target;
	for (let hop = 0; hop < MAX_REDIRECTS; hop += 1) {
		if (!isAllowedPreviewUrl(current.href)) return null;
		const response = await fetch(current.href, {
			method: "GET",
			redirect: "manual",
			headers: { "user-agent": BROWSER_UA, accept: "*/*" },
			signal: AbortSignal.timeout(15_000),
		}).catch(() => null);
		if (!response) return null;

		if (response.status >= 300 && response.status < 400) {
			const location = response.headers.get("location");
			if (!location) return { response, finalUrl: current };
			try {
				current = new URL(location, current);
			} catch {
				return null;
			}
			continue;
		}
		return { response, finalUrl: current };
	}
	return null;
}

export const Route = createFileRoute("/api/asset")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const limited = await enforceRateLimit(
					request,
					"asset",
					parseLimit(env.RATE_LIMIT_PER_MINUTE, 120) * 60,
				);
				if (limited) return limited;

				const requestUrl = new URL(request.url);
				const url = requestUrl.searchParams.get("src");
				if (!url) {
					return Response.json(
						{ error: "Missing src parameter" },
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

				const fetched = await fetchAsset(target);
				if (!fetched) {
					return Response.json({ error: "Fetch gagal" }, { status: 502 });
				}
				const { response, finalUrl } = fetched;
				if (!response.ok) {
					return Response.json(
						{ error: `Upstream ${response.status}` },
						{ status: 502 },
					);
				}

				const contentType = response.headers.get("content-type") ?? "";
				const isCss =
					contentType.toLowerCase().includes("text/css") ||
					finalUrl.pathname.toLowerCase().endsWith(".css");
				if (!isCss && !isAllowedAssetType(contentType)) {
					return Response.json(
						{ error: "Content type tidak didukung" },
						{ status: 415 },
					);
				}

				const buffer = await response.arrayBuffer();
				if (buffer.byteLength > MAX_ASSET_BYTES) {
					return Response.json(
						{ error: "Asset terlalu besar" },
						{ status: 413 },
					);
				}

				const baseHeaders: Record<string, string> = {
					"Cache-Control": "public, max-age=3600",
					"X-Content-Type-Options": "nosniff",
					"Referrer-Policy": "no-referrer",
					"Content-Security-Policy": "default-src 'none'; sandbox",
				};

				if (isCss) {
					const css = new TextDecoder("utf-8").decode(buffer);
					const rewritten = rewriteCssUrls(
						css,
						finalUrl,
						getRequestOrigin(request),
					);
					const headers: Record<string, string> = {
						...baseHeaders,
						"Content-Type": "text/css; charset=utf-8",
						Vary: "Accept-Encoding",
					};
					const accept = request.headers.get("accept-encoding") ?? "";
					if (accept.includes("gzip")) {
						const stream = new Blob([rewritten])
							.stream()
							.pipeThrough(new CompressionStream("gzip"));
						return new Response(stream, {
							headers: { ...headers, "Content-Encoding": "gzip" },
						});
					}
					return new Response(rewritten, { headers });
				}

				return new Response(buffer, {
					headers: {
						...baseHeaders,
						"Content-Type": contentType || "application/octet-stream",
					},
				});
			},
		},
	},
});
