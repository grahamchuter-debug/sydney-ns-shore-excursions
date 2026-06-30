import type { Supplier } from "@/lib/suppliers";

export function SupplierCard({ supplier }: { supplier: Supplier }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{supplier.name}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{supplier.summary}</p>
      <ul className="mt-4 flex-grow list-disc space-y-1 pl-5 text-sm text-slate-700">
        {supplier.strengths.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500 leading-relaxed">{supplier.note}</p>
      {supplier.needsConfirmation && (
        <p className="mt-2 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Details on this operator&apos;s site should be confirmed manually before
          booking.
        </p>
      )}
      <a
        href={supplier.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-sm font-semibold text-blue-800 hover:text-blue-950"
      >
        Visit {supplier.name} →
      </a>
    </article>
  );
}
