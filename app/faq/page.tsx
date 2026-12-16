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
import { BUILDER, CITY, LAST_VERIFIED, PROJECT_NAME, PROVINCE } from "@/lib/project-data";
import { breadcrumbNode, faqNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Clairmont FAQ: Questions Answered";
const DESCRIPTION =
  "Answers about Clairmont by Mattamy Homes in Guelph: prices, floor plans, deposits, occupancy, parking, schools, transit, incentives and registration.";
const PATH = "/faq";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const pick = (questions: string[]) =>
  questions.map((q) => {
    const item = FAQS.find((f) => f.q === q);
    if (!item) throw new Error(`Missing FAQ: ${q}`);
    return item;
  });

const GROUPS: { id: string; label: string; title: string; intro: string; questions: string[] }[] = [
  {
    id: "basics",
    label: "The basics",
    title: "Clairmont basics",
    intro: `What ${PROJECT_NAME} is, who is building it, where it sits in ${CITY} and what is around it.`,
    questions: [
      "What is Clairmont in Guelph?",
      "Who is the builder of Clairmont?",
      "Where is Clairmont located?",
      "What home types are available at Clairmont?",
      "What amenities are near Clairmont?",
      "What is the South End Community Centre?",
    ],
  },
  {
    id: "plans",
    label: "Plans and sizes",
    title: "Floor plans, sizes and parking",
    intro: "The three published layouts, their square footage, and what comes with each home.",
    questions: [
      "What are the floor plans at Clairmont?",
      "How big are the homes at Clairmont?",
      "Is parking included at Clairmont?",
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    title: "Prices, deposits and occupancy",
    intro: "What the builder has published about price, deposits, ready dates and incentives.",
    questions: [
      "How much does Clairmont cost?",
      "What is the deposit structure at Clairmont?",
      "When is occupancy at Clairmont?",
      "Are there incentives at Clairmont?",
      "Is Clairmont a good investment?",
    ],
  },
  {
    id: "location",
    label: "Location",
    title: "Commuting, highways and schools",
    intro: "Driving distances to the university and Highway 401, and which school boards cover the area.",
    questions: [
      "How far is Clairmont from the University of Guelph?",
      "How far is Clairmont from Highway 401?",
      "Which schools serve Clairmont?",
    ],
  },
  {
    id: "register",
    label: "Registering",
    title: "Registering for Clairmont updates",
    intro: "How this independent site handles registrations and what happens to your details.",
    questions: ["How do I register for Clairmont?"],
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "FAQ"),
          faqNode(PATH, FAQS),
        ]}
      />

      <PageHero
        crumbs={[{ name: "FAQ" }]}
        eyebrow="FAQ"
        title="Clairmont Questions Answered"
        lede={
          <p>
            All {FAQS.length} questions about {PROJECT_NAME} by {BUILDER} in {CITY},{" "}
            {PROVINCE}, grouped by topic and checked against the builder and public sources on{" "}
            {formatDate(LAST_VERIFIED)}. If your question is not here, register and ask us
            directly.
          </p>
        }
      >
        <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-2">
          {GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="inline-flex h-10 items-center rounded-full border border-line bg-paper px-4 text-[14px] font-semibold text-brand transition-colors hover:border-brand"
            >
              {group.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {GROUPS.map((group, index) => (
        <Section
          key={group.id}
          id={group.id}
          tone={index % 2 === 1 ? "surface" : "paper"}
          label={group.label}
          title={group.title}
          intro={<p>{group.intro}</p>}
        >
          <FaqList items={pick(group.questions)} idPrefix={`faq-${group.id}`} />
        </Section>
      ))}

      <FormSection
        anchorId="register"
        eyebrow="Ask us"
        title="Register for Clairmont VIP Access"
        body={
          <p>
            Have a question that is not answered above? Register and ask it in the notes, and we
            will add you to the {PROJECT_NAME} update list for new releases, price changes and
            quick move-in homes. Registration is free and there is no obligation to buy.
          </p>
        }
        formHeading="Ask a question and get VIP access"
        location="faq_page"
      />

      <RelatedPages
        items={[
          {
            href: "/",
            label: "Clairmont overview",
            blurb: "Prices, plans, quick move-ins and the full community summary.",
          },
          {
            href: "/floor-plans",
            label: "Clairmont floor plans",
            blurb: "Compare the Bromley, Greenside End and Mirabelle layouts.",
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
