import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const TRACK_SERVICE = "https://now-playing.campelo-dev.workers.dev";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  server: {
    // The service only allows the production origin, so call it server-side.
    proxy: {
      "/api/track-details": {
        target: TRACK_SERVICE,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
