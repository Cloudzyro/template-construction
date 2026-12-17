// Everything on the site comes from this file: your business details, services,
// projects, process, areas and memberships. Edit it and rebuild.

export const site = {
  name: "Hollins Build",
  shortName: "Hollins",
  tagline: "Extensions, loft conversions and renovations in Bristol",
  description:
    "Hollins Build is a family building firm doing kitchens, bathrooms, extensions, loft conversions and new homes across Bristol and Bath since 2009.",
  phone: "0117 496 0410",
  email: "quotes@hollinsbuild.example",
  address: { street: "Unit 7, Albert Crescent", city: "Bristol", postal: "BS2 0XW" },
  hours: "Monday to Friday, 7.30am to 4.30pm",
  social: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "Facebook", url: "https://facebook.com/" },
  ],
};

// Placeholder numbers: replace with your own membership and policy details.
export const licensing = {
  items: [
    { label: "Federation of Master Builders", value: "Member 000000 (placeholder)" },
    { label: "Public liability", value: "£5,000,000 per claim" },
    { label: "Employer's liability", value: "Covers every crew member" },
    { label: "Workmanship guarantee", value: "2 years on our work, in writing" },
  ],
  note: "Membership and policy numbers shown are placeholders for this template. Insurance certificates are sent with every signed contract.",
};

export const home = {
  heroTitle: "Extensions and renovations, built by our own crew",
  heroText:
    "Kitchens, bathrooms, extensions and loft conversions across Bristol and Bath. We handle planning and building regs, and build with our own joiners, a fixed schedule and one person who answers your calls.",
  stats: [
    { value: "17", label: "Years building in Bristol" },
    { value: "310+", label: "Projects finished" },
    { value: "14", label: "People on our own crew" },
  ],
  ctaTitle: "Tell us about the project",
  ctaText: "Send a few details and a photo or two. We'll call within two working days to arrange a site visit, which is free.",
};

export type Service = { slug: string; name: string; summary: string; scope: string[]; typical: string };

