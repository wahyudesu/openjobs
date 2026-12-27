import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

interface SearchBarProps {
	defaultQuery?: string;
	autoFocus?: boolean;
	large?: boolean;
}

export default function SearchBar({
	defaultQuery = "",
	autoFocus = false,
	large = false,
}: SearchBarProps) {
	const navigate = useNavigate();
	const [query, setQuery] = useState(defaultQuery);

	function submit() {
		const q = query.trim();
		navigate({ to: "/search", search: q ? { q } : {} });
	}

	return (
		<form
			className="flex w-full"
			onSubmit={(e) => {
				e.preventDefault();
				submit();
			}}
		>
			<div
				className={cn(
					"border-input bg-background focus-within:ring-ring/50 flex w-full items-center gap-3 rounded-full border px-4 shadow-sm transition-shadow focus-within:ring-2",
					large ? "h-12" : "h-9",
				)}
			>
				<Search className="text-muted-foreground size-4 shrink-0" />
				<input
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Cari lowongan kerja..."
					// biome-ignore lint/a11y/noAutofocus: optional opt-in flag for the search page
					autoFocus={autoFocus}
					className="placeholder:text-muted-foreground h-full w-full bg-transparent text-sm outline-none"
				/>
			</div>
		</form>
	);
}
