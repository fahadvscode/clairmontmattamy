import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  label?: string;
  title: string;
  intro?: ReactNode;
  tone?: "paper" | "surface" | "none";
  children: ReactNode;
  tight?: boolean;
};

export default function Section({
  id,
  label,
  title,
  intro,
  tone = "paper",
  children,
  tight = false,
}: SectionProps) {
  const bg =
    tone === "surface" ? "border-y border-line bg-surface" : tone === "paper" ? "bg-paper" : "";
  const pad = tight ? "py-10 lg:py-14" : "py-14 lg:py-20";
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className={`scroll-mt-20 ${bg}`}
    >
      <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${pad}`}>
        {label ? (
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">
            {label}
          </p>
        ) : null}
        <h2
          id={id ? `${id}-title` : undefined}
          className={`type-h2 max-w-2xl text-ink ${label ? "mt-2" : ""}`}
        >
          {title}
        </h2>
        {intro ? (
          <div className="mt-4 max-w-2xl space-y-3 text-[17px] leading-relaxed text-muted">
            {intro}
          </div>
        ) : null}
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}
