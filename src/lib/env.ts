const env = {
	get CLOUDFLARE_ACCOUNT_ID() {
		return process.env.CLOUDFLARE_ACCOUNT_ID;
	},
	get CLOUDFLARE_API_TOKEN() {
		return process.env.CLOUDFLARE_API_TOKEN;
	},
	get BROWSER_TYPE() {
		return process.env.BROWSER_TYPE as
			| "lightpanda"
			| "steel"
			| "cloudflare"
			| undefined;
	},
	get LIGHTPANDA_WS_ENDPOINT() {
		return process.env.LIGHTPANDA_WS_ENDPOINT;
	},
	get LIGHTPANDA_FALLBACK_WS_ENDPOINT() {
		return process.env.LIGHTPANDA_FALLBACK_WS_ENDPOINT;
	},
	get LIGHTPANDA_FALLBACK_AUTH() {
		return process.env.LIGHTPANDA_FALLBACK_AUTH;
	},
	get STEEL_API_URL() {
		return process.env.STEEL_API_URL;
	},
	get STEEL_WS_ENDPOINT() {
		return process.env.STEEL_WS_ENDPOINT;
	},
	get STEEL_API_KEY() {
		return process.env.STEEL_API_KEY;
	},
	get BROWSER_POOL_SIZE() {
		return process.env.BROWSER_POOL_SIZE;
	},
	get BROWSER_MAX_QUEUE() {
		return process.env.BROWSER_MAX_QUEUE;
	},
	get RATE_LIMIT_PER_MINUTE() {
		return process.env.RATE_LIMIT_PER_MINUTE;
	},
	get REDIS_URL() {
		return process.env.REDIS_URL;
	},
} as const;

export { env };
