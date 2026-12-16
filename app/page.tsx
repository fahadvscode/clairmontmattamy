import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import FormSection from "@/components/FormSection";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import PlanCard from "@/components/PlanCard";
import Section from "@/components/Section";
import TrackedLink from "@/components/TrackedLink";
import SourcesBlock from "@/components/SourcesBlock";
import { HOME_FAQS } from "@/lib/faq";
import { bathsLabel, bedsLabel, formatDate, formatNumber, formatPrice } from "@/lib/format";
import {
  ADDRESS,
  BUILDER,
  CITY,
  DISTANCES,
  GALLERY,
  GEO,
  HERO_IMAGE,
  HOME_TYPE_LABEL,
  INTERSECTION,
  LAST_VERIFIED,
  NEARBY,
  PLANS,
  PRICE_FROM,
  PRICE_HIGH,
  PROVINCE,
  QUICK_MOVE_INS,
  SCHOOLS,
  SECC,
  SQFT_MAX,
  SQFT_MIN,
  STOREYS,
  TRANSIT,
} from "@/lib/project-data";
import { faqNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Clairmont Guelph Townhomes from $484,990 | VIP Access";
const DESCRIPTION =
  "Clairmont by Mattamy Homes: rear lane townhomes in south Guelph from $484,990. Compare 3 floor plans, 7 quick move-ins, schools and transit. Register free.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/" });

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${GEO.latitude},${GEO.longitude}`;

export default function HomePage() {
  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: "/", name: `${TITLE}`, description: DESCRIPTION }),
          faqNode("/", HOME_FAQS),
        ]}
      />

      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden bg-brand-deep">
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover [object-position:center_32%]"
        />
        <div aria-hidden="true" className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-3 px-4 pb-8 pt-3 sm:gap-6 sm:px-6 sm:pt-10 lg:grid-cols-[1.05fr_minmax(0,450px)] lg:items-center lg:gap-14 lg:pb-12 lg:pt-14">
          <div className="min-w-0">
            <p className="rise-1 hidden flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-bright sm:flex sm:text-[13px]">
              <span>Now selling</span>
              <span aria-hidden="true" className="text-white/40">
                /
              </span>
              <span className="text-white/85">{BUILDER}</span>
            </p>
            <h1 className="rise-1 type-h1 mt-1 text-white sm:mt-3">
              Clairmont Townhomes in Guelph
            </h1>
            <p className="rise-2 mt-2.5 hidden max-w-md text-[16px] leading-snug text-white/90 sm:mt-4 sm:block sm:text-[19px]">
              {BUILDER}&rsquo;s first Guelph community, minutes from the University of Guelph.
            </p>

            <p className="rise-2 mt-1.5 text-[13px] font-semibold leading-snug text-white sm:hidden">
              {BUILDER} &middot; From {formatPrice(PRICE_FROM)} &middot; Apr–May 2027
            </p>

            <ul className="rise-2 mt-3 hidden flex-wrap gap-1.5 sm:mt-5 sm:flex sm:gap-2">
              {[
                `From ${formatPrice(PRICE_FROM)}`,
                `${formatNumber(SQFT_MIN)}–${formatNumber(SQFT_MAX)} sq ft`,
                "Apr–May 2027 move-ins",
              ].map((fact) => (
                <li
                  key={fact}
                  className="flex h-8 items-center rounded-full bg-white/15 px-3 text-[13px] font-semibold text-white ring-1 ring-white/25"
                >
                  {fact}
                </li>
              ))}
            </ul>
            <p className="rise-2 mt-1.5 hidden text-[12px] text-white/75 sm:block">
              Source: {BUILDER} Clairmont pages, checked {formatDate(LAST_VERIFIED)}.
            </p>

            <ul className="mt-8 hidden max-w-md space-y-2.5 text-[15px] text-white/90 lg:block">
              {[
                `Three floor plans priced from ${formatPrice(PRICE_FROM)} to ${formatPrice(PRICE_HIGH)}.`,
                `${QUICK_MOVE_INS.length} quick move-in homes listed with April and May 2027 ready dates.`,
                "Independent guide: this is not the builder's sales office.",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright"
                  />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise-3 min-w-0">
            <LeadForm heading="Get VIP access to Clairmont" location="home_hero" anchorId="register" />
          </div>
        </div>
      </section>
      {/* ---------- Quick facts strip ---------- */}
      <section aria-label="Clairmont at a glance" className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { term: "Builder", value: BUILDER, note: "First Guelph community" },
              {
                term: "Location",
                value: "Clair Rd W & Gosling",
                note: `${ADDRESS}, ${CITY}`,
              },
              { term: "Home type", value: "Townhomes", note: `${STOREYS} storeys, 1-car garage` },
              { term: "Starting price", value: formatPrice(PRICE_FROM), note: "Bromley, 1,183 sq ft" },
              {
                term: "Occupancy",
                value: "Apr–May 2027",
                note: `${QUICK_MOVE_INS.length} quick move-ins listed`,
              },
            ].map((fact) => (
              <div key={fact.term}>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {fact.term}
                </dt>
                <dd className="mt-1.5 font-display text-[1.25rem] font-bold leading-tight tracking-tight text-ink sm:text-[1.45rem]">
                  {fact.value}
                </dd>
                <dd className="mt-1.5 text-[14px] leading-snug text-muted">{fact.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Project overview ---------- */}
      <Section
        id="about"
        label="Overview"
        title="About Clairmont"
        intro={
          <p>
            Clairmont is a Mattamy Homes community of attached rear lane townhomes at {ADDRESS} in{" "}
            {CITY}, {PROVINCE}, near {INTERSECTION}. Mattamy&rsquo;s Clairmont page lists three
            floor plans priced from {formatPrice(PRICE_FROM)}, seven quick move-in homes ready in
            April and May 2027, and describes Clairmont as its first community in Guelph.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            The community sits in Guelph&rsquo;s established south end, a short walk from grocery
            stores, banks, restaurants, a library branch and Gosling Gardens Park, with several
            Guelph Transit routes stopping steps from the site. Mattamy markets the location as
            walkable and close to Highway 6 and Highway 401, and describes downtown Guelph and the
            University of Guelph as an eight-minute drive away.
          </p>
          <p>
            Every published Clairmont plan is a three-storey attached townhome with a one-car
            garage reached from a rear lane, two or three bedrooms, and between{" "}
            {formatNumber(SQFT_MIN)} and {formatNumber(SQFT_MAX)} square feet. Mattamy shows the
            community as now selling, takes appointments through its Mattamy Store locations in
            Waterloo and Kitchener, and runs a banner about a coming limited release of townhomes
            and detached homes without publishing details or dates for it yet.
          </p>
          <p>
            This site is an independent guide. It is not the builder&rsquo;s sales office, and
            nothing here is an offer to sell. See the{" "}
            <Link
              href="/location"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              Clairmont location and neighbourhood
            </Link>{" "}
            page for distances, schools and transit checked against public sources.
          </p>
        </div>
      </Section>

      {/* ---------- Home types and sizes ---------- */}
      <Section
        id="home-types"
        tone="surface"
        label="Home types"
        title="Clairmont Home Types and Sizes"
        intro={
          <p>
            Clairmont&rsquo;s published homes are {HOME_TYPE_LABEL.toLowerCase()}: attached,
            {` `}{STOREYS} storeys tall, with a one-car garage at the rear of each home. Mattamy
            lists two- and three-bedroom layouts from {formatNumber(SQFT_MIN)} to{" "}
            {formatNumber(SQFT_MAX)} square feet, with one or two full bathrooms plus a half
            bathroom.
          </p>
        }
      >
        <article className="flex flex-col rounded-2xl border border-line bg-paper p-5 sm:p-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
            Attached / {STOREYS} storeys
          </p>
          <h3 className="type-h3 mt-2 text-ink">{HOME_TYPE_LABEL}</h3>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {[
              ["Size range", `${formatNumber(SQFT_MIN)} to ${formatNumber(SQFT_MAX)} sq ft`],
              ["Bedrooms", "2 to 3"],
              ["Bathrooms", "1.5 to 2.5"],
              ["Parking", "1-car garage"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                  {term}
                </dt>
                <dd className="mt-1 font-display text-[1.15rem] font-bold leading-tight tracking-tight text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            The Bromley and the Mirabelle each have two bedrooms and two full bathrooms with a
            powder room on the main level. The Greenside End is the only three-bedroom plan, and
            it pairs its 1,184 square feet with one full bathroom and one half bathroom.
            Mattamy&rsquo;s community page also mentions a coming limited release of townhomes and
            detached homes; no details have been published.
          </p>
          <p className="mt-4 text-[15px]">
            <Link
              href="/home-types"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              See all Clairmont home types and sizes
            </Link>
          </p>
        </article>
      </Section>

      <FormSection
        anchorId="plans-form"
        eyebrow="Floor plans"
        title="Get floor plans and first access to pricing"
        body={
          <p>
            Leave your details and we will add you to the Clairmont update list for floor plans,
            price changes and new releases from {BUILDER}. Registration is free and there is no
            obligation to buy.
          </p>
        }
        formHeading="Get floor plans and pricing"
        location="home_after_types"
      />

      {/* ---------- Floor plans ---------- */}
      <Section
        id="plans"
        label="Floor plans"
        title="Clairmont Floor Plans"
        intro={
          <>
            <p>
              {BUILDER} lists three {HOME_TYPE_LABEL.toLowerCase()} at Clairmont, all three storeys
              with a one-car garage. Every plan below is priced from the builder&rsquo;s published
              starting price and checked {formatDate(LAST_VERIFIED)}.
            </p>
            <p>
              The Bromley is the entry price. The Greenside End adds a third bedroom, and the
              Mirabelle is the largest of the three at {formatNumber(SQFT_MAX)} square feet.
            </p>
          </>
        }
      >
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {PLANS.map((plan) => (
            <PlanCard key={plan.slug} plan={plan} />
          ))}
        </div>
        <p className="mt-6 text-[15px] text-muted">
          <Link
            href="/floor-plans"
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
          >
            View Clairmont floor plans
          </Link>
        </p>
      </Section>
      {/* ---------- Quick move-ins ---------- */}
      <Section
        id="quick-move-ins"
        tone="surface"
        label="Quick move-ins"
        title="Quick move-in townhomes at Clairmont"
        intro={
          <p>
            {BUILDER} lists {QUICK_MOVE_INS.length} quick move-in homes at Clairmont with ready
            dates in April and May 2027. Addresses, plans and prices are shown as published on{" "}
            {formatDate(LAST_VERIFIED)}, and availability changes often, so ask about a specific
            address before you plan around it.
          </p>
        }
      >
        <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_MOVE_INS.map((home) => (
            <article
              key={`${home.address}-${home.plan}`}
              className="flex flex-col rounded-2xl border border-line bg-paper p-4 sm:p-5"
            >
              <p className="inline-flex w-fit items-center rounded-full bg-brand px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-white">
                Ready {home.ready}
              </p>
              <h3 className="mt-3 font-display text-[1.2rem] font-bold leading-tight tracking-tight text-ink">
                {home.address}
              </h3>
              <p className="mt-1 text-[15px] leading-snug text-muted">
                {home.plan} / {bedsLabel(home.beds)} / {bathsLabel(home.fullBaths, home.halfBaths)}
              </p>
              <p className="text-[15px] leading-snug text-muted">
                {formatNumber(home.sqft)} sq ft / {home.garage}
              </p>
              <p className="mt-3 font-display text-[1.5rem] font-bold leading-none tracking-tight text-ink">
                {formatPrice(home.price)}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-muted">
          <TrackedLink
            href="#register"
            ctaLocation="quick_move_ins"
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
          >
            Ask about a quick move-in
          </TrackedLink>
          <span>Ready dates are the builder&rsquo;s estimates and can move.</span>
        </p>
      </Section>
      {/* ---------- Pricing ---------- */}
      <Section
        id="pricing"
        label="Pricing"
        title="Clairmont Pricing and Deposit Structure"
        intro={
          <p>
            Clairmont townhomes start at {formatPrice(PRICE_FROM)} for the two-bedroom Bromley at{" "}
            {formatNumber(PLANS[0].sqft)} square feet. The three-bedroom Greenside End and the
            larger two-bedroom Mirabelle are both listed from {formatPrice(PRICE_HIGH)}, as shown
            on Mattamy&rsquo;s Clairmont pages on {formatDate(LAST_VERIFIED)}.
          </p>
        }
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[520px] text-left">
            <caption className="sr-only">Clairmont floor plans and starting prices</caption>
            <thead>
              <tr className="border-b border-line text-[12px] uppercase tracking-[0.1em] text-muted">
                <th scope="col" className="px-5 py-3 font-semibold">Plan</th>
                <th scope="col" className="px-5 py-3 font-semibold">Beds</th>
                <th scope="col" className="px-5 py-3 font-semibold">Baths</th>
                <th scope="col" className="px-5 py-3 font-semibold">Size</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">From</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((plan) => (
                <tr key={plan.slug} className="border-b border-line last:border-0">
                  <th scope="row" className="px-5 py-3 text-[16px] font-semibold text-ink">
                    {plan.name}
                  </th>
                  <td className="px-5 py-3 text-[15px] text-muted">{plan.beds}</td>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {bathsLabel(plan.fullBaths, plan.halfBaths)}
                  </td>
                  <td className="px-5 py-3 text-[15px] text-muted">
                    {formatNumber(plan.sqft)} sq ft
                  </td>
                  <td className="px-5 py-3 text-right font-display text-[1.1rem] font-bold text-ink">
                    {formatPrice(plan.priceFrom)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h3 className="type-h3 text-ink">Deposit structure</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-muted">
              Mattamy has not published a deposit schedule on its Clairmont project page as of{" "}
              {formatDate(LAST_VERIFIED)}, so no deposit amounts are shown here. Deposit terms for
              Ontario new homes are set out in the builder&rsquo;s purchase agreement. Register
              for current pricing and deposit details.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h3 className="type-h3 text-ink">Before you commit</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-muted">
              Prices and specifications are subject to change without notice. E.&amp;O.E. Ask the
              builder for a written price sheet and the current purchase agreement, and have a
              lawyer review both before you pay a deposit.
            </p>
            <p className="mt-3 text-[15px]">
              <Link
                href="/pricing"
                className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
              >
                Clairmont pricing and deposit structure
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* ---------- Location and distances ---------- */}
      <Section
        id="location"
        label="Location"
        title="Location: Clair Road West and Gosling Gardens, Guelph"
        intro={
          <p>
            Clairmont is at {ADDRESS}, {CITY}, {PROVINCE}, close to {INTERSECTION}. Clair Road West
            meets Gordon Street a short distance east, and the site sits within walking distance of
            grocery stores, parks and a Guelph Transit stop.
          </p>
        }
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-12">
          <div className="h-fit rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">
              Site address
            </h3>
            <address className="mt-2 not-italic">
              <p className="font-display text-[1.5rem] font-bold leading-tight tracking-tight text-ink">
                {ADDRESS}
              </p>
              <p className="text-[16px] text-muted">
                {CITY}, {PROVINCE}
              </p>
              <p className="mt-1 text-[15px] text-muted">Near {INTERSECTION}</p>
            </address>
            <a
              href={MAP_URL}
              rel="noopener"
              target="_blank"
              className="mt-4 inline-flex h-11 items-center rounded-xl border border-line px-4 text-[15px] font-semibold text-brand transition-colors hover:border-brand"
            >
              Open the site in Google Maps
            </a>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              Straight-line distances are measured from {ADDRESS}. Drive distances and times come
              from routing data checked {formatDate(LAST_VERIFIED)} and are approximate.
            </p>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">
              Distances from the site
            </h3>
            <dl className="mt-2 grid gap-x-8 sm:grid-cols-2">
              {DISTANCES.map((row) => (
                <div
                  key={row.name}
                  className="flex flex-col gap-0.5 border-b border-line py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-[15px] font-medium leading-snug text-ink">{row.name}</dt>
                  <dd className="text-[15px] leading-snug text-muted sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* ---------- Gallery ---------- */}
      <Section
        id="gallery"
        tone="surface"
        label="Gallery"
        title="Clairmont renderings and the streets around it"
        intro={
          <p>
            Renderings published with the builder&rsquo;s Clairmont listings, plus photographs of
            the streets, transit and shops within a few minutes of {ADDRESS}. Every rendering is
            an artist&rsquo;s concept and the homes as built can differ.
          </p>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((image, index) => (
            <figure
              key={image.src}
              className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-paper ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full ${index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 66vw, 100vw"
                      : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  }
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

      {/* ---------- Schools ---------- */}
      <Section
        id="schools"
        tone="surface"
        label="Schools"
        title="Schools near Clairmont in Guelph"
        intro={
          <p>
            School assignment depends on your exact address and can change from year to year. The
            schools below are either closest to the site or named for the Clair Road development
            area on the boards&rsquo; boundary maps. Confirm your address with each board before you
            buy.
          </p>
        }
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {SCHOOLS.map((school) => (
            <li key={school.name} className="flex flex-col rounded-2xl border border-line bg-paper p-5">
              <h3 className="font-display text-[1.2rem] font-bold leading-snug tracking-tight text-ink">
                {school.name}
              </h3>
              <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-muted">{school.note}</p>
              <a
                href={school.url}
                rel="noopener"
                target="_blank"
                className="mt-3 w-fit text-[14px] font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
              >
                Board website
              </a>
            </li>
          ))}
        </ul>
      </Section>
      {/* ---------- Transit ---------- */}
      <Section
        id="transit"
        label="Transit"
        title="Guelph Transit and connections from Clairmont"
        intro={
          <p>
            The closest bus stop, Clair at Gosling, is about 20 metres from the site. Two Guelph
            Transit services cover the neighbourhood, and Guelph Central Station for GO Transit and
            VIA Rail is roughly a 13-minute drive away.
          </p>
        }
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {TRANSIT.map((item) => (
            <li key={item.route} className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="font-display text-[1.2rem] font-bold leading-snug tracking-tight text-ink">
                {item.route}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-muted">
          Schedules and routing can change. Current maps and timetables are published by the City of
          Guelph on its Guelph Transit page. For trips out of town, Guelph Central Station (GO
          Transit and VIA Rail) is about 7.5 km and 13 minutes by car.
        </p>
      </Section>

      {/* ---------- Amenities and SECC ---------- */}
      <Section
        id="amenities"
        tone="surface"
        label="Amenities"
        title="Amenities and nearby Clairmont"
        intro={
          <p>
            Grocery stores, a pharmacy, banks and restaurants sit within a few hundred metres of{" "}
            {ADDRESS}. Gosling Gardens Park is about 410 metres away and the City of Guelph&rsquo;s
            new South End Community Centre is being completed on Poppy Drive, immediately south of
            Bishop Macdonell Catholic High School.
          </p>
        }
      >
        <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
          <h3 className="type-h3 text-ink">{SECC.name}</h3>
          <ul className="mt-3 space-y-2">
            {SECC.facts.map((fact) => (
              <li key={fact} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">{SECC.status}</p>
          <a
            href={SECC.url}
            rel="noopener"
            target="_blank"
            className="mt-3 inline-flex text-[15px] font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
          >
            City of Guelph project page
          </a>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ["Grocery", NEARBY.grocery],
              ["Parks", NEARBY.parks],
              ["Shops and library", NEARBY.shops],
              ["Banks, dining and services", NEARBY.services],
            ] as const
          ).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">
                {group}
              </h3>
              <ul className="mt-2.5 space-y-2">
                {items.map((item) => (
                  <li key={item} className="text-[15px] leading-snug text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      {/* ---------- Incentives ---------- */}
      <Section
        id="incentives"
        label="Incentives"
        title="Incentives and Offers"
        intro={
          <p>
            Incentives, if any, are announced by the builder. Register to be notified when details
            are confirmed.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            As of {formatDate(LAST_VERIFIED)}, Mattamy&rsquo;s Clairmont page does not list a
            sales incentive for the community. The page does carry a site-wide note about
            government tax rebates on new homes, which applies across Mattamy&rsquo;s Ontario
            communities rather than to Clairmont alone. This site does not publish incentives,
            credits or limited-time offers that the builder has not published itself.
          </p>
          <p>
            When Mattamy announces an incentive for Clairmont, the details come from the builder
            and can change or end without notice. Register here and we will pass along what the
            builder confirms, along with current pricing and quick move-in availability.
          </p>
        </div>
      </Section>

      <FormSection
        anchorId="incentives-form"
        eyebrow="Updates"
        title="Be first to see pricing and release updates"
        body={
          <p>
            Join the Clairmont update list for price changes, new releases and any incentive the
            builder announces. We only send information about this community, and you can
            unsubscribe at any time.
          </p>
        }
        formHeading="Get VIP access to Clairmont"
        location="home_incentives"
      />

      {/* ---------- FAQ ---------- */}
      <Section
        id="faq"
        label="FAQ"
        title="Frequently Asked Questions about Clairmont"
        intro={
          <p>
            Short answers to the questions buyers ask most, each checked against the builder and
            City sources listed at the bottom of this page. The complete list of questions covers
            deposits, incentives, schools and commuting.
          </p>
        }
      >
        <FaqList items={HOME_FAQS} idPrefix="faq" />
        <p className="mt-6 text-[15px] text-muted">
          <Link
            href="/faq"
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
          >
            Read all Clairmont questions answered
          </Link>
        </p>
      </Section>

      {/* ---------- About the builder ---------- */}
      <Section
        id="builder"
        tone="surface"
        label="Builder"
        title="About the Builder, Mattamy Homes"
        intro={
          <p>
            Mattamy Homes is a Canadian homebuilder founded in 1978 by Peter Gilgan. The company
            built its first home in Burlington, Ontario, and is described by Wikipedia as
            Canada&rsquo;s largest residential home builder, with communities across Ontario,
            Alberta and the United States. Clairmont is Mattamy&rsquo;s first community in Guelph.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Mattamy introduced its first multi-phase community, Glen Abbey in Oakville, in 1985,
            and later developed communities such as Hawthorne Village in Milton and Springwater in
            Markham. The company expanded into the United States in 2003, added high-rise
            development through its 2015 acquisition of Monarch Corporation, and completed its
            first GeoExchange community in Markham in 2022.
          </p>
          <p>
            Locally, Mattamy takes Clairmont appointments through Mattamy Store locations at 865
            Weber Street North in Waterloo and 14 Histand Trail in Kitchener. This site is
            independent of Mattamy Homes and does not speak for the builder; company history here
            comes from Mattamy&rsquo;s own pages and Wikipedia, listed in the sources below.
          </p>
        </div>
      </Section>

      {/* ---------- Lead form ---------- */}
      <FormSection
        anchorId="vip"
        eyebrow="VIP access"
        title="Register for Clairmont VIP Access"
        body={
          <>
            <p>
              Tell us how to reach you and we will add you to the Clairmont update list for new
              releases, price changes and quick move-in homes. Registration is free and there is no
              obligation to buy.
            </p>
            <p>
              Brokers are welcome. Let us know so we can route your request correctly. This site is
              an independent guide and is not the Mattamy Homes sales office.
            </p>
          </>
        }
        formHeading="Get VIP access to Clairmont"
        location="home_bottom"
      />

      <SourcesBlock />

    </>
  );
}
