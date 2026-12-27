import { createFileRoute } from "@tanstack/react-router";

import JobExplorer from "@/components/job-explorer";
import { searchJobs } from "@/lib/jobs";

export const Route = createFileRoute("/_app/search")({
	validateSearch: (search: Record<string, unknown>): { q?: string } => ({
		q: typeof search.q === "string" && search.q ? search.q : undefined,
	}),
	component: SearchPage,
});

function SearchPage() {
	const { q = "" } = Route.useSearch();
	const query = q.trim();
	const jobs = searchJobs(query);

	return <JobExplorer query={query} jobs={jobs} />;
}
