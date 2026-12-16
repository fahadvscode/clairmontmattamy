# Keyword analysis

Built from the competitor and portal pages in `sources.md` (titles, H1/H2s and FAQ
questions were extracted from each page). No paid keyword tool was used; the
signals below are the phrases competitors actually target and the head terms a
buyer would type.

## Head terms (primary targets)

| Keyword | Target page | Notes |
|---|---|---|
| Clairmont Guelph | `/` | Brand + city; the home title and H1 |
| Clairmont by Mattamy Homes | `/` | Builder confirmed |
| Clairmont Guelph floor plans / prices | `/floor-plans`, `/pricing` | Two strongest commercial modifiers |
| Clairmont Guelph townhomes | `/home-types` | Rear lane townhomes are the only published type |
| Clairmont Guelph price list | `/pricing` | Portal pages all bait this |
| Clairmont Guelph deposit structure | `/pricing`, `/faq` | Asked by every portal; honest "not published" answer |
| Clairmont Guelph incentives | `/faq` | Same treatment |
| Clairmont Guelph location / address | `/location` | 76 Clair Road West |

## Long-tail questions (FAQ and page H2s)

Taken from portal FAQ blocks and the questions a buyer asks a sales office:

- Where is Clairmont located?
- How far is Clairmont from the University of Guelph?
- How far is Clairmont from Highway 401?
- Which schools serve Clairmont?
- What amenities are near Clairmont?
- What home types are available at Clairmont?
- What are the floor plans at Clairmont? / How big are the homes at Clairmont?
- Is parking included at Clairmont?
- How much does Clairmont cost?
- What is the deposit structure at Clairmont?
- When is occupancy at Clairmont?
- Are there incentives at Clairmont?
- What is Clairmont in Guelph?
- Who is the builder of Clairmont?
- What is the South End Community Centre?
- Is Clairmont a good investment?
- How do I register for Clairmont?

These are the exact question strings in `lib/faq.ts`; the FAQ page and support
pages match them verbatim so the question text is identical in the visible HTML
and the FAQPage JSON-LD.

## Competitor patterns

- Every strong competitor leads with price ("from $484,990" or an older
  "$512,381"), then floor plans, then deposit/incentives — the terms that convert.
- Several run FAQ blocks in JSON-LD. Few answer the commute and school questions
  with sourced numbers; that is where this site can be genuinely more useful.
- Portal pages are long but thin on sources; they repeat each other's figures and
  several are out of date on the starting price.
- Nobody explains the difference between the Bromley, Greenside End and Mirabelle
  in plain terms. The floor plans page does that plan by plan.

## On-page placement

- Title and H1 carry brand + city on every page; each support page targets one
  head term.
- H2s are the literal questions from the FAQ set where the page answers them.
- Internal links: home → each support page; support pages → related pages and a
  shared `FormSection` with `anchorId="register"`.
- Structured data: WebPage, BreadcrumbList and FAQPage; no LocalBusiness,
  RealEstateAgent or Person markup, per the compliance rules.

## Three-tier keyword map

| Tier | Phrase | Target page | Role |
|---|---|---|---|
| 1 | clairmont guelph | `/` | Primary, exact project + city |
| 1 | clairmont mattamy homes guelph | `/` | Builder-qualified primary |
| 1 | clairmont guelph prices | `/pricing` | Primary on pricing page |
| 1 | clairmont guelph floor plans | `/floor-plans` | Primary on floor plans page |
| 1 | clairmont guelph townhomes | `/home-types` | Primary on home types |
| 1 | clairmont location guelph | `/location` | Primary on location |
| 1 | clairmont guelph faq | `/faq` | Primary on FAQ |
| 2 | clairmont guelph deposit structure | `/pricing` | Secondary, high intent |
| 2 | clairmont guelph incentives | `/faq` | Secondary, high intent |
| 2 | clairmont guelph quick move-in | `/pricing` | Secondary |
| 2 | bromley / greenside end / mirabelle clairmont | `/floor-plans` | Plan-name long tails |
| 2 | clairmont guelph price list | `/pricing` | Secondary |
| 2 | clairmont guelph occupancy | `/pricing`, `/faq` | Secondary |
| 3 | how far is clairmont from university of guelph | `/location` | Question long tail |
| 3 | clairmont guelph schools | `/location` | Question long tail |
| 3 | clairmont guelph highway 401 | `/location` | Question long tail |
| 3 | south end community centre guelph | `/location` | Neighbourhood long tail |
| 3 | clairmont guelph parking | `/faq` | Question long tail |
| 3 | clairmont guelph hst rebate | `/pricing` | Question long tail |

## Gap table — what competitors have vs what this site adds

| Question a buyer asks | Covered by top-5 competitor pages | This site |
|---|---|---|
| Starting price and the three plan prices | Yes, though several quote an old $512,381 figure | Yes, current $484,990–$518,990 from the builder's pages |
| Deposit structure | Yes, as gated or estimated numbers | No figures published; says plainly that the builder has not published one and what to ask |
| Incentives | Yes, as stale or third-party offers | No figures published; explains how to verify an offer with the builder |
| Commute times to University of Guelph and Highway 401 | Rarely, unsourced | Yes, with straight-line, routing and the builder's own claim all shown |
| School assignment with board sources | Almost never | Yes, UGDSB 2027/28 boundary maps and Wellington CDSB schools |
| Transit routes and stop distance | Occasionally as a bullet | Yes, route numbers, where they run, and the 20 m stop distance |
| South End Community Centre status | Mentions it exists | Yes, facility list, location and the City's own status wording |
| Plan-by-plan comparison of the three layouts | Thin | Yes, a comparison table and a paragraph per plan |
| Quick move-in addresses and ready dates | Sometimes | Yes, all 7 from the builder's page |
| Independent ownership disclosure | Never | Yes, verbatim in the footer of every page |

## AI query set (answer passages on the page)

Each of these has a 44–64 word answer in the visible HTML and in FAQPage JSON-LD:
what is Clairmont in Guelph, where is Clairmont located, how much does Clairmont
cost, what home types are available, what are the floor plans, how big are the
homes, is parking included, what is the deposit structure, are there incentives,
when is occupancy, who is the builder, which schools serve Clairmont, how far is
the University of Guelph, how far is Highway 401, what amenities are near
Clairmont, what is the South End Community Centre, is Clairmont a good investment,
how do I register for Clairmont.

## Deliberately not targeted

- "Clairmont Guelph investment" / ROI / cap rate terms (no projections published)
- "Clairmont Guelph VIP access" / "platinum access" (competitor gating language
  that implies preference with the builder, which this site cannot offer)
- "Clairmont Guelph sold out" or any status other than the builder's "Now Selling"
