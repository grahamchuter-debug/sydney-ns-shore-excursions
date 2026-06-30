import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { travelAgencySchema } from "@/lib/schema";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sydney Nova Scotia Shore Excursions — Cape Breton, Canada",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: SITE_NAME,
    title: "Sydney Nova Scotia Shore Excursions — Cape Breton, Canada",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: absoluteUrl(siteImages.homeHero.src),
        alt: siteImages.homeHero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sydney Nova Scotia Shore Excursions — Cape Breton, Canada",
    description: SITE_DESCRIPTION,
    images: [absoluteUrl(siteImages.homeHero.src)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <JsonLd data={travelAgencySchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
