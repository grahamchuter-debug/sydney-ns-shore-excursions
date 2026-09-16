import Link from "next/link";
import { canadaNewEnglandPorts } from "@/lib/network";
import { excursionLinks, guideLinks } from "@/lib/navigation";
import { GEO_LABEL, SITE_NAME, SITE_URL, CONTACT_EMAIL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-semibold text-white">{SITE_NAME}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-amber-200">
            Cape Breton Island, Canada · Not Sydney, Australia
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Independent cruise excursion decision guide for passengers visiting{" "}
            {GEO_LABEL}. Compare Cabot Trail, Fortress of Louisbourg, Baddeck, and
            local touring options from the Joan Harriss Cruise Pavilion — the
            Canada &amp; New England port on Cape Breton, not New South Wales.
          </p>
          <Link
            href="/enquire"
            className="mt-4 inline-block text-sm font-semibold text-amber-300 hover:text-amber-200"
          >
            Check cruise-day availability →
          </Link>
          <p className="mt-3 text-sm">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-amber-300 hover:text-amber-200"
            >
              {CONTACT_EMAIL}
            </a>
          </p>

        </div>
        <div>
          <p className="font-semibold text-white">Port &amp; planning guides</p>
          <ul className="mt-3 space-y-2 text-sm">
            {guideLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Excursion decision guides</p>
          <ul className="mt-3 space-y-2 text-sm">
            {excursionLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Canada &amp; New England ports</p>
          <ul className="mt-3 space-y-2 text-sm">
            {canadaNewEnglandPorts.map((port) => (
              <li key={port.url}>
                {port.url === SITE_URL ? (
                  <span className="text-amber-200">{port.name}</span>
                ) : (
                  <a
                    href={port.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {port.name}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Cape Breton, Nova Scotia,
            Canada.
          </p>
          <p>
            sydneynsshoreexcursions.com · Joan Harriss Cruise Pavilion · Sydney,
            Nova Scotia, Canada · Not Sydney, Australia
          </p>
        </div>
      </div>
    </footer>
  );
}
