import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FAQSection } from "@/components/FAQSection";
import { FeaturedExcursionCard } from "@/components/FeaturedExcursionCard";
import { JsonLd } from "@/components/JsonLd";
import { NeedHelpCTA } from "@/components/NeedHelpCTA";
import { PortSnapshotHome } from "@/components/CruisePassengerSnapshot";
import { SupplierCard } from "@/components/SupplierCard";
import { TrustStrip } from "@/components/TrustStrip";
import {
  decisionOptions,
  featuredExcursions,
  homeFaqs,
} from "@/lib/navigation";
import { siteImages } from "@/lib/images";
import { faqSchema, travelAgencySchema, webPageSchema } from "@/lib/schema";
import { suppliers } from "@/lib/suppliers";
import { absoluteUrl, pageMetadata } from "@/lib/site";

const path = "/";
const { homeHero } = siteImages;

const homeMeta = pageMetadata({
  title: "Sydney Nova Scotia Shore Excursions — Cape Breton Cruise Decision Guide",
  description:
    "Compare shore excursions from Sydney, Nova Scotia, Canada — Cabot Trail, Fortress of Louisbourg, Baddeck, and Cape Breton touring for cruise passengers. Cape Breton Island port guide, not Sydney, Australia.",
  path,
});

export const metadata: Metadata = {
  ...homeMeta,
  openGraph: {
    ...homeMeta.openGraph,
    images: [{ url: absoluteUrl(homeHero.src), alt: homeHero.alt }],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          travelAgencySchema(),
          webPageSchema({
            title: "Sydney Nova Scotia Shore Excursions — Cape Breton Cruise Decision Guide",
            description: homeMeta.description as string,
            path,
          }),
          faqSchema(homeFaqs),
        ]}
      />
      <div>
        <section className="relative overflow-hidden bg-slate-900 text-white">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-2 lg:min-h-[32rem]">
            <div className="relative flex flex-col justify-center px-4 py-14 md:py-20 lg:py-24">
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950/90 to-slate-900 lg:to-transparent"
                aria-hidden
              />
              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-200">
                  Sydney, Nova Scotia · Cape Breton Island · Canada — not Australia
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                  Sydney Nova Scotia Shore Excursions — Cape Breton Cruise Guide
                </h1>
                <p className="mt-6 max-w-xl text-lg text-slate-200 leading-relaxed">
                  Your independent decision guide for choosing the right shore
                  excursion from the Port of Sydney, Nova Scotia, Canada — Cabot
                  Trail highland scenery, Fortress of Louisbourg history, Baddeck
                  and the Alexander Graham Bell Museum, and local Cape Breton tours
                  timed around cruise ship schedules.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/excursions"
                    className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-amber-300"
                  >
                    Compare Your Excursion Options
                  </Link>
                  <Link
                    href="/cabot-trail-vs-louisbourg"
                    className="rounded-full border border-slate-400 px-6 py-3 text-sm font-semibold hover:border-white"
                  >
                    Compare Cabot Trail vs Louisbourg
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative min-h-[18rem] sm:min-h-[22rem] lg:min-h-full lg:order-last">
              <Image
                src={homeHero.src}
                alt={homeHero.alt}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent lg:bg-gradient-to-l lg:from-slate-900/90 lg:via-slate-900/25 lg:to-transparent"
                aria-hidden
              />
            </div>
          </div>
        </section>

        <TrustStrip />

        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Compare your Cape Breton excursion options
              </h2>
              <p className="mt-2 text-slate-600">
                Decision guides for cruise passengers in Sydney, Nova Scotia — match
                port hours and interests before you book with any operator.
              </p>
            </div>
            <Link href="/excursions" className="hidden text-sm font-semibold text-blue-800 sm:block">
              Compare all options →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredExcursions.map((card) => (
              <FeaturedExcursionCard key={card.href} card={card} />
            ))}
          </div>
        </section>

        <section className="bg-white border-y border-slate-200">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <h2 className="text-2xl font-bold text-slate-900">
              Which Sydney Nova Scotia excursion is right for your cruise day?
            </h2>
            <p className="mt-2 max-w-3xl text-slate-600">
              Match your hours ashore and interests before you book. Every option
              below is reachable from the Joan Harriss Cruise Pavilion on Cape
              Breton Island.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {decisionOptions.map((opt) => (
                <Link
                  key={opt.href}
                  href={opt.href}
                  className="rounded-xl border border-slate-200 p-5 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                >
                  <p className="font-semibold text-slate-900">{opt.title}</p>
                  <p className="mt-1 text-sm font-medium text-blue-800">
                    Best for: {opt.bestFor}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{opt.detail}</p>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/cabot-trail-vs-louisbourg"
                className="text-sm font-semibold text-blue-800 hover:text-blue-950"
              >
                Compare Your Options →
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold text-slate-900">
            Local tour operators in Sydney, Nova Scotia
          </h2>
          <p className="mt-2 max-w-3xl text-slate-600">
            Reference list for planning your Cape Breton port day — we do not
            operate these tours. Confirm exact availability, pricing in Canadian
            dollars, and inclusions with each operator before booking.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {suppliers.map((s) => (
              <SupplierCard key={s.id} supplier={s} />
            ))}
          </div>
        </section>

        <section className="bg-slate-50 border-y border-slate-200">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <PortSnapshotHome />
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Planning your Sydney, Nova Scotia port day
                </h2>
                <p className="mt-4 text-slate-700 leading-relaxed">
                  Sydney, Nova Scotia sits on Cape Breton Island&apos;s east coast —
                  the ocean gateway to one of Canada&apos;s most scenic regions. Cruise
                  ships dock at the Joan Harriss Cruise Pavilion; your vessel may
                  berth at Main Dock or Liberty Pier. Shore excursions are timed
                  around ship schedules, and reputable operators aim to return
                  passengers with a comfortable buffer before departure.
                </p>
                <p className="mt-4 text-slate-700 leading-relaxed">
                  The Cabot Trail is the headline draw, but it requires significant
                  driving from the terminal. Louisbourg suits history lovers;
                  Baddeck offers culture without the longest highland loop. For short
                  calls, explore the waterfront and Big Fiddle landmark on foot.
                </p>
                <Link
                  href="/sydney-nova-scotia-cruise-port-guide"
                  className="mt-6 inline-block text-sm font-semibold text-blue-800 hover:text-blue-950"
                >
                  Read the full cruise port guide →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Common questions</h2>
            <Link href="/faq" className="text-sm font-semibold text-blue-800">
              All FAQs →
            </Link>
          </div>
          <div className="mt-8">
            <FAQSection faqs={homeFaqs} title="" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14">
          <NeedHelpCTA
            primaryLabel="Check Cruise-Day Availability"
            secondaryHref="/private-shore-excursions"
            secondaryLabel="Ask About Private Tours"
          />
        </section>
      </div>
    </>
  );
}
