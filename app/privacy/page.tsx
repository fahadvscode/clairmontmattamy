import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { formatDate } from "@/lib/format";
import { BUILDER, DOMAIN, LAST_VERIFIED, PROJECT_NAME, SITE_URL } from "@/lib/project-data";
import { breadcrumbNode, pageMetadata, webPageNode } from "@/lib/seo";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How this independent Clairmont information site collects, uses and protects the details you submit through its registration form.";
const PATH = "/privacy";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const UPDATED = formatDate(LAST_VERIFIED);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        nodes={[
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode(PATH, "Privacy Policy"),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Privacy Policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        lede={
          <p>
            This policy explains how {DOMAIN} handles personal information. This site is an
            independent information and registration website about {PROJECT_NAME} and is not
            affiliated with {BUILDER}. We collect only what we need to answer your request and
            send the updates you ask for. Last updated {UPDATED}.
          </p>
        }
      />

      <Section
        id="collect"
        label="What we collect"
        title="Information we collect"
        intro={
          <p>
            We collect personal information in one way: when you choose to submit the
            registration form on this site.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            The registration form asks for your first and last name, email address, phone number,
            whether you are a real estate broker, and your consent to receive updates. The form
            also records the page you were on, the time of your submission, and any advertising
            parameters in the link you arrived through, such as utm source or campaign values.
            We use those technical details only to understand which pages and campaigns send
            people to this site.
          </p>
          <p>
            We do not ask for your date of birth, social insurance number, banking details,
            identification documents or any financial information. Please do not include such
            details in any message to us. If you use a browser with tracking protection, no
            personal information is collected from you unless you submit a form.
          </p>
        </div>
      </Section>

      <Section
        id="use"
        tone="surface"
        label="How we use it"
        title="How we use your information"
        intro={
          <p>
            Your details are used to respond to your inquiry about {PROJECT_NAME} and to send the
            updates you asked for. That is the core purpose.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            Specifically, we use your name, email and phone number to contact you about{" "}
            {PROJECT_NAME} pricing, floor plans, releases, incentives or quick move-in homes, and
            to pass your request to our lead desk so someone can follow up. We may send you
            emails or text messages about this community. Each message tells you how to
            unsubscribe, and you can withdraw your consent at any time.
          </p>
          <p>
            We do not sell your personal information. We share it with our lead desk and the
            service providers that run this website&rsquo;s hosting, form handling and, where
            enabled, advertising measurement. Those providers act on our instructions and are
            required to protect your information. If you ask us to remove your details, we will
            do so and stop further contact.
          </p>
        </div>
      </Section>

      <Section
        id="cookies"
        label="Cookies and analytics"
        title="Cookies, analytics and advertising tags"
        intro={
          <p>
            This site loads analytics only when the operator has configured it. When it is
            enabled, the tags below may set cookies in your browser.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            If Google Tag Manager, Google Analytics 4 or the Meta Pixel is configured for this
            site, those services may collect information about your visit, such as pages viewed,
            the site that referred you, your device type and approximate location, and may set
            cookies or similar technologies to measure advertising. We do not send the contents
            of the registration form to those services. You can block cookies in your browser
            settings or use the opt-out tools those providers publish.
          </p>
          <p>
            We do not use cookies to make decisions about you or to show you content based on
            sensitive personal information.
          </p>
        </div>
      </Section>

      <Section
        id="rights"
        tone="surface"
        label="Your rights"
        title="Access, correction, withdrawal and retention"
        intro={
          <p>
            Canadian privacy law, including the Personal Information Protection and Electronic
            Documents Act, gives you the right to access the personal information we hold about
            you and to ask us to correct it.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            You can ask us to confirm what we hold, correct anything inaccurate, or delete your
            details. You can also withdraw your consent to receive updates at any time, either by
            using the unsubscribe link in a message or by contacting us. If you withdraw consent,
            we may still need to keep a record that you asked us not to contact you.
          </p>
          <p>
            We keep registration details only as long as they are needed to answer your inquiry
            and send the updates you requested, or as required by law. We protect the information
            with reasonable safeguards, including restricting access to our lead desk and service
            providers. No method of transmission over the internet is completely secure, so please
            do not send sensitive information through the form.
          </p>
          <p>
            To make a privacy request, use the{" "}
            <Link
              href="/#vip"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              registration form
            </Link>{" "}
            and state that your message is a privacy request. If you are not satisfied with our
            response, you may contact the Office of the Privacy Commissioner of Canada.
          </p>
        </div>
      </Section>

      <Section
        id="changes"
        label="Changes"
        title="Changes to this policy"
        intro={
          <p>
            We may update this policy as the site or the services behind it change. The date at
            the top of this page shows when it was last checked.
          </p>
        }
      >
        <div className="max-w-3xl space-y-4 text-[17px] leading-relaxed text-muted">
          <p>
            This site is an independent information website about {PROJECT_NAME} at {SITE_URL}.
            It is not the builder, developer or sales office, and the builder has its own privacy
            practices for the information you share with it directly. If you contact {BUILDER}
            through its website or sales team, the builder&rsquo;s privacy policy applies to that
            information.
          </p>
          <p>
            See also the{" "}
            <Link
              href="/terms"
              className="font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              Terms of Use
            </Link>{" "}
            for this site.
          </p>
        </div>
      </Section>
    </>
  );
}
