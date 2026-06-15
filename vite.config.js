import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// vite.config.js
export default defineConfig({
  plugins: [react(), visualizer({ open: true })],
  build: {
    minify: false,
    rollupOptions: {
      output: {
        chunkFileNames: "assets/[name].js",
        entryFileNames: "assets/[name].js",
        assetFileNames: "assets/[name].[ext]",
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("react") ||
              id.includes("react-dom") ||
              id.includes("react-router-dom")
            )
              return "react-vendor";
          }
          if (id.includes("component")) return "PositionSelection";
          if (id.includes("Hope")) return "StartUpPage";
        },
      },
    },
  },
});
