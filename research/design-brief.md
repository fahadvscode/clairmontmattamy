# Design brief — clairmontmattamy.com

## Direction

A calm, editorial, fact-first site for one pre-construction townhome community.
It should read like a well-kept local guide rather than a sales brochure: deep
navy for confidence, a warm brick accent for the townhome cladding, cool paper
neutrals, and generous type. No stock photography of people, no stock renderings,
no "book now" urgency. The visitor's first job is to find out what this project
is, what it costs, and whether the location works for them.

The reference is Mattamy's own Clairmont palette (navy `#0B2C71`, teal `#50c2cc`),
deepened toward indigo and swapped from teal to brick so the site is clearly
independent of the builder's brand while still feeling local to the same project.

## Tokens (`app/globals.css`)

| Token | Value | Use |
|---|---|---|
| `ink` | `#0f1729` | Body and heading text on light |
| `ink-soft` | `#a9b4c8` | Secondary text on dark navy |
| `paper` | `#eef1f5` | Page background |
| `surface` | `#ffffff` | Cards and form panels |
| `line` | `#d3dae6` | Light borders |
| `line-dark` | `#2a3552` | Borders on dark |
| `brand` | `#1d2b64` | Primary buttons, links, dark panels |
| `brand-deep` | `#131c44` | Hero and footer background |
| `accent` | `#a9502c` | Kicker labels, rules, focus ring |
| `accent-bright` | `#e08a5f` | Accent on dark navy only |
| `muted` | `#47536b` | Supporting copy |

Fonts: Bricolage Grotesque (`--font-display`) for headings, Public Sans
(`--font-sans`) for body at 17px / 1.6. Headings run at `-0.03em` tracking with
`text-wrap: balance`.

Contrast, computed from the values above (WCAG 2.1):

| Pair | Ratio | Verdict |
|---|---|---|
| ink on surface | 17.87:1 | AAA |
| ink on paper | 15.78:1 | AAA |
| muted on surface | 7.73:1 | AAA |
| muted on paper | 6.82:1 | AA+ |
| accent on surface | 5.43:1 | AA |
| accent on paper | 4.79:1 | AA |
| white on brand | 13.28:1 | AAA |
| white on brand-deep | 16.44:1 | AAA |
| accent-bright on brand-deep | 6.24:1 | AA |
| ink-soft on brand-deep | 7.87:1 | AAA |

Focus ring is a 3px `accent` outline with 2px offset; selection is brand navy with
white text. `prefers-reduced-motion` removes the hero rise animation and smooth
scroll.

## Layout system

- Single-column content inside `max-w-5xl` / `max-w-6xl` containers, `px-4`
  mobile up to `px-6`.
- Home: dark hero with the H1, price-from line, address, two CTAs and the lead
  form beside it; then key facts, plans, location highlights, FAQ, sources.
- Support pages share the same shell: `PageHero` (kicker, `type-h1-page`, intro),
  stacked `Section`s with H2s written as the questions the page answers,
  `FaqList`, `FormSection` anchored at `#register`, `RelatedPages`, `SourcesBlock`.
- Header links the five support routes plus a register CTA; a `StickyCta` on
  mobile keeps "Get VIP Access" one tap away and scrolls to the nearest form.
- Plan anchors (`#bromley`, `#greenside-end`, `#mirabelle`) use `scroll-mt-24` so
  deep links from other pages land below the sticky header.

## Content design rules

- Every number is attributed. Where the builder and our routing disagree, both are
  shown with the source named.
