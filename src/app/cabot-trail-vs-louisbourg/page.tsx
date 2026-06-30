import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CruisePassengerCallout } from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { siteImages } from "@/lib/images";
import { pageMetadata } from "@/lib/site";

const path = "/cabot-trail-vs-louisbourg";

const faqs = [
  {
    question: "Can I do both Cabot Trail and Louisbourg in one port day?",
    answer:
      "Not realistically. Each is a full-day commitment with substantial driving from Sydney, Nova Scotia. Choose one primary excursion per call.",
  },
  {
    question: "Which is better for a first visit to Cape Breton?",
    answer:
      "Most first-time visitors choose Cabot Trail for scenery. Louisbourg suits those who prioritise colonial history or have already seen highland landscapes elsewhere on the itinerary.",
  },
  {
    question: "Which option works on a shorter port call?",
    answer:
      "Neither is ideal on very short calls. If time is limited, consider Baddeck or a Sydney waterfront day. Between the two, Louisbourg can sometimes fit a tighter schedule than a Cabot Trail loop — confirm with operators.",
  },
];

const comparisonRows = [
  {
    factor: "Best for",
    cabot: "Scenery, photography, first-time Cape Breton visitors",
    louisbourg: "History, living history, 18th-century architecture",
  },
  {
    factor: "Travel time from terminal",
    cabot: "Heavy driving — at least ~5 hours drive time on mini routes",
    louisbourg: "Moderate highway transfer — ~6 hour typical tour listings",
  },
  {
    factor: "Scenery",
    cabot: "Highland cliffs, coastal lookouts, national park vistas",
    louisbourg: "Historic fortress setting; less mountain drama",
  },
  {
    factor: "History",
    cabot: "Cultural stops; focus on landscape",
    louisbourg: "Primary draw — colonial French fortress interpretation",
  },
  {
    factor: "Walking level",
    cabot: "Easy at stops; mostly seated between lookouts",
    louisbourg: "Moderate — cobblestones and walking between buildings",
  },
  {
    factor: "Photography",
    cabot: "Excellent — iconic Cape Breton vistas",
    louisbourg: "Strong for architecture and costumed scenes",
  },
  {
    factor: "Weather sensitivity",
    cabot: "High — fog can reduce highland visibility; routes may adjust",
    louisbourg: "Moderate — mix of outdoor and indoor buildings",
  },
  {
    factor: "Better for short port calls",
    cabot: "No — needs a full day",
    louisbourg: "Marginal — still a full-day tour, slightly more compact site time",
  },
  {
    factor: "Better for first-time visitors",
    cabot: "Yes — signature Cape Breton experience",
    louisbourg: "If history beats scenery on your priority list",
  },
  {
    factor: "Best overall recommendation",
    cabot: "Default choice for scenery-first passengers",
    louisbourg: "Best history-focused alternative from Sydney, Nova Scotia",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Cabot Trail vs Fortress of Louisbourg — Sydney Nova Scotia Cruise Port",
  description:
    "Compare Cabot Trail and Fortress of Louisbourg shore excursions from Sydney, Nova Scotia, Canada — scenery vs history, travel time, walking level, and which suits your Cape Breton cruise port day. Not Sydney, Australia.",
  path,
});

export default function CabotVsLouisbourgPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Cabot Trail vs Fortress of Louisbourg",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Cabot Trail vs Louisbourg" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Cabot Trail vs Louisbourg" },
          ]}
        />
        <PageHero
          eyebrow="Decision guide · Sydney, Nova Scotia"
          title="Cabot Trail vs Fortress of Louisbourg — Sydney Nova Scotia Cruise Port"
          subtitle="You usually cannot do both on one call from Sydney, Nova Scotia, Canada. Use this comparison to pick the shore excursion that matches your interests and port hours on Cape Breton Island — not Sydney, Australia."
          imageSrc={siteImages.cabotTrail.src}
          imageAlt={siteImages.cabotTrail.alt}
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerCallout>
            <p>
              Sydney Nova Scotia (Canada) offers two headline full-day excursions:
              mountain-and-coast scenery on the Cabot Trail, or colonial history at
              the Fortress of Louisbourg. This is not Sydney, Australia — both tours
              depart from the Joan Harriss Cruise Pavilion.
            </p>
          </CruisePassengerCallout>

          <GuideSection title="Side-by-side comparison">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3 text-left">Factor</th>
                    <th className="p-3 text-left">Cabot Trail</th>
                    <th className="p-3 text-left">Fortress of Louisbourg</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparisonRows.map((row) => (
                    <tr key={row.factor}>
                      <td className="p-3 font-medium">{row.factor}</td>
                      <td className="p-3 text-slate-700">{row.cabot}</td>
                      <td className="p-3 text-slate-700">{row.louisbourg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GuideSection>

          <GuideSection title="Our recommendation">
            <p>
              Choose the <strong>Cabot Trail</strong> if scenery is your priority
              and you have a full port day — it is the defining Cape Breton
              experience from Sydney, Nova Scotia. Choose <strong>Louisbourg</strong> if you
              want immersive colonial history, prefer more walking at a single site,
              or have already seen highland landscapes at another port.
            </p>
            <p>
              For a middle ground, see{" "}
              <Link href="/baddeck-alexander-graham-bell-museum" className="text-blue-800 underline">
                Baddeck & the Bell Museum
              </Link>
              . For minimal driving, see{" "}
              <Link href="/things-to-do-in-sydney-nova-scotia-from-cruise-port" className="text-blue-800 underline">
                walkable Sydney options
              </Link>
              .
            </p>
          </GuideSection>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/cabot-trail-shore-excursion"
              className="rounded-xl bg-slate-900 p-6 text-white hover:bg-slate-800"
            >
              <p className="font-semibold">Cabot Trail guide →</p>
              <p className="mt-2 text-sm text-slate-300">
                Flagship scenery day from Sydney Nova Scotia
              </p>
            </Link>
            <Link
              href="/fortress-of-louisbourg-shore-excursion"
              className="rounded-xl border border-slate-200 p-6 hover:border-blue-300"
            >
              <p className="font-semibold text-slate-900">Louisbourg guide →</p>
              <p className="mt-2 text-sm text-slate-600">
                History-focused alternative
              </p>
            </Link>
          </div>

          <FAQSection faqs={faqs} />
          <NeedHelpCTA
            primaryLabel="Compare Your Options"
            secondaryHref="/enquire"
            secondaryLabel="Check Cruise-Day Availability"
          />
        </div>
      </div>
    </>
  );
}
