import type { Metadata } from "next";
import {
  ADDRESS,
  BUILDER,
  BUILDER_URL,
  CITY,
  DATE_PUBLISHED,
  GEO,
  LAST_VERIFIED,
  PLANS,
  PROJECT_NAME,
  PROVINCE,
  PROVINCE_ABBR,
  SITE_URL,
} from "./project-data";
import type { FaqItem } from "./faq";

export const SITE_NAME = PROJECT_NAME;
export const OG_IMAGE = "/og.png";

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function idFor(path: string, fragment: string): string {
  return `${absoluteUrl(path)}#${fragment}`;
}

type PageMetaInput = { title: string; description: string; path: string };

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${PROJECT_NAME} in ${CITY}, ${PROVINCE}: independent information and VIP registration`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

// ---------- JSON-LD builders ----------

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": idFor("/", "website"),
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: `Independent information and VIP registration for ${PROJECT_NAME} in ${CITY}, ${PROVINCE}.`,
    inLanguage: "en-CA",
    publisher: { "@id": idFor("/", "organization") },
  };
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": idFor("/", "organization"),
    name: `${PROJECT_NAME} Information Site`,
    url: `${SITE_URL}/`,
    description: `An independent information website about ${PROJECT_NAME}. Not affiliated with the builder or developer.`,
  };
}

export function builderNode() {
  return {
    "@type": "Organization",
    "@id": idFor("/", "builder"),
    name: BUILDER,
    url: BUILDER_URL,
  };
}

export function projectNode() {
  return {
    "@type": ["Residence", "Place"],
    "@id": idFor("/", "project"),
    name: PROJECT_NAME,
    description: `${PROJECT_NAME} is a community of attached rear lane townhomes by ${BUILDER} at ${ADDRESS} in ${CITY}, ${PROVINCE}.`,
    url: `${SITE_URL}/`,
    brand: { "@id": idFor("/", "builder") },
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS,
      addressLocality: CITY,
      addressRegion: PROVINCE_ABBR,
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GEO.latitude,
      longitude: GEO.longitude,
    },
    containsPlace: PLANS.map((plan) => ({
      "@type": "Accommodation",
      name: `${plan.name}, ${PROJECT_NAME}`,
      numberOfBedrooms: plan.beds,
      numberOfFullBathrooms: plan.fullBaths,
      numberOfPartialBathrooms: plan.halfBaths,
      floorSize: {
        "@type": "QuantitativeValue",
        value: plan.sqft,
        unitCode: "FTK",
      },
    })),
  };
}

export function breadcrumbNode(
  path: string,
  name: string,
  parent?: { name: string; path: string }
) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: PROJECT_NAME,
      item: `${SITE_URL}/`,
    },
  ];
  if (parent) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: parent.name,
      item: absoluteUrl(parent.path),
    });
  }
  items.push({
    "@type": "ListItem",
    position: parent ? 3 : 2,
    name,
    item: absoluteUrl(path),
  });
  return {
    "@type": "BreadcrumbList",
    "@id": idFor(path, "breadcrumb"),
    itemListElement: items,
  };
}

type WebPageInput = { path: string; name: string; description: string };

export function webPageNode({ path, name, description }: WebPageInput) {
  const node: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": idFor(path, "webpage"),
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": idFor("/", "website") },
    about: { "@id": idFor("/", "project") },
    inLanguage: "en-CA",
    datePublished: DATE_PUBLISHED,
    dateModified: LAST_VERIFIED,
  };
  if (path !== "/") node.breadcrumb = { "@id": idFor(path, "breadcrumb") };
  return node;
}

export function faqNode(path: string, items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": idFor(path, "faq"),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
