import { useEffect } from "react";

/**
 * Lightweight, zero-jank global scroll-reveal enhancer for all public pages.
 * - Never hides SSR HTML (runs client-side only after mount).
 * - Skips the first (hero) section and any section already using CosmeticReveal.
 * - Respects prefers-reduced-motion: reduce.
 */
export function GlobalSectionMotion({ pathname }: { pathname: string }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname.startsWith("/admin")) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const main = document.querySelector("main");
    if (!main) return;

    const sections = Array.from(main.querySelectorAll("section")).filter(
      (sec, idx) => idx > 0 && !sec.querySelector("[data-reveal-direction]"),
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.remove("reveal-hidden");
            el.classList.add("reveal-visible");
            el.dataset["globalReveal"] = "visible";
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" },
    );

    const vh = window.innerHeight || 800;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top < vh * 0.94 && rect.bottom > 0) {
        // Already on screen: leave visible so there's zero flash
        continue;
      }
      if (sec.dataset["globalReveal"] === "visible") continue;
      sec.classList.add("reveal-hidden");
      sec.dataset["globalReveal"] = "hidden";
      observer.observe(sec);
    }

    return () => {
      observer.disconnect();
      for (const sec of sections) {
        if (sec.classList.contains("reveal-hidden")) {
          sec.classList.remove("reveal-hidden");
        }
      }
    };
  }, [pathname]);

  return null;
}
