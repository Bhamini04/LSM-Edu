import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  base: "LSM-Edu", // 👈 REQUIRED FOR GITHUB PAGES
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
