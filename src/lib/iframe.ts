const KNOWN_DENIED_HOSTS = new Set([
	"jobstreet.com",
	"indeed.com",
	"hiredtoday.com",
	"linkedin.com",
	"glints.com",
	"loker.id",
	"dealls.com",
	"kalibrr.id",
]);

function matchesKnown(host: string, known: Set<string>): boolean {
	if (known.has(host)) return true;
	for (const entry of known) {
		if (host.endsWith(`.${entry}`)) return true;
	}
	return false;
}

export async function canIframe(url: string): Promise<boolean> {
	let host: string;
	try {
		host = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
	} catch {
		return false;
	}

	if (matchesKnown(host, KNOWN_DENIED_HOSTS)) return false;

	try {
		const res = await fetch(`/api/can-iframe?url=${encodeURIComponent(url)}`);
		const data = (await res.json()) as { allowed?: boolean };
		return data.allowed === true;
	} catch {
		return false;
	}
}
