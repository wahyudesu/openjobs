const IS_WORKERS_RUNTIME =
	typeof navigator !== "undefined" &&
	navigator.userAgent === "Cloudflare-Workers";

type CdpMessage = {
	id?: number;
	method?: string;
	params?: Record<string, unknown>;
	sessionId?: string;
	result?: unknown;
	error?: { message?: string; code?: number; data?: string };
};

type EventHandler = (
	params: Record<string, unknown>,
	sessionId?: string,
) => void;

interface CdpSocket {
	send(data: string): void;
	close(): void;
	onMessage(cb: (data: string) => void): void;
	onClose(cb: () => void): void;
	onError(cb: (error: unknown) => void): void;
}

interface WorkersWebSocketLike {
	accept(): void;
	send(data: string): void;
	close(): void;
	addEventListener(type: "message", cb: (event: MessageEvent) => void): void;
	addEventListener(type: "close", cb: (event: CloseEvent) => void): void;
	addEventListener(type: "error", cb: (event: unknown) => void): void;
}

async function openWorkersSocket(
	url: string,
	headers: Record<string, string> | undefined,
	timeoutMs: number,
): Promise<CdpSocket> {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);
	let response: Response;
	try {
		response = await fetch(url.replace(/^ws/, "http"), {
			headers: { Upgrade: "websocket", ...(headers ?? {}) },
			signal: controller.signal,
		});
	} finally {
		clearTimeout(timer);
	}
	const webSocket = (
		response as Response & { webSocket?: WorkersWebSocketLike }
	).webSocket;
	if (!webSocket) {
		throw new Error(`Gagal membuka WebSocket CDP (${response.status})`);
	}
	webSocket.accept();
	return {
		send: (data) => webSocket.send(data),
		close: () => webSocket.close(),
		onMessage: (cb) =>
			webSocket.addEventListener("message", (event) => {
				cb(typeof event.data === "string" ? event.data : String(event.data));
			}),
		onClose: (cb) => webSocket.addEventListener("close", () => cb()),
		onError: (cb) =>
			webSocket.addEventListener("error", () =>
				cb(new Error("WebSocket error")),
			),
	};
}

async function openNodeSocket(
	url: string,
	headers: Record<string, string> | undefined,
	timeoutMs: number,
): Promise<CdpSocket> {
	const { WebSocket } = await import("ws");
	const socket = new WebSocket(url, [], {
		headers,
		handshakeTimeout: timeoutMs,
	});
	await new Promise<void>((resolve, reject) => {
		const timer = setTimeout(() => {
			reject(new Error("Timeout koneksi WebSocket CDP"));
		}, timeoutMs);
		socket.once("open", () => {
			clearTimeout(timer);
			resolve();
		});
		socket.once("error", (error) => {
			clearTimeout(timer);
			reject(error);
		});
	});
	return {
		send: (data) => socket.send(data),
		close: () => socket.close(),
		onMessage: (cb) => {
			socket.on("message", (data) => cb(data.toString()));
		},
		onClose: (cb) => {
			socket.on("close", () => cb());
		},
		onError: (cb) => {
			socket.on("error", (error) => cb(error));
		},
	};
}

function withTimeout<T>(
	promise: Promise<T>,
	ms: number,
	message: string,
): Promise<T> {
	return new Promise<T>((resolve, reject) => {
		const timer = setTimeout(() => reject(new Error(message)), ms);
		promise
			.then((value) => {
				clearTimeout(timer);
				resolve(value);
			})
			.catch((error) => {
				clearTimeout(timer);
				reject(error);
			});
	});
}

export class CdpConnection {
	private socket: CdpSocket;
	private nextId = 1;
	private pending = new Map<
		number,
		{ resolve: (value: unknown) => void; reject: (error: Error) => void }
	>();
	private handlers = new Map<string, Set<EventHandler>>();
	private connected = true;

	constructor(socket: CdpSocket) {
		this.socket = socket;
		socket.onMessage((data) => this.handleMessage(data));
		socket.onClose(() => this.handleDisconnect());
		socket.onError(() => this.handleDisconnect());
	}

	isConnected(): boolean {
		return this.connected;
	}

