import Image from "next/image";
import Link from "next/link";
import type { Excursion } from "@/lib/excursions";

export function ExcursionCard({ excursion }: { excursion: Excursion }) {
  const topBestFor = excursion.bestFor[0];

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {excursion.heroImage && (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={excursion.heroImage}
            alt={excursion.heroImageAlt ?? excursion.shortTitle}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-col flex-grow p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Sydney, Nova Scotia · Cape Breton
        </p>
        <h3 className="mt-2 text-lg font-semibold text-slate-900">
          <Link href={excursion.path} className="hover:text-blue-800">
            {excursion.shortTitle}
          </Link>
        </h3>
        {topBestFor && (
          <p className="mt-2 text-sm font-medium text-blue-800">
            Best for: {topBestFor}
          </p>
        )}
        <p className="mt-2 flex-grow text-sm text-slate-600">{excursion.summary}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
          <div>
            <dt className="font-medium text-slate-700">Duration</dt>
            <dd>{excursion.duration}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-700">Return confidence</dt>
            <dd>{excursion.returnConfidence}</dd>
          </div>
        </dl>
        <Link
          href={excursion.path}
          className="mt-4 text-sm font-semibold text-blue-800 hover:text-blue-950"
        >
          Read the decision guide →
        </Link>
      </div>
    </article>
  );
}
