#!/usr/bin/env node
/**
 * Read-only metadata check for the homepage. Zero dependencies.
 *
 * Verifies the things that silently rot on a static site: head tags that must
 * agree with each other, JSON-LD that must match how the app actually reads the
 * search query, icon files at the dimensions the tags claim, and a sitemap that
 * matches the recipe list in assets/js/app.js.
 *
 * Usage: node scripts/check-metadata.mjs   (exits non-zero on any failure)
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://chukwumaonyeije.github.io/pgis-recipes";
const read = (p) => readFileSync(join(root, p), "utf8");

let failed = 0;
const ok = (label, cond, detail = "") => {
  if (!cond) {
    failed++;
    console.error(`  FAIL  ${label}${detail ? `: ${detail}` : ""}`);
  }
};

const html = read("index.html");
const head = html.slice(0, html.indexOf("</head>"));
const appJs = read("assets/js/app.js");

const meta = (attr, key) =>
  head.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`))?.[1] ?? null;
const headLink = (rel) =>
  head.match(new RegExp(`<link[^>]*rel="${rel}"[^>]*>`))?.[0]?.match(/href="([^"]*)"/)?.[1] ?? null;
const local = (url) => url.replace(`${SITE}/`, "");

// --- head basics -----------------------------------------------------------
const title = head.match(/<title>(.*?)<\/title>/s)?.[1]?.trim() ?? "";
ok("title 30-65 chars with keywords", /Recipe/.test(title) && /Metabolic/.test(title) &&
  title.length >= 30 && title.length <= 65, `${title.length}: ${title}`);
const desc = meta("name", "description") ?? "";
ok("description 50-165 chars", desc.length >= 50 && desc.length <= 165, `${desc.length}`);
ok("canonical is the live root", headLink("canonical") === `${SITE}/`);
ok("robots allows indexing", /index/.test(meta("name", "robots") ?? "") &&
  !/noindex/.test(meta("name", "robots") ?? ""));
ok("theme-color set", meta("name", "theme-color") === "#064e3b");
ok("lang attribute", /<html lang="en">/.test(html));

// --- social tags agree with each other ------------------------------------
const og = {};
for (const m of head.matchAll(/<meta[^>]*property="(og:[^"]+)"[^>]*content="([^"]*)"/g))
  og[m[1]] = m[2];
for (const key of ["og:type", "og:site_name", "og:title", "og:description", "og:url",
  "og:image", "og:image:width", "og:image:height", "og:image:alt"])
  ok(`present ${key}`, Boolean(og[key]));
const tw = {};
for (const m of head.matchAll(/<meta[^>]*name="(twitter:[^"]+)"[^>]*content="([^"]*)"/g))
  tw[m[1]] = m[2];
for (const key of ["twitter:card", "twitter:title", "twitter:description",
  "twitter:image", "twitter:image:alt"])
  ok(`present ${key}`, Boolean(tw[key]));

ok("og:url == canonical", og["og:url"] === `${SITE}/`);
ok("og:title == twitter:title == <title>", og["og:title"] === title && tw["twitter:title"] === title);
ok("og:image == twitter:image", og["og:image"] === tw["twitter:image"]);
ok("social image is absolute on the live domain", (og["og:image"] ?? "").startsWith(`${SITE}/`));
ok("og image declared 1200x630", og["og:image:width"] === "1200" && og["og:image:height"] === "630");

// --- JSON-LD ---------------------------------------------------------------
const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
ok("exactly one JSON-LD block", ldBlocks.length === 1, String(ldBlocks.length));
let graph = {};
try {
  graph = Object.fromEntries(JSON.parse(ldBlocks[0][1])["@graph"].map((n) => [n["@type"], n]));
} catch (error) {
  ok("JSON-LD parses", false, error.message);
}
ok("graph has WebSite + CollectionPage", "WebSite" in graph && "CollectionPage" in graph);
const action = graph.WebSite?.potentialAction ?? {};
const template = action.target?.urlTemplate ?? "";
ok("WebSite declares a SearchAction", action["@type"] === "SearchAction");
ok("SearchAction targets the live root", template.startsWith(`${SITE}/?recipe-search=`));
ok("SearchAction declares query-input", /required name=/.test(action["query-input"] ?? ""));

// The schema must advertise the same query key the app parses, or search results
// silently break for anyone arriving from a search engine.
const queryKey = template.match(/\?([\w-]+)=\{[^}]+\}/)?.[1];
ok("SearchAction query key matches app.js", Boolean(queryKey) &&
  appJs.includes(`get("${queryKey}")`), queryKey ?? template);

ok("CollectionPage isPartOf the WebSite",
  graph.CollectionPage?.isPartOf?.["@id"]?.endsWith("#website"));
ok("CollectionPage reuses the social image",
  graph.CollectionPage?.primaryImageOfPage?.url === og["og:image"]);

// --- static metadata must not hardcode a deck total -----------------------
const slugs = [...appJs.matchAll(/href:\s*"\.\/recipes\/([^"/]+)\/"/g)].map((m) => m[1]);
ok("recipe list found in app.js", slugs.length > 40, `${slugs.length} found`);
const staticText = [title, desc, og["og:title"], og["og:description"], tw["twitter:title"],
  tw["twitter:description"], ldBlocks[0]?.[1] ?? ""].join(" ");
const stale = [slugs.length - 1, slugs.length, slugs.length + 1].map(String)
  .filter((n) => new RegExp(`\\b${n}\\b`).test(staticText));
ok("no hardcoded deck totals in metadata", stale.length === 0, stale.join(", "));

// --- icon files match what the tags promise -------------------------------
const pngSize = (file) => {
  const b = readFileSync(join(root, file));
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};
const icoSizes = (file) => {
  const b = readFileSync(join(root, file));
  return new Set(Array.from({ length: b.readUInt16LE(4) }, (_, i) => b[6 + 16 * i] || 256));
};

for (const m of head.matchAll(/<link[^>]*rel="icon"[^>]*href="([^"]+)"/g))
  ok(`icon exists: ${local(m[1])}`, existsSync(join(root, local(m[1]))));
ok("apple-touch-icon is 180x180", pngSize(local(headLink("apple-touch-icon"))).join() === "180,180");
ok("social image exists", existsSync(join(root, local(og["og:image"]))));
ok("social image is 1200x630", pngSize(local(og["og:image"])).join() === "1200,630");
ok("favicon.ico carries 16 and 32", [16, 32].every((s) => icoSizes("assets/images/favicon.ico").has(s)));
ok("manifest icon 192", pngSize("assets/images/icon-192.png").join() === "192,192");
ok("manifest icon 512", pngSize("assets/images/icon-512.png").join() === "512,512");

// --- manifest --------------------------------------------------------------
const manifestPath = local(headLink("manifest") ?? "");
ok("manifest linked from head", manifestPath.endsWith("site.webmanifest"));
const manifest = JSON.parse(read(manifestPath));
ok("manifest theme matches meta theme", manifest.theme_color === meta("name", "theme-color"));
ok("manifest start_url is relative", manifest.start_url === "./");
ok("manifest declares 192 and 512", ["192x192", "512x512"]
  .every((s) => manifest.icons.some((i) => i.sizes === s)));
for (const icon of manifest.icons)
  ok(`manifest icon exists: ${icon.src}`, existsSync(join(root, icon.src.replace("./", ""))));

// --- sitemap is a faithful projection of app.js ---------------------------
const locs = new Set([...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const expected = new Set([`${SITE}/`, ...slugs.map((s) => `${SITE}/recipes/${s}/`)]);
const missing = [...expected].filter((u) => !locs.has(u));
const extra = [...locs].filter((u) => !expected.has(u));
ok("sitemap matches app.js (no drift)", !missing.length && !extra.length,
  [missing.length && `missing ${missing.length}`, extra.length && `extra ${extra.length}`]
    .filter(Boolean).join(", "));
ok("every sitemap URL resolves to a deck", [...locs].every((u) =>
  u === `${SITE}/` || existsSync(join(root, u.replace(`${SITE}/`, ""), "index.html"))));

// --- robots ---------------------------------------------------------------
const robots = read("robots.txt");
ok("robots points at the sitemap", robots.includes(`Sitemap: ${SITE}/sitemap.xml`));
ok("robots allows crawling", /User-agent: \*/.test(robots) && /Allow: \//.test(robots));

// --- the page still has its render targets -------------------------------
for (const id of ["recipe-grid", "featured-grid", "tag-summary", "recipe-search"])
  ok(`mount point #${id} intact`, html.includes(`id="${id}"`));
ok("local css and js are cache-versioned",
  /\.\/assets\/css\/styles\.css\?v=/.test(head) && /\.\/assets\/js\/app\.js\?v=/.test(head));

if (failed) {
  console.error(`\n${failed} metadata check(s) failed.`);
  process.exit(1);
}
console.log(`metadata OK — ${slugs.length} decks, sitemap and head tags in sync`);
