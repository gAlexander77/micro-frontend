import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  base: "/vueapp/",
  server: {
    port: 3004,
    strictPort: true,
  },
});
