// Records which /services/* and /industries/* pages already ship their own Service / BreadcrumbList
// JSON-LD, so the shared ServicePageExtras wrapper only adds what is missing (DEV-08, DEV-09, DEV-17).
const fs = require("node:fs");
const path = require("node:path");

const project = path.resolve(__dirname, "..");
const routesDir = path.join(project, "src/routes");
const result = {};

for (const file of fs.readdirSync(routesDir)) {
  if (!/^(services|industries|india-regulatory-services)\..*\.tsx$/.test(file)) continue;
  const source = fs.readFileSync(path.join(routesDir, file), "utf8");
  const match = source.match(/createFileRoute\(\s*["']([^"']+)["']/);
  if (!match) continue;
  const route = match[1].replaceAll("_", "").replace(/\/$/, "") || "/";
  const isLayoutOnly = /return\s*<Outlet\s*\/>/.test(source) && !/<h1[\s>]/.test(source);
  if (isLayoutOnly) continue;
  result[route] = {
    service: /@type.{0,12}Service\b/.test(source),
    breadcrumb: source.includes("BreadcrumbList"),
    form: /<form[\s>]/.test(source),
  };
}

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
fs.mkdirSync(path.join(project, "src/generated"), { recursive: true });
fs.writeFileSync(path.join(project, "src/generated/schema-coverage.json"), JSON.stringify(sorted, null, 2) + "\n");
console.log(`Schema coverage recorded for ${Object.keys(sorted).length} service/industry pages.`);

// Insight URLs that vercel.json redirects: the Insights hub must not list or link them (DEV-03, DEV-11).
const vercelConfig = JSON.parse(fs.readFileSync(path.join(project, "vercel.json"), "utf8"));
const redirectedInsights = (vercelConfig.redirects || [])
  .map((r) => r.source)
  .filter((source) => source.startsWith("/insights/"))
  .sort();
fs.writeFileSync(
  path.join(project, "src/generated/redirected-insights.json"),
  JSON.stringify(redirectedInsights, null, 2) + "\n",
);
console.log(`Recorded ${redirectedInsights.length} redirected insight URLs.`);
