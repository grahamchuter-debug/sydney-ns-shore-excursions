import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { siteImages } from "@/lib/images";
import { pageMetadata } from "@/lib/site";

const path = "/enquire";

export const metadata: Metadata = pageMetadata({
  title: "Enquire About Sydney Nova Scotia Shore Excursions — Canada",
  description:
    "Enquire about shore excursions from Sydney, Nova Scotia, Canada — share your ship, port date, and interests for Cabot Trail, Louisbourg, Baddeck, private, or shared Cape Breton tours.",
  path,
});

export default function EnquirePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Enquire About Sydney NS Shore Excursions",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Enquire" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Enquire" }]}
        />
        <PageHero
          eyebrow="Enquiry only · no live checkout"
          title="Enquire about Sydney Nova Scotia shore excursions"
          subtitle="Tell us your ship schedule and interests — we help you choose the right Cape Breton excursion from Sydney, Nova Scotia, Canada. We do not operate tours directly."
          imageSrc={siteImages.cruisePort.src}
          imageAlt={siteImages.cruisePort.alt}
        />
        <div className="mx-auto mt-10 max-w-2xl">
          <p className="mb-6 text-sm text-slate-600">
            Include your cruise line, port date, hours ashore, and whether your ship
            docks at Main Dock or Liberty Pier. Confirm final availability and pricing
            with tour operators before payment.
          </p>
          <EnquiryForm />
        </div>
      </div>
    </>
  );
}
