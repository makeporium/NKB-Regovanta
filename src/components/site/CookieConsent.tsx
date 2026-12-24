import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { hasSeenNotice, loadAnalytics, markNoticeSeen } from "@/lib/consent";

interface CookieNoticeProps {
  ga4Id: string;
  gtmId: string;
}

/**
 * Analytics always loads for every visitor. The banner is an information notice only
 * (no reject / customise option), shown until the visitor dismisses it.
 */
export function CookieConsent({ ga4Id, gtmId }: CookieNoticeProps) {
  const [showNotice, setShowNotice] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadAnalytics(ga4Id, gtmId);
    setShowNotice(!hasSeenNotice());
  }, [ga4Id, gtmId]);

  useEffect(() => {
    const root = document.documentElement;
    if (!showNotice) {
      root.style.setProperty("--cookie-banner-height", "0px");
      return;
    }

    const syncHeight = () => {
      const h = bannerRef.current?.offsetHeight ?? 0;
      root.style.setProperty("--cookie-banner-height", `${h}px`);
    };

    syncHeight();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncHeight) : null;
    if (observer && bannerRef.current) observer.observe(bannerRef.current);
    window.addEventListener("resize", syncHeight);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", syncHeight);
      root.style.setProperty("--cookie-banner-height", "0px");
    };
  }, [showNotice]);

  if (!showNotice) return null;

  return (
    <div
      ref={bannerRef}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-white p-4 shadow-[0_-4px_24px_rgba(0,0,0,0.12)] sm:p-5"
      role="region"
      aria-label="Cookie notice"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            This website uses cookies and similar technologies, including analytics, to run the site and understand how
            it is used. By continuing to use it you agree to this. See our{" "}
            <Link to="/cookie-policy" className="font-semibold text-accent hover:underline">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link to="/privacy-policy" className="font-semibold text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            markNoticeSeen();
            setShowNotice(false);
          }}
          className="shrink-0 rounded-sm bg-navy px-6 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy-deep"
        >
          OK, got it
        </button>
      </div>
    </div>
  );
}
