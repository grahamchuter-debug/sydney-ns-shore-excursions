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

const path = "/things-to-do-in-sydney-nova-scotia-from-cruise-port";

const faqs = [
  {
    question: "Can I explore Sydney NS without booking an excursion?",
    answer:
      "Yes. The waterfront, Big Fiddle landmark, and downtown shops are walkable from the Joan Harriss Cruise Pavilion — ideal for short port calls or passengers who prefer not to spend hours on a coach.",
  },
  {
    question: "Is Sydney Nova Scotia worth visiting on a cruise?",
    answer:
      "For Cape Breton scenery and culture, yes — especially if you book a Cabot Trail, Louisbourg, or Baddeck tour on a full port day. Even without an excursion, the waterfront offers an authentic Nova Scotia atmosphere.",
  },
  {
    question: "What is the Big Fiddle?",
    answer:
      "A large fiddle sculpture on Sydney's waterfront celebrating Cape Breton's Celtic musical heritage. It is a popular photo stop within walking distance of the cruise terminal.",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Things To Do in Sydney Nova Scotia From the Cruise Port — Canada",
  description:
    "Decision guide to walkable Sydney, Nova Scotia, Canada activities from the cruise port — Big Fiddle, waterfront, low-mobility options, and when to book Cabot Trail or Louisbourg instead. Not Sydney, Australia.",
  path,
});

export default function ThingsToDoPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Things To Do in Sydney Nova Scotia From Cruise Port",
            description: metadata.description as string,
            path,
          }),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Things To Do" },
          ]),
          faqSchema(faqs),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Things To Do From Cruise Port" },
          ]}
        />
        <PageHero
          eyebrow="Port day ideas · Sydney, Nova Scotia"
          title="Things to do in Sydney, Nova Scotia from the cruise port"
          subtitle="Walkable waterfront options for short calls and low-mobility days on Cape Breton Island, Canada — plus when to book an excursion instead. Not Sydney, Australia."
          imageSrc={siteImages.homeHero.src}
          imageAlt={siteImages.homeHero.alt}
        />

        <div className="mt-10 space-y-10">
          <CruisePassengerCallout>
            <p>
              Not every Sydney NS port day needs a highway tour. If your call is
              short, you are mobility-limited, or you have already seen Cape Breton
              highlands elsewhere, the area around the Joan Harriss Cruise Pavilion
              rewards a few hours on foot.
            </p>
          </CruisePassengerCallout>

          <GuideSection title="Walkable from the cruise terminal">
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              <li>
                <strong>Big Fiddle</strong> — iconic waterfront sculpture and photo
                stop celebrating Cape Breton music
              </li>
              <li>
                <strong>Waterfront promenade</strong> — harbour views and fresh Atlantic
                air without a coach transfer
              </li>
              <li>
                <strong>Downtown Sydney</strong> — local shops, cafés, and services
                within reasonable walking distance
              </li>
              <li>
                <strong>Cruise pavilion area</strong> — passenger facilities and
                orientation near Main Dock / Liberty Pier berths
              </li>
            </ul>
          </GuideSection>

          <GuideSection title="When to book an excursion instead">
            <p>
              If you have six or more hours ashore and have not seen Cape Breton
              highlands, a{" "}
              <Link href="/cabot-trail-shore-excursion" className="text-blue-800 underline">
                Cabot Trail shore excursion
              </Link>{" "}
              delivers the scenery this port is known for. History lovers should
              consider{" "}
              <Link href="/fortress-of-louisbourg-shore-excursion" className="text-blue-800 underline">
                Fortress of Louisbourg
              </Link>
              ; culture seekers may prefer{" "}
              <Link href="/baddeck-alexander-graham-bell-museum" className="text-blue-800 underline">
                Baddeck and the Bell Museum
              </Link>
              .
            </p>
          </GuideSection>

          <GuideSection title="Low-mobility and short-call strategy">
            <p>
              Stay near the pavilion, pace yourself on paved waterfront paths, and
              avoid committing to driving-heavy tours if your all-aboard window is
              tight. Taxis may be available at peak disembarkation — confirm locally
              on your port day.
            </p>
          </GuideSection>

          <FAQSection faqs={faqs} />
          <NeedHelpCTA
            secondaryHref="/sydney-nova-scotia-cruise-port-guide"
            secondaryLabel="Read Port Guide"
          />
        </div>
      </div>
    </>
  );
}
