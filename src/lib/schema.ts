import { GEO_DISAMBIGUATION, GEO_LABEL, SITE_NAME, absoluteUrl, CONTACT_EMAIL } from "./site";

export type BreadcrumbItem = { name: string; href?: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function travelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    name: SITE_NAME,
    url: absoluteUrl("/"),
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: CONTACT_EMAIL,
      url: absoluteUrl("/enquire/"),
    },
    description:
      "Independent cruise excursion decision guide for passengers visiting Sydney, Nova Scotia, Canada — Cape Breton Island. Not Sydney, Australia.",
    disambiguatingDescription: GEO_DISAMBIGUATION,
    areaServed: {
      "@type": "Place",
      name: GEO_LABEL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sydney",
        addressRegion: "NS",
        addressCountry: "CA",
      },
    },
    knowsAbout: [
      "Cabot Trail shore excursions",
      "Fortress of Louisbourg tours",
      "Sydney Nova Scotia cruise port",
      "Cape Breton Island touring",
    ],
  };
}

export function webPageSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
  };
}