export const services: Service[] = [
  {
    slug: "kitchens",
    name: "Kitchens",
    summary: "Layouts that work, units fitted level, and worktops templated after the units are in, not before.",
    scope: ["Layout and unit design", "Knocking through and steel beams", "Electrics, plumbing and extraction", "Tiling, worktops and joinery"],
    typical: "6 to 10 weeks, £30,000 to £80,000",
  },
  {
    slug: "baths",
    name: "Bathrooms",
    summary: "Walk-in showers, underfloor heating and properly tanked walls, tested before a tile goes on.",
    scope: ["Full strip-out to the studs", "Tanking with a flood test", "Tiling, glass and sanitaryware", "Extraction sized to the room"],
    typical: "3 to 5 weeks, £14,000 to £35,000",
  },
  {
    slug: "additions",
    name: "Extensions",
    summary: "Rear, side return and two-storey extensions that look like they were always part of the house.",
    scope: ["Drawings, planning and structural engineer", "Foundations and party wall notices", "Brickwork and roofing to match", "Heating and electrics extended"],
    typical: "3 to 6 months, from £90,000",
  },
  {
    slug: "new-homes",
    name: "New homes",
    summary: "One to three homes a year, built on your plot to your plans or ours.",
    scope: ["Plot and budget review", "Planning, building regs and warranty", "Our own groundwork and joinery crews", "One project lead from start to keys"],
    typical: "9 to 14 months",
  },
  {
    slug: "basements",
    name: "Loft conversions",
    summary: "Dormer and hip-to-gable lofts with proper stairs and fire doors, so the new bedroom is signed off by building control.",
    scope: ["Structural survey first", "Steels, dormer and roof windows", "Insulation and fire protection", "En-suite bathrooms"],
    typical: "6 to 10 weeks, £55,000 to £85,000",
  },
  {
    slug: "decks-porches",
    name: "Garden rooms and porches",
    summary: "Insulated garden rooms and brick or oak porches that sit well with the house.",
    scope: ["Ground screws or concrete bases", "Cedar cladding or brick to match", "Green or tiled roofs", "Power and heating"],
    typical: "2 to 5 weeks, £15,000 to £45,000",
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: "kitchen" | "bath" | "addition" | "porch";
  town: string;
  year: number;
  duration: string;
  budget: string;
  summary: string;
  before: string;
  after: string;
  work: string[];
  quote?: { text: string; name: string };
};

// Sample projects written for this template. Replace with your own.
export const projects: Project[] = [
  {
    slug: "berkeley-road-kitchen",
    title: "An open kitchen on Berkeley Road",
    kind: "kitchen",
    town: "Bishopston",
    year: 2026,
    duration: "10 weeks",
    budget: "£62,000 to £68,000",
    summary: "A closed-off 1930s galley kitchen opened to the dining room with a hidden steel, an island seating four and a pantry wall.",
    before: "A narrow galley with dark units, a boxed-in chimney breast and one window over the sink.",
    after: "The wall to the dining room gone, a steel hidden in the ceiling, oak-fronted units and a 2.7-metre island.",
    work: [
      "Removed a load-bearing wall and set a steel on new padstones, signed off by building control",
      "Moved the boiler flue that ran up the old chimney breast",
      "New consumer unit to carry an induction hob",
      "Templated quartz after the units were fitted, so every joint lines up",
    ],
    quote: { text: "They told us the steel would take two days and it took two days. Every date held after that, too.", name: "Sample review, Berkeley Road homeowner" },
  },
  {
    slug: "redland-grove-bathroom",
    title: "A walk-in shower room on Redland Grove",
    kind: "bath",
    town: "Redland",
    year: 2026,
    duration: "5 weeks",
    budget: "£24,000 to £28,000",
    summary: "A cramped bathroom with an acrylic bath became a level-access shower, a double basin and underfloor heating.",
    before: "A bath with a shower over it, a single basin and an extractor fan that vented into the loft.",
    after: "A level-access shower with a linear drain, a 1,800mm vanity unit and a fan ducted outside.",
    work: [
      "Dropped the floor between the joists for a level entry",
      "Tanking on every wet wall with a 24-hour flood test",
      "Electric underfloor heating on its own thermostat",
      "Ducted the new fan through the roof and sealed the old loft vent",
    ],
  },
  {
    slug: "henleaze-extension",
    title: "A two-storey extension in Henleaze",
    kind: "addition",
    town: "Henleaze",
    year: 2025,
    duration: "6 months",
    budget: "£185,000 to £205,000",
    summary: "A kitchen and family room below and a main bedroom suite above, matched to a 1920s semi down to the brick bond.",
    before: "A three-bedroom 1920s semi with a lean-to at the back and one bathroom upstairs.",
    after: "A 63 square metre extension with a kitchen and family room, a main bedroom suite and a second bathroom.",
    work: [
      "Trench-fill foundations beside the original footings, agreed with building control",
      "Matched the roof pitch, the clay tiles and the Flemish bond brickwork",
      "Party wall agreements with both neighbours before work started",
      "Kept the original back door as the way through between old and new",
    ],
    quote: { text: "People who visit can't tell where the old house ends. That was the whole point.", name: "Sample review, Henleaze homeowner" },
  },
  {
    slug: "long-ashton-garden-room",
    title: "A garden room in Long Ashton",
    kind: "porch",
    town: "Long Ashton",
    year: 2025,
    duration: "4 weeks",
    budget: "£32,000 to £36,000",
    summary: "Rotting decking replaced by an insulated garden room with a cedar-clad front and room for a desk and a sofa.",
    before: "Softwood decking with soft boards, a sagging pergola and no shade in the afternoon.",
    after: "A 5 by 4 metre garden room with a sedum roof, cedar cladding, bifold doors and its own heating.",
    work: [
      "Ground screws instead of concrete, so the oak's roots were left alone",
      "Kept under 2.5 metres high so it didn't need planning permission",
      "Armoured cable from the house on its own circuit",
      "Removable insect screens for the summer",
    ],
  },
];

export const process = [
  { title: "Call and site visit", text: "A short call, then we walk round the house with you, measure and take photos. No charge." },
  { title: "Design and fixed quote", text: "Drawings, choices and an itemised quote. The price is fixed once you've chosen finishes." },
  { title: "Planning and schedule", text: "We handle planning, building regulations and party wall notices, and give you a week-by-week schedule before anything comes out." },
  { title: "Build", text: "Our own crew on site every working day, with a Friday update from your project lead." },
  { title: "Snagging and guarantee", text: "We go through the snagging list together, hand over the building control certificate and stand behind the work for two years." },
];

export const areas = {
  intro: "We build within about 20 miles of our yard in Bristol. Further out for extensions and new homes, so ask.",
  towns: [
    { name: "Bristol", note: "Home base" },
    { name: "Bath" },
    { name: "Keynsham" },
    { name: "Portishead" },
    { name: "Clevedon" },
    { name: "Thornbury" },
    { name: "Yate" },
    { name: "Nailsea" },
    { name: "Long Ashton" },
    { name: "Chew Magna", note: "Extensions and new homes" },
  ],
};

export const about = {
  title: "A builder with its own crew",
  paragraphs: [
    "Tom Hollins started the company in 2009 with a van, a trailer and a crew of three. Today there are fourteen of us, and we still do our own groundwork, joinery and tiling instead of handing jobs to subcontractors.",
    "We take on about twenty projects a year so that each one has a project lead who is on site, not juggling a dozen houses. Electrics, plumbing and heating go to the same three trade partners, NICEIC electricians and Gas Safe engineers, we've worked with for over ten years.",
  ],
  people: [
    { name: "Tom Hollins", role: "Owner and builder" },
    { name: "Becky Clarke", role: "Project lead, renovations" },
    { name: "Kwasi Mensah", role: "Project lead, extensions and homes" },
    { name: "Lena Fowler", role: "Quotes and choosing finishes" },
  ],
};

export const quoteForm = {
  projectTypes: ["Kitchen", "Bathroom", "Extension", "Loft conversion", "New home", "Garden room or porch", "Something else"],
  budgets: ["Under £25,000", "£25,000 to £75,000", "£75,000 to £150,000", "£150,000 to £300,000", "Over £300,000", "Not sure yet"],
  timelines: ["As soon as possible", "In the next 3 months", "3 to 6 months", "6 months or more", "Just planning"],
};
