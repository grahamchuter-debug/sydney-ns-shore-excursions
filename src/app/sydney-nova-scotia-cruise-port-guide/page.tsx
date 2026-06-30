import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CruisePassengerSnapshot } from "@/components/CruisePassengerSnapshot";
import { ExcursionLinks } from "@/components/ExcursionLinks";
import { FAQSection } from "@/components/FAQSection";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { ReturnToShipBlock } from "@/components/ReturnToShipBlock";
import { siteImages } from "@/lib/images";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/site";

const path = "/sydney-nova-scotia-cruise-port-guide";
const { cruisePort } = siteImages;

const faqs = [
  {
    question: "Where do cruise ships dock in Sydney Nova Scotia?",
    answer:
      "Cruise ships use the Port of Sydney, Nova Scotia, Canada with passenger facilities at the Joan Harriss Cruise Pavilion. Vessels may berth at Main Dock or Liberty Pier depending on the ship and schedule — check your cruise line's daily planner.",
  },
  {
    question: "Is this Sydney in Australia?",
    answer:
      "No. This is Sydney on Cape Breton Island, Nova Scotia, Canada — a Canada & New England cruise port. It is not Sydney, New South Wales, Australia.",
  },
  {
    question: "How long do ships stay in Sydney NS?",
    answer:
      "Typical calls allow six to ten hours ashore, though schedules vary. Cabot Trail excursions need the longer end of that range; waterfront exploring works on shorter calls.",
  },
  {
    question: "What currency is used in Sydney Nova Scotia?",
    answer:
      "Canadian dollars (CAD). Cards are widely accepted; local tour prices from operators such as Cabot Discovery Tours are quoted in CAD plus applicable tax.",
  },
];

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sydney Nova Scotia Cruise Port Guide — Cape Breton, Canada",
    description:
      "Complete guide to the Sydney, Nova Scotia, Canada cruise port — Joan Harriss Cruise Pavilion, Main Dock and Liberty Pier, walkable areas, excursion timing, and Cape Breton shore tour planning. Not Sydney, Australia.",
    path,
  }),
  openGraph: {
    ...pageMetadata({
      title: "Sydney Nova Scotia Cruise Port Guide — Cape Breton, Canada",
      description:
        "Complete guide to the Sydney, Nova Scotia, Canada cruise port — Joan Harriss Cruise Pavilion, Main Dock and Liberty Pier, walkable areas, excursion timing, and Cape Breton shore tour planning. Not Sydney, Australia.",
      path,
    }).openGraph,
    images: [{ url: absoluteUrl(cruisePort.src), alt: cruisePort.alt }],
  },
};

