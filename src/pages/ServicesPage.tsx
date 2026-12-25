import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Abschluss, Anfrage, Fragen, Orte, Seitenkopf, type Frage } from '../components/Bausteine'
import { InboxMockup } from '../components/software/inboxMockups'

const TITEL = 'plakat text-balance text-[clamp(min(12vw,3.25rem),9vw,10rem)]'

const WEBSITE = [
  ['Aufbau und Gestaltung', 'Eine eigene Gestaltung für Ihren Betrieb, die am Handy schnell lädt und sofort zeigt, was Sie anbieten.'],
  ['Lokale SEO', 'Jede Leistung bekommt eine eigene Seite. Titel, Texte und Google-Unternehmensprofil nennen dieselben Daten.'],
  ['Google Ads', 'Anzeigen für die Leistungen, die Sie verkaufen wollen. Sie sehen, welche Anzeige zu einer Anfrage geführt hat.'],
  ['Betreuung', 'Hosting, Domain und Änderungen nach dem Start. Sie rufen an, wir passen die Seite an.'],
]

const WEBAPP = [
  ['Auswertungen', 'Kennzahlen und offene Vorgänge auf einen Blick, mit dem Stand von heute.'],
  ['Buchungen und Portale', 'Kunden buchen Termine, geben Daten ein und sehen den Stand ihres Auftrags.'],
  ['Interne Abläufe', 'Was heute über E-Mail und Tabellen läuft, bekommt eine Oberfläche mit Rechten und Protokoll.'],
]

const DRUCK = ['Visitenkarten', 'Flyer', 'Plakate', 'Angebotsvorlagen', 'Messestand', 'Social Media']

const AUTOMATISIERUNG = [
  ['E-Mails und Belege', 'Rechnungen im Anhang erkennen, benennen, ablegen und auf Wunsch gleich drucken.'],
  ['Telefon', 'Ein KI-Assistent beantwortet Standardfragen und gibt alles andere an Ihr Team weiter.'],
  ['Schnittstellen', 'n8n verbindet Google Workspace, Microsoft 365, Shop und Branchensoftware.'],
  ['Kontrolle', 'Ein Mensch gibt frei, sobald Geld oder Verträge im Spiel sind.'],
]

const FRAGEN: Frage[] = [
  {
    q: 'Was kostet Webdesign in Ansbach?',
    a: 'Eine klar abgegrenzte Unternehmenswebsite liegt meist im unteren bis mittleren vierstelligen Bereich, eine Landingpage darunter. Nach dem kostenlosen Erstgespräch bekommen Sie eine nachvollziehbare Einschätzung. Sie trennt, was zum Start nötig ist und was später dazukommen kann.',
  },
  {
    q: 'Was bringt lokale SEO?',
    a: 'Menschen in Ihrer Region finden Sie, wenn sie nach Leistung und Ort suchen, zum Beispiel „Glaserei Ansbach“. Dafür müssen Name, Adresse und Telefonnummer überall gleich lauten, die Texte Ihre Leistungen klar benennen und die Website technisch sauber laufen. Ein gepflegtes Google-Unternehmensprofil hilft zusätzlich.',
  },
  {
    q: 'Brauche ich eine Website oder eine Web-App?',
    a: 'Eine Website zeigt Ihr Angebot und bringt Anfragen. Eine Web-App erledigt Arbeit: Sie nimmt Buchungen an, erfasst Daten oder zeigt Kunden den Stand ihres Auftrags. Sie lohnt sich, sobald sich derselbe Ablauf oft wiederholt.',
  },
  {
    q: 'Wofür eignen sich n8n und KI im Betrieb?',
    a: 'Für wiederkehrende Schritte mit klaren Regeln. Kommt eine Rechnung als PDF an, legt n8n sie ab und schickt sie an den Drucker. KI hilft, wenn Texte oder Bilder gelesen werden müssen, etwa bei Mails ohne festen Aufbau.',
  },
  {
    q: 'Was sollte ich vor dem Start klären?',
    a: 'Überlegen Sie, was Besucher auf der Seite tun sollen: anrufen, einen Termin buchen oder sich bewerben. Sammeln Sie früh Fotos und Stichworte zu Ihren Leistungen. Texte und Bilder dauern meist länger als die Gestaltung.',
  },
  {
    q: 'Mein Kunde schickt mir einen IT-Sicherheitsfragebogen. Helfen Sie dabei?',
    a: (
      <>
        Ja. Unter dem Namen Bogenfertig füllen wir diese Bögen zum Festpreis aus, für Zulieferer mit
        10 bis 100 Beschäftigten.{' '}
        <a href="/it-sicherheitsfragebogen" className="font-semibold text-ink underline underline-offset-4">
          Zum IT-Sicherheitsfragebogen
        </a>
      </>
    ),
  },
]

