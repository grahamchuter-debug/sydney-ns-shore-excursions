import Image from "next/image";
import Link from "next/link";
import type { FeaturedCard } from "@/lib/navigation";
import { getSiteImage } from "@/lib/images";

export function FeaturedExcursionCard({ card }: { card: FeaturedCard }) {
  const image = card.imageKey ? getSiteImage(card.imageKey) : null;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {image && (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-col flex-grow p-6">
        {card.badge && (
          <span className="mb-3 inline-flex w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            {card.badge}
          </span>
        )}
        <h3 className="text-lg font-semibold text-slate-900">
          <Link href={card.href} className="hover:text-blue-800">
            {card.title}
          </Link>
        </h3>
        <p className="mt-2 flex-grow text-sm text-slate-600">{card.summary}</p>
        <Link
          href={card.href}
          className="mt-4 text-sm font-semibold text-blue-800 hover:text-blue-950"
        >
          Read the decision guide →
        </Link>
      </div>
    </article>
  );
}
