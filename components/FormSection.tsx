import type { ReactNode } from "react";
import LeadForm from "@/components/LeadForm";

type FormSectionProps = {
  anchorId?: string;
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  formHeading: string;
  location: string;
  tone?: "dark" | "light";
};

export default function FormSection({
  anchorId = "register",
  eyebrow,
  title,
  body,
  formHeading,
  location,
  tone = "dark",
}: FormSectionProps) {
  const dark = tone === "dark";
  return (
    <section
      id={anchorId}
      className={`scroll-mt-20 ${dark ? "bg-brand text-white" : "border-y border-line bg-paper"}`}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_minmax(0,440px)] lg:items-start lg:gap-14 lg:py-20">
        <div>
          {eyebrow ? (
            <p
              className={`text-[13px] font-semibold uppercase tracking-[0.14em] ${
                dark ? "text-accent-bright" : "text-accent"
              }`}
            >
              {eyebrow}
            </p>
          ) : null}
          <h2 className={`type-h2 mt-2 ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
          {body ? (
            <div className={`mt-4 space-y-3 text-[16px] leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}>
              {body}
            </div>
          ) : null}
          {dark ? (
            <p className="mt-6 max-w-md text-[14px] leading-relaxed text-white/70">
              This site is independent of Mattamy Homes. We share your details with our lead desk
              only, and you can unsubscribe from updates at any time.
            </p>
          ) : null}
        </div>
        <LeadForm heading={formHeading} location={location} />
      </div>
    </section>
  );
}
