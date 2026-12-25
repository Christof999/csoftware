import { ArrowRight, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { WEBDESIGN_LOCAL_PAGES } from '../content/webdesignLocal'
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '../site'

/** Schwarzer Kopf der Unterseiten: große Überschrift, rechts Einleitung und Knopf. */
export function Seitenkopf({ titel, children }: { titel: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-ink text-paper">
      <div className="rand grid gap-8 pb-14 pt-12 sm:pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-end lg:gap-16">
        <h1 className="plakat text-balance text-[clamp(min(11.5vw,3.25rem),7.6vw,9rem)]">{titel}</h1>
        <div className="max-w-xl space-y-6 text-lg leading-snug text-paper/90">{children}</div>
      </div>
    </section>
  )
}

export function Anfrage({ knopf = 'Projekt anfragen' }: { knopf?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link to="/kontakt" className="btn-rot group">
        {knopf}
        <ArrowRight className="pfeil h-5 w-5" aria-hidden />
      </Link>
      <a
        href={SITE_PHONE_TEL}
        className="py-2 font-medium underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
      >
        {SITE_PHONE_DISPLAY}
      </a>
    </div>
  )
}

export type Frage = { q: string; a: ReactNode }

export function Fragen({ items }: { items: readonly Frage[] }) {
  return (
    <div className="rand grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <h2 className="plakat text-[clamp(3.25rem,7.4vw,8rem)]">Häufige Fragen</h2>
      <div className="border-t border-ink">
        {items.map((item, i) => (
          <details key={item.q} open={i === 0} className="group border-b border-ink">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="max-w-2xl pb-6 text-[17px] leading-relaxed text-shell-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

/** Zeilen mit großem Ortsnamen, verlinkt auf die Seiten der Region. */
export function Orte({ ausser }: { ausser?: string }) {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <h2 className="rand h-abschnitt">Webdesign in Ihrer Nähe</h2>
      <ul className="mt-10 border-t border-ink sm:mt-14">
        {WEBDESIGN_LOCAL_PAGES.filter((page) => page.path !== ausser).map((page) => (
          <li key={page.path} className="border-b border-ink">
            <Link
              to={page.path}
              className="rand group flex items-center justify-between gap-6 py-5 transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              <span className="plakat text-[clamp(min(11vw,2.75rem),6vw,7rem)]">{page.place}</span>
              <ArrowRight className="pfeil h-8 w-8 shrink-0 lg:h-10 lg:w-10" strokeWidth={1.5} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Orangefarbener Abschluss mit Knopf und Telefonnummer. */
export function Abschluss({
  titel,
  children,
  knopf = 'Projekt anfragen',
}: {
  titel: string
  children: ReactNode
  knopf?: string
}) {
  return (
    <section className="bg-brand py-20 text-ink sm:py-28">
      <div className="rand">
        <h2 className="plakat text-balance text-[clamp(min(12.5vw,3.25rem),9vw,10rem)]">{titel}</h2>
        <div className="mt-8 flex flex-col gap-8 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-lg leading-snug sm:text-xl">{children}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/kontakt" className="btn group bg-ink text-paper hover:bg-paper hover:text-ink">
              {knopf}
              <ArrowRight className="pfeil h-5 w-5" aria-hidden />
            </Link>
            <a href={SITE_PHONE_TEL} className="py-2 text-lg font-semibold underline underline-offset-4">
              {SITE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Überschrift links, Text rechts. */
export function Zeile({ titel, children }: { titel: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-5 border-t border-ink py-10 sm:py-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <h2 className="h-abschnitt">{titel}</h2>
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed">{children}</div>
    </div>
  )
}
