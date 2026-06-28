import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5173,
    cors: true, // lets Webflow's staging site load from localhost
  },
  build: {
    lib: {
      entry: "src/main.js",
      name: "FlowerNote",
      formats: ["iife"], // single bundled file, no module imports at runtime
      fileName: () => "main.js",
    },
    outDir: "dist",
    sourcemap: true,
    emptyOutDir: true,
  },
});
