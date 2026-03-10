import { defineConfig } from "vite";

// NOTE: this does not have https:// in front of it
const FRONTEND_URL = "frontend-placeholder.trycloudflare.com";

// https://vitejs.dev/config/
export default defineConfig({
  envDir: "../",
  server: {
    // Make sure that the URL of the frontend server is
    // In practice, this should be stored in a .env file
    allowedHosts: [FRONTEND_URL],
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
        secure: false,
        ws: true,
      },
    },
    hmr: {
      clientPort: 443,
    },
  },
});
