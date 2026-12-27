import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Globe } from "lucide-react";

import { SOURCE_SITES } from "@/lib/jobs";

export const Route = createFileRoute("/_app/directory")({
	head: () => ({
		meta: [
			{ title: "Directory Sumber Lowongan" },
			{
				name: "description",
				content:
					"Daftar website yang digunakan sebagai sumber lowongan kerja di OpenJobs.",
			},
		],
	}),
	component: DirectoryPage,
});

function DirectoryPage() {
	return (
		<div className="mx-auto flex w-full max-w-3xl flex-col gap-6 overflow-y-auto p-6">
			<header>
				<h1 className="text-2xl font-semibold tracking-tight">
					Directory Sumber Lowongan
				</h1>
				<p className="text-muted-foreground mt-1 text-sm">
					Daftar website yang digunakan sebagai sumber data lowongan kerja di
					OpenJobs.
				</p>
			</header>
			<ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{SOURCE_SITES.map((site) => (
					<li key={site.name}>
						<a
							href={site.url}
							target="_blank"
							rel="noopener noreferrer"
							className="border-border hover:bg-muted flex items-center gap-3 rounded-lg border p-4 text-sm transition-colors"
						>
							<Globe className="text-muted-foreground size-5 shrink-0" />
							<span className="text-foreground flex-1 font-medium">
								{site.name}
							</span>
							<ExternalLink className="text-muted-foreground size-4 shrink-0" />
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
