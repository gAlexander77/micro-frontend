import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/nav.ts",
      formats: ["es"],
      fileName: () => "nav.js",
    },
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 3006,
    strictPort: true,
    cors: true,
  },
});
