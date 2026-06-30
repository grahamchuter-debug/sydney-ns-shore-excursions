export const siteImages = {
  homeHero: {
    src: "/images/sydney-ns-hero.jpg",
    alt: "The Big Fiddle on the Sydney Nova Scotia waterfront beside the cruise port — Cape Breton Island, Canada",
  },
  cruisePort: {
    src: "/images/sydney-cruise-port.jpg",
    alt: "Cruise ship at the Port of Sydney, Nova Scotia with the Joan Harriss Cruise Pavilion on Cape Breton Island",
  },
  cabotTrail: {
    src: "/images/cabot-trail-hero.jpg",
    alt: "Cabot Trail coastal scenery in Cape Breton Highlands National Park, Nova Scotia, Canada",
  },
  louisbourg: {
    src: "/images/louisbourg-hero.jpg",
    alt: "Fortress of Louisbourg National Historic Site near Sydney, Nova Scotia, Canada",
  },
  baddeck: {
    src: "/images/baddeck-hero.jpg",
    alt: "Baddeck village on the Bras d'Or Lakes, Cape Breton Island, Nova Scotia",
  },
} as const;

export type SiteImageKey = keyof typeof siteImages;

export function getSiteImage(key: SiteImageKey) {
  return siteImages[key];
}
