/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "/src" is root-relative for Vite, so no node path helpers are needed.
  resolve: { alias: { "@": "/src" } },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    // the parity test reads tokens.css as ?raw; without this Vitest blanks it.
    css: { include: [/tokens\.css/] },
  },
});
