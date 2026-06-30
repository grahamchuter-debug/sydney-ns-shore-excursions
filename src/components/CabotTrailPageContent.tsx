import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  CruisePassengerCallout,
  CruisePassengerSnapshot,
} from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { GuideSection } from "@/components/GuideSection";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { ReturnToShipBlock } from "@/components/ReturnToShipBlock";
import { SupplierCard } from "@/components/SupplierCard";
import { getExcursion } from "@/lib/excursions";
import { siteImages } from "@/lib/images";
import { suppliers } from "@/lib/suppliers";

const cabotDiscovery = suppliers.find((s) => s.id === "cabot-discovery")!;
const seg = suppliers.find((s) => s.id === "shore-excursions-group")!;
const blackwood = suppliers.find((s) => s.id === "blackwood-tours")!;

const extraFaqs = [
  {
    question: "Does the mini Cabot Trail include national park entrance?",
    answer:
      "Cabot Discovery Tours' Mini Cabot Trail route includes entrance to Cape Breton Highlands National Park. Confirm inclusions with any operator before booking — details vary by date and supplier.",
  },
  {
    question: "What if my ship does not dock in Sydney?",
    answer:
      "Cabot Discovery Tours states that if your ship does not dock, shore excursion guests receive a full refund. Policies differ by operator — verify cancellation terms when booking.",
  },
  {
    question: "Can tendering ships use Cabot Trail tours?",
    answer:
      "Cabot Discovery notes they generally cannot accommodate tours when ships are tendering. Contact operators directly if your vessel uses tender boats rather than docking.",
  },
];

