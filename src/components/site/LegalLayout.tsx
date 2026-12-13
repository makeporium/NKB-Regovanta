import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

/**
 * Set to false once the legal team has reviewed and approved the legal pages.
 * While true, every legal page shows a visible "draft" banner.
 */
export const LEGAL_DRAFT = false;

// Update when the legal team approves the final text.
export const LEGAL_LAST_UPDATED = "11 December 2026";

export function LegalLayout({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-surface pt-5 pb-4 lg:pt-6 lg:pb-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{title}</h1>
          {intro && <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{intro}</p>}
          <p className="mt-3 text-xs text-muted-foreground">Last updated: {LEGAL_LAST_UPDATED}</p>
        </div>
      </section>

      <section className="bg-background py-6 lg:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {LEGAL_DRAFT && (
            <div className="mb-8 flex max-w-4xl items-start gap-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                <strong>Draft pending legal review.</strong> This page has not yet been approved by NKB Regovanta's legal
                advisers. Items in [square brackets] must be completed or confirmed before publication. Set{" "}
                <code>LEGAL_DRAFT</code> to <code>false</code> in <code>LegalLayout.tsx</code> to remove this notice.
              </p>
            </div>
          )}
          <div className="max-w-4xl space-y-8">{children}</div>
        </div>
      </section>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-navy">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 [&_a]:font-semibold [&_a]:text-accent [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_h3]:mt-4 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-navy">
        {children}
      </div>
    </section>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <mark className="rounded-sm bg-amber-100 px-1 text-amber-900">[{children}]</mark>;
}
