import { readFile, rm, writeFile } from "node:fs/promises";
import { build } from "vite";

// puts the opening screen into dist/index.html, so it shows before any javascript arrives
const outDir = "dist-ssr";
await build({
  logLevel: "warn",
  build: { ssr: "src/prerender.tsx", outDir, emptyOutDir: true, copyPublicDir: false },
});
const { render } = await import(`../${outDir}/prerender.js`);

let html = await readFile("dist/index.html", "utf8");
for (const lang of ["en", "id"]) {
  const [open, close] = [`<div data-app="${lang}">`, "</div>"];
  if (!html.includes(open + close)) throw new Error(`no empty ${open} in dist/index.html`);
  html = html.replace(open + close, () => open + render(lang) + close);
}
await writeFile("dist/index.html", html);
await rm(outDir, { recursive: true });
