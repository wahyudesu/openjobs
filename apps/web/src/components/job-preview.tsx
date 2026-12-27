import { ExternalLink, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";

import { DotmTriangle7 } from "@/components/ui/dotm-triangle-7";
import { canIframe } from "@/lib/iframe";
import type { Job } from "@/lib/jobs";
import { cn } from "@/lib/utils";

const IFRAME_SANDBOX =
	"allow-scripts allow-same-origin allow-forms allow-popups allow-downloads";

type Mode = "checking" | "iframe" | "proxy";

interface JobPreviewProps {
	job: Job;
}

interface FrameLayer {
	key: string;
	src: string;
	loaded: boolean;
}

function proxySrcFor(url: string, retry: number): string {
	const base = `/api/proxy?url=${encodeURIComponent(url)}`;
	return retry > 0 ? `${base}&r=${retry}` : base;
}

export default function JobPreview({ job }: JobPreviewProps) {
	const [mode, setMode] = useState<Mode>("checking");
	const [failed, setFailed] = useState(false);
	const [retry, setRetry] = useState(0);
	const [current, setCurrent] = useState<FrameLayer | null>(null);
	const [incoming, setIncoming] = useState<FrameLayer | null>(null);

	// biome-ignore lint/correctness/useExhaustiveDependencies: reset state when the job URL changes
	useEffect(() => {
		setFailed(false);
		setRetry(0);

		if (job.mode === "proxy") {
			setMode("proxy");
			return;
		}

		let cancelled = false;
		setMode("checking");
		canIframe(job.url).then((allowed) => {
			if (!cancelled) setMode(allowed ? "iframe" : "proxy");
		});
		return () => {
			cancelled = true;
		};
	}, [job.url, job.mode]);

	useEffect(() => {
		let link: HTMLLinkElement | null = null;
		try {
			link = document.createElement("link");
			link.rel = "preconnect";
			link.href = new URL(job.url).origin;
			document.head.appendChild(link);
		} catch {
			// url tidak valid, lewati preconnect
		}
		return () => {
			link?.remove();
		};
	}, [job.url]);

	const src =
		mode === "checking"
			? null
			: mode === "proxy"
				? proxySrcFor(job.url, retry)
				: job.url;

	// Siapkan frame baru sambil frame lama tetap terlihat (double buffer).
	useEffect(() => {
		if (!src) return;
		if (current?.src === src) return;
		if (incoming?.src === src) return;
		setIncoming({ key: `${job.id}:${src}`, src, loaded: false });
	}, [src, current?.src, incoming?.src, job.id]);

	// Setelah frame baru selesai load, fade in lalu jadikan current.
	useEffect(() => {
		if (!incoming?.loaded) return;
		const timer = setTimeout(() => {
			setCurrent(incoming);
			setIncoming(null);
		}, 160);
		return () => clearTimeout(timer);
	}, [incoming]);

	useEffect(() => {
		if (mode !== "iframe" || !src) return;
		if (current?.src === src) return;
		const timer = setTimeout(() => {
			setMode("proxy");
		}, 5_000);
		return () => clearTimeout(timer);
	}, [mode, src, current?.src]);

	useEffect(() => {
		if (mode !== "proxy" || !src || failed) return;
		if (current?.src === src) return;
		const timer = setTimeout(() => setFailed(true), 15_000);
		return () => clearTimeout(timer);
	}, [mode, src, current?.src, failed]);

	function handleLoad(layer: FrameLayer) {
		if (layer.key === incoming?.key) {
			setIncoming({ ...layer, loaded: true });
		}
	}

	function retryLoad() {
		if (incoming) setIncoming(null);
		setRetry((r) => r + 1);
		setFailed(false);
	}

	const retryButton = (
		<button
			type="button"
			onClick={retryLoad}
			className="border-border text-foreground hover:bg-muted inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors"
		>
			<RotateCw className="size-3.5" />
			Coba lagi
		</button>
	);

	const openButton = (
		<a
			href={job.url}
			target="_blank"
			rel="noopener noreferrer"
			className="border-border text-foreground hover:bg-muted inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors"
		>
			<ExternalLink className="size-3.5" />
			Buka di tab baru
		</a>
	);

	if (failed) {
		return (
			<div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
				<p className="text-muted-foreground max-w-md text-sm">
					Gagal memuat preview situs ini. Situs mungkin menolak akses atau
					sedang tidak tersedia.
				</p>
				<div className="flex items-center gap-2">
					{retryButton}
					{openButton}
				</div>
			</div>
		);
	}

	const layers: FrameLayer[] = [];
	if (current) layers.push(current);
	if (incoming) layers.push(incoming);

	const showFullLoader = !current && !incoming?.loaded;
	const showIncomingBadge =
		Boolean(current) && Boolean(incoming && !incoming.loaded);

	return (
		<div className="relative min-h-0 flex-1 overflow-hidden bg-black/5 dark:bg-white/5">
			{layers.map((layer) => {
				const isCurrent = layer.key === current?.key;
				return (
					<iframe
						key={layer.key}
						src={layer.src}
						title={job.title}
						sandbox={IFRAME_SANDBOX}
						onLoad={() => handleLoad(layer)}
						onError={() => setMode("proxy")}
						className={cn(
							"absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-150",
							isCurrent || layer.loaded
								? "opacity-100"
								: "pointer-events-none opacity-0",
						)}
					/>
				);
			})}

			{showFullLoader && (
				<div className="bg-background absolute inset-0 flex items-center justify-center">
					<div className="text-muted-foreground flex flex-col items-center gap-3 text-sm">
						<DotmTriangle7 size={44} muted />
						Memuat website...
					</div>
				</div>
			)}

			{showIncomingBadge && (
				<div className="border-border bg-background/90 text-muted-foreground pointer-events-none absolute top-2 left-2 z-30 flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-[11px]">
					<DotmTriangle7 size={16} muted />
					Memuat preview...
				</div>
			)}
		</div>
	);
}
