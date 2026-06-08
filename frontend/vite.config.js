import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["api.team24u.xyz"],
  },
  preview: {
    allowedHosts: ["api.team24u.xyz"],
  },
});
