import { getRedis } from "@/lib/redis";

export interface CachedHtml {
	html: string;
	at: number;
	freshUntil: number;
	staleUntil: number;
}

export const CACHE_FRESH_MS = 60 * 60 * 1000;
export const CACHE_STALE_MS = 24 * 60 * 60 * 1000;
const KEY_PREFIX = "openjobs:cache:";

interface CacheApiLike {
	match(request: Request): Promise<Response | undefined>;
	put(request: Request, response: Response): Promise<void>;
}

// Cloudflare Cache API (caches.default) hanya ada saat runtime Cloudflare Workers.
function getCloudflareCache(): CacheApiLike | null {
	const caches = (globalThis as { caches?: { default?: CacheApiLike } }).caches;
	return caches?.default ?? null;
}

async function readCloudflareJson<T>(cacheUrl: string): Promise<T | null> {
	const cf = getCloudflareCache();
	if (!cf) return null;
	try {
		const cached = await cf.match(new Request(cacheUrl));
		if (!cached) return null;
		return (await cached.json()) as T;
	} catch {
		return null;
	}
}

async function writeCloudflareJson<T>(
	cacheUrl: string,
	value: T,
	ttlSeconds: number,
): Promise<void> {
	const cf = getCloudflareCache();
	if (!cf) return;
	try {
		await cf.put(
			new Request(cacheUrl),
			new Response(JSON.stringify(value), {
				headers: {
					"Content-Type": "application/json",
					"Cache-Control": `public, max-age=${Math.max(60, ttlSeconds)}`,
				},
			}),
		);
	} catch {
		// cache tulis gagal — abaikan
	}
}

export async function readSharedJson<T>(
	key: string,
	cacheUrl?: string,
): Promise<T | null> {
	const redis = await getRedis();
	if (redis) {
		try {
			const raw = await redis.get(KEY_PREFIX + key);
			if (raw) return JSON.parse(raw) as T;
		} catch {
			// cache baca gagal — coba layer berikutnya
		}
	}

	if (cacheUrl) {
		const fromCloudflare = await readCloudflareJson<T>(cacheUrl);
		if (fromCloudflare !== null) return fromCloudflare;
	}

	return null;
}

export async function writeSharedJson<T>(
	key: string,
	value: T,
	ttlSeconds: number,
	cacheUrl?: string,
): Promise<void> {
	const redis = await getRedis();
	if (redis) {
		try {
			await redis.set(
				KEY_PREFIX + key,
				JSON.stringify(value),
				"EX",
				Math.max(60, Math.ceil(ttlSeconds)),
			);
		} catch {
			// cache tulis gagal — abaikan
		}
	}

	if (cacheUrl) {
		await writeCloudflareJson(cacheUrl, value, ttlSeconds);
	}
}

export async function readHtmlCache(
	key: string,
	cacheUrl?: string,
): Promise<{ entry: CachedHtml; fresh: boolean } | null> {
	const entry = await readSharedJson<CachedHtml>(key, cacheUrl);
	if (!entry) return null;
	const now = Date.now();
	if (now >= entry.staleUntil) return null;
	return { entry, fresh: now < entry.freshUntil };
}

export async function writeHtmlCache(
	key: string,
	html: string,
	cacheUrl?: string,
): Promise<void> {
	const now = Date.now();
	const entry: CachedHtml = {
		html,
		at: now,
		freshUntil: now + CACHE_FRESH_MS,
		staleUntil: now + CACHE_FRESH_MS + CACHE_STALE_MS,
	};
	await writeSharedJson(key, entry, (entry.staleUntil - now) / 1000, cacheUrl);
}
