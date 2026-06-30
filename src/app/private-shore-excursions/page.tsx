import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CruisePassengerCallout } from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { SupplierCard } from "@/components/SupplierCard";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { siteImages } from "@/lib/images";
import { suppliers } from "@/lib/suppliers";
import { pageMetadata } from "@/lib/site";

const path = "/private-shore-excursions";

const faqs = [
  {
    question: "Who should book a private shore excursion in Sydney NS?",
    answer:
      "Families, multi-generational groups, passengers with mobility needs, and anyone who wants custom pacing or extra photo stops benefit from private vehicles. You avoid waiting for shared tour minimums to be met.",
  },
  {
    question: "Are private Cabot Trail tours available?",
    answer:
      "Yes. Cabot Discovery Tours and Blackwood Tours both list private options for Cape Breton routes from the Port of Sydney, Nova Scotia. Pricing is typically quoted per vehicle in Canadian dollars — confirm rates for your date.",
  },
  {
    question: "How does private touring help with return-to-ship timing?",
    answer:
      "Private operators can adjust stops and pace while still targeting return about one hour before departure. You are not dependent on a full coach load of passengers at each stop.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Private Shore Excursions — Sydney Nova Scotia, Canada",
  description:
    "Decision guide to private shore excursions from Sydney, Nova Scotia, Canada — families, small groups, mobility needs, and custom Cape Breton itineraries timed around your cruise ship schedule.",
  path,
});

export default function PrivateExcursionsPage() {
  const privateSuppliers = suppliers.filter(
    (s) => s.id === "cabot-discovery" || s.id === "blackwood-tours"
  );

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Private Shore Excursions Sydney Nova Scotia",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Private Shore Excursions" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Private Shore Excursions" },
          ]}
        />
        <PageHero
          eyebrow="Private touring · Sydney, Nova Scotia"
          title="Private shore excursions from Sydney, Nova Scotia, Canada"
          subtitle="Decision guide for families, small groups, and passengers who want custom pacing on Cape Breton — timed around your cruise ship schedule. Not Sydney, Australia."
          imageSrc={siteImages.cruisePort.src}
          imageAlt={siteImages.cruisePort.alt}
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerCallout>
            <p>
              Private tours from Sydney, Nova Scotia pickup and return at the Joan Harriss
              Cruise Pavilion. They suit passengers who need flexible timing, extra
              stops, or a vehicle dedicated to their party — not Sydney, Australia.
            </p>
          </CruisePassengerCallout>

          <GuideSection title="Why choose private over shared">
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              <li>No waiting for shared tour minimum passenger counts</li>
              <li>Control over photo stops, meal breaks, and pace</li>
              <li>Easier accommodation of mobility needs and child schedules</li>
              <li>Vehicle capacity typically up to fourteen on local operator vans</li>
              <li>Itineraries can combine elements of Cabot Trail, Baddeck, or Louisbourg — subject to time</li>
            </ul>
          </GuideSection>

          <GuideSection title="Popular private routes">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { href: "/cabot-trail-shore-excursion", label: "Private Cabot Trail" },
                {
                  href: "/baddeck-alexander-graham-bell-museum",
                  label: "Baddeck & Bell Museum",
                },
                {
                  href: "/fortress-of-louisbourg-shore-excursion",
                  label: "Fortress of Louisbourg",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-slate-200 p-4 hover:border-blue-300"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </GuideSection>

          <GuideSection title="Local operators with private options">
            <p className="mb-6 text-slate-600">
              We do not operate these tours. Confirm availability, pricing in Canadian
              dollars, and inclusions before booking.
            </p>
            <div className="grid gap-6 lg:grid-cols-2">
              {privateSuppliers.map((s) => (
                <SupplierCard key={s.id} supplier={s} />
              ))}
            </div>
          </GuideSection>

          <FAQSection faqs={faqs} />
          <NeedHelpCTA
            primaryLabel="Ask About Private Tours"
            secondaryHref="/shared-small-group-tours"
            secondaryLabel="Compare Shared Tours"
          />
        </div>
      </div>
    </>
  );
}
