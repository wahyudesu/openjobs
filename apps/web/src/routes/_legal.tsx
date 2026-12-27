import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_legal")({
	component: LegalLayout,
});

function LegalLayout() {
	return (
		<div className="bg-background min-h-svh">
			<div className="mx-auto max-w-2xl px-6 py-12">
				<Link
					to="/"
					className="text-muted-foreground hover:text-foreground mb-10 inline-flex items-center gap-1.5 text-sm transition-colors"
				>
					<ArrowLeft className="size-3.5" />
					Kembali ke beranda
				</Link>
				<Outlet />
			</div>
		</div>
	);
}
