import type { CruiseSnapshotFields } from "@/lib/excursions";
import { GEO_DISAMBIGUATION } from "@/lib/site";

const defaultFields: Required<CruiseSnapshotFields> = {
  timeInPort: "6–9 hours typical Sydney NS call",
  bestFor: "Cabot Trail, Louisbourg, Baddeck culture",
  activityLevel: "Varies by tour",
  familyFriendly: "Good with age-appropriate choices",
  returnToShip: "Build 45–60 min before all-aboard",
  popularTypes: "Scenic drives, history, small-group vans",
};

type CruisePassengerSnapshotProps = {
  fields?: CruiseSnapshotFields;
  intro?: string;
};

export function CruisePassengerSnapshot({
  fields,
  intro,
}: CruisePassengerSnapshotProps) {
  const merged = { ...defaultFields, ...fields };
  const rows: [string, string][] = [
    ["Typical time in port", merged.timeInPort],
    ["Best for", merged.bestFor],
    ["Activity level", merged.activityLevel],
    ["Family friendly", merged.familyFriendly],
    ["Return to ship", merged.returnToShip],
    ["Popular excursion types", merged.popularTypes],
  ];

  return (
    <aside
      className="rounded-xl border border-blue-200 bg-blue-50 p-6"
      aria-label="Cruise passenger snapshot"
    >
      <h2 className="text-lg font-semibold text-blue-950">
        Cruise passenger snapshot
      </h2>
      {intro && (
        <p className="mt-3 text-slate-700 leading-relaxed">{intro}</p>
      )}
      <dl className="cruise-snapshot__grid mt-5">
        {rows.map(([label, value]) => (
          <div key={label} className="cruise-snapshot__item">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function CruisePassengerCallout({ children }: { children?: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-blue-200 bg-blue-50 p-6">
      <h2 className="text-lg font-semibold text-blue-950">
        Best for cruise passengers visiting Sydney, Nova Scotia
      </h2>
      <div className="mt-3 text-slate-700 leading-relaxed">
        {children ?? (
          <p>
            Sydney NS is Cape Breton Island&apos;s cruise gateway — not Sydney,
            Australia. {GEO_DISAMBIGUATION} Match your excursion to port hours:
            Cabot Trail needs a full day; Louisbourg suits history lovers;
            Baddeck offers a gentler cultural route; the waterfront works for
            short calls.
          </p>
        )}
      </div>
    </section>
  );
}

export function PortSnapshotHome() {
  const rows: [string, string][] = [
    ["Port", "Sydney, Nova Scotia, Canada"],
    ["Cruise terminal", "Joan Harriss Cruise Pavilion"],
    ["Docking areas", "Main Dock / Liberty Pier (ship dependent)"],
    [
      "Best known for",
      "Cabot Trail, Cape Breton scenery, Fortress of Louisbourg, Baddeck",
    ],
    ["Currency", "Canadian dollars (CAD)"],
    ["Good for", "Scenery, history, culture, private touring"],
    [
      "Watch-out",
      "Cabot Trail involves significant driving — needs enough time in port",
    ],
  ];

  return (
    <aside
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-label="Sydney Nova Scotia cruise port snapshot"
    >
      <h2 className="text-xl font-bold text-slate-900">Cruise passenger snapshot</h2>
      <p className="mt-2 text-sm text-slate-600">
        Sydney on Cape Breton Island — not Sydney, Australia.
      </p>
      <dl className="mt-5 space-y-4">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {label}
            </dt>
            <dd className="mt-1 text-sm text-slate-800">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
