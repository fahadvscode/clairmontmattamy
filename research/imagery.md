# Clairmont imagery

All 27 files were supplied by the site owner on 2026-12-16, downloaded from the
public bucket that serves the builder's Clairmont listing assets
(`https://images.preconfactory.com/storage/v1/object/public/rental-documents/`).
Nothing is hotlinked: every file is stored in the repo.

- **Licence:** supplied by the site owner. The renderings are marked "Artist's
  concept. E.&O.E." wherever they appear, per design-system.md section 6. Before
  launch, confirm permission to publish the builder's renderings, or replace them
  with licensed photography.
- **Alt text:** every image carries a descriptive `alt` naming the project and
  what is shown. Decorative repeats are not used.
- **Sizes:** `width`/`height` come from the source files and are set in
  `lib/project-data.ts` (`HERO_IMAGE`, `GALLERY`, `ELEVATIONS`, `SITE_PLAN`,
  `AREA_MAP`).

## Renaming map (source bucket filename -> file in the repo)

| Source file | Repo path | What it shows |
| --- | --- | --- |
| `1797444033227_19_121127_50420.jpeg` | `public/images/hero.jpg` | Streetscape rendering of the Clairmont townhome blocks (hero, 2000×1000) |
| `1797444033227_21_121129_50420.jpeg` | `public/images/entry.jpg` | Front porches and pedestrian walkway |
| `1797444033227_20_121128_50420.jpeg` | `public/images/pond.jpg` | Townhomes facing the stormwater management pond |
| `1797444033225_8_88632_50420.jpg` | `public/images/kitchen.jpg` | Kitchen interior |
| `1797444033223_0_19901_50420.jpg` | `public/images/downtown-guelph.jpg` | Downtown Guelph street photograph |
| `1797444033225_9_90866_50420.jpg` | `public/images/transit.jpg` | Parent and child on a city bus |
| `1797444033225_10_90867_50420.jpg` | `public/images/groceries.jpg` | Grocery store produce aisle |
| `1797444033227_22_163163_50420.jpeg` | `public/images/site-plan.jpg` | Site plan, blocks 1 to 9 at Gosling Gardens and Poppy Drive West |
| `1797444033226_18_121126_50420.jpeg` | `public/images/area-map.jpg` | Aerial map of south Guelph with the site outlined |
| `1797444033225_11_119921_50420.jpeg` | `public/images/elevations/elevation-1.jpg` | Elevation, one unit outlined |
| `1797444033226_12_119922_50420.jpeg` | `public/images/elevations/elevation-2.jpg` | Elevation, one unit outlined |
| `1797444033226_13_119926_50420.jpeg` | `public/images/elevations/elevation-3.jpg` | Elevation, one unit outlined |
| `1797444033226_14_119927_50420.jpeg` | `public/images/elevations/elevation-4.jpg` | Elevation, one unit outlined |
| `1797444033226_15_119931_50420.jpeg` | `public/images/elevations/elevation-5.jpg` | Elevation, one unit outlined |
| `1797444033226_16_119933_50420.jpeg` | `public/images/elevations/elevation-6.jpg` | Elevation, one unit outlined |
| `1797444033226_17_119938_50420.jpeg` | `public/images/elevations/elevation-7.jpg` | Elevation, one unit outlined |
| `1797444033224_1_39091_50420.jpg` | `public/images/icons/icon-condo.jpg` | Condo / apartment amenity icon |
| `1797444033224_2_39125_50420.jpg` | `public/images/icons/icon-golf.jpg` | Golf amenity icon |
| `1797444033224_3_47550_50420.jpg` | `public/images/icons/icon-school.jpg` | School (graduation cap) icon |
| `1797444033224_4_63799_50420.jpg` | `public/images/icons/icon-park.jpg` | Park and trails icon |
| `1797444033224_5_69511_50420.jpg` | `public/images/icons/icon-highway.jpg` | Highway icon |
| `1797444033224_6_70191_50420.jpg` | `public/images/icons/icon-shopping.jpg` | Shopping icon |
| `1797444033224_7_70192_50420.jpg` | `public/images/icons/icon-appliances.jpg` | Kitchen appliance icon |
| `1797444033227_23_MattamyLogo.svg` | `research/assets/mattamy-logo.svg` | Builder logo — never used on the site (zero-branding rule) |
| `1797444033227_24_ot_close.svg` | `research/assets/onetrust-close.svg` | OneTrust consent widget close icon — not used |
| `1797444033227_25_ot_company_logo.png` | `research/assets/onetrust-logo.png` | OneTrust consent widget logo — not used |
| `1797444033227_26_powered_by_logo.svg` | `research/assets/onetrust-powered-by.svg` | OneTrust "powered by" mark — not used |

The last four files are vendor and builder branding. design-inspiration.md
section 2b and SKILL.md section 2 forbid using the builder's logo as the site
logo, so they live in `research/assets/` (outside `public/`, so they are never
deployed).

## Where each image is used

- `hero.jpg` — home page hero, section 2b band: `fill`, `priority`,
  `sizes="100vw"`, `object-position: center 32%`, with the `.hero-scrim`
  gradient in `app/globals.css` (about 68% at the left, 16% at the right).
- `GALLERY` (entry, pond, kitchen, downtown, transit, groceries) — home page
  gallery band after the location band.
- `ELEVATIONS` (7) — `/floor-plans` elevations section.
- `SITE_PLAN`, `AREA_MAP` — site footer, image beside a left-aligned caption
  (design-inspiration.md sections 2b and 2c: a map image never goes in the hero).
- `icons/*` — stored for future use; not rendered, so the site keeps no row of
  icon cards.
