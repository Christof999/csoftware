import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Abschluss, Anfrage, Seitenkopf, Zeile } from '../components/Bausteine'
import { FAELLE, GRUNDLAGEN, PROGRAMME, type Programm } from '../content/programme'

const RIESIG = 'plakat text-balance text-[clamp(min(12vw,3.25rem),9.4vw,10.5rem)]'

const FLUSS = [
  ['Handy und Postfach', 'Stunden, Material und Fotos kommen von der Baustelle, Rechnungen per Mail.'],
  ['Zeiterfassung und Posteingang', 'Beide Programme prüfen und sortieren, was hereinkommt.'],
  ['Auftrag & Rechnung', 'Hier treffen Angebot, tatsächlicher Aufwand und Eingangsrechnungen zusammen.'],
  ['Kunde, Bank und Steuerbüro', 'Rechnung, Zahlungsabgleich und Monatsbündel gehen von hier hinaus.'],
]

const KI = [
  {
    titel: 'Das übernimmt KI',
    punkte: [
      'Zahlen aus Rechnungen lesen',
      'Mails sortieren und zusammenfassen',
      'Notizen von der Baustelle in saubere Positionen bringen',
      'Fragen zu Ihren Daten beantworten',
    ],
  },
  {
    titel: 'Das entscheiden Menschen',
    punkte: [
      'Rechnungen freigeben',
      'Zahlungen auslösen',
      'Arbeitszeiten korrigieren',
      'Fehlende Beträge ergänzen',
    ],
  },
]

function Ansicht({ Mockup, text }: Programm['ansichten'][number]) {
  return (
    <figure className="min-w-0">
      <Mockup />
      <figcaption className="mt-3 text-[15px] leading-snug opacity-80">{text}</figcaption>
    </figure>
  )
}

