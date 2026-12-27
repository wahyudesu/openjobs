import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const baseUrl =
	process.env.BASE_URL || process.argv[2] || "http://localhost:3001";

const jobsPath = fileURLToPath(new URL("../src/lib/jobs.ts", import.meta.url));
const source = readFileSync(jobsPath, "utf-8");
const jobsPart = source.slice(source.indexOf("export const JOBS"));
const urls = [
	...new Set(
		[...jobsPart.matchAll(/url:\s*"([^"]+)"/g)].map((match) => match[1]),
	),
];

if (urls.length === 0) {
	console.error("Tidak ada URL lowongan ditemukan di src/lib/jobs.ts");
	process.exit(1);
}

async function warmProxy(url) {
	const started = Date.now();
	const res = await fetch(
		`${baseUrl}/api/proxy?url=${encodeURIComponent(url)}`,
	);
	await res.arrayBuffer().catch(() => {});
	return { status: res.status, ms: Date.now() - started };
}

async function main() {
	console.log(`Warming cache at ${baseUrl} (${urls.length} lowongan)...`);

	const proxyUrls = [];
	for (const url of urls) {
		try {
			const res = await fetch(
				`${baseUrl}/api/can-iframe?url=${encodeURIComponent(url)}`,
			);
			const data = await res.json().catch(() => ({}));
			if (data.allowed !== true) proxyUrls.push(url);
		} catch {
			proxyUrls.push(url);
		}
	}
	console.log(
		`${proxyUrls.length} lowongan butuh proxy, ${urls.length - proxyUrls.length} mode iframe (tanpa cache proxy).`,
	);

	const results = [];
	const concurrency = 4;
	for (let i = 0; i < proxyUrls.length; i += concurrency) {
		const batch = proxyUrls.slice(i, i + concurrency);
		const batchResults = await Promise.all(
			batch.map(async (url) => ({ url, ...(await warmProxy(url)) })),
		);
		results.push(...batchResults);
		for (const item of batchResults) {
			console.log(
				`[${item.status >= 200 && item.status < 300 ? "OK" : "FAIL"}] ${item.ms}ms ${item.url}`,
			);
		}
	}

	const ok = results.filter((r) => r.status >= 200 && r.status < 300).length;
	const failed = results.length - ok;
	console.log(
		`\nWarm selesai: ${ok} OK, ${failed} gagal dari ${results.length} URL proxy.`,
	);
	process.exit(failed ? 1 : 0);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