function Punkte({ items, spalten }: { items: string[][]; spalten: string }) {
  return (
    <dl className={`grid gap-x-8 gap-y-8 ${spalten}`}>
      {items.map(([name, text]) => (
        <div key={name} className="border-t border-current pt-4">
          <dt className="text-xl font-semibold tracking-tight">{name}</dt>
          <dd className="mt-2 max-w-md text-[17px] leading-snug opacity-80">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ServicesPage() {
  return (
    <>
      <Seitenkopf titel="Websites, Software und Druck für Ihren Betrieb.">
        <p>
          Christof Sörgel plant, baut und betreut alles selbst, für Handwerk, Dienstleister und kleine
          Unternehmen in Ansbach und Mittelfranken.
        </p>
        <Anfrage />
      </Seitenkopf>

      <section id="chapter-01" className="scroll-mt-16 overflow-hidden bg-paper py-20 sm:py-28">
        <div className="rand">
          <h2 className={TITEL}>Websites, die bei Google gefunden werden.</h2>
          <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <Link to="/referenzen" className="group block overflow-hidden rounded-xl">
              <img
                src="/referenzen/weiss-forst.jpg"
                alt="Website des Forstbetriebs Weiß Forst in Merkendorf"
                width={1400}
                height={875}
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>
            <Punkte items={WEBSITE} spalten="sm:grid-cols-2 lg:grid-cols-1 lg:content-between lg:gap-y-5" />
          </div>
        </div>
      </section>

      <section id="chapter-02" className="scroll-mt-16 overflow-hidden bg-ink pt-20 text-paper sm:pt-28">
        <div className="rand">
          <h2 className={TITEL}>Web-Apps für Abläufe, die Zeit fressen.</h2>
          <div className="mt-12 sm:mt-16">
            <Punkte items={WEBAPP} spalten="lg:grid-cols-3" />
          </div>
          <Link to="/software" className="group mt-10 inline-flex items-center gap-2 py-2 text-lg font-semibold hover:text-brand">
            Fertige Programme für Zeit, Rechnung und Posteingang
            <ArrowRight className="pfeil h-5 w-5" aria-hidden />
          </Link>
          <img
            src="/projekte/app-buero.webp"
            alt="Übersicht einer Bürosoftware mit offenen Rechnungen, Angeboten und Umsatz eines Musterbetriebs"
            width={1820}
            height={1160}
            loading="lazy"
            className="mt-12 -mb-[8%] h-auto w-[150%] max-w-none rounded-t-xl sm:mt-16 sm:w-full"
          />
        </div>
      </section>

      <section id="chapter-03" className="relative scroll-mt-16 bg-gallery-surface py-20 sm:py-28">
        <div className="rand grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <h2 className="h-abschnitt">Druck und Werbemittel</h2>
            <p className="mt-5 max-w-md text-lg leading-snug">
              Farben, Schrift und Bildsprache Ihrer Website, druckfertig aufbereitet. Ihre Kunden
              erkennen Sie auf dem Flyer genauso wie im Netz.
            </p>
          </div>
          <ul>
            {DRUCK.map((name) => (
              <li key={name} className="plakat border-t border-ink py-3 text-[clamp(min(11vw,3rem),7vw,8rem)] last:border-b">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="chapter-04" className="scroll-mt-16 bg-paper py-20 sm:py-28">
        <div className="rand">
          <h2 className={TITEL}>Automatisierung mit n8n und KI.</h2>
          <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <Punkte items={AUTOMATISIERUNG} spalten="sm:grid-cols-2 lg:grid-cols-1 lg:content-between" />
            <div className="min-w-0">
              <InboxMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gallery-surface py-20 sm:py-28">
        <Fragen items={FRAGEN} />
      </section>

      <Orte />

      <Abschluss titel="Was soll als Erstes laufen?">
        Schildern Sie kurz, was Sie brauchen. Das Erstgespräch ist kostenlos, die Antwort kommt
        innerhalb eines Werktags.
      </Abschluss>
    </>
  )
}
