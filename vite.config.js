import { defineConfig } from "vite";

// Match directory redirects on static hosts before Vite's SPA fallback.
export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
  plugins: [
    {
      name: "case-study-directories",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url, "http://localhost");
          if (!/^\/projects\/[a-z0-9-]+$/.test(url.pathname)) return next();
          res.writeHead(308, { Location: url.pathname + "/" + url.search });
          res.end();
        });
      },
    },
  ],
});
