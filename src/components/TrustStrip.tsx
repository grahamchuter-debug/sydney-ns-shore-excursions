const trustItems = [
  "Built for cruise passengers",
  "Sydney, Nova Scotia, Canada",
  "Ship-time aware tours",
  "Return-to-ship planning",
  "Not Sydney, Australia",
];

export function TrustStrip() {
  return (
    <section
      className="border-y border-slate-200 bg-slate-50"
      aria-label="Why trust this guide"
    >
      <div className="mx-auto max-w-6xl px-4 py-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-700">
          {trustItems.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-700"
                aria-hidden
              >
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
