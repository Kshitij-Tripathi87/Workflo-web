import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Do not publish source maps with the production marketing site.
    sourcemap: false,
  },
  server: { port: 5178, host: "0.0.0.0" },
  preview: { port: 5178, host: "0.0.0.0" },
});
