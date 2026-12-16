import { formatDate } from "@/lib/format";
import { BUILDER_URL, LAST_VERIFIED, SOURCES } from "@/lib/project-data";

type SourcesBlockProps = { heading?: string; id?: string };

// Every page ends with the same provenance block: what was checked, when, and where.
export default function SourcesBlock({ heading = "Sources and last check", id }: SourcesBlockProps) {
  return (
    <section id={id} aria-label={heading} className="border-t border-line bg-paper">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
          {heading}
        </h2>
        <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-muted">
          Details on this page were checked against the sources below on {formatDate(LAST_VERIFIED)}.
          Builders change prices, plans and dates without notice, so confirm anything that matters
          with {` `}
          <a
            href={BUILDER_URL}
            rel="noopener"
            target="_blank"
            className="font-medium text-brand underline underline-offset-2"
          >
            Mattamy Homes
          </a>{" "}
          before you decide.
        </p>
        <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCES.map((source) => (
            <li key={source.url} className="text-[14px] leading-snug">
              <a
                href={source.url}
                rel="noopener"
                target="_blank"
                className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
