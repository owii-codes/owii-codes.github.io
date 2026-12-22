import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// owii-codes.github.io is a GitHub Pages *user* site, so it is served from the domain root.
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { port: 4000, strictPort: true },
  preview: { port: 4000, strictPort: true },
  define: {
    // Build date shown in the footer; set once at build time, not on every page view.
    __BUILD_DATE__: JSON.stringify(
      new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" })
    ),
  },
});
