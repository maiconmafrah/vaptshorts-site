#!/usr/bin/env node
// vinext's `output: "export"` build fails when `basePath` is set in
// next.config.ts (the RSC prerender step 404s). We build without basePath
// and rewrite the root-absolute asset paths in the exported HTML afterward,
// so the site works when served from a GitHub Pages project subpath.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const basePath = process.env.GH_PAGES_BASE_PATH;
if (!basePath) {
  console.log("GH_PAGES_BASE_PATH not set, skipping base path rewrite.");
  process.exit(0);
}

const clientDir = "dist/client";
const htmlFiles = readdirSync(clientDir).filter((file) => file.endsWith(".html"));

for (const file of htmlFiles) {
  const filePath = join(clientDir, file);
  const original = readFileSync(filePath, "utf8");
  const rewritten = original
    .replaceAll("/_next/", `${basePath}/_next/`)
    .replaceAll("/favicon.svg", `${basePath}/favicon.svg`);
  writeFileSync(filePath, rewritten);
}

console.log(`Rewrote ${htmlFiles.length} HTML file(s) with base path "${basePath}".`);
