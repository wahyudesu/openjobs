export function getRequestOrigin(request: Request): string {
	const url = new URL(request.url);
	const forwardedProto = request.headers
		.get("x-forwarded-proto")
		?.split(",")[0]
		?.trim();
	const forwardedHost = request.headers
		.get("x-forwarded-host")
		?.split(",")[0]
		?.trim();
	if (forwardedProto) url.protocol = forwardedProto;
	if (forwardedHost) url.host = forwardedHost;
	return url.origin;
}
