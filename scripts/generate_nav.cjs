// Builds the sub-page lists used by the cascading Services menu in the header.
// For each section prefix (e.g. /services/india/) it lists every indexable page under it, labelled with the page's
// own <title> (minus " | NKB Regovanta"). Runs on every build, so new pages appear in the menu automatically.
const fs = require("node:fs");
const path = require("node:path");

const project = path.resolve(__dirname, "..");
const routesDir = path.join(project, "src/routes");
const manifest = JSON.parse(fs.readFileSync(path.join(project, "src/generated/sitemap-pages.json"), "utf8"));
const indexable = new Set(manifest.map((page) => page.route));

const PREFIXES = [
  "/services/india/",
  "/services/usa/",
  "/services/eu/",
  "/services/uk/",
  "/services/canada/",
  "/services/australia/",
  "/services/brazil/",
  "/services/saudi-arabia/",
  "/services/uae/",
  "/services/new-zealand/",
  "/services/mdsap/",
  "/industries/cosmetics/india/",
];

const result = Object.fromEntries(PREFIXES.map((prefix) => [prefix, []]));

for (const file of fs.readdirSync(routesDir)) {
  if (!file.endsWith(".tsx")) continue;
  const source = fs.readFileSync(path.join(routesDir, file), "utf8");
  const routeMatch = source.match(/createFileRoute\(\s*["']([^"']+)["']/);
  if (!routeMatch) continue;
  const route = routeMatch[1].replaceAll("_", "").replace(/\/$/, "");
  if (!indexable.has(route)) continue;
  const prefix = PREFIXES.find((p) => route.startsWith(p));
  if (!prefix) continue;
  const title = source.match(/\btitle:\s*"([^"]+)"/)?.[1] ?? route.split("/").pop();
  const label = title.split(/\s+[|–]\s+/)[0].trim();
  result[prefix].push({ to: route, label });
}

for (const prefix of PREFIXES) result[prefix].sort((a, b) => a.label.localeCompare(b.label));

fs.writeFileSync(path.join(project, "src/generated/nav-subpages.json"), JSON.stringify(result, null, 2) + "\n");
console.log(
  "Navigation sub-pages:",
  PREFIXES.map((p) => `${p.replace(/^\/(services|industries)\//, "").replace(/\/$/, "")}=${result[p].length}`).join(", "),
);
