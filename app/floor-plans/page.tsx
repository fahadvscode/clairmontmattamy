import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import FormSection from "@/components/FormSection";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import RelatedPages from "@/components/RelatedPages";
import Section from "@/components/Section";
import SourcesBlock from "@/components/SourcesBlock";
import { FAQS } from "@/lib/faq";
import { bathsLabel, bedsLabel, formatDate, formatNumber, formatPrice } from "@/lib/format";
import {
  BUILDER,
  CITY,
  ELEVATIONS,
  HOME_TYPE_LABEL,
  LAST_VERIFIED,
  PLANS,
  PRICE_FROM,
  PRICE_HIGH,
  SQFT_MAX,
  SQFT_MIN,
  STOREYS,
} from "@/lib/project-data";
import { breadcrumbNode, faqNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Clairmont Floor Plans in Guelph";
const DESCRIPTION =
  "Compare Clairmont's three floor plans: Bromley, Greenside End and Mirabelle, with bedrooms, bathrooms, size, garage and starting prices in Guelph.";
const PATH = "/floor-plans";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const PLAN_QUESTIONS = [
  "What are the floor plans at Clairmont?",
  "How big are the homes at Clairmont?",
  "Is parking included at Clairmont?",
];

const PLAN_FAQS = PLAN_QUESTIONS.map((q) => {
  const item = FAQS.find((f) => f.q === q);
  if (!item) throw new Error(`Missing FAQ: ${q}`);
  return item;
});

export default function FloorPlansPage() {
  const smallest = PLANS.reduce((a, b) => (a.sqft <= b.sqft ? a : b));
  const largest = PLANS.reduce((a, b) => (a.sqft >= b.sqft ? a : b));

  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "Floor Plans"),
          faqNode(PATH, PLAN_FAQS),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Floor Plans" }]}
        eyebrow="Floor plans"
        title="Clairmont Floor Plans"
        lede={
          <p>
            {BUILDER} publishes three Clairmont floor plans, from the {smallest.name} at{" "}
            {formatNumber(smallest.sqft)} square feet to the {largest.name} at{" "}
            {formatNumber(largest.sqft)} square feet. All three are {STOREYS}-storey rear lane
            townhomes with a one-car garage, priced from {formatPrice(PRICE_FROM)} to{" "}
            {formatPrice(PRICE_HIGH)}.
          </p>
        }
      >
        <nav aria-label="Jump to a floor plan" className="mt-6 flex flex-wrap gap-2">
          {PLANS.map((plan) => (
            <a
              key={plan.slug}
              href={`#${plan.slug}`}
              className="inline-flex h-10 items-center rounded-full border border-line bg-paper px-4 text-[14px] font-semibold text-brand transition-colors hover:border-brand"
            >
              {plan.name} / {formatNumber(plan.sqft)} sq ft
            </a>
          ))}
        </nav>
      </PageHero>

      <Section
        id="compare"
        label="Comparison"
        title="Compare all three Clairmont floor plans"
        intro={
          <p>
            Sizes, bedroom and bathroom counts and starting prices below are the builder&rsquo;s
            published figures, checked {formatDate(LAST_VERIFIED)}. The range across the whole
            collection is {formatNumber(SQFT_MIN)} to {formatNumber(SQFT_MAX)} square feet.
          </p>
        }
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Clairmont floor plans compared by size, bedrooms, bathrooms and price</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.1em] text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
                <th scope="col" className="px-5 py-3 font-semibold">Type</th>
                <th scope="col" className="px-5 py-3 font-semibold">Bedrooms</th>
                <th scope="col" className="px-5 py-3 font-semibold">Bathrooms</th>
                <th scope="col" className="px-5 py-3 font-semibold">Size</th>
                <th scope="col" className="px-5 py-3 font-semibold">Parking</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">From</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((plan) => (
                <tr key={plan.slug} className="border-b border-line last:border-0">
                  <th scope="row" className="px-5 py-3 text-[16px] font-semibold text-ink">
                    <a href={`#${plan.slug}`} className="hover:text-brand hover:underline">
                      {plan.name}
                    </a>
                  </th>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {STOREYS} storeys, attached
                  </td>
                  <td className="px-5 py-3 text-[15px] text-muted">{bedsLabel(plan.beds)}</td>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {bathsLabel(plan.fullBaths, plan.halfBaths)}
                  </td>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {formatNumber(plan.sqft)} sq ft
                  </td>
                  <td className="px-5 py-3 text-[15px] text-muted">{plan.garage}</td>
                  <td className="px-5 py-3 text-right font-display text-[1.1rem] font-bold text-ink">
                    {formatPrice(plan.priceFrom)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[14px] leading-relaxed text-muted">
          All three plans are {HOME_TYPE_LABEL.toLowerCase()} in {CITY}. Prices are starting
          prices from {BUILDER} and are subject to change without notice. E.&amp;O.E.
        </p>
      </Section>

      <Section
        id="by-plan"
        tone="surface"
        label="By plan"
        title="Clairmont floor plans by plan"
        intro={
          <p>
            Each layout below is listed with the builder&rsquo;s published bedroom, bathroom and
            size figures, its starting price, and a link to the plan on Mattamy&rsquo;s website.
            Layout descriptions are summaries, not the builder&rsquo;s drawings.
          </p>
        }
      >
        <div className="space-y-6">
          {PLANS.map((plan) => (
            <section
              key={plan.slug}
              id={plan.slug}
              aria-labelledby={`${plan.slug}-title`}
              className="scroll-mt-24 rounded-2xl border border-line bg-paper p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
                    {STOREYS} storeys / attached / {plan.garage}
                  </p>
                  <h3
                    id={`${plan.slug}-title`}
                    className="mt-1.5 font-display text-[1.6rem] font-bold leading-tight tracking-tight text-ink"
                  >
                    {plan.name}
                  </h3>
                </div>
                <p className="font-display text-[1.6rem] font-bold leading-none tracking-tight text-ink">
                  <span className="mr-2 align-middle font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-muted">
                    From
                  </span>
                  {formatPrice(plan.priceFrom)}
                </p>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                {[
                  ["Bedrooms", bedsLabel(plan.beds)],
                  [
                    "Bathrooms",
                    `${bathsLabel(plan.fullBaths, plan.halfBaths)} (${plan.fullBaths} full, ${plan.halfBaths} half)`,
                  ],
                  ["Size", `${formatNumber(plan.sqft)} sq ft`],
                  ["Parking", plan.garage],
                ].map(([term, value]) => (
                  <div key={term}>
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                      {term}
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold leading-snug text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-muted">
                {plan.beds >= 3
                  ? `The ${plan.name} is the only three-bedroom layout Mattamy publishes at Clairmont. At ${formatNumber(plan.sqft)} square feet it pairs its third bedroom with one full bathroom and one half bathroom, making it the plan to look at if a dedicated bedroom for children, guests or a home office matters more than a second full bath.`
                  : plan.sqft === largest.sqft
                    ? `The ${plan.name} is the largest Clairmont plan at ${formatNumber(plan.sqft)} square feet. It has two bedrooms, two full bathrooms and a half bathroom, and its starting price matches the other plan at the top of the range. Choose it if floor area and a second full bathroom matter more than a third bedroom.`
                    : `The ${plan.name} is the entry point to Clairmont at ${formatPrice(plan.priceFrom)}. Two bedrooms, two full bathrooms and a half bathroom fit into ${formatNumber(plan.sqft)} square feet, the smallest published size in the collection. It suits a couple, a small family or a buyer who wants two bathrooms without a third bedroom.`}
              </p>

              <p className="mt-4 text-[15px]">
                <a
                  href={plan.sourceUrl}
                  rel="noopener"
                  target="_blank"
                  className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
                >
                  View the {plan.name} on Mattamy&rsquo;s website
                </a>
              </p>
            </section>
          ))}
        </div>
      </Section>

      <Section
        id="elevations"
        label="Elevations"
        title="Clairmont elevations"
        intro={
          <p>
            Each elevation the builder publishes with a Clairmont plan shows one home outlined in
            teal inside its block, so you can see where an end unit sits against an interior unit.
            Exterior colours and materials vary by block, and every rendering is an
            artist&rsquo;s concept.
          </p>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ELEVATIONS.map((image) => (
            <figure
              key={image.src}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <div className="relative aspect-[2/1] w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-line px-4 py-3 text-[14px] leading-snug text-muted">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section
        id="reading-plans"
        label="Reading the plans"
        title="How to read Clairmont floor plans before you buy"
        intro={
          <p>
            Square footage, bedroom counts and bathroom counts on this page come from Mattamy&rsquo;s
            published plan pages. They have not been measured or verified independently, and
            builder specifications can change without notice.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Start with the bathroom math. A half bathroom is a powder room with a toilet and sink
            and no bath or shower, so a plan listed as 2.5 bathrooms has two full bathrooms plus a
            powder room. That is why the Bromley and the Mirabelle show 2.5 bathrooms while the
            three-bedroom Greenside End shows 1.5. If two full bathrooms are a priority for your
            household, those two plans are the ones to compare.
          </p>
          <p>
            Next, look at how the {STOREYS} storeys are used. All three Clairmont plans are
            attached rear lane townhomes with a one-car garage, so each plan spreads its living
            space over three levels rather than two. Ask the builder which level holds the garage,
            whether there is a finished or unfinished lower level, and where the laundry and any
            secondary bedrooms sit, because those answers change how a plan feels day to day.
          </p>
          <p>
            Finally, treat the published drawing as a starting point. Builder floor plans
            typically include notes about dimensions being approximate and specifications being
            subject to change. Request the current plan PDF, the specification sheet and an
            upgrade list from Mattamy, and have a real estate lawyer review the purchase agreement
            and any schedule before you pay a deposit. This site does not sell homes and does not
            hold itself out as the builder&rsquo;s sales office.
          </p>
        </div>
        <p className="mt-6 text-[15px]">
          <Link
            href="/pricing"
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
          >
            See Clairmont pricing and deposit details
          </Link>
        </p>
      </Section>

      <Section
        id="faq"
        tone="surface"
        label="FAQ"
        title="Clairmont floor plan questions"
        intro={
          <p>
            Short answers about the three Clairmont plans, their sizes and what comes with each
            one. More questions are answered on the FAQ page.
          </p>
        }
      >
        <FaqList items={PLAN_FAQS} idPrefix="floor-plans-faq" />
      </Section>

      <FormSection
        anchorId="register"
        eyebrow="VIP access"
        title="Register for Clairmont VIP Access"
        body={
          <p>
            Register and we will add you to the Clairmont update list for new releases, price
            changes and quick move-in homes, and pass along your request for plan PDFs and the
            current specification sheet.
          </p>
        }
        formHeading="Get floor plans and pricing"
        location="floor_plans_page"
      />

      <RelatedPages
        items={[
          {
            href: "/pricing",
            label: "Clairmont pricing and deposits",
            blurb: "Starting prices by plan and what the builder has published about deposits.",
          },
          {
            href: "/home-types",
            label: "Home types at Clairmont",
            blurb: "Rear lane townhomes explained, with sizes and bedroom counts.",
          },
          {
            href: "/",
            label: "Clairmont overview",
            blurb: "The full community summary, quick move-ins and location details.",
          },
        ]}
      />

      <SourcesBlock />
    </>
  );
}
