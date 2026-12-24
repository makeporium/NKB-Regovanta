const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { inventory, renderSitemap } = require("./generate_sitemap.cjs");

test("reviewed indexing decisions reject accidental re-exclusion or premature indexing", () => {
  const { checkIndexingReview } = require('./check_indexing_review.cjs');
  const decisions = [
    { route: '/useful', file: 'useful.tsx', indexable: true, category: 'distinct', reason: 'Distinct service' },
    { route: '/stub', file: 'stub.tsx', indexable: false, category: 'placeholder', reason: 'Generic template', relatedPage: '/useful' },
  ];
  const pages = [{ route: '/useful', file: 'useful.tsx', noindex: false }, { route: '/stub', file: 'stub.tsx', noindex: true }];
  assert.deepEqual(checkIndexingReview(pages, decisions), []);
  assert.equal(checkIndexingReview(pages.map(p => ({ ...p, noindex: !p.noindex })), decisions).length, 2);
  assert.ok(checkIndexingReview(pages.slice(1), decisions).some(f => f.includes('destination does not exist')));
});

function fixture(t, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nkb-seo-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const [name, source] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), source);
  return dir;
}
const page = (route, robots = "") => `export const Route = createFileRoute(
  '${route}'
)({ head: () => ({ meta: [${robots}], links: [{ rel: 'canonical', href: 'https://www.nkbregovanta.com${route.replace(/\/$/, "")}' }] }) });`;

test("multiline route and bot-specific exclusion survive sitemap generation", (t) => {
  const dir = fixture(t, {
    "services.tsx": "function Layout() { return <Outlet /> } const Route = createFileRoute('/services')({component: Layout});",
    "services.index.tsx": page("/services/"),
    "services.private.tsx": page("/services/private", "{name: 'googlebot', content: 'noindex, follow'}"),
  });
  const rows = inventory(dir);
  assert.equal(rows.length, 2);
  const xml = renderSitemap(rows);
  assert.match(xml, /<loc>https:\/\/www.nkbregovanta.com\/services<\/loc>/);
  assert.doesNotMatch(xml, /private|lastmod|priority/);
});

test("missing and mismatched canonicals fail instead of publishing wrong URLs", (t) => {
  const missing = fixture(t, {"page.tsx": "const Route = createFileRoute('/page')({component: Page});"});
  assert.throws(() => inventory(missing), /Missing canonical/);
  const mismatch = fixture(t, {"page.tsx": page("/page").replace(".com/page", ".com/wrong")});
  assert.throws(() => inventory(mismatch), /Canonical mismatch/);
});

test("duplicate sitemap destinations are rejected", () => {
  const item = { canonical: "https://www.nkbregovanta.com/page", noindex: false };
  assert.throws(() => renderSitemap([item, item]), /Duplicate/);
});


test("news cache coalesces concurrent requests and retains data during upstream outages", async () => {
  const vm = require("node:vm");
  const ts = require("typescript");
  const feedPath = path.join(__dirname, "../src/functions/regulatoryFeed.ts");
  const source = fs.readFileSync(feedPath, "utf8").replaceAll("import.meta.env", "({})");
  const compiled = ts.transpileModule(source, {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}}).outputText;
  let requests = 0;
  let unavailable = false;
  let now = Date.now();
  class Clock extends Date { static now() { return now; } }
  const exports = {};
  vm.runInNewContext(compiled, {
    exports, Date: Clock, AbortSignal, process: {env: {}},
    console: {log() {}, warn() {}, error() {}},
    require(name) {
      if (name === "@tanstack/react-start") return {createServerFn: () => ({handler: (fn) => fn})};
      if (name === "@/lib/regulatorySchema") return {AIItemSchema: {safeParse: () => ({success: false})}};
      return require(name);
    },
    async fetch() {
      requests++;
      if (unavailable) throw new Error("upstream unavailable");
      return {ok: true, text: async () => '<rss><channel><item><title>Medical device regulatory guidance</title><link>https://example.test/notice</link><pubDate>Mon, 07 Sep 2026 00:00:00 GMT</pubDate></item></channel></rss>'};
    },
  });
  const [a, b] = await Promise.all([exports.fetchRegulatoryFeed(), exports.fetchRegulatoryFeed()]);
  assert.equal(requests, 4);
  assert.ok(a.length > 0);
  assert.equal(a, b);
  assert.equal(await exports.fetchRegulatoryFeed(), a);
  assert.equal(requests, 4);
  now += 16 * 60_000;
  unavailable = true;
  assert.equal(await exports.fetchRegulatoryFeed(), a);
  assert.equal(requests, 8);
  assert.equal(await exports.fetchRegulatoryFeed(), a);
  assert.equal(requests, 8);
});

