import { rewriteCssUrls, rewriteSrcset, toAssetUrl } from "@/lib/asset-rewrite";

export function escapeHtmlAttr(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
}

export function sanitizeProxiedHtml(
	html: string,
	target: URL,
	proxyOrigin: string,
): string {
	let out = html;

	out = out.replace(
		/<meta[^>]*http-equiv\s*=\s*["']?content-security-policy["']?[^>]*>/gi,
		"",
	);
	out = out.replace(/<meta[^>]*http-equiv\s*=\s*["']?refresh["']?[^>]*>/gi, "");

	out = out
		.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
		.replace(/<script\b[^>]*\/>/gi, "");

	out = out.replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

	const proxyLink = (absUrl: string) =>
		`${proxyOrigin}/api/proxy?url=${encodeURIComponent(absUrl)}`;

	out = out.replace(/<head([^>]*)>/i, (_m, attrs: string) => {
		return `<head${attrs}><base href="${escapeHtmlAttr(target.href)}">`;
	});

	// Rewrite asset URLs ke origin kita supaya tidak kena Cross-Origin-Resource-Policy.
	out = out.replace(/<link\b[^>]*>/gi, (tag: string) => {
		if (!/\brel\s*=\s*["']?[^"'>]*(?:stylesheet|preload|icon)/i.test(tag)) {
			return tag;
		}
		return tag.replace(
			/(\bhref\s*=\s*["'])([^"']+)(["'])/i,
			(match, pre: string, href: string, post: string) => {
				const rewritten = toAssetUrl(href, target, proxyOrigin);
				return rewritten ? `${pre}${rewritten}${post}` : match;
			},
		);
	});

	out = out.replace(
		/<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi,
		(match, attrs, css) => {
			if (!/url\(|@import/i.test(css)) return match;
			return `<style${attrs}>${rewriteCssUrls(css, target, proxyOrigin)}</style>`;
		},
	);

	out = out.replace(
		/<(?:img|source|video|audio|track|input)\b[^>]*>/gi,
		(tag: string) => {
			let rewrittenTag = tag.replace(
				/(\b(?:src|poster)\s*=\s*["'])([^"']+)(["'])/gi,
				(match, pre: string, value: string, post: string) => {
					const rewritten = toAssetUrl(value, target, proxyOrigin);
					return rewritten ? `${pre}${rewritten}${post}` : match;
				},
			);
			rewrittenTag = rewrittenTag.replace(
				/(\bsrcset\s*=\s*["'])([^"']+)(["'])/gi,
				(match, pre: string, value: string, post: string) => {
					const rewritten = rewriteSrcset(value, target, proxyOrigin);
					return rewritten === value ? match : `${pre}${rewritten}${post}`;
				},
			);
			return rewrittenTag;
		},
	);

	out = out.replace(
		/(\bstyle\s*=\s*["'])([^"']*)(["'])/gi,
		(match, pre: string, css: string, post: string) => {
			if (!/url\(/i.test(css)) return match;
			return `${pre}${rewriteCssUrls(css, target, proxyOrigin)}${post}`;
		},
	);

	out = out.replace(
		/(<a\b[^>]*\bhref=["'])([^"']+)(["'])/gi,
		(m, pre, href, post) => {
			if (/^\s*(?:javascript|vbscript|data):/i.test(href)) {
				return `${pre}#${post}`;
			}
			let abs: string;
			if (href.startsWith("/")) {
				abs = target.origin + href;
			} else if (href.startsWith(target.origin)) {
				abs = href;
			} else {
				return m;
			}
			return `${pre}${proxyLink(abs)}${post}`;
		},
	);

	return out;
}

export function proxyBusyPage(): string {
	return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Preview sedang sibuk</title>
    <style>
      body { font-family: system-ui, sans-serif; display: flex; flex-direction: column;
             align-items: center; justify-content: center; gap: 12px; min-height: 100vh;
             margin: 0; background: #fff; color: #333; text-align: center; padding: 24px; }
      p { max-width: 420px; font-size: 13px; color: #666; }
    </style>
  </head>
  <body>
    <strong>Server preview sedang sibuk</strong>
    <p>Terlalu banyak preview yang dirender bersamaan. Coba lagi sebentar.</p>
  </body>
</html>`;
}

export function proxyErrorPage(url: string, proxyOrigin: string): string {
	const encoded = encodeURIComponent(url);
	const screenshot = `${proxyOrigin}/api/preview?url=${encoded}`;
	const safeUrl = escapeHtmlAttr(url);
	const safeScreenshot = escapeHtmlAttr(screenshot);
	return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <title>Preview gagal dimuat</title>
    <style>
      body { font-family: system-ui, sans-serif; display: flex; flex-direction: column;
             align-items: center; justify-content: center; gap: 16px; min-height: 100vh;
             margin: 0; background: #fff; color: #333; text-align: center; padding: 24px; }
      img { max-width: 100%; max-height: 60vh; border: 1px solid #ddd; border-radius: 6px; }
      .btn { display: inline-block; padding: 8px 14px; border: 1px solid #ccc; border-radius: 6px;
             text-decoration: none; color: #333; font-size: 14px; }
      .btn:hover { background: #f5f5f5; }
      p { max-width: 480px; font-size: 13px; color: #666; }
    </style>
  </head>
  <body>
    <strong>Gagal merender website ini</strong>
    <p>Halaman mungkin membutuhkan login atau menolak akses dari browser otomatis.</p>
    <img src="${safeScreenshot}" alt="Pratinjau website" />
    <a class="btn" href="${safeUrl}" target="_blank" rel="noopener noreferrer">Buka di tab baru</a>
  </body>
</html>`;
}
