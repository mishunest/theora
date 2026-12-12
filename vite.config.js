import preact from "@preact/preset-vite";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    preact(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["logo.svg"],
      manifest: {
        name: "Theora",
        short_name: "Theora",
        description:
          "A lightweight, fast, and privacy-focused notes application. Your notes stay yours.",
        theme_color: "#4F46E5",
        background_color: "#ffffff",
        display: "standalone",
        icons: [
          {
            src: "pwa-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
});
