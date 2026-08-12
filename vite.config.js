import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// vite.config.js
export default defineConfig({
  plugins: [react(), visualizer({ open: true })],
  server: {
    host: true, // Listens on all addresses including LAN and Docker network
    port: 5173, // Ensure this matches your desired port
    watch: {
      usePolling: true, // Needed for reliable hot reload inside containers
    },
  },
  build: {
    cssCodeSplit: true,
    minify: true,
    rollupOptions: {
      output: {
        chunkFileNames: "assets/[name].js",
        entryFileNames: "assets/[name].js",
        assetFileNames: "assets/[name].[ext]",
        manualChunks(id) {
          if (id.includes("node_modules")) return "react-vendor";
          {
            if (
              id.includes("react") ||
              id.includes("react-dom") ||
              id.includes("react-router-dom")
            )
              return "react-vendor";
          }
          if (id.includes("MultiSelectDropDown")) return "MultiSelectDropDown";
          if (id.includes("SearchQuery")) return "SearchQuery";
          if (id.includes("CustomButton")) return "CustomButton";
          if (id.includes("Data")) return "Data";
          if (id.includes("PositionSelection")) return "PositionSelection";
          if (id.includes("PositionSetup")) return "PositionSetup";
          if (id.includes("UserCreation")) return "UserCreation";
        },
      },
    },
  },
});
