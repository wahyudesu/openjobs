import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { varlockVitePlugin } from "@varlock/vite-integration";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type Plugin } from "vite";

// Vite dev men-transform URL /api/* (tanpa ekstensi) untuk request subresource
// (CSS/font/gambar) sehingga route server start tidak terpanggil.
function devApiBypass(): Plugin {
	return {
		name: "dev-api-bypass",
		apply: "serve",
		configureServer(server) {
			server.middlewares.use((req, _res, next) => {
				if (req.url?.startsWith("/api/")) {
					req.headers["sec-fetch-dest"] = "document";
				}
				next();
			});
		},
	};
}

export default defineConfig(({ command }) => {
	const useCloudflare =
		process.env.DEPLOY_TARGET === "cloudflare" ||
		process.env.CLOUDFLARE_VITE_FORCE_BUILD_OUTPUT === "true";
	const isDev = command === "serve";

	return {
		server: {
			port: 3001,
		},
		resolve: {
			tsconfigPaths: true,
		},
		plugins: [
			devApiBypass(),
			...(isDev ? [varlockVitePlugin({ ssrInjectMode: "auto-load" })] : []),
			...(useCloudflare
				? [cloudflare({ viteEnvironment: { name: "ssr" } })]
				: [nitro({ preset: "node-server" })]),
			tailwindcss(),
			tanstackStart(),
			viteReact(),
		],
	};
});
