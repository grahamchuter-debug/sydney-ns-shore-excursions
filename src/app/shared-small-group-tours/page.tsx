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

const path = "/shared-small-group-tours";

const faqs = [
  {
    question: "What is the minimum group size for shared Sydney NS tours?",
    answer:
      "Cabot Discovery Tours requires a minimum of four passengers to operate shared tours, with maximum vehicle capacity of fourteen. Other operators may differ — confirm when booking.",
  },
  {
    question: "Are shared tours good value?",
    answer:
      "Shared van tours typically cost less per person than private vehicles when minimums are met. You trade some flexibility for lower per-person pricing and the chance to meet fellow cruise passengers.",
  },
  {
    question: "What happens if a shared tour does not reach minimum passengers?",
    answer:
      "Policies vary by operator and date. Contact the tour company or submit an enquiry — alternatives may include joining another departure, upgrading to private, or rescheduling.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Shared Small Group Shore Tours — Sydney Nova Scotia, Canada",
  description:
    "Decision guide to shared small-group shore tours from Sydney, Nova Scotia, Canada — value, local guides, and fellow cruise passengers on Cabot Trail and Cape Breton routes.",
  path,
});

export default function SharedToursPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Shared Small Group Tours Sydney Nova Scotia",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Shared Small Group Tours" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Shared Small Group Tours" },
          ]}
        />
        <PageHero
          eyebrow="Small-group touring · Sydney, Nova Scotia"
          title="Shared small group shore tours from Sydney, Nova Scotia, Canada"
          subtitle="When shared van tours make sense from the Cape Breton cruise port — local guides, fellow passengers, and ship-schedule-aware departures. Not Sydney, Australia."
          imageSrc={siteImages.cabotTrail.src}
          imageAlt={siteImages.cabotTrail.alt}
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerCallout>
            <p>
              Shared tours from the Joan Harriss Cruise Pavilion offer a balance of
              value and local expertise. Cabot Discovery Tours uses comfortable
              air-conditioned Ford Transit vehicles and times departures around
              cruise ship schedules at Sydney, Nova Scotia, Canada.
            </p>
          </CruisePassengerCallout>

          <GuideSection title="What to expect on a shared tour">
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              <li>Pickup and return at the cruise terminal area</li>
              <li>Local driver-guide with Cape Breton knowledge</li>
              <li>Planned restroom and food stops along the route</li>
              <li>Schedule adjusted if ship arrival or departure times change</li>
              <li>Goal to return about one hour before ship departure</li>
              <li>Prices quoted in Canadian dollars plus applicable tax</li>
            </ul>
          </GuideSection>

          <GuideSection title="Shared vs private">
            <p>
              Shared tours work well for couples and solo travellers who meet minimum
              counts and do not need a dedicated vehicle. If you are travelling with
              a large family or need custom pacing, see{" "}
              <Link href="/private-shore-excursions" className="text-blue-800 underline">
                private shore excursions
              </Link>
              .
            </p>
          </GuideSection>

          <GuideSection title="Operators offering shared departures">
            <div className="grid gap-6 lg:grid-cols-2">
              {suppliers.map((s) => (
                <SupplierCard key={s.id} supplier={s} />
              ))}
            </div>
          </GuideSection>

          <FAQSection faqs={faqs} />
          <NeedHelpCTA
            primaryLabel="Check Cruise-Day Availability"
            secondaryHref="/private-shore-excursions"
            secondaryLabel="Ask About Private Tours"
          />
        </div>
      </div>
    </>
  );
}
