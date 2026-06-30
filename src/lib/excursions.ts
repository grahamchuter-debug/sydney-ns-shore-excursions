export type FitnessLevel = "Easy" | "Moderate" | "Difficult";
export type ReturnConfidence = "High" | "Moderate" | "Tight";

export type CruiseSnapshotFields = {
  timeInPort?: string;
  bestFor?: string;
  activityLevel?: string;
  familyFriendly?: string;
  returnToShip?: string;
  popularTypes?: string;
};

export type Excursion = {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  summary: string;
  duration: string;
  fitness: FitnessLevel;
  distanceFromTerminal: string;
  transferRequired: boolean;
  transferNote: string;
  bestFor: string[];
  returnConfidence: ReturnConfidence;
  returnNote: string;
  weatherConsiderations: string;
  cruiseSnapshot: string;
  snapshotFields: CruiseSnapshotFields;
  description: string[];
  highlights: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  heroImage?: string;
  heroImageAlt?: string;
};

export const excursions: Excursion[] = [
  {
    slug: "cabot-trail-shore-excursion",
    path: "/cabot-trail-shore-excursion",
    title: "Cabot Trail Shore Excursion from Sydney Nova Scotia",
    shortTitle: "Cabot Trail",
    heroImage: "/images/cabot-trail-hero.jpg",
    heroImageAlt:
      "Cabot Trail coastal scenery in Cape Breton Highlands National Park, Nova Scotia, Canada",
    summary:
      "Highland lookouts, coastal cliffs, and Cape Breton National Park scenery on a cruise-timed loop from the Port of Sydney, Nova Scotia — the essential Cape Breton day for scenery seekers.",
    duration: "Varies with ship schedule (often most of the port day)",
    fitness: "Easy",
    distanceFromTerminal:
      "Tours depart Joan Harriss Cruise Pavilion; Cabot Trail segments require substantial highway driving from Sydney, Nova Scotia.",
    transferRequired: true,
    transferNote:
      "Included on organised shore excursions. Reaching highland lookouts is not walkable from the cruise terminal.",
    bestFor: [
      "First-time Cape Breton visitors wanting iconic scenery",
      "Photographers and coastal vista lovers",
      "Passengers with a full port day and comfortable with long drives",
    ],
    returnConfidence: "Moderate",
    returnNote:
      "Reputable operators aim to return passengers about one hour before ship departure and adjust if port times change. Cabot Trail routes involve significant drive time — confirm your all-aboard window before booking.",
    weatherConsiderations:
      "Highland fog and wind can reduce visibility on exposed lookouts. Operators may adjust routes for safety; dress in layers and expect changeable mountain weather.",
    cruiseSnapshot:
      "The Cabot Trail is Cape Breton's headline experience — but from the Sydney, Nova Scotia cruise port you typically see a curated mini route, not the full 300 km loop. Time in port is the deciding factor.",
    snapshotFields: {
      timeInPort: "Full port day strongly recommended",
      bestFor: "Scenery, photography, first Cape Breton visit",
      activityLevel: "Easy at stops — long seated driving between",
      familyFriendly: "Good — supervise children at cliff lookouts",
      returnToShip: "Moderate — depends on route and port hours",
      popularTypes: "Shared vans, private SUVs, marketplace coach tours",
    },
    description: [
      "Cape Breton Island's Cabot Trail ranks among the world's great scenic drives — a loop of coastal cliffs, highland barrens, and Acadian villages wrapped around the northern tip of the island. For cruise passengers docking at Sydney, Nova Scotia, it answers the question every Cape Breton itinerary invites: what does this island look like beyond the harbour?",
      "The practical constraint is distance. Sydney sits on the island's east coast; the most dramatic highland sections require hours of driving each way. That is why shore excursions offer a mini Cabot Trail experience — routing toward Cheticamp or Ingonish with stops at Kelly's Mountain, St. Ann's Bay, and Cape Breton Highlands National Park viewpoints rather than attempting the entire circuit.",
      "Expect substantial time in the vehicle. Local operators note at least five hours of total drive time on typical mini-trail itineraries. The journey itself is scenic, with planned stops for photos, restrooms, and food — but this is a driving day, not a walking tour.",
    ],
    highlights: [
      "Cape Breton Highlands National Park entrance and lookouts",
      "Kelly's Mountain and St. Ann's Bay viewpoints",
      "Coastal and highland scenery tailored to ship schedule",
      "Pickup and return at Joan Harriss Cruise Pavilion",
    ],
    faqs: [
      {
        question: "Is the Cabot Trail worth it from the Sydney Nova Scotia cruise port?",
        answer:
          "For first-time visitors who want Cape Breton's signature scenery, yes — provided you have a full port day and accept that you will see highlights, not the entire loop. Passengers with limited mobility or very short calls should consider Baddeck or a Sydney town day instead.",
      },
      {
        question: "What is the difference between mini and full Cabot Trail tours?",
        answer:
          "The full Cabot Trail is roughly 300 km and needs multiple days. Cruise shore excursions from Sydney, Nova Scotia offer a mini route hitting highland and coastal highlights within your ship's window — typically routing toward Cheticamp or Ingonish with strategic stops.",
      },
      {
        question: "Shared or private Cabot Trail tour?",
        answer:
          "Shared small-group vans offer value when minimum passenger counts are met (often four guests). Private tours cost more but give families and groups control over pacing and stops. Both formats should be timed around your ship schedule.",
      },
    ],
    relatedSlugs: [
      "fortress-of-louisbourg-shore-excursion",
      "baddeck-alexander-graham-bell-museum",
    ],
  },
  {
    slug: "fortress-of-louisbourg-shore-excursion",
    path: "/fortress-of-louisbourg-shore-excursion",
    title: "Fortress of Louisbourg Shore Excursion from Sydney Nova Scotia",
    shortTitle: "Fortress of Louisbourg",
    heroImage: "/images/louisbourg-hero.jpg",
    heroImageAlt:
      "Fortress of Louisbourg National Historic Site near Sydney, Nova Scotia, Canada",
    summary:
      "Step into reconstructed 18th-century New France at one of North America's largest living-history sites — the history-focused alternative to a Cabot Trail scenery day.",
    duration: "Approximately 6 hours on typical operator listings",
    fitness: "Moderate",
    distanceFromTerminal:
      "Louisbourg is southeast of Sydney; organised tours include road transfer from Joan Harriss Cruise Pavilion.",
    transferRequired: true,
    transferNote:
      "Highway transfer required. Not walkable from the cruise terminal.",
    bestFor: [
      "History enthusiasts and heritage travellers",
      "Passengers who prefer stories and architecture over mountain drives",
      "Families with older children interested in costumed interpretation",
    ],
    returnConfidence: "Moderate",
    returnNote:
      "Standard Louisbourg shore tours are built around cruise schedules. Confirm seasonal opening hours and your all-aboard time — fortress exploration involves walking on uneven surfaces.",
    weatherConsiderations:
      "Much of the visit is outdoors between historic buildings. Rain gear and sturdy shoes help; some interior exhibits offer shelter.",
    cruiseSnapshot:
      "Fortress of Louisbourg trades Cabot Trail vistas for immersive colonial history — a strong choice when you have already seen highland scenery elsewhere or prefer museums and storytelling to long scenic drives.",
    snapshotFields: {
      timeInPort: "6+ hours recommended",
      bestFor: "History, living history, architecture",
      activityLevel: "Moderate — cobblestones and walking between buildings",
      familyFriendly: "Good for school-age children and teens",
      returnToShip: "Moderate on organised tours",
      popularTypes: "Coach tours, small-group vans, private drivers",
    },
    description: [
      "The Fortress of Louisbourg National Historic Site reconstructs an 18th-century French colonial town on the Atlantic edge of Cape Breton. Costumed interpreters, fortified walls, and period buildings bring maritime empire, siege warfare, and daily colonial life into focus — a different Cape Breton story than the Cabot Trail's mountain roads.",
      "From the Sydney, Nova Scotia cruise port, Louisbourg shore excursions combine highway transfer with several hours at the site. You can explore streets, watch demonstrations, and absorb the scale of what was once one of the most fortified towns in North America. Guides handle the logistics of fitting the visit inside your ship's window.",
      "Compared with a Cabot Trail day, Louisbourg involves less mountain driving but more walking on historic surfaces. It suits passengers who would rather learn about Atlantic colonial history than chase highland lookouts — especially on itineraries where scenery-heavy days appear at other ports.",
    ],
    highlights: [
      "Reconstructed 18th-century fortress town",
      "Costumed interpreters and period demonstrations",
      "Strong alternative when Cabot Trail weather is poor",
      "Cruise-timed transfers from Sydney NS terminal",
    ],
    faqs: [
      {
        question: "Is Louisbourg better than Cabot Trail from Sydney, Nova Scotia?",
        answer:
          "Choose Louisbourg for history and living-history immersion; choose Cabot Trail for mountain and coastal scenery. See our comparison page for a side-by-side breakdown.",
      },
      {
        question: "How much walking is involved at Louisbourg?",
        answer:
          "Expect sustained walking on cobblestones and grass between buildings. Mobility aids and comfortable shoes help. This is more walking than a typical scenic-drive Cabot day.",
      },
      {
        question: "Is Louisbourg open on all cruise dates?",
        answer:
          "Seasonal hours apply. Confirm fortress opening status and tour availability for your specific sailing date before booking.",
      },
    ],
    relatedSlugs: [
      "cabot-trail-shore-excursion",
      "baddeck-alexander-graham-bell-museum",
    ],
  },
  {
    slug: "baddeck-alexander-graham-bell-museum",
    path: "/baddeck-alexander-graham-bell-museum",
    title: "Baddeck & Alexander Graham Bell Museum Shore Excursion from Sydney Nova Scotia",
    shortTitle: "Baddeck & Bell Museum",
    heroImage: "/images/baddeck-hero.jpg",
    heroImageAlt:
      "Baddeck village on the Bras d'Or Lakes, Cape Breton Island, Nova Scotia",
    summary:
      "Bras d'Or Lakes scenery, Gaelic heritage, and the Alexander Graham Bell National Historic Site — a cultural, scenic day with a more relaxed pace than a full Cabot Trail drive.",
    duration: "Approximately 5–6 hours on typical operator listings",
    fitness: "Easy",
    distanceFromTerminal:
      "Baddeck lies west of Sydney across Cape Breton; tours include road transfer from the cruise pavilion.",
    transferRequired: true,
    transferNote:
      "Organised tours include transport. The Bell Museum and Baddeck waterfront are not reachable on foot from the pier.",
    bestFor: [
      "Culture and museum lovers",
      "Passengers wanting Bras d'Or Lakes scenery without the longest highland loop",
      "Travellers interested in Scottish Gaelic heritage on Cape Breton",
    ],
    returnConfidence: "High",
    returnNote:
      "Baddeck-area tours typically involve less extreme driving than full Cabot Trail loops, making return timing more comfortable on standard port days. Operators still aim for a buffer before all-aboard.",
    weatherConsiderations:
      "Mix of museum time indoors and scenic stops outdoors. A practical choice when highland fog threatens Cabot Trail visibility.",
    cruiseSnapshot:
      "Baddeck combines Canada's largest inland sea, inventor heritage at the Bell Museum, and Gaelic cultural stops — ideal when you want Cape Breton character without committing to the longest scenic drive of the cruise call.",
    snapshotFields: {
      timeInPort: "5–8 hours works well",
      bestFor: "Culture, museums, Bras d'Or scenery",
      activityLevel: "Easy to moderate",
      familyFriendly: "Excellent — museum exhibits engage many ages",
      returnToShip: "High on standard tours",
      popularTypes: "Small-group vans, private tours, cultural routes",
    },
    description: [
      "Baddeck sits on the shores of the Bras d'Or Lakes — a vast inland sea at the heart of Cape Breton Island. The village is closely linked to Alexander Graham Bell, who spent many summers here; the national historic site dedicated to his work is among the most popular museum stops on Sydney-based shore excursions.",
      "Tours from Sydney Nova Scotia cruise port often combine Baddeck with Gaelic heritage sites such as the Gaelic College or Highland Village, depending on operator and season. Photo stops along the lakeshore break up transfer time with softer scenery than exposed highland cliffs.",
      "This route suits passengers who find a full Cabot Trail day too driving-heavy but still want more than a harbour walk. It balances culture, landscape, and a gentler pace — a strong middle ground on busy Canada & New England itineraries.",
    ],
    highlights: [
      "Alexander Graham Bell National Historic Site",
      "Bras d'Or Lakes viewpoints and village character",
      "Gaelic heritage stops on many itineraries",
      "More relaxed pacing than a mini Cabot Trail loop",
    ],
    faqs: [
      {
        question: "Is Baddeck a good alternative to the Cabot Trail?",
        answer:
          "Yes, especially if you prefer museums and lakeshore scenery over mountain lookouts, or if highland weather is poor. It involves driving but typically less than a Cabot Trail-focused day.",
      },
      {
        question: "How long should I allow at the Bell Museum?",
        answer:
          "Most organised tours allocate enough time for the main exhibits. Independent visitors often spend 60–90 minutes; shore excursions bundle museum time with other stops.",
      },
      {
        question: "Can this tour work on a shorter port call?",
        answer:
          "It is more forgiving than Cabot Trail routes, but you still need several hours ashore once transfer time is counted. Very short calls are better suited to Sydney waterfront exploring.",
      },
    ],
    relatedSlugs: [
      "cabot-trail-shore-excursion",
      "fortress-of-louisbourg-shore-excursion",
    ],
  },
];

export function getExcursion(slug: string): Excursion | undefined {
  return excursions.find((e) => e.slug === slug);
}

export function getExcursionByPath(path: string): Excursion | undefined {
  return excursions.find((e) => e.path === path);
}

export function getRelatedExcursions(slug: string): Excursion[] {
  const excursion = getExcursion(slug);
  if (!excursion) return [];
  return excursion.relatedSlugs
    .map((s) => getExcursion(s))
    .filter((e): e is Excursion => e !== undefined);
}

export const staticGuidePaths = [
  "/excursions",
  "/sydney-nova-scotia-cruise-port-guide",
  "/things-to-do-in-sydney-nova-scotia-from-cruise-port",
  "/cabot-trail-vs-louisbourg",
  "/private-shore-excursions",
  "/shared-small-group-tours",
  "/faq",
  "/enquire",
];
