import { Abschluss, Anfrage, Seitenkopf } from '../components/Bausteine'
import { ProjektTafel } from '../components/Projekt'
import { REFERENZEN } from '../content/referenzen'

export function ReferenzenPage() {
  return (
    <>
      <Seitenkopf titel="Vier Projekte, alle online.">
        <p>
          Ein Forstbetrieb und eine Glaserei aus Merkendorf, eine Vermittlung für Handwerker und eine
          Software fürs Handwerk. Öffnen Sie die Websites und klicken Sie sich durch.
        </p>
        <Anfrage />
      </Seitenkopf>

      {REFERENZEN.map((r) => (
        <div key={r.id} id={r.id} className="scroll-mt-16">
          <ProjektTafel id={r.id} />
          <div className="bg-paper py-16 sm:py-24">
            <div className="rand grid gap-10 lg:grid-cols-2 lg:gap-16">
              <p className="max-w-2xl text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                {r.lead}
              </p>
              <ul className="border-t border-ink">
                {r.done.map((item) => (
                  <li key={item} className="border-b border-ink/30 py-4 text-lg leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}

      <Abschluss titel="Ihr Betrieb als Nächstes?">
        Erzählen Sie, was Ihre Website können soll. Das Erstgespräch ist kostenlos, die Antwort kommt
        innerhalb eines Werktags.
      </Abschluss>
    </>
  )
}
