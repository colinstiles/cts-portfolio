#!/usr/bin/env node
// Check internal href/src targets and same-page hash links in the portfolio HTML.

import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, normalize, resolve } from "node:path";

const root = process.cwd();
const pages = ["index.html", "map-gallery.html"];
const attrRe = /\b(?:href|src)=["']([^"']+)["']/gi;
const idRe = /\bid=["']([^"']+)["']/gi;

function idsFor(file) {
  const html = readFileSync(file, "utf8");
  return new Set([...html.matchAll(idRe)].map((match) => match[1]));
}

function isExternal(url) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url);
}

const errors = [];

for (const page of pages) {
  const pagePath = join(root, page);
  if (!existsSync(pagePath)) {
    errors.push(`${page}: file is missing`);
    continue;
  }

  const html = readFileSync(pagePath, "utf8");
  const pageIds = idsFor(pagePath);

  for (const match of html.matchAll(attrRe)) {
    const raw = match[1].trim();
    if (!raw || raw === "#" || isExternal(raw)) {
      continue;
    }

    const [pathPart, hashPart] = raw.split("#");
    const cleanPath = pathPart.split("?")[0];

    if (!cleanPath) {
      if (hashPart && !pageIds.has(decodeURIComponent(hashPart))) {
        errors.push(`${page}: missing hash target #${hashPart}`);
      }
      continue;
    }

    const target = resolve(dirname(pagePath), cleanPath);
    const relative = normalize(target);
    if (!relative.startsWith(root)) {
      errors.push(`${page}: internal link escapes the site root: ${raw}`);
      continue;
    }

    if (!existsSync(target)) {
      errors.push(`${page}: missing internal target ${raw}`);
      continue;
    }

    const stats = statSync(target);
    let htmlTarget = target;
    if (stats.isDirectory()) {
      htmlTarget = join(target, "index.html");
      if (!existsSync(htmlTarget)) {
        errors.push(`${page}: directory link has no index.html: ${raw}`);
        continue;
      }
    }

    if (hashPart && htmlTarget.endsWith(".html")) {
      const targetIds = idsFor(htmlTarget);
      if (!targetIds.has(decodeURIComponent(hashPart))) {
        errors.push(`${page}: missing hash target ${raw}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Internal link check failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Internal link check passed for ${pages.join(", ")}`);
