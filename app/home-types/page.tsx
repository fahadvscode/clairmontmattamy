import type { Metadata } from "next";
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
  HOME_TYPE_LABEL,
  LAST_VERIFIED,
  PLANS,
  SQFT_MAX,
  SQFT_MIN,
  STOREYS,
} from "@/lib/project-data";
import { breadcrumbNode, faqNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Clairmont Home Types & Sizes";
const DESCRIPTION =
  "Clairmont Guelph: 3-storey rear lane townhomes, 1,183 to 1,286 sq ft, 2 or 3 bedrooms, 1.5 to 2.5 baths and a 1-car garage. Compare plans and sizes.";
const PATH = "/home-types";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const TYPE_QUESTIONS = [
  "What home types are available at Clairmont?",
  "What are the floor plans at Clairmont?",
  "How big are the homes at Clairmont?",
  "Is parking included at Clairmont?",
];

const TYPE_FAQS = TYPE_QUESTIONS.map((q) => {
  const item = FAQS.find((f) => f.q === q);
  if (!item) throw new Error(`Missing FAQ: ${q}`);
  return item;
});

export default function HomeTypesPage() {
  const smallest = PLANS.reduce((a, b) => (a.sqft <= b.sqft ? a : b));
  const largest = PLANS.reduce((a, b) => (a.sqft >= b.sqft ? a : b));
  const byPrice = [...PLANS].sort((a, b) => a.priceFrom - b.priceFrom);
  const cheapest = byPrice[0];
  const priciest = byPrice[byPrice.length - 1];
  const threeBed = PLANS.find((p) => p.beds >= 3);

  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "Home Types & Sizes"),
          faqNode(PATH, TYPE_FAQS),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Home Types & Sizes" }]}
        eyebrow="Home types"
        title="Clairmont Home Types and Sizes"
        lede={
          <p>
            Clairmont&rsquo;s published homes are {HOME_TYPE_LABEL.toLowerCase()} by {BUILDER}:{" "}
            {STOREYS}-storey attached homes with a one-car garage reached from a rear lane, two or
            three bedrooms, and {formatNumber(SQFT_MIN)} to {formatNumber(SQFT_MAX)} square feet of
            published floor area.
          </p>
        }
      />

      <Section
        id="type"
        label="Home type"
        title="Rear lane townhomes at Clairmont"
        intro={
          <p>
            All three Clairmont plans are the same type of home: an attached, three-storey
            townhome with parking at the back. Mattamy calls the collection attached on its
            community page, and every plan is listed with one garage space.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            A rear lane townhome puts the driveway and garage behind the house rather than in
            front of it. In practice that means the street side is mostly front door, porch and
            windows, while cars, garages and bins are handled from a lane at the rear. For buyers
            comparing Guelph townhomes, it is the feature that separates Clairmont from older
            townhome rows where every driveway cuts across the front lawn.
          </p>
          <p>
            At Clairmont the lane also fits the site&rsquo;s position inside an existing
            neighbourhood. The community sits on Clair Road West at Gosling Gardens, within walking
            distance of grocery stores, a pharmacy, parks and a Guelph Transit stop. Mattamy
            describes the area as well established and walkable, and the townhome format keeps the
            community at a scale that fits into those existing streets.
          </p>
          <p>
            Because every home is three storeys, living space is stacked vertically. That is why
            the two-bedroom Bromley can offer two full bathrooms in {formatNumber(smallest.sqft)}{" "}
            square feet, and why the Greenside End can fit a third bedroom into a footprint only
            one square foot larger. If stairs are a concern, ask the builder about the layout of
            each level before you choose a plan.
          </p>
        </div>
      </Section>

      <Section
        id="sizes"
        tone="surface"
        label="Sizes"
        title="Clairmont sizes and layouts at a glance"
        intro={
          <p>
            Three plans cover the whole published range, from {formatNumber(SQFT_MIN)} to{" "}
            {formatNumber(SQFT_MAX)} square feet. Sizes below are the builder&rsquo;s published
            figures, checked {formatDate(LAST_VERIFIED)}; Mattamy notes that specifications can
            change without notice.
          </p>
        }
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper">
          <table className="w-full min-w-[560px] text-left">
            <caption className="sr-only">Clairmont home types, sizes and starting prices by plan</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.1em] text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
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
                    {plan.name}
                  </th>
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

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <h3 className="type-h3 text-ink">Features shared by the three plans</h3>
            <ul className="mt-3 space-y-2 text-[16px] leading-relaxed text-muted">
              {[
                `${STOREYS} storeys, attached layout`,
                "One-car garage reached from a rear lane",
                "Two or three bedrooms",
                "One or two full bathrooms plus a half bathroom",
                `${formatNumber(SQFT_MIN)} to ${formatNumber(SQFT_MAX)} square feet`,
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Finishes, appliances and upgrade packages are set by the builder and are not
              published on Mattamy&rsquo;s Clairmont pages. Ask for the current specification sheet
              when you register.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <h3 className="type-h3 text-ink">Comparing the sizes</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-muted">
              The spread from smallest to largest is only {formatNumber(largest.sqft - smallest.sqft)}{" "}
              square feet across the collection, so size is not what separates the plans. The real
              difference is how each one divides the space: the {smallest.name} and the{" "}
              {largest.name} use their {STOREYS} storeys for two bedrooms and two full bathrooms
              {threeBed
                ? `, while the ${threeBed.name} trades a second full bathroom for a third bedroom.`
                : "."}
            </p>
            <p className="mt-3 text-[15px]">
              Compare each layout on the{" "}
              <Link
                href="/floor-plans"
                className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
              >
                Clairmont floor plans
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="choosing"
        label="Choosing a layout"
        title="Choosing a layout at Clairmont"
        intro={
          <p>
            Because the three plans are close in size, the choice comes down to bedrooms, bathrooms
            and how you use the lower level. Here is how the options compare in plain terms.
          </p>
        }
      >
        <dl className="grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div key={plan.slug} className="rounded-2xl border border-line bg-surface p-5">
              <dt className="font-display text-[1.35rem] font-bold tracking-tight text-ink">
                {plan.name}
              </dt>
              <dd className="mt-1 text-[14px] font-semibold uppercase tracking-[0.08em] text-accent">
                {bedsLabel(plan.beds)} / {bathsLabel(plan.fullBaths, plan.halfBaths)} /{" "}
                {formatNumber(plan.sqft)} sq ft
              </dd>
              <dd className="mt-2.5 text-[15px] leading-relaxed text-muted">
                {plan.beds >= 3
                  ? "The only three-bedroom plan in the published collection. It pairs a third bedroom with one full bathroom and a half bathroom, so it suits a household that needs a dedicated bedroom for children, guests or a home office and is comfortable sharing a main bath."
                  : plan.sqft === largest.sqft
                    ? "The largest plan in the collection, with two bedrooms and two full bathrooms plus a half bathroom. It offers the most floor area and a second full bathroom, which appeals to buyers who want both bedrooms to have easy bathroom access."
                    : "The entry point to Clairmont. Two bedrooms and two full bathrooms plus a half bathroom make it a straightforward fit for a couple, a small family or a buyer who wants a second bathroom without a third bedroom."}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            {threeBed
              ? `If a third bedroom is non-negotiable, the ${threeBed.name} is the only published plan that has one. `
              : ""}
            If two full bathrooms matter more, the plans without a third bedroom are the options.
            The {cheapest.name} is the lowest entry point at {formatPrice(cheapest.priceFrom)}, and
            the {priciest.name} starts at {formatPrice(priciest.priceFrom)}. Prices are the
            builder&rsquo;s published starting figures and change without notice.
          </p>
          <p>
            Mattamy&rsquo;s community page also carries a banner about a coming limited release of
            townhomes and detached homes at Clairmont. No sizes, prices or timing for that release
            have been published, so this site does not list them. Register and we will pass along
            details when the builder publishes them.
          </p>
        </div>
      </Section>

      <Section
        id="faq"
        tone="surface"
        label="FAQ"
        title="Clairmont home type questions"
        intro={
          <p>
            Short answers about townhome types, sizes and parking at Clairmont. More questions are
            answered on the FAQ page and on the floor plans page.
          </p>
        }
      >
        <FaqList items={TYPE_FAQS} idPrefix="home-types-faq" />
      </Section>

      <FormSection
        anchorId="register"
        eyebrow="VIP access"
        title="Register for Clairmont VIP Access"
        body={
          <p>
            Register and we will add you to the Clairmont update list for new releases, price
            changes and floor plans as {BUILDER} publishes them. Registration is free and there is
            no obligation to buy.
          </p>
        }
        formHeading="Get floor plans and pricing"
        location="home_types_page"
      />

      <RelatedPages
        items={[
          {
            href: "/floor-plans",
            label: "Clairmont floor plans",
            blurb: "All three layouts compared side by side, with sizes and prices.",
          },
          {
            href: "/pricing",
            label: "Starting prices at Clairmont",
            blurb: "Price by plan, deposit status and costs to plan for.",
          },
          {
            href: "/",
            label: "Clairmont overview",
            blurb: "The full community summary, quick move-ins and builder background.",
          },
        ]}
      />

      <SourcesBlock />
    </>
  );
}
