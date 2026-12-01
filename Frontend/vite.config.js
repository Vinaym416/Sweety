import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

function stripGeneratedTypeFooter() {
	return {
		name: "strip-generated-route-tree-types",
		enforce: "pre",
		transform(code, id) {
			if (!id.replaceAll("\\", "/").split("?")[0].endsWith("/src/routeTree.gen.js")) {
				return null;
			}

			const footerStart = code.indexOf("\nimport type { getRouter }");
			return footerStart === -1 ? null : `${code.slice(0, footerStart)}\n`;
		},
	};
}

export default defineConfig({
	plugins: [
		stripGeneratedTypeFooter(),
		tailwindcss(),
		tanstackStart({ router: { disableTypes: true, routeTreeFileFooter: [] } }),
		react(),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	optimizeDeps: {
		noDiscovery: true,
		include: ["recharts", "lodash/get"],
	},
});
