import { Navigate, useLocation } from 'react-router-dom'
import { Abschluss, Anfrage, Fragen, Orte, Seitenkopf, Zeile } from '../components/Bausteine'
import { ProjektTafel } from '../components/Projekt'
import { getWebdesignLocalByPath } from '../content/webdesignLocal'
import { normalizeRoutePath } from '../seo/routeMeta'

export function LocalWebdesignPage() {
  const { pathname } = useLocation()
  const page = getWebdesignLocalByPath(normalizeRoutePath(pathname))
  if (!page) return <Navigate to="/leistungen" replace />

  return (
    <>
      <Seitenkopf titel={page.h1}>
        <p>{page.lead}</p>
        <Anfrage />
      </Seitenkopf>

      <ProjektTafel id={page.projekt} />

      <section className="bg-paper pb-10 pt-20 sm:pb-14 sm:pt-28">
        <div className="rand">
          {page.sections.map((section) => (
            <Zeile key={section.heading} titel={section.heading}>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </Zeile>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-paper sm:py-28">
        <div className="rand">
          <h2 className="plakat text-balance text-[clamp(min(12vw,3.25rem),8vw,9rem)]">{page.pointsHeading}</h2>
          <ul className="mt-12 grid gap-x-12 sm:mt-16 sm:grid-cols-2">
            {page.points.map((item) => (
              <li
                key={item}
                className="border-t border-paper/40 py-6 text-xl font-semibold leading-snug tracking-tight sm:text-2xl"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gallery-surface py-20 sm:py-28">
        <Fragen items={page.faqs} />
      </section>

      <Orte ausser={page.path} />

      <Abschluss titel="Zeigen Sie mir Ihren Betrieb.">
        Das Erstgespräch ist kostenlos und findet bei Ihnen oder online statt. Auf Ihre Anfrage
        antworte ich innerhalb eines Werktags.
      </Abschluss>
    </>
  )
}