export default function PortGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Sydney Nova Scotia Cruise Port Guide",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Sydney Nova Scotia Cruise Port Guide" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Sydney Nova Scotia Cruise Port Guide" },
          ]}
        />
        <PageHero
          eyebrow="Port guide · Cape Breton Island, Canada"
          title="Sydney Nova Scotia cruise port guide — Cape Breton, Canada"
          subtitle="Where ships dock, what is walkable from the Joan Harriss Cruise Pavilion, and how to plan shore excursions on Cape Breton — not Sydney, Australia."
          imageSrc={cruisePort.src}
          imageAlt={cruisePort.alt}
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerSnapshot
            fields={{
              timeInPort: "6–10 hours on many Canada & New England calls",
              bestFor: "Cabot Trail gateway, Louisbourg, Baddeck culture",
              returnToShip: "Operators aim for ~1 hour buffer before departure",
            }}
            intro="Sydney NS is Cape Breton Island's cruise gateway. Signature excursions require road time — know your berth, dock, and all-aboard deadline before booking."
          />

          <GuideSection title="Joan Harriss Cruise Pavilion">
            <p>
              The <strong>Joan Harriss Cruise Pavilion</strong> is the passenger
              terminal for the Port of Sydney, Nova Scotia. Shore excursion pickup
              and return for local operators such as Cabot Discovery Tours and
              Blackwood Tours is typically at this facility. Guides meet passengers
              where their ship disembarks — either at the terminal area associated
              with your berth.
            </p>
            <p>
              The pavilion sits beside Sydney&apos;s waterfront, close to the famous
              Big Fiddle landmark that celebrates Cape Breton&apos;s musical heritage.
              You are on Cape Breton Island, Canada — roughly four hours by road from
              Halifax, and a world away from Sydney, Australia.
            </p>
          </GuideSection>

          <GuideSection title="Main Dock and Liberty Pier">
            <p>
              Ships may dock at <strong>Main Dock</strong> or{" "}
              <strong>Liberty Pier</strong> depending on vessel size and port
              scheduling. Your cruise line&apos;s app or daily newsletter usually
              confirms the berth. Local operators track ship schedules and adjust
              tour start times when port times change.
            </p>
            <p>
              Cabot Discovery Tours publishes a cruise schedule reference on their
              website for docking locations — useful when coordinating independently
              booked tours.
            </p>
          </GuideSection>

          <GuideSection title="What is walkable from the cruise terminal">
            <p>
              The immediate waterfront, Big Fiddle, and parts of downtown Sydney are
              reachable on foot from the cruise pavilion for passengers who prefer
              not to book a full-day excursion. Expect moderate walking on paved
              surfaces; hills are gentler than highland trail lookouts.
            </p>
            <p>
              The Cabot Trail, Fortress of Louisbourg, and Baddeck are{" "}
              <strong>not</strong> walkable from the pier — they require organised
              tours or private transport with substantial highway time.
            </p>
          </GuideSection>

          <GuideSection title="When to book an excursion">
            <p>
              Book Cabot Trail and Louisbourg tours early on peak Canada & New
              England sailings — shared tours may require minimum passenger counts
              (often four guests) and vehicle capacity is limited. Private tours
              offer more flexibility but should still be reserved ahead when possible.
            </p>
            <p>
              Last-minute booking is sometimes possible on quiet days, but popular
              itineraries fill shared van departures first.
            </p>
          </GuideSection>

          <GuideSection title="How much time to allow">
            <p>
              <strong>Cabot Trail mini routes:</strong> plan for most of a full port
              day, with significant driving. Local operators note at least five hours
              of drive time alone on typical itineraries.
            </p>
            <p>
              <strong>Fortress of Louisbourg:</strong> allow roughly six hours including
              transfer — more walking at the site than a scenic-drive day.
            </p>
            <p>
              <strong>Baddeck & Bell Museum:</strong> typically five to six hours —
              a gentler pace than Cabot Trail loops.
            </p>
            <p>
              <strong>Waterfront only:</strong> works on calls as short as four hours
              if you stay near the terminal.
            </p>
          </GuideSection>

          <GuideSection title="Tender operations">
            <p>
              Some operators note they generally cannot accommodate shore excursions
              when ships are tendering rather than docking. If your vessel uses tender
              boats, contact tour operators directly to verify whether they can meet
              your schedule. Confirm tender status with your cruise line before booking
              non-refundable tours.
            </p>
          </GuideSection>

          <GuideSection title="Port day tips">
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              <li>Dress in layers — highland weather changes quickly.</li>
              <li>Carry Canadian dollars for tips and small purchases.</li>
              <li>Note your all-aboard time and build a buffer beyond tour estimates.</li>
              <li>Confirm whether your ship docks at Main Dock or Liberty Pier.</li>
              <li>Compare{" "}
                <Link href="/cabot-trail-vs-louisbourg" className="text-blue-800 underline">
                  Cabot Trail vs Louisbourg
                </Link>{" "}
                before committing to one full-day tour.
              </li>
            </ul>
          </GuideSection>

          <GuideSection title="Recommended excursions from this port">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  href: "/cabot-trail-shore-excursion",
                  label: "Cabot Trail",
                  desc: "Highland scenery — flagship Cape Breton day",
                },
                {
                  href: "/fortress-of-louisbourg-shore-excursion",
                  label: "Fortress of Louisbourg",
                  desc: "Living-history alternative",
                },
                {
                  href: "/baddeck-alexander-graham-bell-museum",
                  label: "Baddeck & Bell Museum",
                  desc: "Culture and Bras d'Or Lakes",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-slate-200 p-4 hover:border-blue-300"
                >
                  <p className="font-semibold text-slate-900">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                </Link>
              ))}
            </div>
          </GuideSection>

          <ReturnToShipBlock
            confidence="Moderate"
            note="Reputable Sydney NS operators adjust schedules when ship times change and aim to return passengers about one hour before departure. Driving-heavy Cabot Trail days need the most careful timing."
          />

          <FAQSection faqs={faqs} />
          <ExcursionLinks />
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
