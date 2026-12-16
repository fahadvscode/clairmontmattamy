// Single source of truth for every fact published on this site.
// Each value below was read from the source listed in `SOURCES` on 2026-12-15.
// Update LAST_VERIFIED only after re-checking the sources.

export const DOMAIN = "clairmontmattamy.com";
export const SITE_URL = `https://${DOMAIN}`;

export const PROJECT_NAME = "Clairmont";
export const CITY = "Guelph";
export const PROVINCE = "Ontario";
export const PROVINCE_ABBR = "ON";
export const BUILDER = "Mattamy Homes";
export const BUILDER_URL =
  "https://mattamyhomes.com/ontario/kitchener-waterloo-guelph/guelph/clairmont";

export const ADDRESS = "76 Clair Road West";
export const INTERSECTION = "Clair Road West and Gosling Gardens";
export const LOCATION_LINE = `${CITY}, ${PROVINCE}`;

export const GEO = { latitude: 43.49832, longitude: -80.19124 };

export const LAST_VERIFIED = "2026-12-15";
export const DATE_PUBLISHED = "2026-12-15";

export const COMMUNITY_STATUS = "Now Selling";

export type Plan = {
  slug: string;
  name: string;
  beds: number;
  fullBaths: number;
  halfBaths: number;
  sqft: number;
  garage: string;
  priceFrom: number;
  sourceUrl: string;
};

export const PLANS: Plan[] = [
  {
    slug: "bromley",
    name: "Bromley",
    beds: 2,
    fullBaths: 2,
    halfBaths: 1,
    sqft: 1183,
    garage: "1-car garage",
    priceFrom: 484990,
    sourceUrl: `${BUILDER_URL}/bromley`,
  },
  {
    slug: "greenside-end",
    name: "Greenside End",
    beds: 3,
    fullBaths: 1,
    halfBaths: 1,
    sqft: 1184,
    garage: "1-car garage",
    priceFrom: 518990,
    sourceUrl: `${BUILDER_URL}/greenside-end`,
  },
  {
    slug: "mirabelle",
    name: "Mirabelle",
    beds: 2,
    fullBaths: 2,
    halfBaths: 1,
    sqft: 1286,
    garage: "1-car garage",
    priceFrom: 518990,
    sourceUrl: `${BUILDER_URL}/mirabelle`,
  },
];

export const PRICE_FROM = 484990;
export const PRICE_HIGH = 518990;
export const SQFT_MIN = 1183;
export const SQFT_MAX = 1286;

export type QuickMoveIn = {
  address: string;
  plan: string;
  sqft: number;
  beds: number;
  fullBaths: number;
  halfBaths: number;
  garage: string;
  price: number;
  ready: string;
};

export const QUICK_MOVE_INS: QuickMoveIn[] = [
  {
    address: "76 Clair Road West",
    plan: "Bromley",
    sqft: 1183,
    beds: 2,
    fullBaths: 2,
    halfBaths: 1,
    garage: "1-car garage",
    price: 484990,
    ready: "April 2027",
  },
  {
    address: "62 Clair Road West",
    plan: "Bromley",
    sqft: 1183,
    beds: 2,
    fullBaths: 2,
    halfBaths: 1,
    garage: "1-car garage",
    price: 484990,
    ready: "May 2027",
  },
  {
    address: "78 Clair Road West",
    plan: "Greenside End",
    sqft: 1184,
    beds: 3,
    fullBaths: 1,
    halfBaths: 1,
    garage: "1-car garage",
    price: 518990,
    ready: "April 2027",
  },
  {
    address: "213 Gosling Gardens",
    plan: "Greenside End",
    sqft: 1184,
    beds: 3,
    fullBaths: 1,
    halfBaths: 1,
    garage: "1-car garage",
    price: 518990,
    ready: "May 2027",
  },
  {
    address: "231 Gosling Gardens",
    plan: "Greenside End",
    sqft: 1184,
    beds: 3,
    fullBaths: 1,
    halfBaths: 1,
    garage: "1-car garage",
    price: 518990,
    ready: "May 2027",
  },
  {
    address: "16-87 Poppy Drive West",
    plan: "Mirabelle",
    sqft: 1286,
    beds: 2,
    fullBaths: 2,
    halfBaths: 1,
    garage: "1-car garage",
    price: 518990,
    ready: "May 2027",
  },
  {
    address: "221 Gosling Gardens",
    plan: "Mirabelle",
    sqft: 1286,
    beds: 2,
    fullBaths: 2,
    halfBaths: 1,
    garage: "1-car garage",
    price: 518990,
    ready: "May 2027",
  },
];

export const HOME_TYPE_LABEL = "Rear lane village townhomes";
export const HOME_TYPE_SHORT = "Attached townhomes";
export const STOREYS = 3;

