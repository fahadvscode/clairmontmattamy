import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import FormSection from "@/components/FormSection";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import RelatedPages from "@/components/RelatedPages";
import Section from "@/components/Section";
import SourcesBlock from "@/components/SourcesBlock";
import { FAQS } from "@/lib/faq";
import { formatDate } from "@/lib/format";
import {
  ADDRESS,
  BUILDER,
  CITY,
  DISTANCES,
  GEO,
  INTERSECTION,
  LAST_VERIFIED,
  NEARBY,
  PROVINCE,
  SCHOOLS,
  SECC,
  TRANSIT,
} from "@/lib/project-data";
import { breadcrumbNode, faqNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Clairmont Location & Neighbourhood";
const DESCRIPTION =
  "Clairmont is at 76 Clair Road West in south Guelph, near Gosling Gardens. Distances to schools, transit, Highway 401, parks and the University of Guelph.";
const PATH = "/location";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${GEO.latitude},${GEO.longitude}`;

const LOC_QUESTIONS = [
  "Where is Clairmont located?",
  "How far is Clairmont from the University of Guelph?",
  "How far is Clairmont from Highway 401?",
  "Which schools serve Clairmont?",
  "What amenities are near Clairmont?",
];

const LOC_FAQS = LOC_QUESTIONS.map((q) => {
  const item = FAQS.find((f) => f.q === q);
  if (!item) throw new Error(`Missing FAQ: ${q}`);
  return item;
});

export default function LocationPage() {
  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "Location & Neighbourhood"),
          faqNode(PATH, LOC_FAQS),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Location & Neighbourhood" }]}
        eyebrow="Location"
        title={`Clairmont Location: ${INTERSECTION}, ${CITY}`}
        lede={
          <p>
            Clairmont is at {ADDRESS} in {CITY}, {PROVINCE}, on the corner of {INTERSECTION}. The
            site sits in Guelph&rsquo;s established south end, about 20 metres from the nearest bus
            stop, a short walk from two supermarkets and roughly 11 minutes by car from the
            University of Guelph.
          </p>
        }
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={MAP_URL}
            rel="noopener"
            target="_blank"
            className="inline-flex h-11 items-center rounded-xl bg-brand px-4 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            Open the site in Google Maps
          </a>
          <p className="text-[13px] text-muted">
            Distances checked {formatDate(LAST_VERIFIED)} against routing and City sources.
          </p>
        </div>
      </PageHero>

      <Section
        id="getting-around"
        label="Getting around"
        title="Transit and highways from Clair Road West"
        intro={
          <p>
            Clairmont is served by Guelph Transit routes that run along Clair Road West, Gordon
            Street and Poppy Drive West, with the closest stop about 20 metres from the site. For
            longer trips, Highway 6 and Highway 401 are nearby and Guelph Central Station connects
            to GO Transit and VIA Rail.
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
        <div className="mt-6 max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Route 99 Mainline is the direct link to the University of Guelph: it follows Gordon
            Street between Clair Road West, the University Centre and Guelph Central Station, with
            Clair at Gordon as the route&rsquo;s western end. Routes 16 Southgate and 19 Hanlon
            Creek loop through the neighbourhood streets and swap numbers at Poppy Drive at Gordon
            and at 254 Gosling, so a single trip can reach both the SmartCentres area and the
            Hanlon Creek business park.
          </p>
          <p>
            By car, the Hanlon Expressway is about 3.1 km and five minutes away, and the nearest
            Highway 401 on-ramp area is roughly 10.5 km and 13 minutes south of the site. {BUILDER}
            describes Highway 6 and Highway 401 as less than 10 minutes away and downtown Guelph as
            an eight-minute drive. Schedules and travel times change, so check current maps from
            the City of Guelph before relying on a route.
          </p>
        </div>
      </Section>

      <Section
        id="schools"
        tone="surface"
        label="Schools"
        title="Schools near Clair Road West"
        intro={
          <p>
            Bishop Macdonell Catholic High School is about 650 metres from the site, and two Upper
            Grand District School Board schools are named for the Clair Road development area on
            the board&rsquo;s 2027/28 boundary maps. School assignment depends on your exact
            address and can change, so confirm it with each board before you buy.
          </p>
        }
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {SCHOOLS.map((school) => (
            <li
              key={school.name}
              className="flex flex-col rounded-2xl border border-line bg-paper p-5"
            >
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
        <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-muted">
          Families looking at Clairmont typically compare the Catholic and public options side by
          side. Wellington Catholic District School Board operates Bishop Macdonell Catholic High
          School and St. Paul Catholic School, while the Upper Grand District School Board lists
          Kortright Hills Public School and Centennial Collegiate and Vocational Institute for the
          Clair Road area. Two Rivers Secondary School on Arkell Road is a newer Upper Grand
          secondary school about 2.9 km north-east of the site. Each board publishes an address
          locator; use it with the exact unit address before you make an offer.
        </p>
      </Section>

      <Section
        id="distances"
        label="Distances"
        title="Distances from 76 Clair Road West"
        intro={
          <p>
            Straight-line distances below are measured from the site address. Drive distances and
            travel times come from routing data checked {formatDate(LAST_VERIFIED)} and assume
            normal traffic; they are approximate.
          </p>
        }
      >
        <dl className="grid gap-x-10 sm:grid-cols-2">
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
      </Section>

      <Section
        id="parks-shopping"
        tone="surface"
        label="Amenities"
        title="Parks, shopping and everyday errands"
        intro={
          <p>
            Grocery stores, a pharmacy, banks, restaurants and a library branch sit within a short
            walk of {ADDRESS}. Gosling Gardens Park is about 410 metres away, South End Community
            Park is under a kilometre south, and the City&rsquo;s South End Community Centre is
            being completed on Poppy Drive next to Bishop Macdonell Catholic High School.
          </p>
        }
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

        <div className="mt-8 rounded-2xl border border-line bg-paper p-5 sm:p-6">
          <h3 className="type-h3 text-ink">{SECC.name}</h3>
          <ul className="mt-3 max-w-3xl space-y-2">
            {SECC.facts.map((fact) => (
              <li key={fact} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">{SECC.status}</p>
          <a
            href={SECC.url}
            rel="noopener"
            target="_blank"
            className="mt-3 inline-flex text-[15px] font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
          >
            City of Guelph project page
          </a>
        </div>
      </Section>

      <Section
        id="healthcare"
        label="Everyday life"
        title="Healthcare and what the location means day to day"
        intro={
          <p>
            Guelph General Hospital is about 9.0 km and 17 minutes by car from the site, and
            pharmacies at Clair Road East cover prescriptions closer to home. Commuting is the
            other half of the location story: the University of Guelph is roughly 11 minutes away
            by car, Stone Road Mall about nine minutes, and Guelph Central Station about 13.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            South Guelph&rsquo;s street grid puts daily errands on foot. Longo&rsquo;s at 24 Clair
            Road West and Food Basics at 3 Clair Road West are both within about 200 metres of the
            site, and the plazas around Clair Road East add a Zehrs, a Shoppers Drug Mart, a
            cinema, a library branch and a cluster of restaurants. Banks and dental offices line
            the same stretch, so a car is optional for a grocery run or a coffee.
          </p>
          <p>
            For bigger trips, Gordon Street leads straight north to Stone Road Mall and the
            University of Guelph, and the Hanlon Expressway connects to Highway 6 and Highway 401.
            Mattamy&rsquo;s Clairmont page calls the area well-established and walkable, with
            several bus routes steps from the door, downtown Guelph and the University of Guelph
            an eight-minute drive, and Highway 6 and Highway 401 less than 10 minutes away. This
            site&rsquo;s own routing checks, listed above, are slightly more conservative.
          </p>
          <p>
            The trade-off is straightforward: this is a suburban edge-of-city location, not a
            downtown address. Buyers who want to walk to work in central Guelph or to the
            university should plan on a bus or car trip, while buyers who want groceries, parks and
            a pharmacy within a few minutes on foot will find those here. Visit at rush hour and
            try the Route 99 trip yourself before you decide.
          </p>
        </div>
      </Section>

      <Section
        id="faq"
        tone="surface"
        label="FAQ"
        title="Clairmont location questions"
        intro={
          <p>
            Quick answers about where Clairmont is and how far it is from the places buyers ask
            about most. The full list of questions is on the FAQ page.
          </p>
        }
      >
        <FaqList items={LOC_FAQS} idPrefix="location-faq" />
      </Section>

      <FormSection
        anchorId="register"
        eyebrow="VIP access"
        title="Register for Clairmont VIP Access"
        body={
          <p>
            Register and we will add you to the Clairmont update list for new releases, price
            changes and quick move-in homes. Registration is free and there is no obligation to
            buy.
          </p>
        }
        formHeading="Get VIP access to Clairmont"
        location="location_page"
      />

      <RelatedPages
        items={[
          {
            href: "/",
            label: "Clairmont overview",
            blurb: "Prices, plans, quick move-ins and the full community summary.",
          },
          {
            href: "/home-types",
            label: "Home types available at Clairmont",
            blurb: "Rear lane townhomes, sizes and bedroom counts explained.",
          },
          {
            href: "/pricing",
            label: "Clairmont pricing details",
            blurb: "Starting prices by plan and what has been published about deposits.",
          },
        ]}
      />

      <SourcesBlock />
    </>
  );
}
