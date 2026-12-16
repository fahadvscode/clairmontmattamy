import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { bathsLabel, bedsLabel, formatNumber, formatPrice } from "@/lib/format";
import type { Plan } from "@/lib/project-data";

type PlanCardProps = { plan: Plan; showAsk?: boolean };

export default function PlanCard({ plan, showAsk = true }: PlanCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent">
        {bedsLabel(plan.beds)} / {bathsLabel(plan.fullBaths, plan.halfBaths)}
      </p>
      <h3 className="type-h3 mt-2 text-ink">{plan.name}</h3>
      <p className="mt-1.5 text-[15px] leading-snug text-muted">
        {formatNumber(plan.sqft)} sq ft / {plan.garage} / three storeys
      </p>

      <div className="mt-5">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">From</p>
        <p className="font-display text-[2rem] font-bold leading-tight tracking-tight text-ink">
          {formatPrice(plan.priceFrom)}
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={`/floor-plans#${plan.slug}`}
          className="text-[15px] font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
        >
          {plan.name} details
        </Link>
        {showAsk ? (
          <TrackedLink
            href="#register"
            ctaLocation={`plan_card_${plan.slug}`}
            className="text-[15px] font-semibold text-accent underline underline-offset-4 hover:text-ink"
          >
            Ask about {plan.name}
          </TrackedLink>
        ) : null}
      </div>
    </article>
  );
}
