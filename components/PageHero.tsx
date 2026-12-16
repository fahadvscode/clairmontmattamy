import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";

type Crumb = { name: string; path?: string };

type PageHeroProps = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lede: ReactNode;
  children?: ReactNode;
};

// Shared masthead for every support page: breadcrumb, one H1, one answer-first paragraph.
export default function PageHero({ crumbs, eyebrow, title, lede, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 88% 0%, rgba(29,43,100,0.10), transparent 62%), radial-gradient(50% 45% at 0% 100%, rgba(169,80,44,0.06), transparent 70%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:pb-16 lg:pt-10">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? (
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent sm:text-[13px]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className={`type-h1-page mt-2 max-w-3xl text-ink ${eyebrow ? "" : "mt-0"}`}>{title}</h1>
        <div className="mt-4 max-w-2xl space-y-3 text-[17px] leading-relaxed text-muted sm:text-[18px]">
          {lede}
        </div>
        {children}
      </div>
    </section>
  );
}
