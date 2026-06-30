import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CruisePassengerCallout } from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { GuideSection } from "@/components/GuideSection";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { homeFaqs } from "@/lib/navigation";
import { siteImages } from "@/lib/images";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const path = "/faq";

const additionalFaqs = [
  {
    question: "Where is the Sydney Nova Scotia cruise port?",
    answer:
      "At the Port of Sydney, Nova Scotia, Canada on Cape Breton Island. Passenger facilities are at the Joan Harriss Cruise Pavilion. Ships may use Main Dock or Liberty Pier. This is not Sydney, Australia.",
  },
  {
    question: "Do shore excursions run when no cruise ships are in port?",
    answer:
      "Cabot Discovery Tours notes their shore excursions operate only on cruise ship days at the Port of Sydney, Nova Scotia — they are timed for cruise passengers, not general daily departures.",
  },
  {
    question: "What happens if my ship does not dock in Sydney NS?",
    answer:
      "Cabot Discovery Tours states guests receive a full refund if the ship does not dock. Cancellation policies differ by operator — verify terms before booking.",
  },
  {
    question: "How do I enquire about Sydney Nova Scotia excursions?",
    answer:
      "Use our enquiry form with ship name, port date, hours ashore, and excursion interests. We help match options to your Sydney, Nova Scotia schedule — we do not operate the tours ourselves.",
  },
];

const allFaqs = [...homeFaqs, ...additionalFaqs];

export const metadata: Metadata = pageMetadata({
  title: "Sydney Nova Scotia Shore Excursions FAQ — Cape Breton, Canada",
  description:
    "FAQ for Sydney, Nova Scotia, Canada shore excursions — Sydney vs Australia, Cabot Trail timing, Louisbourg comparison, Joan Harriss Cruise Pavilion meeting points, ship schedule changes, and CAD pricing.",
  path,
});

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Sydney Nova Scotia Shore Excursions FAQ",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([{ name: "Home", href: "/" }, { name: "FAQ" }]),
          faqSchema(allFaqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} />
        <PageHero
          eyebrow="Common questions · Sydney, Nova Scotia, Canada"
          title="Sydney Nova Scotia shore excursions FAQ — Cape Breton, Canada"
          subtitle="Port logistics, Cabot Trail vs Louisbourg, meeting points, and return-to-ship planning for cruise passengers in Sydney, Nova Scotia, Canada — not Sydney, Australia."
          imageSrc={siteImages.homeHero.src}
          imageAlt={siteImages.homeHero.alt}
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerCallout />

          <GuideSection title="Quick links">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <Link href="/sydney-nova-scotia-cruise-port-guide" className="text-blue-800 underline">
                  Sydney Nova Scotia cruise port guide
                </Link>
              </li>
              <li>
                <Link href="/cabot-trail-shore-excursion" className="text-blue-800 underline">
                  Cabot Trail shore excursion
                </Link>
              </li>
              <li>
                <Link href="/cabot-trail-vs-louisbourg" className="text-blue-800 underline">
                  Cabot Trail vs Louisbourg
                </Link>
              </li>
              <li>
                <Link href="/enquire" className="text-blue-800 underline">
                  Check cruise-day availability
                </Link>
              </li>
            </ul>
          </GuideSection>

          <FAQSection faqs={allFaqs} title="All questions" />
          <NeedHelpCTA />
        </div>
      </div>
    </>
  );
}
