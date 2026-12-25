import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Abschluss, Anfrage, Seitenkopf, Zeile } from '../components/Bausteine'
import { ProjektTafel } from '../components/Projekt'
import { PERSON } from '../content/person'
import {
  SITE_EMAIL,
  SITE_EMAIL_MAILTO,
  SITE_GOOGLE_BUSINESS_URL,
  SITE_LOCALITY,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_POSTAL_CODE,
  SITE_STREET,
} from '../site'

const link = 'font-semibold underline underline-offset-4 hover:text-brand-text'

export function AboutPage() {
  return (
    <>
      <Seitenkopf titel="Ich bin Christof Sörgel.">
        <p>
          Unter dem Namen SØRGEL-design baue ich Websites und Software für Betriebe in Mittelfranken.
          Wer mich beauftragt, spricht vom ersten Gespräch bis zur letzten Korrektur mit mir.
        </p>
        <Anfrage />
      </Seitenkopf>

      <section className="bg-paper pb-10 pt-20 sm:pb-14 sm:pt-28">
        <div className="rand">
          <dl className="mb-20 border-t border-ink sm:mb-28">
            {PERSON.map(([label, value]) => (
              <div key={label} className="grid gap-1 border-b border-ink/30 py-5 sm:grid-cols-[5fr_7fr] sm:gap-16">
                <dt className="text-lg text-shell-muted">{label}</dt>
                <dd className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>

          <Zeile titel="Aus der Praxis im Betrieb">
            <p>
              Im Hauptberuf betreue ich Reporting und Softwareentwicklung in einem
              Fertigungsbetrieb. Von dort kenne ich Daten, Kennzahlen und Abläufe, wie sie in
              Betrieben vorkommen. Darauf baue ich meine Programme auf.
            </p>
          </Zeile>
          <Zeile titel="Für Handwerk und kleine Teams">
            <p>
              Am liebsten arbeite ich mit Handwerk, Dienstleistern und kleinen Teams. Wir klären, was
              die Website oder das Programm leisten soll. Dann entwerfe und programmiere ich, und nach
              dem Start kümmere ich mich um Änderungen.
            </p>
            <p>
              Beispiele aus der Region finden Sie unter{' '}
              <Link to="/referenzen" className={link}>
                Referenzen
              </Link>
              , meine eigenen Programme unter{' '}
              <Link to="/software" className={link}>
                Software
              </Link>
              .
            </p>
          </Zeile>
          <Zeile titel="Kurse zu Power BI und KI">
            <p>
              Als Dozent unterrichte ich Power BI, KI im Arbeitsalltag und Automatisierung, für
              Bildungsträger und in Firmen.
            </p>
            <Link to="/dozent" className="btn-schwarz group">
              Themen und Formate
              <ArrowRight className="pfeil h-5 w-5" aria-hidden />
            </Link>
          </Zeile>
          <Zeile titel="So erreichen Sie mich">
            <address className="not-italic">
              {SITE_STREET}, {SITE_POSTAL_CODE} {SITE_LOCALITY}
              <br />
              <a href={SITE_PHONE_TEL} className={link}>
                {SITE_PHONE_DISPLAY}
              </a>
              <br />
              <a href={SITE_EMAIL_MAILTO} className={link}>
                {SITE_EMAIL}
              </a>
              {SITE_GOOGLE_BUSINESS_URL ? (
                <>
                  <br />
                  <a href={SITE_GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className={link}>
                    Google-Unternehmensprofil
                  </a>
                </>
              ) : null}
            </address>
          </Zeile>
        </div>
      </section>

      <ProjektTafel id="weiss-forst" />

      <Abschluss titel="Lernen wir uns kennen.">
        Das Erstgespräch ist kostenlos. Ich komme zu Ihnen in den Betrieb, oder wir treffen uns online.
      </Abschluss>
    </>
  )
}
