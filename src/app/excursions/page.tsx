import type { Metadata } from "next";
import { ExcursionCard } from "@/components/ExcursionCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PageHero } from "@/components/PageHero";
import { excursions } from "@/lib/excursions";
import { siteImages } from "@/lib/images";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import Link from "next/link";

const path = "/excursions";
const { cruisePort } = siteImages;

const excursionsMeta = pageMetadata({
  title: "Compare Sydney Nova Scotia Shore Excursions — Cruise Decision Guide",
  description:
    "Compare shore excursions from Sydney, Nova Scotia, Canada — Cabot Trail vs Louisbourg, Baddeck, private and shared Cape Breton tours. Independent cruise passenger guide, not Sydney, Australia.",
  path,
});

export const metadata: Metadata = {
  ...excursionsMeta,
  openGraph: {
    ...excursionsMeta.openGraph,
    images: [{ url: absoluteUrl(cruisePort.src), alt: cruisePort.alt }],
  },
};

export default function ExcursionsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Compare Sydney Nova Scotia Shore Excursions",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Compare Excursions" },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Compare Excursions" }]}
        />
        <PageHero
          eyebrow="Cruise decision guide · Sydney, Nova Scotia, Canada"
          title="Compare Sydney Nova Scotia shore excursions"
          subtitle="Match your port hours and interests before you book — each guide below covers return-to-ship timing, who it suits, and how it compares. Cape Breton Island, Canada — not Sydney, Australia."
          imageSrc={cruisePort.src}
          imageAlt={cruisePort.alt}
        />

        <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="text-lg font-semibold text-amber-950">
            Start with the big decision
          </h2>
          <p className="mt-2 text-amber-950/80 leading-relaxed">
            Most passengers choose between Cabot Trail scenery and Fortress of
            Louisbourg history. You usually cannot do both on one call from Sydney,
            Nova Scotia.{" "}
            <Link href="/cabot-trail-vs-louisbourg" className="font-semibold underline">
              Compare Cabot Trail vs Louisbourg
            </Link>{" "}
            before reading individual guides, or see the{" "}
            <Link href="/sydney-nova-scotia-cruise-port-guide" className="font-semibold underline">
              cruise port guide
            </Link>{" "}
            for terminal and timing basics.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {excursions.map((e) => (
            <ExcursionCard key={e.slug} excursion={e} />
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/private-shore-excursions"
            className="rounded-xl border border-slate-200 p-5 hover:border-blue-300"
          >
            <p className="font-semibold text-slate-900">Private shore excursions</p>
            <p className="mt-1 text-sm text-slate-600">
              Decision guide for families, groups, and custom pacing in Sydney, Nova Scotia.
            </p>
          </Link>
          <Link
            href="/shared-small-group-tours"
            className="rounded-xl border border-slate-200 p-5 hover:border-blue-300"
          >
            <p className="font-semibold text-slate-900">Shared small group tours</p>
            <p className="mt-1 text-sm text-slate-600">
              When shared van tours make sense from the Cape Breton cruise port.
            </p>
          </Link>
        </div>
        <div className="mt-12">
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
