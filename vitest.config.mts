import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "workers/**/*.test.js"],
    coverage: {
      include: ["src/**/*.{ts,tsx}", "workers/*/src/**/*.js"],
      exclude: ["src/components/three/**", "**/*.test.*"],
    },
  },
});
