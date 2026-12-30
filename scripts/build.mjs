#!/usr/bin/env node
// Assemble the GitHub Pages publish tree. Hosting still publishes main from /.
// This copies that same root tree into dist/ for preview and CI checks.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const required = ["index.html", "map-gallery.html", "CNAME"];
const skip = new Set([".git", "node_modules", "dist"]);

for (const file of required) {
  if (!existsSync(join(root, file))) {
    console.error(`Build failed: missing required file ${file}`);
    process.exit(1);
  }
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const name of readdirSync(root)) {
  if (skip.has(name)) {
    continue;
  }
  const from = join(root, name);
  const to = join(dist, name);
  cpSync(from, to, { recursive: true });
}

for (const file of required) {
  if (!existsSync(join(dist, file)) || !statSync(join(dist, file)).isFile()) {
    console.error(`Build failed: ${file} was not copied into dist/`);
    process.exit(1);
  }
}

console.log("Build complete: static site copied to dist/ (GitHub Pages still publishes main from /)");
