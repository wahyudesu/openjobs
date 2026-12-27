import { Link } from "@tanstack/react-router";

import { Badge } from "@/components/ui/badge";

export default function FloatingLinks() {
	return (
		<div className="fixed bottom-4 left-4 z-50 flex items-center gap-2">
			<Link
				to="/terms"
				className="border-border bg-background/80 text-muted-foreground hover:bg-accent hover:text-accent-foreground inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors"
			>
				Terms of Service
			</Link>
			<Link
				to="/privacy"
				className="border-border bg-background/80 text-muted-foreground hover:bg-accent hover:text-accent-foreground inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors"
			>
				Privacy Policy
			</Link>
			<button
				type="button"
				disabled
				className="border-border bg-background/80 text-muted-foreground inline-flex cursor-not-allowed items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium opacity-60 backdrop-blur-sm"
			>
				MCP
				<Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
					Soon
				</Badge>
			</button>
		</div>
	);
}
