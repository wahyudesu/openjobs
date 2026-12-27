import { createFileRoute, Outlet } from "@tanstack/react-router";

import Header from "@/components/header";

export const Route = createFileRoute("/_app")({
	component: AppLayout,
});

function AppLayout() {
	return (
		<div className="grid h-svh grid-rows-[auto_minmax(0,1fr)] overflow-hidden">
			<Header />
			<Outlet />
		</div>
	);
}
