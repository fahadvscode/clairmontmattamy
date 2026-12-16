# Unverified list — do not publish until confirmed

Anything on this list was either not published by the builder, or published only by
a third-party portal. The site must not repeat these as fact. Each is handled on the
site by saying plainly that the detail is not published and pointing readers to the
builder.

| Item | Why it is unverified | How the site handles it |
|---|---|---|
| Deposit structure | Not published on mattamyhomes.com/clairmont or the plan pages on 2026-12-15. Third-party sites show generic or estimated schedules. | Pricing page states no deposit schedule is published and shows the builder's contact points. FAQ answer says the same. |
| Sales incentives / promotions | Not published by the builder. A competitor lists a "$5,000 holiday savings" offer and "lower deposits"; another lists a $512,381 price. Neither is on the builder's site. | FAQ says no incentive is published and warns that third-party offers may be out of date or conditional. |
| Occupancy for future releases | Only the 7 quick move-in dates (April and May 2027) are published. | Pricing and FAQ quote only the published quick move-in dates and say future-release occupancy is set per release. |
| Total unit count and site plan phases | Not published by the builder. | Not stated. |
| Maintenance / POTL fees and what they cover | Not published. | Not stated; noted as something to confirm with the builder. |
| Ceiling heights, finishes, appliance and HVAC specs, EV rough-in | Not reliably published per plan. | Not stated. |
| Parking beyond the one-car garage | Only the one-car garage is confirmed. Visitor parking and driveway limits are not published. | FAQ answers only the garage fact and says visitor and driveway details are set by the builder. |
| School assignment (firm) | Water boards publish by boundary map; assignments can change and are confirmed at move-in. Catholic and public boards differ and French boards are separate. | Location page quotes the 2027/28 UGDSB boundary map and names the Catholic schools, with a note to confirm with the boards. |
| Rental and resale projections, ROI, cap rates, market forecasts | Nothing in Ontario's pre-construction market can be verified from a builder page, and publishing projections is out of scope. | No numbers are published. FAQ explicitly declines to predict returns. |
| South End Community Centre opening date | City page said the building was expected to be ready to start operations in Q4 2026 with no opening date announced. | Location page quotes exactly that wording and links the City page. |
| Highway 401 drive time | The builder says less than 10 minutes; our OSRM routing returns about 13 minutes to the nearest 401 access. | Both figures are shown and the source is named. |
| Guelph Transit route numbers and exact routing | Routes and stops can be adjusted. | Location page notes to confirm current routing on the City of Guelph site. |
| Enhanced HST rebate | Mentioned by the builder and third-party portals as conditional. | Home page and pricing note that rebate eligibility rules are announced by government and must be confirmed with the builder. |

## Rule for future updates

If any item above is later confirmed on the builder's own site, add it to
`research/verified-data.md` with the source and date, then update `lib/project-data.ts`
and `lib/faq.ts`, and bump `LAST_VERIFIED`.
