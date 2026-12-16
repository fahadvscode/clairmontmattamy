import type { Metadata } from "next";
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
  LAST_VERIFIED,
  PLANS,
  PRICE_FROM,
  PRICE_HIGH,
  PROVINCE,
  QUICK_MOVE_INS,
  SQFT_MIN,
  SQFT_MAX,
} from "@/lib/project-data";
import { breadcrumbNode, faqNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Clairmont Pricing & Deposit Structure";
const DESCRIPTION =
  "Clairmont townhomes start at $484,990. Compare prices for the Bromley, Greenside End and Mirabelle, plus what Mattamy has published about deposits.";
const PATH = "/pricing";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const PRICE_QUESTIONS = [
  "How much does Clairmont cost?",
  "What is the deposit structure at Clairmont?",
  "When is occupancy at Clairmont?",
  "Are there incentives at Clairmont?",
];

const PRICE_FAQS = PRICE_QUESTIONS.map((q) => {
  const item = FAQS.find((f) => f.q === q);
  if (!item) throw new Error(`Missing FAQ: ${q}`);
  return item;
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "Pricing & Deposit Structure"),
          faqNode(PATH, PRICE_FAQS),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Pricing & Deposit Structure" }]}
        eyebrow="Pricing"
        title="Clairmont Pricing and Deposit Structure"
        lede={
          <p>
            Clairmont townhomes start at {formatPrice(PRICE_FROM)} for the two-bedroom Bromley,
            with the three-bedroom Greenside End and the larger Mirabelle both listed from{" "}
            {formatPrice(PRICE_HIGH)}. Sizes run from {formatNumber(SQFT_MIN)} to{" "}
            {formatNumber(SQFT_MAX)} square feet. Prices below are {BUILDER}&rsquo;s published
            starting figures, checked {formatDate(LAST_VERIFIED)}.
          </p>
        }
      />

      <Section
        id="prices"
        label="Prices by plan"
        title="Clairmont prices by plan"
        intro={
          <p>
            Every plan is a three-storey rear lane townhome with a one-car garage. Prices are the
            lowest published price for each plan, not a quote for a specific unit; upgrades,
            lot premiums and applicable taxes can change the final figure.
          </p>
        }
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left">
            <caption className="sr-only">Clairmont starting prices by floor plan</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.1em] text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
                <th scope="col" className="px-5 py-3 font-semibold">Bedrooms</th>
                <th scope="col" className="px-5 py-3 font-semibold">Bathrooms</th>
                <th scope="col" className="px-5 py-3 font-semibold">Size</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Starting price</th>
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
                  <td className="px-5 py-3 text-right font-display text-[1.15rem] font-bold text-ink">
                    {formatPrice(plan.priceFrom)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Clairmont&rsquo;s price range is narrow: the gap between the cheapest and most
            expensive published plan is only {formatPrice(PRICE_HIGH - PRICE_FROM)}. The
            difference between plans is therefore less about budget and more about what you want
            in the home. The Bromley is the entry point with two bedrooms and two full bathrooms.
            The Greenside End adds a third bedroom but drops to one full bathroom plus a half
            bathroom. The Mirabelle is the largest plan at {formatNumber(SQFT_MAX)} square feet,
            with two bedrooms and the same bathroom count as the Bromley.
          </p>
          <p>
            These are asking prices published by the builder. In pre-construction, the price that
            applies is the one in your signed purchase agreement, and {BUILDER} notes that prices
            and specifications can change without notice. Before you rely on a number, confirm it
            with the builder in writing and ask whether upgrades, parking and applicable taxes are
            included.
          </p>
        </div>
      </Section>

      <Section
        id="quick-move-ins"
        tone="surface"
        label="Quick move-ins"
        title="Quick move-in homes and their asking prices"
        intro={
          <p>
            {BUILDER} lists {QUICK_MOVE_INS.length} quick move-in Clairmont homes on its community
            page, each with an address, plan, price and an estimated ready date. Availability
            changes often, so treat this list as a snapshot from {formatDate(LAST_VERIFIED)}.
          </p>
        }
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper">
          <table className="w-full min-w-[620px] text-left">
            <caption className="sr-only">Clairmont quick move-in homes with prices and ready dates</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.1em] text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">Address</th>
                <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
                <th scope="col" className="px-5 py-3 font-semibold">Beds / baths</th>
                <th scope="col" className="px-5 py-3 font-semibold">Size</th>
                <th scope="col" className="px-5 py-3 font-semibold">Ready</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Price</th>
              </tr>
            </thead>
            <tbody>
              {QUICK_MOVE_INS.map((home) => (
                <tr key={`${home.address}-${home.plan}`} className="border-b border-line last:border-0">
                  <th scope="row" className="px-5 py-3 text-[15px] font-semibold text-ink">
                    {home.address}
                  </th>
                  <td className="px-5 py-3 text-[15px] text-muted">{home.plan}</td>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {home.beds} / {bathsLabel(home.fullBaths, home.halfBaths)}
                  </td>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {formatNumber(home.sqft)} sq ft
                  </td>
                  <td className="px-5 py-3 text-[15px] text-muted">{home.ready}</td>
                  <td className="px-5 py-3 text-right font-display text-[1.05rem] font-bold text-ink">
                    {formatPrice(home.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[14px] leading-relaxed text-muted">
          Ready dates are the builder&rsquo;s estimates and can move. Quick move-in prices can
          reflect included upgrades that differ from the plan&rsquo;s starting price, so ask the
          builder what each home includes.
        </p>
      </Section>

      <Section
        id="deposits"
        label="Deposits"
        title="Deposit structure at Clairmont"
        intro={
          <p>
            {BUILDER} has not published a deposit schedule for Clairmont as of{" "}
            {formatDate(LAST_VERIFIED)}. This site does not guess at deposit amounts or payment
            milestones; the deposit terms that apply to you are the ones written in the
            builder&rsquo;s purchase agreement.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            In pre-construction, a deposit is the money you pay up front to secure a unit, usually
            in instalments tied to milestones such as signing, a firm date and occupancy. Ontario
            new-home builders are licensed by the Home Construction Regulatory Authority, and the
            purchase agreement sets out how much is due, when, and how the deposit is held. Ask{" "}
            {BUILDER} for the current deposit schedule and the name of the trust account or
            escrow arrangement in writing, and ask your lawyer to confirm the deposit protection
            that applies to your purchase.
          </p>
          <p>
            Because the deposit schedule is not published on Mattamy&rsquo;s Clairmont pages, this
            site does not list deposit percentages, thresholds or payment dates. If you register,
            we will pass along your request to the builder and send you the deposit details once
            they are confirmed, along with any change to prices or release dates.
          </p>
          <p>
            Two practical checks before you sign: confirm whether the deposit is refundable or
            non-refundable and under what conditions, and confirm what happens to the deposit if
            occupancy is delayed beyond the dates in the agreement. Both answers should be in the
            purchase agreement, not in a sales conversation.
          </p>
        </div>
      </Section>

      <Section
        id="costs"
        tone="surface"
        label="Costs to plan for"
        title="Costs beyond the Clairmont purchase price"
        intro={
          <p>
            The starting price is not the only number on a new-build budget. In {CITY},{" "}
            {PROVINCE}, buyers should also budget for taxes, legal fees, upgrades and the cost of
            moving in. None of these are published by {BUILDER} for Clairmont.
          </p>
        }
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            {
              title: "Upgrades and finishes",
              body: "Builder specifications set the standard finishes. Upgrades such as flooring, kitchen cabinetry, countertops or additional electrical work are priced separately, and the list should come from Mattamy in writing.",
            },
            {
              title: "Taxes",
              body: "Ontario land transfer tax applies to new and resale homes, and first-time buyers may qualify for a provincial rebate. Ask the builder whether the quoted price includes HST and ask a lawyer to calculate the taxes that apply to you.",
            },
            {
              title: "Legal and closing costs",
              body: "You will need a real estate lawyer to review the purchase agreement and handle closing, plus title insurance, adjustments and any Tarion enrolment fees that apply. Get quotes early so they are in your budget.",
            },
            {
              title: "Occupancy and carrying costs",
              body: "Pre-construction homes can have extended closing periods. Ask about occupancy fees, property taxes from the occupancy date, utilities, home insurance and condominium or common-element charges if any apply to the townhome block.",
            },
          ].map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-paper p-5">
              <h3 className="font-display text-[1.2rem] font-bold leading-snug tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted">
          This page is general information for {CITY} buyers, not financial, tax or legal advice.
          Confirm the costs that apply to your purchase with {BUILDER}, your lawyer and a licensed
          adviser before you commit.
        </p>
      </Section>

      <Section
        id="incentives"
        label="Incentives"
        title="Incentives and what is not published here"
        intro={
          <p>
            As of {formatDate(LAST_VERIFIED)}, {BUILDER}&rsquo;s Clairmont page does not list a
            sales incentive for the community. This site does not publish incentives, credits or
            limited-time offers that the builder has not published itself.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Mattamy&rsquo;s Clairmont page does carry a site-wide note about government tax
            rebates on new homes, which appears across the builder&rsquo;s Ontario communities and
            is not specific to Clairmont. When Mattamy announces an incentive for Clairmont,
            details come from the builder and can change or end without notice. Register here and
            we will pass along what the builder confirms, along with current pricing and quick
            move-in availability.
          </p>
        </div>
      </Section>

      <Section
        id="faq"
        tone="surface"
        label="FAQ"
        title="Clairmont pricing questions"
        intro={
          <p>
            Short answers about Clairmont prices, deposits, occupancy and incentives. The full
            list of questions is on the FAQ page.
          </p>
        }
      >
        <FaqList items={PRICE_FAQS} idPrefix="pricing-faq" />
      </Section>

      <FormSection
        anchorId="register"
        eyebrow="VIP access"
        title="Register for Clairmont VIP Access"
        body={
          <p>
            Register and we will send price changes, deposit details once the builder confirms
            them, and new release dates for Clairmont. Registration is free and there is no
            obligation to buy.
          </p>
        }
        formHeading="Get current pricing and deposit details"
        location="pricing_page"
      />

      <RelatedPages
        items={[
          {
            href: "/floor-plans",
            label: "Clairmont floor plans",
            blurb: "Compare the Bromley, Greenside End and Mirabelle layouts.",
          },
          {
            href: "/home-types",
            label: "Home types at Clairmont",
            blurb: "Rear lane townhomes explained, with sizes and bedroom counts.",
          },
          {
            href: "/location",
            label: "Clairmont location and neighbourhood",
            blurb: "Distances, schools, transit and amenities in south Guelph.",
          },
        ]}
      />

      <SourcesBlock />
    </>
  );
}