test("article verification tolerates Git line endings but detects content changes", () => {
  const { articleHash } = require('./check_articles.cjs');
  const lf = '{\n  "intro": "Original reviewed content"\n}\n';
  assert.equal(articleHash(Buffer.from(lf)), articleHash(Buffer.from(lf.replace(/\n/g, '\r\n'))));
  assert.notEqual(articleHash(Buffer.from(lf)), articleHash(Buffer.from(lf.replace('reviewed', 'changed'))));
});

test("all reviewed article hashes match both Windows and Linux checkouts", () => {
  const { articleHash } = require('./check_articles.cjs');
  const replacements = require('../src/content/article-replacements.json');
  for (const row of replacements) {
    const content = fs.readFileSync(path.join(__dirname, '../src/content/articles', row.slug + '.json'), 'utf8').replace(/\r\n/g, '\n');
    assert.equal(articleHash(Buffer.from(content)), row.contentSha256, row.slug + ' LF');
    assert.equal(articleHash(Buffer.from(content.replace(/\n/g, '\r\n'))), row.contentSha256, row.slug + ' CRLF');
  }
});

test("articleFormatter preserves tables, nested lists, and blockquotes without @@MASK leaks", () => {
  const vm = require("node:vm");
  const ts = require("typescript");
  const formatterPath = path.join(__dirname, "../src/lib/articleFormatter.ts");
  const source = fs.readFileSync(formatterPath, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  vm.runInNewContext(compiled, { exports: mod.exports, module: mod, require });

  const sample = [
    "<h2>Introduction</h2>",
    "<p><strong>Key Expectations</strong></p>",
    "<table><thead><tr><th>Section</th><th>Requirement</th></tr></thead><tbody><tr><td>CEP</td><td>Measurable endpoints</td></tr></tbody></table>",
    "<ul><li>Primary check<ul><li>Nested sub-item</li></ul></li><li>Secondary check</li></ul>",
    "<blockquote><p>Keep unfavourable data documented alongside favourable data.</p></blockquote>",
    "<table><thead><tr><th>Form</th><th>Scope</th></tr></thead><tbody><tr><td>MD-14</td><td>Import application</td></tr></tbody></table>",
  ].join("\n");

  const formatted = mod.exports.autoFormatArticleHtml(sample);
  assert.doesNotMatch(formatted.cleaned, /@@MASK/i);
  assert.match(formatted.cleaned, /<h3>Key Expectations<\/h3>/);
  assert.match(formatted.cleaned, /<td>Measurable endpoints<\/td>/);
  assert.match(formatted.cleaned, /<td>Import application<\/td>/);
  assert.match(formatted.cleaned, /<li>Nested sub-item<\/li>/);
  assert.match(formatted.cleaned, /Keep unfavourable data documented/);

  const cleaned = mod.exports.cleanArticleHtml(sample);
  assert.doesNotMatch(cleaned, /@@MASK/i);
  assert.match(cleaned, /<table[\s\S]*MD-14[\s\S]*<\/table>/);

  const sanitized = mod.exports.sanitizeArticleContent(sample);
  assert.doesNotMatch(sanitized, /@@MASK/i);
  assert.match(sanitized, /<table[\s\S]*MD-14[\s\S]*<\/table>/);
  assert.match(sanitized, /<li>Nested sub-item<\/li>/);
});
