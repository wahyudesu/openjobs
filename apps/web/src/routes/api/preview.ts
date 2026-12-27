import { createFileRoute } from "@tanstack/react-router";

import { isAllowedPreviewUrl } from "@/lib/allowlist";
import { BrowserPoolBusyError, navigate, withPage } from "@/lib/browser";
import { env } from "@/lib/env";
import { enforceRateLimit, parseLimit } from "@/lib/rate-limit";

export const Route = createFileRoute("/api/preview")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const limited = await enforceRateLimit(
					request,
					"preview",
					parseLimit(env.RATE_LIMIT_PER_MINUTE, 120),
				);
				if (limited) return limited;

				const url = new URL(request.url).searchParams.get("url");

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

				try {
					const screenshot = await withPage(async (page) => {
						await navigate(page, url);
						return page.screenshot({
							type: "png",
							fullPage: true,
						});
					});

					return new Response(new Uint8Array(screenshot), {
						headers: {
							"Content-Type": "image/png",
							"Cache-Control": "public, max-age=3600",
							"X-Content-Type-Options": "nosniff",
						},
					});
				} catch (error) {
					if (error instanceof BrowserPoolBusyError) {
						return Response.json(
							{ error: "Server preview sedang sibuk, coba lagi nanti" },
							{ status: 503, headers: { "Retry-After": "2" } },
						);
					}
					return Response.json(
						{ error: "Preview failed", detail: String(error) },
						{ status: 502 },
					);
				}
			},
		},
	},
});
