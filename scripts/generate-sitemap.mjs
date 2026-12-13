#!/usr/bin/env node
/**
 * Regenerates sitemap.xml from the recipe list in assets/js/app.js.
 *
 * The homepage stays the single source of truth for which decks exist, so the
 * sitemap can never drift when a recipe is added or removed.
 *
 * Usage: node scripts/generate-sitemap.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://chukwumaonyeije.github.io/pgis-recipes";
const source = readFileSync(join(root, "assets/js/app.js"), "utf8");

// hrefs look like: href: "./recipes/oil-free-chickpea-tofu/",
const hrefs = [...source.matchAll(/href:\s*"\.\/recipes\/([^"/]+)\/"/g)].map(
  (m) => m[1]
);

if (hrefs.length === 0) {
  console.error("No recipe hrefs found in assets/js/app.js — aborting.");
  process.exit(1);
}

const updated = source.match(/libraryUpdated:\s*"([^"]+)"/)?.[1] ?? null;
const lastmod = updated ? `\n    <lastmod>${updated}</lastmod>` : "";

const urls = [
  `  <url>\n    <loc>${SITE}/</loc>${lastmod}\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  ...hrefs.map(
    (slug) =>
      `  <url>\n    <loc>${SITE}/recipes/${slug}/</loc>${
        lastmod ? `\n    <lastmod>${updated}</lastmod>` : ""
      }\n    <priority>0.7</priority>\n  </url>`
  ),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

writeFileSync(join(root, "sitemap.xml"), xml, "utf8");
console.log(`sitemap.xml written — ${hrefs.length} recipe decks + homepage`);
