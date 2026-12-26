import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  worker: { format: "es" },
  build: { rollupOptions: { input: ["index.html", "imprint.html", "privacy.html"] } },
});