	send<T>(
		method: string,
		params: Record<string, unknown> = {},
		sessionId?: string,
	): Promise<T> {
		if (!this.connected) {
			return Promise.reject(new Error("Koneksi CDP sudah ditutup"));
		}
		const id = this.nextId++;
		return new Promise<T>((resolve, reject) => {
			this.pending.set(id, {
				resolve: resolve as (value: unknown) => void,
				reject,
			});
			try {
				this.socket.send(
					JSON.stringify({
						id,
						method,
						params,
						...(sessionId ? { sessionId } : {}),
					}),
				);
			} catch (error) {
				this.pending.delete(id);
				reject(error instanceof Error ? error : new Error(String(error)));
			}
		});
	}

	on(method: string, handler: EventHandler): () => void {
		const set = this.handlers.get(method) ?? new Set<EventHandler>();
		if (!this.handlers.has(method)) this.handlers.set(method, set);
		set.add(handler);
		return () => {
			set.delete(handler);
			if (set.size === 0) this.handlers.delete(method);
		};
	}

	close(): void {
		if (!this.connected) return;
		try {
			this.socket.close();
		} catch {
			// koneksi mungkin sudah tertutup
		}
		this.handleDisconnect();
	}

	private handleMessage(raw: string): void {
		let message: CdpMessage;
		try {
			message = JSON.parse(raw) as CdpMessage;
		} catch {
			return;
		}
		if (typeof message.id === "number") {
			const entry = this.pending.get(message.id);
			if (!entry) return;
			this.pending.delete(message.id);
			if (message.error) {
				entry.reject(new Error(message.error.message ?? "CDP request gagal"));
			} else {
				entry.resolve(message.result);
			}
			return;
		}
		if (typeof message.method !== "string") return;
		const handlers = this.handlers.get(message.method);
		if (!handlers) return;
		for (const handler of [...handlers]) {
			handler(message.params ?? {}, message.sessionId);
		}
	}

	private handleDisconnect(): void {
		if (!this.connected) return;
		this.connected = false;
		for (const entry of this.pending.values()) {
			entry.reject(new Error("Koneksi CDP terputus"));
		}
		this.pending.clear();
	}
}

export async function openCdpConnection(options: {
	url: string;
	timeout: number;
	headers?: Record<string, string>;
}): Promise<CdpConnection> {
	const socket = IS_WORKERS_RUNTIME
		? await openWorkersSocket(options.url, options.headers, options.timeout)
		: await openNodeSocket(options.url, options.headers, options.timeout);
	const connection = new CdpConnection(socket);
	try {
		await withTimeout(
			connection.send("Browser.getVersion"),
			options.timeout,
			"Timeout handshake CDP",
		);
		return connection;
	} catch (error) {
		connection.close();
		throw error;
	}
}

export interface CdpPage {
	readonly targetId: string;
	readonly sessionId: string;
	send<T>(method: string, params?: Record<string, unknown>): Promise<T>;
	on(
		method: string,
		handler: (params: Record<string, unknown>) => void,
	): () => void;
	goto(url: string, options?: { timeout?: number }): Promise<void>;
	evaluate<T>(fn: () => T | Promise<T>): Promise<T>;
	screenshotFullPage(): Promise<Uint8Array>;
	close(): Promise<void>;
}

interface EventHandle {
	promise: Promise<void>;
	cancel: () => void;
}

class CdpPageSession implements CdpPage {
	readonly targetId: string;
	readonly sessionId: string;
	private connection: CdpConnection;
	private browserContextId: string;
	private closed = false;

	constructor(
		connection: CdpConnection,
		targetId: string,
		sessionId: string,
		browserContextId: string,
	) {
		this.connection = connection;
		this.targetId = targetId;
		this.sessionId = sessionId;
		this.browserContextId = browserContextId;
	}

	send<T>(method: string, params: Record<string, unknown> = {}): Promise<T> {
		return this.connection.send<T>(method, params, this.sessionId);
	}

	on(
		method: string,
		handler: (params: Record<string, unknown>) => void,
	): () => void {
		return this.connection.on(method, (params, sessionId) => {
			if (sessionId === this.sessionId) handler(params);
		});
	}