export function CabotTrailPageContent() {
  const excursion = getExcursion("cabot-trail-shore-excursion")!;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Excursions", href: "/excursions" },
          { name: "Cabot Trail" },
        ]}
      />
      <PageHero
        eyebrow="Flagship excursion · Sydney, Nova Scotia"
        title="Cabot Trail Shore Excursion from Sydney Nova Scotia"
        subtitle={excursion.summary}
        imageSrc={siteImages.cabotTrail.src}
        imageAlt={siteImages.cabotTrail.alt}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-10">
          <CruisePassengerSnapshot
            fields={excursion.snapshotFields}
            intro={excursion.cruiseSnapshot}
          />

          <GuideSection title="Is Cabot Trail worth it from the Sydney Nova Scotia cruise port?">
            <p>
              For most first-time Cape Breton visitors, yes — provided you have a
              full port day and understand you will experience a curated mini route,
              not the entire 300 km loop. The Cabot Trail delivers the highland and
              coastal drama that defines Cape Breton Island. Passengers with very
              short calls or limited tolerance for long drives should consider{" "}
              <Link href="/baddeck-alexander-graham-bell-museum" className="text-blue-800 underline">
                Baddeck
              </Link>{" "}
              or a{" "}
              <Link href="/things-to-do-in-sydney-nova-scotia-from-cruise-port" className="text-blue-800 underline">
                Sydney waterfront day
              </Link>{" "}
              instead.
            </p>
          </GuideSection>

          <GuideSection title="What you normally see">
            <p>
              Shore excursions from Sydney, Nova Scotia typically route toward Cheticamp or
              Ingonish on the northern Cabot Trail, with stops at Kelly&apos;s Mountain,
              St. Ann&apos;s Bay, and Cape Breton Highlands National Park lookouts.
              Guides build in photo stops, restroom breaks, and time for food
              depending on the pace of the day.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
              {excursion.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </GuideSection>

          <GuideSection title="Why time in port matters">
            <p>
              Reaching the Cabot Trail from the Port of Sydney, Nova Scotia requires substantial
              highway driving — local operators note at least five hours of total
              drive time on typical mini-trail itineraries. Tour length flexes with
              your ship&apos;s schedule: if you are in port from early morning to
              evening and can disembark promptly, the day can stretch longer; shorter
              calls compress what is possible.
            </p>
            <p>
              Reputable operators aim to return passengers about one hour before
              scheduled departure and adjust if port times change. That buffer is
              essential on a driving-heavy day.
            </p>
          </GuideSection>

          <GuideSection title="Mini Cabot Trail vs full Cabot Trail">
            <p>
              The full Cabot Trail is roughly 300 km (186 miles) — a multi-day road
              trip, not a cruise port excursion. Mini Cabot Trail shore excursions
              cherry-pick the most dramatic highland and coastal sections reachable
              within your ship&apos;s window. You trade completeness for feasibility.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3 text-left">Factor</th>
                    <th className="p-3 text-left">Mini (cruise tour)</th>
                    <th className="p-3 text-left">Full loop</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-medium">Feasible from cruise port</td>
                    <td className="p-3">Yes, on a full port day</td>
                    <td className="p-3">No — needs multiple days</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Driving time</td>
                    <td className="p-3">Heavy but managed</td>
                    <td className="p-3">Full day+ of driving alone</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Highland lookouts</td>
                    <td className="p-3">Key viewpoints included</td>
                    <td className="p-3">Entire circumference</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </GuideSection>

          <GuideSection title="Shared vs private Cabot Trail tours">
            <p>
              <strong>Shared small-group tours</strong> offer value when minimum
              passenger counts are met — Cabot Discovery Tours requires at least four
              guests for shared departures, with vehicle capacity up to fourteen.
              You travel with fellow cruise passengers in an air-conditioned van.
            </p>
            <p>
              <strong>Private tours</strong> suit families and groups wanting custom
              pacing, extra photo stops, or specific mobility needs. Pricing is
              typically quoted per vehicle in Canadian dollars; exact rates vary by
              operator and date.
            </p>
            <p>
              Compare formats on our{" "}
              <Link href="/shared-small-group-tours" className="text-blue-800 underline">
                shared tours
              </Link>{" "}
              and{" "}
              <Link href="/private-shore-excursions" className="text-blue-800 underline">
                private excursions
              </Link>{" "}
              pages.
            </p>
          </GuideSection>

          <GuideSection title="Cabot Discovery Tours">
            <p>
              Cabot Discovery Tours operates cruise-timed shore excursions from the
              Joan Harriss Cruise Pavilion. Pickup and return are at the cruise
              terminal; guides meet passengers at Main Dock or Liberty Pier depending
              on where your ship berths. Their Mini Cabot Trail includes Cape Breton
              Highlands National Park entrance and is tailored to time in port.
            </p>
            <p>
              Tour times fluctuate with daily ship schedules. If your arrival or
              departure changes, they adjust accordingly. Shared pricing starts at
              a published rate in Canadian dollars plus tax; private options are
              quoted separately. Availability and exact inclusions vary by date —
              confirm before booking.
            </p>
            <SupplierCard supplier={cabotDiscovery} />
          </GuideSection>

          <GuideSection title="Shore Excursions Group option">
            <p>
              Shore Excursions Group lists Sydney Nova Scotia tours including a Cabot
              Trail scenic drive experience for cruise passengers. Marketplace listings
              can be useful for comparing excursion types and reading passenger
              reviews. Confirm meeting point, duration, and return-to-ship policy
              directly — we do not operate these tours.
            </p>
            <SupplierCard supplier={seg} />
          </GuideSection>

          <GuideSection title="Blackwood Tours option">
            <p>
              Blackwood Tours has operated Cape Breton cruise shore tours for more
              than a decade, with Cabot Trail, Ingonish, and Keltic Lodge routes
              among their most requested options. They pickup and return at the Joan
              Harriss Cruise Pavilion and time tours around cruise ship schedules.
              Listed durations and group sizes on their site should be confirmed for
              your sailing date.
            </p>
            <SupplierCard supplier={blackwood} />
          </GuideSection>

          <FAQSection faqs={[...excursion.faqs, ...extraFaqs]} />

          <CruisePassengerCallout>
            <p>
              Cabot Trail shore excursions from Sydney Nova Scotia, Canada deliver
              Cape Breton&apos;s signature scenery on a cruise-timed schedule — not to
              be confused with Sydney, Australia. Match the tour to your port hours
              and book early on popular sailings.
            </p>
          </CruisePassengerCallout>
        </div>

        <aside className="space-y-6">
          <ReturnToShipBlock
            confidence={excursion.returnConfidence}
            note={excursion.returnNote}
          />
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">At a glance</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-slate-500">Duration</dt>
                <dd>{excursion.duration}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Fitness</dt>
                <dd>{excursion.fitness}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Meeting point</dt>
                <dd>Joan Harriss Cruise Pavilion, Sydney, Nova Scotia</dd>
              </div>
            </dl>
            <Link
              href="/enquire?excursion=cabot-trail-shore-excursion"
              className="mt-6 block w-full rounded-full bg-blue-800 py-3 text-center text-sm font-semibold text-white hover:bg-blue-900"
            >
              Check Cruise-Day Availability
            </Link>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
            <p className="font-medium text-slate-900">Not sure vs Louisbourg?</p>
            <Link
              href="/cabot-trail-vs-louisbourg"
              className="mt-2 block text-blue-800 hover:underline"
            >
              Compare Cabot Trail vs Fortress of Louisbourg →
            </Link>
          </div>
        </aside>
      </div>

      <div className="mt-12">
        <NeedHelpCTA excursion="cabot-trail-shore-excursion" />
      </div>
    </div>
  );
}
