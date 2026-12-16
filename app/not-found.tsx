import Link from "next/link";
import { PROJECT_NAME } from "@/lib/project-data";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-start px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">Page not found</p>
      <h1 className="type-h1-page mt-3 text-ink">That page isn&rsquo;t here</h1>
      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">
        The page you asked for is not part of this {PROJECT_NAME} information site. The pages that
        exist are the overview, home types, floor plans, pricing, location and the FAQ.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl bg-brand px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          Back to the {PROJECT_NAME} overview
        </Link>
        <Link
          href="/faq"
          className="inline-flex h-11 items-center rounded-xl border border-line bg-surface px-5 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          Read the FAQ
        </Link>
      </div>
    </section>
  );
}