	async goto(url: string, options: { timeout?: number } = {}): Promise<void> {
		const timeout = options.timeout ?? 20_000;
		const loaded = this.waitEventHandle("Page.domContentEventFired", timeout);
		try {
			const result = await this.send<{ errorText?: string }>("Page.navigate", {
				url,
			});
			if (result?.errorText) {
				throw new Error(`Navigasi gagal: ${result.errorText}`);
			}
			await loaded.promise;
		} catch (error) {
			loaded.cancel();
			throw error;
		}
	}

	async evaluate<T>(fn: () => T | Promise<T>): Promise<T> {
		const response = await this.send<{
			result?: { value?: unknown };
			exceptionDetails?: {
				text?: string;
				exception?: { description?: string };
			};
		}>("Runtime.evaluate", {
			expression: `(${fn.toString()})()`,
			returnByValue: true,
			awaitPromise: true,
		});
		if (response.exceptionDetails) {
			throw new Error(
				response.exceptionDetails.exception?.description ??
					response.exceptionDetails.text ??
					"Evaluasi di halaman gagal",
			);
		}
		return response.result?.value as T;
	}

	async screenshotFullPage(): Promise<Uint8Array> {
		const metrics = await this.send<{
			contentSize?: { width?: number; height?: number };
		}>("Page.getLayoutMetrics");
		const width = Math.max(1, Math.ceil(metrics.contentSize?.width ?? 0));
		const height = Math.max(1, Math.ceil(metrics.contentSize?.height ?? 0));
		const shot = await this.send<{ data: string }>("Page.captureScreenshot", {
			format: "png",
			clip: { x: 0, y: 0, width, height, scale: 1 },
			captureBeyondViewport: true,
		});
		const binary = atob(shot.data);
		const bytes = new Uint8Array(binary.length);
		for (let index = 0; index < binary.length; index++) {
			bytes[index] = binary.charCodeAt(index);
		}
		return bytes;
	}

	async close(): Promise<void> {
		if (this.closed) return;
		this.closed = true;
		await this.connection
			.send("Target.disposeBrowserContext", {
				browserContextId: this.browserContextId,
			})
			.catch(() => {});
	}

	private waitEventHandle(method: string, timeoutMs: number): EventHandle {
		let cancel = () => {};
		const promise = new Promise<void>((resolve, reject) => {
			let timer: ReturnType<typeof setTimeout> | undefined;
			let off = () => {};
			const cleanup = () => {
				if (timer !== undefined) clearTimeout(timer);
				off();
			};
			off = this.on(method, () => {
				cleanup();
				resolve();
			});
			cancel = () => {
				cleanup();
				resolve();
			};
			timer = setTimeout(() => {
				cleanup();
				reject(new Error(`Timeout menunggu ${method}`));
			}, timeoutMs);
		});
		return { promise, cancel };
	}
}

const INIT_SCRIPT_SOURCE =
	'Object.defineProperty(navigator, "webdriver", { get: () => undefined });';

export async function createCdpPage(
	connection: CdpConnection,
	options: { locale: string; userAgent: string },
): Promise<CdpPage> {
	const { browserContextId } = await connection.send<{
		browserContextId: string;
	}>("Target.createBrowserContext", { disposeOnDetach: true });
	try {
		const { targetId } = await connection.send<{ targetId: string }>(
			"Target.createTarget",
			{ url: "about:blank", browserContextId },
		);
		const { sessionId } = await connection.send<{ sessionId: string }>(
			"Target.attachToTarget",
			{ targetId, flatten: true },
		);
		const page = new CdpPageSession(
			connection,
			targetId,
			sessionId,
			browserContextId,
		);
		await page.send("Page.enable");
		await page.send("Runtime.enable");
		await page.send("Emulation.setDeviceMetricsOverride", {
			mobile: false,
			width: 1280,
			height: 720,
			screenWidth: 1280,
			screenHeight: 720,
			deviceScaleFactor: 1,
			screenOrientation: { angle: 0, type: "landscapePrimary" },
		});
		await page.send("Emulation.setLocaleOverride", {
			locale: options.locale,
		});
		await page.send("Emulation.setUserAgentOverride", {
			userAgent: options.userAgent,
			acceptLanguage: options.locale,
		});
		await page.send("Page.addScriptToEvaluateOnNewDocument", {
			source: INIT_SCRIPT_SOURCE,
		});
		return page;
	} catch (error) {
		await connection
			.send("Target.disposeBrowserContext", { browserContextId })
			.catch(() => {});
		throw error;
	}
}
