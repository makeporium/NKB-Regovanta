// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Public HTML pages: let Vercel's edge cache serve the page for 5 minutes and refresh it in the background for
// up to a day (stale-while-revalidate). Browsers always revalidate (max-age=0), so edits show up quickly.
// Listed explicitly (not "/**") so the long-lived /assets/* cache header is never overridden.
const PUBLIC_PAGE_CACHE = { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } };
const publicPages = [
  "/",
  "/about",
  "/contact",
  "/faq",
  "/careers",
  "/markets",
  "/privacy-policy",
  "/terms",
  "/cookie-policy",
  "/disclaimer",
  "/accessibility",
  "/site-map",
  "/ai-news",
  "/regulatory-updates",
  "/services/**",
  "/industries/**",
  "/insights/**",
  "/insights",
  "/case-studies/**",
  "/case-studies",
  "/authors/**",
  "/services",
  "/industries",
];

// Declared separately: the helper's TypeScript type lists only a few nitro options, but Nitro itself accepts these.
const nitroConfig = {
  preset: "vercel",
  // Run the server function in Mumbai, next to the visitors (it was running in US-East, so every uncached
  // page paid an intercontinental round trip). Keep this in step with the Supabase project region.
  vercel: {
    functions: { regions: ["bom1"] },
  },
  routeRules: {
    ...Object.fromEntries(publicPages.map((route) => [route, PUBLIC_PAGE_CACHE])),
    // Never cache the admin area.
    "/admin/**": { headers: { "cache-control": "private, no-store" } },
  },
};

export default defineConfig({
  nitro: nitroConfig as never,
});
