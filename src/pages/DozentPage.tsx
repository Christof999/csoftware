import { ArrowUpRight } from 'lucide-react'
import { Abschluss, Anfrage, Seitenkopf, Zeile } from '../components/Bausteine'

const TOPICS = [
  {
    title: 'Power BI',
    text: 'Daten aus Excel und SQL in Power Query bereinigen, ein Sternschema aufbauen und DAX-Measures schreiben. Zum Schluss prüfen die Teilnehmenden jede Kennzahl gegen die Quelldaten.',
  },
  {
    title: 'Copilot & KI in Excel',
    text: 'Mit Microsoft Copilot Aufgaben aus dem Büroalltag bearbeiten und mit KI Formeln und Auswertungen vorbereiten. Die Teilnehmenden lernen, eine Aufgabe klar zu beschreiben und das Ergebnis an Beispieldaten zu prüfen.',
  },
  {
    title: 'n8n & Power Automate',
    text: 'Abläufe über Webhooks und Schnittstellen verbinden, Fehler bewusst auslösen und im Ausführungsprotokoll verfolgen. Jeder KI-Schritt bekommt eine Prüfung, bevor sein Ergebnis weiterläuft.',
  },
]

const PRACTICE = [
  'In meiner Festanstellung schule ich Kolleginnen und Kollegen live online in Gruppen von vier bis zehn Personen, von den Grundlagen in Power BI bis zu Microsoft Copilot und KI in Excel.',
  'Ich erkläre Fachbereichen, wie Kennzahlen entstehen, und prüfe Berichte mit ihnen gegen die Daten aus Microsoft Dynamics NAV.',
  'Ich habe Fachbereiche in Power Automate geschult.',
  'Mit SØRGEL-design baue ich Software und Workflows mit KI für Betriebe und dokumentiere sie so, dass das Team sie selbst betreibt.',
]

const QUALIFICATION = [
  ['Data Analyst (IHK)', 'Datenanalyse, Datenmodellierung und Auswertung mit SQL und Power BI'],
  ['Geprüfter Wirtschaftsfachwirt (IHK)', 'Betriebswirtschaft, Personal und Unternehmensführung'],
  ['Ausbildereignungsprüfung (AEVO)', 'Bestanden im April 2021 bei der IHK Nürnberg für Mittelfranken'],
  ['Beruf', 'Product Owner für Reporting und Inhouse Development in der Fertigung'],
]

// Material, das öffentlich und frei nutzbar ist. Nur Repositories mit Anleitung aufnehmen.
const MATERIAL = [
  {
    title: 'n8n-Monitor für Websites',
    text: 'Workflow mit Einrichtungsanleitung: HTTP-Status, Antwortzeit und Pflichtwort prüfen, Alarm per E-Mail.',
    href: 'https://github.com/Christof999/n8n-kmu-starter',
  },
  {
    title: 'n8n selbst hosten',
    text: 'Deutsche Anleitung für Docker Compose mit PostgreSQL und Caddy samt HTTPS.',
    href: 'https://github.com/Christof999/n8n-selbst-hosten',
  },
  {
    title: 'Vorlagen für Claude Code',
    text: 'Projektanweisungen, Sicherheits-Hooks und ein Review-Skill auf Deutsch.',
    href: 'https://github.com/Christof999/claude-code-vorlagen',
  },
]

export function DozentPage() {
  return (
    <>
      <Seitenkopf titel="Dozent für Power BI, KI und Automatisierung.">
        <p>
          Ich betreue das Reporting in einem Fertigungsbetrieb und schule dort Kolleginnen und
          Kollegen. Diese Praxis bringe ich in Kurse von Bildungsträgern und in Firmenschulungen, in
          Mittelfranken vor Ort oder live online.
        </p>
        <Anfrage knopf="Lehrauftrag anfragen" />
      </Seitenkopf>

      <section className="bg-paper py-20 sm:py-28">
        <h2 className="rand h-abschnitt">Themen, die ich unterrichte</h2>
        <ul className="mt-10 border-t border-ink sm:mt-14">
          {TOPICS.map((topic) => (
            <li key={topic.title} className="border-b border-ink">
              <div className="rand grid gap-4 py-8 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
                <h3 className="plakat text-[clamp(min(11.5vw,3rem),6.4vw,7.5rem)]">{topic.title}</h3>
                <p className="max-w-xl text-lg leading-snug">{topic.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink py-20 text-paper sm:py-28">
        <div className="rand grid gap-10 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16">
          <h2 className="plakat text-balance text-[clamp(min(12vw,3.25rem),7.4vw,8.5rem)]">
            Eine Übung: Zwei Wege, eine Zahl.
          </h2>
          <div className="max-w-xl space-y-4 text-lg leading-relaxed text-paper/90">
            <p>
              Die Gruppe lädt einen Verkaufsdatensatz in Power BI, bereinigt ihn in Power Query und
              schreibt ein erstes DAX-Measure für den Umsatz. Danach bittet sie eine KI um eine
              SQL-Abfrage, die denselben Wert aus der Quelle liest.
            </p>
            <p>
              Weichen die Zahlen ab, sucht die Gruppe den Filter, der den Unterschied erzeugt, und
              erklärt ihn.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-10 pt-20 sm:pb-14 sm:pt-28">
        <div className="rand">
          <Zeile titel="Lehrpraxis">
            <ul className="-mt-4">
              {PRACTICE.map((item) => (
                <li key={item} className="border-b border-ink/30 py-4 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
          </Zeile>
          <Zeile titel="Qualifikation">
            <dl className="-mt-4">
              {QUALIFICATION.map(([name, text]) => (
                <div key={name} className="border-b border-ink/30 py-4 last:border-0">
                  <dt className="text-xl font-semibold tracking-tight">{name}</dt>
                  <dd className="mt-1 text-shell-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </Zeile>
          <Zeile titel="Freies Lernmaterial">
            <ul className="-mt-4">
              {MATERIAL.map((item) => (
                <li key={item.href} className="border-b border-ink/30 last:border-0">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-6 py-4 hover:text-brand-text"
                  >
                    <span>
                      <span className="block text-xl font-semibold tracking-tight">{item.title}</span>
                      <span className="mt-1 block text-shell-muted">{item.text}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-6 w-6 shrink-0" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </Zeile>
        </div>
      </section>

      <Abschluss titel="Kurstage für Ihre Gruppe planen" knopf="Lehrauftrag anfragen">
        Schreiben Sie mir Kurs, Zeitraum und Vorwissen der Gruppe. Ich antworte innerhalb eines
        Werktags.
      </Abschluss>
    </>
  )
}
