type JsonLdProps = { nodes: Record<string, unknown>[] };

// One @graph per page with stable @ids (see lib/seo.ts).
export default function JsonLd({ nodes }: JsonLdProps) {
  const payload = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(
    /</g,
    "\\u003c"
  );
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: payload }} />;
}
