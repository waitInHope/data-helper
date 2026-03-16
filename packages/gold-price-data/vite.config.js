import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    cors: true,
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      output: {
        format: "umd",
        name: "gold-price-data",
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