- Missing data is stated as missing ("not published by the builder as of
  2026-12-15") rather than filled with a guess.
- FAQ answers target 40–80 words, plain language, one idea each.
- No deposit figures, no incentives, no ROI or market predictions, no false
  scarcity, no "platinum"/priority claims that the form cannot deliver. "VIP
  Access" is used only as the registration label the skill's page blueprint
  prescribes, and the copy states that registering is free and does not reserve
  a home or create priority with the builder's sales office.
- The independence disclosure appears in the footer of every page verbatim, as
  does the E.&O.E. line and the last-checked date.
- Registration copy says plainly that registering is free and does not reserve a
  home or create priority with the builder's sales office.

## What the competitors do (and what we do differently)

Portal and competitor Clairmont pages lead with gated "platinum access", run long
FAQ JSON-LD, and repeat price and incentive claims from each other — several of
which are out of date or never published by the builder. They are thin on sources
and on the commute and school questions. This site answers the same questions but
shows the working: addresses, distances, board boundary maps, City pages, and an
explicit note when the builder has not published something.

## Component inventory

`SiteHeader`, `SiteFooter`, `StickyCta`, `PageHero`, `Section`, `PlanCard`,
`FaqList`, `LeadForm`, `FormSection`, `Breadcrumbs`, `RelatedPages`,
`SourcesBlock`, `JsonLd`, `Tracking`, `TrackedLink`.

## Concept

The idea comes from the site itself: Clair Road West at Gosling Road, the
southern edge of Guelph where the 401, the Hanlon and the University of Guelph
all sit minutes apart. The design reads like a well-kept local guide — a plain
navy and paper palette, a brick accent borrowed from the townhome cladding, one
large editorial headline, and fact tables set like a reference page. Nothing on
the screen suggests a sales centre.

Two directions were rejected before this one:

- **Builder-adjacent**: Mattamy's own navy and teal (`#0B2C71` / `#50c2cc`).
  Rejected for the branding rule: it would look like the builder's own site.
- **Portal-gated**: dark full-bleed hero with a "platinum access" offer and a
  blurred price table. Rejected for compliance and for the hero check (form
  hidden behind a button, gated facts).

## Composition

- **Hero**: a two-column grid at `lg` (copy left, form right); on phones the
  order is H1, one fact line (`Mattamy Homes · From $484,990 · Apr–May 2027`),
  then the form card. The sticky header carries the register CTA at all
  widths. On phones the kicker, descriptive paragraph, fact pills, sources
  line and the three-bullet summary are display:none so the submit button
  stays on screen at 375×667; all of that copy is present from 640px up and
  the facts themselves appear in the body sections on every width.
- **Key facts**: a five-column definition list of hairlines and numbers, not
  cards.
- **Plans**: a two-column comparison table with the three plans as rows, then
  one anchored section per plan with a spec list.
- **Sources**: a numbered source block with real outbound links, visually
  separate from the sections above it.

## Motion

One load reveal only: three CSS `rise` keyframes staggered 80 ms apart on the
hero copy and the form card. `prefers-reduced-motion: reduce` sets all
animations and transitions to 0.01 ms and `scroll-behavior: auto`. Nothing
else moves; no scroll effects, no hover-only content.

## Imagery

Updated 2026-12-16, when the site owner supplied the builder's Clairmont
rendering and photograph set. Every file, its source URL and its licence note
are listed in `research/imagery.md`, and the image metadata lives in
`lib/project-data.ts` (`HERO_IMAGE`, `GALLERY`, `ELEVATIONS`, `SITE_PLAN`,
`AREA_MAP`).

- **Hero (section 2b):** one full-strength photograph, `public/images/hero.jpg`,
  a street rendering of the Clairmont townhome blocks. `next/image` with `fill`,
  `priority`, `sizes="100vw"` and `object-position: center 32%`. A `.hero-scrim`
  gradient in `app/globals.css` runs from about 68% dark at the left to 16% at
  the right, so the white headline sits on the houses and the houses stay
  visible beside the form. The band is only as tall as the form (`lg:pt-14`,
  `lg:pb-12`, `lg:items-center`), never `100vh`.
- **Gallery band (section 2c):** after the location band, six figures
  (`GALLERY`): the porch walkway, the pond, a kitchen interior, downtown Guelph,
  transit and groceries. The first figure spans two columns from `sm` up. Every
  rendering caption ends "Artist's concept. E.&O.E.".
- **Elevations:** the seven unit-outlined elevations are published on
  `/floor-plans` in their own section, each captioned with the same artist's
  concept line.
- **Maps:** the site plan and the south Guelph aerial map are in the footer,
  image beside a left-aligned caption. Neither map is used in the hero or the
  location band.
- **Not used:** the builder's logo and the three OneTrust consent-widget files
  stay in `research/assets/`, outside `public/`, per the zero-branding rule.
- **Cost:** one priority image on the home route, all other images lazy, AVIF
  and WebP through `next/image`. Text stays the largest object on the page.

## Anti-slop checklist

| Check | Result |
|---|---|
| H1 is the largest object and is the LCP element | Pass — text LCP, 0.6 s desktop / 2.5 s mobile |
| No uppercase eyebrow strip *above* the H1 (the kicker sits inside the copy block) | Pass — kicker is a 12px line, not a letter-spaced strip over a centred headline |
| No cream + serif, no near-black + neon, no purple gradient buttons | Pass |
| No three identical icon cards | Pass — sections vary: table, definition list, prose, FAQ |
| No hero animation longer than one short reveal | Pass — 0.55 s, once |
| No stock skyline, no big number with a small label | Pass |
| Form card is the highest-contrast object on screen | Pass — white on paper with a shadow and a navy button |
| Form fields identical in every instance | Pass — one `LeadForm`, same order, labels, placeholders, consent, button |
| Facts shown as tables or lists, not prose paragraphs only | Pass |
| No "luxury", "unparalleled", "once-in-a-lifetime" | Pass |
| Disclaimer and E.&O.E. verbatim on every page | Pass — `SiteFooter` |
| 44px tap targets, 8px spacing | Pass — header CTA 44px, submit 52px, broker toggles 44px, inputs 52px |
| Contrast ≥ 4.5:1 body, ≥ 3:1 large | Pass — table above; Lighthouse accessibility 100 |
| Visible focus ring, reduced-motion honoured | Pass — 3px accent outline, media query in `globals.css` |

## Search, answer engines and mobile

- H1 on `/` is `Clairmont Townhomes in Guelph`; support pages use `type-h1-page`
  with the page's primary keyword and city.
- Every buyer question has a 40–80 word answer in the server HTML and the same
  string in `FAQPage` JSON-LD (18 questions, 46–64 words each on `/faq`).
- Facts stay as real tables, definition lists and `<strong>`-led prose; no fact
  is inside an image, a canvas, or a client-only fetch.
- `llms.txt` repeats the same project name, address, prices, dates and plan
  names as the visible page and the JSON-LD.
- At 375px the page has no horizontal scroll (`scrollWidth === innerWidth` at
  320, 375, 390, 768 and 1280), the wide floor-plan table scrolls inside its
  own `overflow-x-auto` wrapper, and the hero submit button ends at y = 661 of
  a 667px viewport.
