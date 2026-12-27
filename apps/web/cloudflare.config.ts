import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "openjobs",
		compatibilityDate: "2026-12-25",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@tanstack/react-start/server-entry",
		observability: { enabled: true },
	},
});
