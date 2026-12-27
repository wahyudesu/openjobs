import type { Browser, Page } from "playwright-core";
import { env } from "@/lib/env";

let chromiumPromise: Promise<typeof import("playwright-core").chromium> | null =
	null;

function getChromium(): Promise<typeof import("playwright-core").chromium> {
	if (!chromiumPromise) {
		chromiumPromise = import("playwright-core").then((mod) => mod.chromium);
	}
	return chromiumPromise;
}

export const BROWSER_UA =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export type BrowserMode = "lightpanda" | "steel" | "cloudflare";

export class BrowserPoolBusyError extends Error {
	constructor(pool: string) {
		super(`Browser pool ${pool} sibuk`);
		this.name = "BrowserPoolBusyError";
	}
}

function parsePositiveInt(value: string | undefined, fallback: number): number {
	const parsed = Number(value);
	return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

const poolSize = () => parsePositiveInt(env.BROWSER_POOL_SIZE, 4);
const poolMaxQueue = () => parsePositiveInt(env.BROWSER_MAX_QUEUE, 12);

interface LightpandaTarget {
	url: string;
	label: string;
	timeout: number;
	headers?: Record<string, string>;
}

function lightpandaTargets(): LightpandaTarget[] {
	const targets: LightpandaTarget[] = [];
	if (env.LIGHTPANDA_WS_ENDPOINT) {
		targets.push({
			url: env.LIGHTPANDA_WS_ENDPOINT,
			label: "hosted",
			timeout: 5_000,
		});
	}
	if (env.LIGHTPANDA_FALLBACK_WS_ENDPOINT) {
		targets.push({
			url: env.LIGHTPANDA_FALLBACK_WS_ENDPOINT,
			label: "fallback",
			timeout: 15_000,
			headers: env.LIGHTPANDA_FALLBACK_AUTH
				? { Authorization: env.LIGHTPANDA_FALLBACK_AUTH }
				: undefined,
		});
	}
	return targets;
}

function lightpandaTarget(
	label: "hosted" | "fallback",
): LightpandaTarget | null {
	return lightpandaTargets().find((item) => item.label === label) ?? null;
}

export function hasLightpandaFallback(): boolean {
	return Boolean(env.LIGHTPANDA_FALLBACK_WS_ENDPOINT);
}

async function connectCdp(target: {
	url: string;
	timeout: number;
	headers?: Record<string, string>;
}): Promise<Browser> {
	const chromium = await getChromium();
	return chromium.connectOverCDP(target.url, {
		timeout: target.timeout,
		...(target.headers ? { headers: target.headers } : {}),
	});
}

async function connectSteel(): Promise<Browser> {
	const chromium = await getChromium();
	if (env.STEEL_WS_ENDPOINT) {
		return chromium.connectOverCDP(env.STEEL_WS_ENDPOINT, {
			timeout: 10_000,
			...(env.STEEL_API_KEY
				? { headers: { "steel-api-key": env.STEEL_API_KEY } }
				: {}),
		});
	}

	const baseUrl = env.STEEL_API_URL;
	if (!baseUrl) {
		throw new Error(
			"STEEL_API_URL atau STEEL_WS_ENDPOINT wajib diisi untuk Steel Browser",
		);
	}

	const response = await fetch(`${baseUrl.replace(/\/$/, "")}/v1/sessions`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			...(env.STEEL_API_KEY ? { "steel-api-key": env.STEEL_API_KEY } : {}),
		},
		body: JSON.stringify({}),
	});
	if (!response.ok) {
		throw new Error(`Steel session gagal dibuat (${response.status})`);
	}

	const session = (await response.json()) as {
		id?: string;
		websocketUrl?: string;
		wsUrl?: string;
		cdpUrl?: string;
	};
	const wsUrl = session.websocketUrl ?? session.wsUrl ?? session.cdpUrl;
	if (!wsUrl) {
		throw new Error("Response Steel tidak berisi websocketUrl");
	}
	return chromium.connectOverCDP(wsUrl, { timeout: 10_000 });
}

async function connectCloudflare(): Promise<Browser> {
	const chromium = await getChromium();
	const accountId = env.CLOUDFLARE_ACCOUNT_ID;
	const apiToken = env.CLOUDFLARE_API_TOKEN;
	if (!accountId || !apiToken) {
		throw new Error(
			"CLOUDFLARE_ACCOUNT_ID dan CLOUDFLARE_API_TOKEN wajib diisi untuk Cloudflare Browser Rendering",
		);
	}
	const endpoint = `wss://api.cloudflare.com/client/v4/accounts/${accountId}/browser-rendering/devtools/browser?keep_alive=600000`;
	return chromium.connectOverCDP(endpoint, {
		timeout: 10_000,
		headers: { Authorization: `Bearer ${apiToken}` },
	});
}

