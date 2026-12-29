import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import vercel from "./vercel.json" with { type: "json" };

const siteHeaders = vercel.headers.find(({ source }) => source === "/(.*)")!.headers;

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  plugins: [react(), tailwindcss()],
  // the production headers, so the tests also cover the content security policy
  preview: { headers: Object.fromEntries(siteHeaders.map(({ key, value }) => [key, value])) },
  build: {
    target: "esnext",
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        manualChunks: (id) => {
          if (!id.includes("node_modules")) return;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react";
          if (id.includes("i18next")) return "i18n";
          if (id.includes("lucide-react")) return "icons";
          return "vendor";
        },
      },
    },
  },
});
