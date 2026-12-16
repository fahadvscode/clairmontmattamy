import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { formatDate } from "@/lib/format";
import { ADDRESS, BUILDER, CITY, DOMAIN, LAST_VERIFIED, PROJECT_NAME, PROVINCE } from "@/lib/project-data";
import { breadcrumbNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Terms of Use";
const DESCRIPTION =
  "Terms for using this independent Clairmont information site: no offer, accuracy, builder facts, limits of liability and Ontario governing law.";
const PATH = "/terms";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const UPDATED = formatDate(LAST_VERIFIED);

export default function TermsPage() {
  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "Terms of Use"),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Terms of Use" }]}
        eyebrow="Legal"
        title="Terms of Use"
        lede={
          <p>
            These terms apply to {DOMAIN}, an independent information and registration website
            about {PROJECT_NAME} in {CITY}, {PROVINCE}. By using this site you agree to them. This
            site is not affiliated with, endorsed by or operated by {BUILDER}. Last updated{" "}
            {UPDATED}.
          </p>
        }
      />

      <Section
        id="independent"
        label="Independent site"
        title="This site is independent of the builder"
        intro={
          <p>
            {DOMAIN} is an information website. It is not the builder, the developer, the sales
            office or an agent acting for {BUILDER}.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            We publish publicly available details about {PROJECT_NAME} at {ADDRESS} in {CITY},
            along with our own checked distances, transit notes and general buying information.
            Nothing on this site is an offer to sell, a solicitation of an offer to buy, or a
            representation made on behalf of {BUILDER}. Any purchase is governed solely by the
            builder&rsquo;s purchase agreement.
          </p>
          <p>
            Information you submit through the registration form goes to our lead desk and is used
            as described in the{" "}
            <Link
              href="/privacy"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              Privacy Policy
            </Link>
            . Registering on this site does not reserve a home or create priority with the
            builder&rsquo;s sales office.
          </p>
        </div>
      </Section>

      <Section
        id="accuracy"
        tone="surface"
        label="Accuracy"
        title="Information, prices and availability"
        intro={
          <p>
            We check facts against the sources listed on each page and date them with the day of
            the last check, but details about new homes change often and can change without
            notice.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Prices, sizes, floor plans, features, incentives, ready dates and availability are set
            by the builder and described here as published on the date shown. Errors and omissions
            are excepted. E.&amp;O.E. Where this site and the builder differ, the builder&rsquo;s
            written information and your purchase agreement govern. Confirm anything that matters
            with {BUILDER} before you make a decision.
          </p>
          <p>
            Driving distances and travel times come from routing data and assume normal traffic;
            they are approximate. School assignment depends on your exact address and can change,
            so confirm it with the Wellington Catholic District School Board or the Upper Grand
            District School Board. Renderings and illustrations are artist&rsquo;s concept only.
          </p>
        </div>
      </Section>

      <Section
        id="advice"
        label="No advice"
        title="Not financial, legal or investment advice"
        intro={
          <p>
            This site is general information. It is not financial, tax, legal or investment
            advice, and it makes no projection about resale value, rent or appreciation.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Buying a new home involves decisions that depend on your own circumstances. Speak with
            a licensed real estate lawyer, a mortgage professional and, where relevant, a tax or
            financial adviser before you sign a purchase agreement or pay a deposit.
          </p>
          <p>
            If you are a real estate broker, you are responsible for your own duties to your
            clients and for confirming any information before relying on it.
          </p>
        </div>
      </Section>

      <Section
        id="limitations"
        tone="surface"
        label="Site use"
        title="Links, ownership and limits of liability"
        intro={
          <p>
            We link to builder, City, school board and other third-party websites for reference.
            We do not control those sites and are not responsible for their content.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            The text and layout of this site are provided for your personal, non-commercial use.
            Builder and project names, logos and plan names belong to their respective owners and
            are used here for identification only. You may not copy this site&rsquo;s content in a
            way that suggests it comes from {BUILDER} or that this site is the builder&rsquo;s
            sales channel.
          </p>
          <p>
            This site is provided on an &ldquo;as is&rdquo; basis. To the extent permitted by law,
            we are not liable for any loss arising from reliance on the information on this site.
            These terms are governed by the laws of the Province of Ontario and the federal laws
            of Canada that apply in Ontario.
          </p>
          <p>
            We may change these terms as the site changes. The date at the top of this page shows
            when they were last checked. Questions can be sent through the{" "}
            <Link
              href="/#vip"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              registration form
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
