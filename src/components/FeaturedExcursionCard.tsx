import Link from "next/link";
import type { FeaturedCard } from "@/lib/navigation";

export function FeaturedExcursionCard({ card }: { card: FeaturedCard }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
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
    </article>
  );
}
