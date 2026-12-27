import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, Search, Star } from "lucide-react";

import { AIInput } from "@/components/jobs-input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
	component: Home,
});

function Home() {
	const navigate = useNavigate();

	function handleSubmit(value: string) {
		const q = value.trim();
		navigate({ to: "/search", search: q ? { q } : {} });
	}

	return (
		<main className="flex h-full flex-col items-center justify-center gap-6 overflow-hidden px-4">
			<h1 className="text-5xl font-bold tracking-tight">JobSearch</h1>
			<div className="flex w-full max-w-xl flex-col">
				<AIInput onSubmit={handleSubmit} placeholder="Cari lowongan kerja..." />
				<div className="flex items-center justify-center gap-2">
					<Button
						variant="outline"
						size="sm"
						nativeButton={false}
						render={<Link to="/search" />}
					>
						<Search className="size-4" />
						Explore
					</Button>
					<Button
						variant="outline"
						size="sm"
						nativeButton={false}
						render={<Link to="/search" search={{ q: undefined }} />}
					>
						<Star className="size-4" />
						Fresh
					</Button>
					<Button
						variant="outline"
						size="sm"
						nativeButton={false}
						render={<Link to="/login" />}
					>
						<Bookmark className="size-4" />
						Bookmark
					</Button>
				</div>
			</div>
		</main>
	);
}
