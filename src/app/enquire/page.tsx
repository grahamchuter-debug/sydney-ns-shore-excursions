import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { siteImages } from "@/lib/images";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

const path = "/enquire";

export const metadata: Metadata = pageMetadata({
  title: "Enquire About Sydney Nova Scotia Shore Excursions — Canada",
  description:
    "Enquiry only — email hello@sydneynsshoreexcursions.com about Cabot Trail, Louisbourg, or Baddeck options from Sydney, Nova Scotia. No online checkout or instant booking.",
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
          eyebrow="Enquiry only · no checkout"
          title="Enquire about Sydney Nova Scotia shore excursions"
          subtitle="No online checkout — email us with your ship schedule and Cape Breton interests. We help you choose options from Sydney, Nova Scotia; we do not operate tours or confirm bookings on this site."
          imageSrc={siteImages.cruisePort.src}
          imageAlt={siteImages.cruisePort.alt}
        />

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <p className="text-sm text-slate-700">
            Prefer to email directly?{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Sydney Nova Scotia shore excursion enquiry")}`}
              className="font-semibold text-blue-800 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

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
