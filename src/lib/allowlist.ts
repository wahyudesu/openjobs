export const ALLOWED_SITE_HOSTS = [
	"jobstreet.com",
	"jobstreet.co.id",
	"pintarnya.com",
	"toploker.com",
	"indeed.com",
	"kitalulus.com",
	"hiredtoday.com",
	"linkedin.com",
	"karir.com",
	"getredy.id",
	"glints.com",
	"loker.id",
	"kemnaker.go.id",
	"dealls.com",
	"kalibrr.com",
	"kalibrr.id",
];

export function hostnameAllowed(hostname: string): boolean {
	const normalized = hostname.replace(/^www\./, "").toLowerCase();
	if (!normalized) return false;
	return ALLOWED_SITE_HOSTS.some(
		(host) => normalized === host || normalized.endsWith(`.${host}`),
	);
}

export function isAllowedPreviewUrl(value: string): boolean {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		return false;
	}
	if (url.protocol !== "http:" && url.protocol !== "https:") return false;
	if (url.username || url.password) return false;
	return hostnameAllowed(url.hostname);
}
