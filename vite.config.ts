import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Gesti-n-De-Activos-1/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