// Distances: straight-line from 76 Clair Road West (OpenStreetMap contributors
// via Nominatim, 2026-12-15). Drive distance and time: OSRM demo server with
// normal traffic settings, same date. Times are approximate.
export const SCHOOLS = [
  {
    name: "Bishop Macdonell Catholic High School",
    note: "About 650 m from the site at 200 Clair Road West; Wellington Catholic District School Board.",
    url: "https://www.wellingtoncdsb.ca/",
  },
  {
    name: "St. Paul Catholic School",
    note: "About 1.2 km north at 182 Clairfields Drive East; Wellington Catholic District School Board elementary school.",
    url: "https://www.wellingtoncdsb.ca/",
  },
  {
    name: "Kortright Hills Public School",
    note: "Named on the Upper Grand District School Board 2027/28 elementary boundary map for the Clair Road development area (JK to Grade 8).",
    url: "https://www.ugdsb.ca/boundary-maps/",
  },
  {
    name: "Centennial Collegiate and Vocational Institute",
    note: "Named on the Upper Grand District School Board 2027/28 secondary boundary map for the Clair Road development area (Grades 9 to 12).",
    url: "https://www.ugdsb.ca/boundary-maps/",
  },
  {
    name: "Two Rivers Secondary School",
    note: "Newer Upper Grand District School Board secondary school at 388 Arkell Road, about 2.9 km north-east of the site.",
    url: "https://www.ugdsb.ca/",
  },
];

export const TRANSIT = [
  {
    route: "Guelph Transit Route 99 Mainline",
    note: "Runs on Gordon Street between Clair Road West, the University Centre and Guelph Central Station. Clair at Gordon is the route's western end.",
  },
  {
    route: "Guelph Transit Route 16 Southgate and Route 19 Hanlon Creek",
    note: "Loop through Poppy Drive West and Clair Road West. Route 16 becomes Route 19 at Poppy at Gordon, and Route 19 becomes Route 16 at Poppy at 254 Gosling.",
  },
];

export const DISTANCES = [
  { name: "Nearest bus stop, Clair at Gosling", value: "About 20 m" },
  { name: "Longo's, 24 Clair Road West", value: "About 150 m" },
  { name: "Food Basics, 3 Clair Road West", value: "About 190 m" },
  { name: "Gosling Gardens Park", value: "About 410 m" },
  { name: "Shoppers Drug Mart, Clair Road East", value: "About 490 m" },
  { name: "South End Community Park", value: "About 790 m" },
  { name: "University of Guelph", value: "4.7 km straight line; 5.8 km and 11 minutes by car" },
  { name: "Stone Road Mall", value: "4.4 km straight line; 6.6 km and 9 minutes by car" },
  { name: "Guelph Central Station, GO and VIA Rail", value: "6.8 km straight line; 7.5 km and 13 minutes by car" },
  { name: "Guelph General Hospital", value: "8.1 km straight line; 9.0 km and 17 minutes by car" },
  { name: "Highway 401, nearest on-ramp area", value: "About 10.5 km and 13 minutes by car" },
  { name: "Hanlon Expressway", value: "About 3.1 km and 5 minutes by car" },
];

export const SECC = {
  name: "South End Community Centre",
  facts: [
    "160,000 square feet on Poppy Drive, immediately south of Bishop Macdonell Catholic High School",
    "Twin ice pads, an aquatic centre with a lap pool and teaching pool, a double gymnasium, a walking track and multi-purpose rooms",
    "Connected to South End Community Park and the Larry Pearson baseball diamonds",
  ],
  status:
    "The City of Guelph reported the building was expected to be ready to start operations in Q4 2026, and had not yet announced an opening date as of this check.",
  url: "https://guelph.ca/construction-projects/south-end-community-centre-construction/",
};

export const NEARBY = {
  grocery: [
    "Longo's, 24 Clair Road West (about 150 m)",
    "Food Basics, 3 Clair Road West (about 190 m)",
    "Zehrs, 124 Clair Road East (about 550 m)",
  ],
  parks: [
    "Gosling Gardens Park (about 410 m)",
    "South End Community Park and the South End Community Spray Park (under 1 km)",
    "Clair Park (about 910 m)",
    "Westminster Woods Park (about 1.1 km)",
  ],
  shops: [
    "Shoppers Drug Mart, 88 Clair Road East (about 490 m)",
    "Galaxy Cinemas Pergola Commons, 85 Clair Road East (about 0.7 km by car)",
    "Guelph Public Library, Westminster Square branch, 31 Farley Drive (about 560 m)",
  ],
  services: [
    "Scotiabank, TD, BMO, RBC and CIBC branches within about 400 m of the site",
    "Clair Dental Centre, 5 Clair Road West (about 240 m)",
    "Restaurants including The Keg, State & Main, Shoeless Joe's and Chuck's Roadhouse within about 650 m",
  ],
};

export const SOURCES = [
  { label: "Mattamy Homes, Clairmont community page", url: BUILDER_URL },
  { label: "Mattamy Homes, Bromley floor plan", url: `${BUILDER_URL}/bromley` },
  { label: "Mattamy Homes, Greenside End floor plan", url: `${BUILDER_URL}/greenside-end` },
  { label: "Mattamy Homes, Mirabelle floor plan", url: `${BUILDER_URL}/mirabelle` },
  { label: "City of Guelph, South End Community Centre construction", url: "https://guelph.ca/construction-projects/south-end-community-centre-construction/" },
  { label: "City of Guelph, Guelph Transit schedules and route descriptions", url: "https://guelph.ca/living/getting-around/bus/guelph-transit-schedules-and-maps/" },
  { label: "Upper Grand District School Board, boundary maps 2027/28", url: "https://www.ugdsb.ca/boundary-maps/" },
  { label: "Wellington Catholic District School Board", url: "https://www.wellingtoncdsb.ca/" },
  { label: "OpenStreetMap contributors, Nominatim and Overpass", url: "https://www.openstreetmap.org/copyright" },
  { label: "Wikipedia, Mattamy Homes", url: "https://en.wikipedia.org/wiki/Mattamy_Homes" },
];

