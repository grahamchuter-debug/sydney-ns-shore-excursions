import type { Metadata } from "next";
import { CabotTrailPageContent } from "@/components/CabotTrailPageContent";
import { JsonLd } from "@/components/JsonLd";
import { getExcursion } from "@/lib/excursions";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const slug = "cabot-trail-shore-excursion";
const excursion = getExcursion(slug)!;

export const metadata: Metadata = pageMetadata({
  title: "Cabot Trail Shore Excursion from Sydney NS Cruise Port — Cape Breton",
  description:
    "Cabot Trail shore excursion from the Sydney, Nova Scotia cruise port — Cape Breton Highlands lookouts, mini vs full trail timing, and return-to-ship planning. Not Sydney, Australia.",
  path: excursion.path,
});

export default function CabotTrailPage() {
  const extraFaqs = [
    {
      question: "Does the mini Cabot Trail include national park entrance?",
      answer:
        "Cabot Discovery Tours' Mini Cabot Trail route includes entrance to Cape Breton Highlands National Park. Confirm inclusions with any operator before booking.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: excursion.title,
            description: excursion.summary,
            path: excursion.path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Excursions", href: "/excursions" },
            { name: "Cabot Trail" },
          ]),
          faqSchema([...excursion.faqs, ...extraFaqs]),
        ]}
      />
      <CabotTrailPageContent />
    </>
  );
}
