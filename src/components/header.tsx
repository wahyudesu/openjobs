import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ModeToggle } from "./mode-toggle";

export default function Header() {
	return (
		<div className="flex items-center justify-between p-4">
			<Link to="/" className="text-lg font-semibold tracking-tight">
				openjobs
			</Link>
			<div className="flex items-center gap-2">
				<Button
					variant="ghost"
					nativeButton={false}
					render={<Link to="/directory" />}
				>
					Directory
				</Button>
				<ModeToggle />
				<Button
					variant="default"
					nativeButton={false}
					render={<Link to="/login" />}
				>
					Login
				</Button>
			</div>
		</div>
	);
}