interface PoolSlot {
	queue: Promise<unknown>;
	pending: number;
	getBrowser: () => Promise<Browser>;
	reset: () => void;
	close: () => Promise<void>;
}

function createSlot(connect: () => Promise<Browser>): PoolSlot {
	let browser: Browser | null = null;
	let connecting: Promise<Browser> | null = null;

	const getBrowser = async (): Promise<Browser> => {
		if (browser?.isConnected()) return browser;
		if (!connecting) {
			connecting = connect()
				.then((connected) => {
					browser = connected;
					return connected;
				})
				.finally(() => {
					connecting = null;
				});
		}
		return connecting;
	};

	return {
		queue: Promise.resolve(),
		pending: 0,
		getBrowser,
		reset: () => {
			browser = null;
			connecting = null;
		},
		close: async () => {
			if (browser) {
				await browser.close().catch(() => {});
				browser = null;
			}
		},
	};
}

async function createPageForSlot(slot: PoolSlot): Promise<Page> {
	let browser = await slot.getBrowser();
	if (!browser.isConnected()) {
		slot.reset();
		browser = await slot.getBrowser();
	}

	// Context baru per request untuk isolasi session; connection dipakai ulang
	const context = await browser.newContext({
		locale: "id-ID",
		userAgent: BROWSER_UA,
	});
	await context.addInitScript(() => {
		Object.defineProperty(navigator, "webdriver", { get: () => undefined });
	});
	return context.newPage();
}

interface BrowserPool {
	name: string;
	size: number;
	pending: number;
	isAvailable: () => boolean;
	run: <T>(fn: (page: Page) => Promise<T>) => Promise<T>;
	close: () => Promise<void>;
}

function createPool(
	name: string,
	size: number,
	connect: () => Promise<Browser>,
	isAvailable: () => boolean = () => true,
): BrowserPool {
	const slots = Array.from({ length: size }, () => createSlot(connect));
	const maxQueue = poolMaxQueue();

	const pool: BrowserPool = {
		name,
		size,
		pending: 0,
		isAvailable,
		async run(fn) {
			if (!isAvailable()) {
				throw new Error(`Provider ${name} tidak dikonfigurasi`);
			}
			if (pool.pending >= size + maxQueue) {
				throw new BrowserPoolBusyError(name);
			}

			let slot = slots[0] as PoolSlot;
			for (const candidate of slots) {
				if (candidate.pending < slot.pending) slot = candidate;
			}

			slot.pending += 1;
			pool.pending += 1;

			const task = slot.queue.then(async () => {
				let page: Page;
				try {
					page = await createPageForSlot(slot);
				} catch {
					slot.reset();
					page = await createPageForSlot(slot);
				}
				try {
					return await fn(page);
				} finally {
					await page
						.context()
						.close()
						.catch(() => {});
				}
			});
			slot.queue = task.catch(() => {});

			try {
				return await task;
			} finally {
				slot.pending -= 1;
				pool.pending -= 1;
			}
		},
		async close() {
			await Promise.all(slots.map((slot) => slot.close()));
		},
	};

	return pool;
}

let hostedPool: BrowserPool | null = null;
let fallbackPool: BrowserPool | null = null;
let steelPool: BrowserPool | null = null;
let cloudflarePool: BrowserPool | null = null;

function getHostedPool(): BrowserPool {
	if (!hostedPool) {
		hostedPool = createPool(
			"lightpanda-hosted",
			poolSize(),
			() => {
				const target = lightpandaTarget("hosted");
				if (!target) {
					throw new Error("LIGHTPANDA_WS_ENDPOINT belum dikonfigurasi");
				}
				return connectCdp(target);
			},
			() => Boolean(env.LIGHTPANDA_WS_ENDPOINT),
		);
	}
	return hostedPool;
}

function getFallbackPool(): BrowserPool {
	if (!fallbackPool) {
		fallbackPool = createPool(
			"lightpanda-fallback",
			poolSize(),
			() => {
				const target = lightpandaTarget("fallback");
				if (!target) {
					throw new Error(
						"LIGHTPANDA_FALLBACK_WS_ENDPOINT belum dikonfigurasi",
					);
				}
				return connectCdp(target);
			},
			() => Boolean(env.LIGHTPANDA_FALLBACK_WS_ENDPOINT),
		);
	}
	return fallbackPool;
}

