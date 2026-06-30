import type { SiteImageKey } from "@/lib/images";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Compare Options", href: "/excursions" },
  { label: "Port Guide", href: "/sydney-nova-scotia-cruise-port-guide" },
  { label: "Compare", href: "/cabot-trail-vs-louisbourg" },
  { label: "FAQ", href: "/faq" },
  { label: "Enquire", href: "/enquire" },
];

export const guideLinks: NavItem[] = [
  {
    label: "Sydney Nova Scotia Cruise Port Guide",
    href: "/sydney-nova-scotia-cruise-port-guide",
  },
  {
    label: "Things To Do From The Cruise Port",
    href: "/things-to-do-in-sydney-nova-scotia-from-cruise-port",
  },
  {
    label: "Cabot Trail vs Louisbourg",
    href: "/cabot-trail-vs-louisbourg",
  },
  { label: "Private Shore Excursions", href: "/private-shore-excursions" },
  { label: "Shared Small Group Tours", href: "/shared-small-group-tours" },
  { label: "FAQ", href: "/faq" },
  { label: "Enquire", href: "/enquire" },
];

export const excursionLinks: NavItem[] = [
  {
    label: "Cabot Trail — Sydney Nova Scotia",
    href: "/cabot-trail-shore-excursion",
  },
  {
    label: "Fortress of Louisbourg — Sydney NS",
    href: "/fortress-of-louisbourg-shore-excursion",
  },
  {
    label: "Baddeck & Bell Museum — Cape Breton",
    href: "/baddeck-alexander-graham-bell-museum",
  },
  { label: "Compare all excursion options", href: "/excursions" },
];

export type FeaturedCard = {
  title: string;
  href: string;
  summary: string;
  badge?: string;
  imageKey?: SiteImageKey;
};

export const featuredExcursions: FeaturedCard[] = [
  {
    title: "Cabot Trail Shore Excursion",
    href: "/cabot-trail-shore-excursion",
    summary:
      "Cape Breton Highlands scenery from Sydney, Nova Scotia — the signature cruise day for first-time visitors to the island.",
    badge: "Most popular",
    imageKey: "cabotTrail",
  },
  {
    title: "Fortress of Louisbourg",
    href: "/fortress-of-louisbourg-shore-excursion",
    summary:
      "Living-history 18th-century fortress — the strongest history-focused alternative to a Cabot Trail drive day.",
    imageKey: "louisbourg",
  },
  {
    title: "Baddeck & Alexander Graham Bell Museum",
    href: "/baddeck-alexander-graham-bell-museum",
    summary:
      "Bras d'Or Lakes culture, Gaelic heritage, and a more relaxed pace than a full highlands loop.",
    imageKey: "baddeck",
  },
  {
    title: "Sydney Nova Scotia Walking & Port Guide",
    href: "/things-to-do-in-sydney-nova-scotia-from-cruise-port",
    summary:
      "Big Fiddle, waterfront, and walkable town options for short port calls or low-mobility days.",
    imageKey: "homeHero",
  },
  {
    title: "Private Cape Breton Tours",
    href: "/private-shore-excursions",
    summary:
      "Custom pacing for families, small groups, and passengers who want to avoid large coaches.",
    imageKey: "cruisePort",
  },
  {
    title: "Shared Small Group Tours",
    href: "/shared-small-group-tours",
    summary:
      "Value-focused van tours with local guides and fellow cruise passengers — when minimums are met.",
    imageKey: "cabotTrail",
  },
];

export const decisionOptions = [
  {
    title: "Cabot Trail",
    href: "/cabot-trail-shore-excursion",
    bestFor: "Scenery and first-time Cape Breton visitors",
    detail:
      "Highland lookouts, coastal cliffs, and national park scenery — but expect significant drive time from Sydney, Nova Scotia.",
  },
  {
    title: "Fortress of Louisbourg",
    href: "/fortress-of-louisbourg-shore-excursion",
    bestFor: "History and immersive 18th-century storytelling",
    detail:
      "Costumed interpreters and fortress architecture — less about mountain vistas, more about colonial Atlantic history.",
  },
  {
    title: "Baddeck & Bell Museum",
    href: "/baddeck-alexander-graham-bell-museum",
    bestFor: "Culture, scenery, and a more relaxed day",
    detail:
      "Inland sea views, Gaelic heritage stops, and museum time without the longest Cabot Trail driving commitment.",
  },
  {
    title: "Sydney Nova Scotia town & walking",
    href: "/things-to-do-in-sydney-nova-scotia-from-cruise-port",
    bestFor: "Short calls or low-mobility passengers",
    detail:
      "Waterfront, Big Fiddle landmark, and local shops — no long highway transfer required.",
  },
  {
    title: "Private tours",
    href: "/private-shore-excursions",
    bestFor: "Families, groups, and custom pacing",
    detail:
      "Vehicle and itinerary flexibility when you need extra stops, slower pace, or specific mobility support.",
  },
];

export const homeFaqs = [
  {
    question: "Is Sydney Nova Scotia the same as Sydney Australia?",
    answer:
      "No — completely different cities. This site is about Sydney on Cape Breton Island, Nova Scotia, Canada, a Canada & New England cruise port. It is not Sydney, New South Wales, Australia. Your itinerary may list the Canadian port as Sydney, NS, Sydney, Nova Scotia, or Sydney, Cape Breton.",
  },
  {
    question: "Which Sydney does my Canada & New England cruise visit?",
    answer:
      "Canada & New England itineraries that include Sydney call at Sydney, Nova Scotia on Cape Breton Island — not Sydney, Australia. You will dock at the Joan Harriss Cruise Pavilion on Canada's Atlantic coast.",
  },
  {
    question: "Can you do the full Cabot Trail from a Sydney Nova Scotia cruise ship?",
    answer:
      "Not realistically on a standard port day. The full 300 km loop requires far more time than most cruise schedules allow. Operators from Sydney, Nova Scotia typically offer a mini Cabot Trail route hitting highland highlights within your ship's window.",
  },
  {
    question: "Is Cabot Trail or Louisbourg better from the Sydney Nova Scotia cruise port?",
    answer:
      "Choose Cabot Trail for mountain-and-coast scenery; choose Louisbourg for colonial history and living-history interpretation. See our comparison page for travel time, walking level, and short-call guidance.",
  },
  {
    question: "Where do Sydney Nova Scotia shore excursions meet?",
    answer:
      "Local operators including Cabot Discovery Tours and Blackwood Tours pickup and return at the Joan Harriss Cruise Pavilion, Sydney, Nova Scotia. Your ship may dock at Main Dock or Liberty Pier — guides typically meet passengers at the cruise terminal area.",
  },
  {
    question: "What happens if my ship changes time in Sydney NS?",
    answer:
      "Reputable Cape Breton operators adjust tour schedules when port times change. Cabot Discovery Tours, for example, realigns departure and return around revised ship schedules and aims to return passengers about one hour before departure.",
  },
  {
    question: "Are private tours available in Sydney, Nova Scotia?",
    answer:
      "Yes. Several Sydney Nova Scotia operators offer private vehicles and custom itineraries alongside shared small-group departures. Private tours suit families and groups wanting flexible pacing.",
  },
  {
    question: "What currency are Sydney Nova Scotia tours priced in?",
    answer:
      "Local operators such as Cabot Discovery Tours quote prices in Canadian dollars (CAD), plus applicable tax. Confirm currency and payment method when booking through any third-party marketplace.",
  },
];
