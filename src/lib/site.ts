export const SITE_NAME = "Sydney Nova Scotia Shore Excursions";
export const SITE_NAME_SHORT = "Sydney NS Shore Excursions";
export const SITE_URL = "https://sydneynsshoreexcursions.com";
export const GEO_LABEL = "Sydney, Nova Scotia, Canada";
export const GEO_SHORT = "Sydney, Nova Scotia";
export const GEO_DISAMBIGUATION =
  "This is Sydney on Cape Breton Island, Nova Scotia, Canada — not Sydney, New South Wales, Australia.";
export const SITE_DESCRIPTION =
  "Independent cruise decision guide for Sydney, Nova Scotia, Canada — compare Cabot Trail, Fortress of Louisbourg, Baddeck, and Cape Breton shore excursions from the Joan Harriss Cruise Pavilion. Not Sydney, Australia.";

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Ensures page titles carry Nova Scotia / Canada context for search and users. */
export function pageTitle(title: string): string {
  if (/nova scotia|, canada|cape breton/i.test(title)) {
    return title;
  }
  return `${title} — Sydney, Nova Scotia, Canada`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const resolvedTitle = pageTitle(title);
  const url = absoluteUrl(path);
  return {
    title: resolvedTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: resolvedTitle,
      description,
      url,
      type: "website" as const,
      siteName: SITE_NAME,
      locale: "en_CA",
    },
    twitter: {
      card: "summary_large_image" as const,
      title: resolvedTitle,
      description,
    },
  };
}