function ProgrammAbschnitt({ p, grund }: { p: Programm; grund: string }) {
  const [erste, ...weitere] = p.ansichten
  return (
    <section id={p.id} className={`scroll-mt-16 overflow-hidden py-20 sm:py-28 ${grund}`}>
      <div className="rand">
        <h2 className={RIESIG}>{p.name}</h2>
        <div className="mt-8 grid gap-6 sm:mt-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <p className="max-w-3xl text-xl leading-snug sm:text-2xl">{p.lead}</p>
          <div className="text-lg leading-snug lg:text-right">
            <p>{p.fuer}</p>
            <Link to={p.blog.to} className="group mt-2 inline-flex items-center gap-2 py-2 font-semibold underline underline-offset-4">
              {p.blog.label}
              <ArrowRight className="pfeil h-5 w-5 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="mt-14 space-y-12 sm:mt-20">
          <div className={p.telefon ? 'grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16' : ''}>
            {p.telefon && <Ansicht {...p.telefon} />}
            <Ansicht {...erste} />
          </div>
          {weitere.map((a) => (
            <Ansicht key={a.text} {...a} />
          ))}
        </div>

        <dl className="mt-16 grid gap-x-8 gap-y-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {p.funktionen.map(([name, text]) => (
            <div key={name} className="border-t border-current pt-4">
              <dt className="text-xl font-semibold tracking-tight">{name}</dt>
              <dd className="mt-2 max-w-md text-[17px] leading-snug opacity-80">{text}</dd>
            </div>
          ))}
        </dl>

        {p.module && (
          <dl className="mt-16 border-t border-current sm:mt-20">
            {p.module.map(([gruppe, inhalt]) => (
              <div key={gruppe} className="grid gap-1 border-b border-current py-4 sm:grid-cols-[5fr_7fr] sm:items-baseline sm:gap-16">
                <dt className="plakat text-[clamp(2rem,3.4vw,3.5rem)]">{gruppe}</dt>
                <dd className="text-lg leading-snug">{inhalt}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export function SoftwarePage() {
  return (
    <>
      <Seitenkopf titel="Software für Handwerk und kleine Betriebe.">
        <p>
          Drei Programme für Zeit, Rechnung und Post. Jedes läuft allein. Zusammen erfassen Sie jede
          Zahl nur einmal.
        </p>
        <Anfrage knopf="Ablauf besprechen" />
      </Seitenkopf>

      <nav aria-label="Programme" className="border-t border-paper/30 bg-ink text-paper">
        <ul>
          {PROGRAMME.map((p) => (
            <li key={p.id} className="border-b border-paper/30">
              <a
                href={`#${p.id}`}
                className="rand group flex items-center justify-between gap-6 py-4 transition-colors duration-300 hover:bg-brand hover:text-ink"
              >
                <span className="plakat text-[clamp(min(10.5vw,2.75rem),5vw,5.75rem)]">{p.name}</span>
                <ArrowRight className="h-8 w-8 shrink-0 rotate-90 lg:h-10 lg:w-10" strokeWidth={1.5} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <p className="rand py-6 text-[15px] text-paper/75">
          Die Ansichten auf dieser Seite sind den Programmen nachgebaut, alle Daten darin sind erfunden.
        </p>
      </nav>

      {PROGRAMME.map((p, i) => (
        <ProgrammAbschnitt key={p.id} p={p} grund={['bg-paper', 'bg-ink text-paper', 'bg-gallery-surface'][i]} />
      ))}

      <section id="symbiose" className="scroll-mt-16 bg-brand py-20 text-ink sm:py-28">
        <div className="rand">
          <h2 className={RIESIG}>Jede Zahl nur einmal erfassen.</h2>
          <ol className="mt-12 border-t-2 border-ink sm:mt-16">
            {FLUSS.map(([name, text], i) => (
              <li key={name} className="grid gap-2 border-b-2 border-ink py-6 lg:grid-cols-[4rem_7fr_5fr] lg:items-baseline lg:gap-8">
                <span className="plakat text-4xl" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="plakat text-[clamp(2.25rem,4.4vw,4.75rem)]">{name}</h3>
                <p className="max-w-lg text-lg leading-snug">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="praxis" className="scroll-mt-16 bg-paper py-20 sm:py-28">
        <div className="rand">
          <h2 className={RIESIG}>Drei Abläufe aus der Praxis.</h2>
          <div className="mt-12 border-t border-ink sm:mt-16">
            {FAELLE.map((fall, i) => (
              <details key={fall.titel} open={i === 0} className="group border-b border-ink">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">
                      {fall.titel}
                    </span>
                    <span className="mt-2 block text-[17px] text-shell-muted">{fall.betrieb}</span>
                  </span>
                  <Plus className="mt-1 h-8 w-8 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden />
                </summary>
                <div className="grid gap-10 pb-12 pt-4 lg:grid-cols-[5fr_7fr] lg:gap-16">
                  <div className="max-w-md space-y-5 text-lg leading-relaxed">
                    <p>{fall.vorher}</p>
                    <p className="font-semibold">{fall.ergebnis}</p>
                  </div>
                  <ol className="border-t border-ink/30">
                    {fall.schritte.map(([name, text]) => (
                      <li key={name} className="grid gap-1 border-b border-ink/30 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                        <span className="text-lg font-semibold">{name}</span>
                        <span className="text-[17px] leading-snug">{text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper sm:py-28">
        <div className="rand">
          <h2 className={RIESIG}>KI liest. Sie entscheiden.</h2>
          <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-16">
            {KI.map((spalte) => (
              <div key={spalte.titel}>
                <h3 className="text-2xl font-semibold tracking-tight">{spalte.titel}</h3>
                <ul className="mt-5 border-t border-paper/40">
                  {spalte.punkte.map((punkt) => (
                    <li key={punkt} className="border-b border-paper/40 py-4 text-lg leading-snug">
                      {punkt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper pb-10 pt-20 sm:pb-14 sm:pt-28">
        <div className="rand">
          {GRUNDLAGEN.map(([name, text]) => (
            <Zeile key={name} titel={name}>
              <p>{text}</p>
            </Zeile>
          ))}
        </div>
      </section>

      <Abschluss titel="Wie läuft es bei Ihnen?" knopf="Ablauf besprechen">
        Zeigen Sie Ihren Ablauf. Christof Sörgel richtet ein, was passt, und baut um, was nicht passt.
        Bestehende Software kann bleiben, oft genügt eine Schnittstelle.
      </Abschluss>
    </>
  )
}
