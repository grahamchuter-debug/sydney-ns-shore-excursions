import type { Metadata } from "next";
import { createExcursionPage } from "@/lib/excursion-page";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { getExcursion } from "@/lib/excursions";

const slug = "baddeck-alexander-graham-bell-museum";
const excursion = getExcursion(slug)!;
const { Page } = createExcursionPage(slug);

const baseMeta = pageMetadata({
  title:
    "Baddeck & Alexander Graham Bell Museum from Sydney Nova Scotia — Time & Distance",
  description:
    "How long for Baddeck and the Alexander Graham Bell National Historic Site from the Sydney, Nova Scotia cruise port — drive time, Bras d'Or Lakes scenery, and a calmer Cape Breton day than a full Cabot Trail loop.",
  path: excursion.path,
});

export const metadata: Metadata = excursion.heroImage
  ? {
      ...baseMeta,
      openGraph: {
        ...baseMeta.openGraph,
        images: [
          {
            url: absoluteUrl(excursion.heroImage),
            alt: excursion.heroImageAlt ?? excursion.title,
          },
        ],
      },
    }
  : baseMeta;

export default Page;
