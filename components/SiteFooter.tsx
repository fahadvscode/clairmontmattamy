import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import {
  ADDRESS,
  AREA_MAP,
  BUILDER,
  BUILDER_URL,
  CITY,
  DOMAIN,
  LAST_VERIFIED,
  PROJECT_NAME,
  PROVINCE,
  SITE_PLAN,
} from "@/lib/project-data";

const EXPLORE = [
  { href: "/", label: "Home" },
  { href: "/home-types", label: "Home Types & Sizes" },
  { href: "/floor-plans", label: "Floor Plans" },
  { href: "/pricing", label: "Pricing & Deposit Structure" },
  { href: "/location", label: "Location & Neighbourhood" },
  { href: "/faq", label: "FAQ" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-soft">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
        <div>
          <p className="font-display text-[1.4rem] font-bold leading-none tracking-tight text-white">
            {PROJECT_NAME}
          </p>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed">
            Independent information about {PROJECT_NAME}, a {BUILDER} townhome community at{" "}
            {ADDRESS}, {CITY}, {PROVINCE}.
          </p>
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-ink-soft">
            About this site: {DOMAIN} is an independent information and registration site about{" "}
            {PROJECT_NAME}. It is not the builder, developer or sales office, and it was written
            from publicly available sources.
          </p>
          <a
            href={BUILDER_URL}
            rel="noopener"
            target="_blank"
            className="mt-4 inline-flex text-[15px] font-semibold text-accent-bright underline underline-offset-4 hover:text-white"
          >
            Official {BUILDER} page
          </a>
        </div>

        <nav aria-label="Explore">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">Explore</p>
          <ul className="mt-3 space-y-2">
            {EXPLORE.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[15px] hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">Legal</p>
          <ul className="mt-3 space-y-2">
            {LEGAL.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[15px] hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line-dark">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6">
          {[SITE_PLAN, AREA_MAP].map((image) => (
            <figure
              key={image.src}
              className="grid gap-4 sm:grid-cols-[minmax(0,340px)_minmax(0,1fr)] sm:items-center sm:gap-6"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-line-dark bg-brand-deep">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 340px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-[14px] leading-relaxed text-ink-soft">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="mx-auto w-full max-w-6xl space-y-2 px-4 py-6 text-[13px] leading-relaxed sm:px-6">
          <p>
            {DOMAIN} is an independent information website about {PROJECT_NAME}. It is not owned,
            operated, or endorsed by the builder or developer, and is not the project&rsquo;s sales
            office. Builder names and project names are used for identification only and belong to
            their respective owners.
          </p>
          <p>
            Prices and specifications subject to change without notice, E.&amp;O.E. Renderings and
            images are artist&rsquo;s concept only. Square footages, dimensions, and features are
            approximate; verify all details with the builder before purchasing.
          </p>
          <p>Facts on this site were last checked {formatDate(LAST_VERIFIED)}.</p>
          <p>
            &copy; {LAST_VERIFIED.slice(0, 4)} {PROJECT_NAME} information site.
          </p>
        </div>
      </div>
    </footer>
  );
}
