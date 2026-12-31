import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// Required static runtime assets
const entries = ["index.html", "css", "js/app.js"];

for (const entry of entries) {
  const src = path.join(rootDir, entry);
  const dest = path.join(distDir, entry);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required build asset: ${entry}`);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
}

// Optional static root files if present
const optionalEntries = ["404.html", "robots.txt", "sitemap.xml", "assets"];
for (const entry of optionalEntries) {
  const src = path.join(rootDir, entry);
  if (fs.existsSync(src)) {
    fs.cpSync(src, path.join(distDir, entry), { recursive: true });
  }
}

console.log("Staged static site into dist/");