function getSteelPool(): BrowserPool {
	if (!steelPool) {
		steelPool = createPool("steel", poolSize(), connectSteel, () =>
			Boolean(env.STEEL_API_URL || env.STEEL_WS_ENDPOINT),
		);
	}
	return steelPool;
}

function getCloudflarePool(): BrowserPool {
	if (!cloudflarePool) {
		cloudflarePool = createPool(
			"cloudflare",
			poolSize(),
			connectCloudflare,
			() => Boolean(env.CLOUDFLARE_ACCOUNT_ID && env.CLOUDFLARE_API_TOKEN),
		);
	}
	return cloudflarePool;
}

function poolsForMode(mode: BrowserMode): BrowserPool[] {
	switch (mode) {
		case "cloudflare":
			return [getCloudflarePool()];
		case "steel":
			return [
				getSteelPool(),
				getHostedPool(),
				getFallbackPool(),
				getCloudflarePool(),
			];
		default:
			// Lightpanda (VPS -> WSS fallback) -> Cloudflare
			return [getHostedPool(), getFallbackPool(), getCloudflarePool()];
	}
}

async function runWithPools<T>(
	pools: BrowserPool[],
	fn: (page: Page) => Promise<T>,
): Promise<T> {
	let lastError: unknown = null;
	let busyError: BrowserPoolBusyError | null = null;

	for (const pool of pools) {
		if (!pool.isAvailable()) continue;
		try {
			return await pool.run(fn);
		} catch (error) {
			if (error instanceof BrowserPoolBusyError) {
				busyError = error;
			} else {
				lastError = error;
				console.warn(
					`Browser pool ${pool.name} gagal, coba berikutnya:`,
					String(error),
				);
			}
		}
	}

	if (lastError) throw lastError;
	if (busyError) throw busyError;
	throw new Error("Tidak ada browser provider yang tersedia");
}

export async function withPage<T>(
	fn: (page: Page) => Promise<T>,
	mode?: BrowserMode,
): Promise<T> {
	const targetMode = mode || env.BROWSER_TYPE || "lightpanda";
	return runWithPools(poolsForMode(targetMode), fn);
}

export async function withFallbackPage<T>(
	fn: (page: Page) => Promise<T>,
): Promise<T> {
	if (!hasLightpandaFallback()) {
		throw new Error("LIGHTPANDA_FALLBACK_WS_ENDPOINT belum dikonfigurasi");
	}
	return runWithPools([getFallbackPool()], fn);
}

export async function closeBrowsers(): Promise<void> {
	const pools = [hostedPool, fallbackPool, steelPool, cloudflarePool].filter(
		(pool): pool is BrowserPool => pool !== null,
	);
	await Promise.all(pools.map((pool) => pool.close()));
}

export async function navigate(page: Page, url: string): Promise<void> {
	await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20_000 });

	// Tunggu konten awal muncul (untuk situs CSR seperti LinkedIn) tanpa
	// membuang waktu penuh menunggu networkidle.
	const deadline = Date.now() + 1_500;
	while (Date.now() < deadline) {
		const hasContent = await page
			.evaluate(
				() =>
					(document.body?.innerText ?? "").trim().length > 50 ||
					document.querySelectorAll("a[href]").length > 0,
			)
			.catch(() => false);
		if (hasContent) break;
		await new Promise((resolve) => setTimeout(resolve, 80));
	}
}

/**
 * Load URL dan ambil HTML final. Pakai evaluate(documentElement.outerHTML)
 * karena jauh lebih cepat daripada page.content() di Lightpanda.
 */
export async function loadHtml(page: Page, url: string): Promise<string> {
	await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20_000 });
	const deadline = Date.now() + 1_500;
	let lastHtml = "";
	while (true) {
		const snapshot = await page
			.evaluate(() => {
				// Inline CSSOM rules (styled-components/emotion) yang tidak ikut outerHTML.
				for (const style of document.querySelectorAll("style")) {
					if ((style.textContent ?? "").trim().length > 0) continue;
					try {
						const rules = style.sheet?.cssRules;
						if (rules && rules.length > 0) {
							style.textContent = Array.from(rules)
								.map((rule) => rule.cssText)
								.join("\n");
						}
					} catch {
						// abaikan stylesheet cross-origin / error
					}
				}
				return {
					html: document.documentElement.outerHTML,
					textLen: (document.body?.innerText ?? "").trim().length,
					links: document.querySelectorAll("a[href]").length,
				};
			})
			.catch(() => null);
		if (snapshot) {
			lastHtml = snapshot.html;
			if (snapshot.textLen > 50 || snapshot.links > 0) return snapshot.html;
		}
		if (Date.now() >= deadline) return lastHtml;
		await new Promise((resolve) => setTimeout(resolve, 80));
	}
}
