import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({ rollupTypes: false, tsconfigPath: "./tsconfig.json" }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        "primitives/index": resolve(__dirname, "src/primitives/index.ts"),
        "landing/index": resolve(__dirname, "src/landing/index.ts"),
        "app/index": resolve(__dirname, "src/app/index.ts"),
        "themes/index": resolve(__dirname, "src/themes/index.ts"),
        "tokens/index": resolve(__dirname, "src/tokens/index.ts"),
      },
      formats: ["es"],
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "tailwindcss",
        "framer-motion",
        "lucide-react",
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
      },
    },
    outDir: "dist",
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
});
