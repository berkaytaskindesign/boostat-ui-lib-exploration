import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import fs from "fs";

function spaFallback(entries: Record<string, string>): Plugin {
  return {
    name: "spa-fallback",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        for (const [prefix, htmlFile] of Object.entries(entries)) {
          const normalizedPrefix = prefix.endsWith("/")
            ? prefix.slice(0, -1)
            : prefix;
          if (
            (url === normalizedPrefix ||
              url === `${normalizedPrefix}/` ||
              url.startsWith(`${normalizedPrefix}/`)) &&
            !url.includes(".")
          ) {
            const html = fs.readFileSync(htmlFile, "utf-8");
            const transformed = await server.transformIndexHtml(url, html);
            res.setHeader("Content-Type", "text/html");
            res.end(transformed);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    spaFallback({
      "/untitled": resolve(__dirname, "untitled/index.html"),
      "/hero": resolve(__dirname, "hero/index.html"),
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      "@shared": resolve(__dirname, "src/shared"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        untitled: resolve(__dirname, "untitled/index.html"),
        hero: resolve(__dirname, "hero/index.html"),
      },
    },
  },
});
