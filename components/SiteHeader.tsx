import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { CITY, PROJECT_NAME, PROVINCE_ABBR } from "@/lib/project-data";

const NAV = [
  { href: "/home-types", label: "Home Types" },
  { href: "/floor-plans", label: "Floor Plans" },
  { href: "/pricing", label: "Pricing" },
  { href: "/location", label: "Location" },
  { href: "/faq", label: "FAQ" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur">
      <div className="mx-auto flex h-12 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-[1.35rem] font-bold leading-none tracking-tight text-ink">
            {PROJECT_NAME}
          </span>
          <span className="hidden text-[13px] font-medium text-muted sm:inline">
            {CITY}, {PROVINCE_ABBR}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-ink transition-colors hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <TrackedLink
          href="/#register"
          ctaLocation="header"
          className="flex h-11 shrink-0 items-center rounded-xl bg-brand px-4 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep"
        >
          Get VIP Access
        </TrackedLink>
      </div>
    </header>
  );
}
