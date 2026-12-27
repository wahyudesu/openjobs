import { hostnameAllowed } from "@/lib/allowlist";

export function toAssetUrl(
	rawUrl: string,
	base: URL,
	proxyOrigin: string,
): string | null {
	const trimmed = rawUrl.trim();
	if (
		!trimmed ||
		/^(?:data:|blob:|#|javascript:|mailto:|tel:)/i.test(trimmed)
	) {
		return null;
	}

	let absolute: URL;
	try {
		absolute = new URL(trimmed, base);
	} catch {
		return null;
	}

	if (absolute.protocol !== "http:" && absolute.protocol !== "https:") {
		return null;
	}
	if (!hostnameAllowed(absolute.hostname)) return null;

	return `${proxyOrigin}/api/asset?src=${encodeURIComponent(absolute.href)}&v=1`;
}

export function rewriteCssUrls(
	css: string,
	base: URL,
	proxyOrigin: string,
): string {
	let out = css.replace(
		/url\(\s*(["']?)([^"')]+)\1\s*\)/gi,
		(match: string, quote: string, raw: string) => {
			const rewritten = toAssetUrl(raw, base, proxyOrigin);
			return rewritten ? `url(${quote}${rewritten}${quote})` : match;
		},
	);

	out = out.replace(
		/@import\s+(["'])([^"']+)\1/gi,
		(match: string, quote: string, raw: string) => {
			const rewritten = toAssetUrl(raw, base, proxyOrigin);
			return rewritten ? `@import ${quote}${rewritten}${quote}` : match;
		},
	);

	return out;
}

export function rewriteSrcset(
	value: string,
	base: URL,
	proxyOrigin: string,
): string {
	return value
		.split(",")
		.map((candidate) => {
			const trimmed = candidate.trim();
			if (!trimmed) return candidate;
			const [urlPart, ...descriptors] = trimmed.split(/\s+/);
			const rewritten = toAssetUrl(urlPart, base, proxyOrigin);
			return [rewritten ?? urlPart, ...descriptors].join(" ");
		})
		.join(", ");
}
