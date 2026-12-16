import type { FaqItem } from "@/lib/faq";

type FaqListProps = { items: FaqItem[]; idPrefix: string; headingLevel?: "h2" | "h3" };

export default function FaqList({ items, idPrefix, headingLevel = "h3" }: FaqListProps) {
  const Heading = headingLevel;
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {items.map((item, index) => (
        <details key={item.q} id={`${idPrefix}-${index + 1}`} className="group">
          <summary className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6">
            <Heading className="font-sans text-[17px] font-semibold leading-snug tracking-normal text-ink sm:text-[18px]">
              {item.q}
            </Heading>
            <span
              className="chev mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-brand"
              aria-hidden="true"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="px-5 pb-5 text-[16px] leading-relaxed text-muted sm:px-6">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
