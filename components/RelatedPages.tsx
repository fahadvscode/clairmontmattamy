import Link from "next/link";

type RelatedItem = { href: string; label: string; blurb: string };

// End-of-page link block used on every support page to keep the crawl depth at two clicks.
export default function RelatedPages({ items }: { items: RelatedItem[] }) {
  return (
    <section aria-labelledby="related-title" className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
        <h2 id="related-title" className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
          Related pages
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full flex-col rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brand"
              >
                <span className="font-display text-[1.2rem] font-bold leading-snug tracking-tight text-ink">
                  {item.label}
                </span>
                <span className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
