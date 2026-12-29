import { defineConfig } from "vite";

const isEmbed = process.env.BUILD_MODE === "embed";

export default defineConfig({
  base: "./",
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: false,
  },
  build: isEmbed
    ? {
        outDir: "dist-embed",
        emptyOutDir: true,
        rollupOptions: {
          input: "src/main.js",
          output: {
            entryFileNames: "cabin.bundle.js",
            assetFileNames: (assetInfo) => {
              if (assetInfo.name && assetInfo.name.endsWith(".css")) {
                return "cabin.css";
              }
              return "assets/[name]-[hash][extname]";
            },
          },
        },
      }
    : {
        outDir: "dist",
        emptyOutDir: true,
      },
});
