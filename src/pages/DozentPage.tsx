import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const FACTS = [
  {
    label: "Abschlüsse",
    value: "Data Analyst (IHK), Geprüfter Wirtschaftsfachwirt (IHK)",
  },
  {
    label: "Beruf",
    value:
      "Product Owner für Reporting und Inhouse Development in der Fertigung",
  },
  {
    label: "Formate",
    value: "Präsenz in Mittelfranken oder live online, ganze Kurstage",
  },
];

const TOPICS = [
  {
    title: "Power BI von der Quelle bis zur Kennzahl",
    text: "Daten aus Excel und SQL in Power Query bereinigen, ein Sternschema aufbauen und DAX-Measures schreiben. Jede Kennzahl prüfen die Teilnehmenden zum Schluss gegen die Quelldaten.",
  },
  {
    title: "Microsoft Copilot und KI in Excel",
    text: "Mit Copilot Aufgaben aus dem Büroalltag bearbeiten und mit KI Formeln und Auswertungen in Excel vorbereiten. Die Teilnehmenden lernen, wie sie eine Aufgabe beschreiben und das Ergebnis anhand ihrer Beispieldaten prüfen.",
  },
  {
    title: "Automatisierung mit n8n und Power Automate",
    text: "Abläufe über Webhooks und Schnittstellen verbinden, Fehler bewusst auslösen und im Ausführungsprotokoll verfolgen. KI-Schritte im Workflow bekommen eine Prüfung, bevor ein Ergebnis weiterläuft.",
  },
];

const PRACTICE = [
  "In meiner Festanstellung schule ich Kolleginnen und Kollegen live online in Gruppen von vier bis zehn Personen. Die Schulungen reichen von den Grundlagen in Power BI bis zum Einsatz von Microsoft Copilot und KI in Excel.",
  "Ich erkläre Fachbereichen, wie Kennzahlen entstehen, und prüfe Berichte mit ihnen gegen die Daten aus Microsoft Dynamics NAV.",
  "Ich habe Fachbereiche in Power Automate geschult.",
  "Mit SØRGEL-design baue ich Software und Workflows mit KI für Betriebe und dokumentiere sie so, dass das Team sie selbst betreibt.",
];

// Material, das öffentlich und frei nutzbar ist. Nur Repositories mit Anleitung aufnehmen.
const MATERIAL = [
  {
    title: "n8n-Monitor für Websites",
    text: "Workflow mit Einrichtungsanleitung: HTTP-Status, Antwortzeit und Pflichtwort prüfen, Alarm per E-Mail.",
    href: "https://github.com/Christof999/n8n-kmu-starter",
  },
  {
    title: "n8n selbst hosten",
    text: "Deutsche Anleitung für Docker Compose mit PostgreSQL und Caddy samt HTTPS.",
    href: "https://github.com/Christof999/n8n-selbst-hosten",
  },
  {
    title: "Vorlagen für Claude Code",
    text: "Projektanweisungen, Sicherheits-Hooks und ein Review-Skill auf Deutsch.",
    href: "https://github.com/Christof999/claude-code-vorlagen",
  },
];

const linkClass =
  "font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 transition hover:decoration-gallery-ink";

export function DozentPage() {
  return (
    <div>
      <section className="border-b border-gallery-line bg-gallery-surface py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-shell-muted">
            Dozent · Christof Sörgel
          </p>
          <h1 className="mt-10 max-w-4xl font-display text-4xl font-semibold tracking-tight text-gallery-ink sm:text-5xl sm:leading-[1.08] lg:text-6xl">
            Dozent für Power BI und KI{" "}
            <span className="text-shell-muted">
              in Weiterbildung und Firmenschulung.
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-shell-muted">
            Ich betreue das Reporting in einem Fertigungsbetrieb und schule
            Kolleginnen und Kollegen in Power BI und im Umgang mit KI. Diese
            Praxis bringe ich in Kurse von Bildungsträgern und in Schulungen
            für Unternehmen.
          </p>
          <dl className="mt-12 grid gap-6 border-t border-gallery-line pt-8 sm:grid-cols-3">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium uppercase tracking-widest text-shell-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-gallery-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-12">
            <Link
              to="/kontakt"
              className="inline-flex items-center gap-2 rounded-lg bg-gallery-ink px-6 py-3.5 text-sm font-medium text-gallery-bg transition hover:opacity-90"
            >
              Lehrauftrag anfragen
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-gallery-line bg-gallery-bg py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-gallery-ink sm:text-3xl">
            Themen, die ich unterrichte
          </h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {TOPICS.map((topic) => (
              <li
                key={topic.title}
                className="rounded-xl border border-gallery-line bg-gallery-surface px-6 py-6"
              >
                <h3 className="font-display text-lg font-semibold text-gallery-ink">
                  {topic.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-shell-muted">
                  {topic.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-gallery-line bg-gallery-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-gallery-ink sm:text-3xl">
              Beispielübung für Power BI und KI
            </h2>
            <p className="mt-4 text-base leading-relaxed text-shell-muted">
              Die Gruppe lädt einen Verkaufsdatensatz in Power BI, bereinigt ihn
              in Power Query und schreibt ein erstes DAX-Measure für den Umsatz.
              Danach bittet sie eine KI um eine SQL-Abfrage, die denselben Wert
              aus der Quelle liest. Stimmen beide Zahlen nicht überein, sucht
              die Gruppe den Filter, der die Abweichung erzeugt, und erklärt
              ihn.
            </p>
            <p className="mt-4 text-base leading-relaxed text-shell-muted">
              Die Teilnehmenden arbeiten mit Beispieldaten und erklären am
              Ende, wie sie ihr Ergebnis geprüft haben.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-gallery-line bg-gallery-bg py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-gallery-ink sm:text-3xl">
              Lehrpraxis
            </h2>
            <ul className="mt-8 space-y-4">
              {PRACTICE.map((item) => (
                <li
                  key={item.slice(0, 40)}
                  className="flex gap-2.5 text-base leading-relaxed text-shell-muted"
                >
                  <span
                    className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-shell-subtle"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-gallery-ink sm:text-3xl">
              Qualifikation
            </h2>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-display text-lg font-semibold text-gallery-ink">
                  Data Analyst (IHK)
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-shell-muted">
                  Datenanalyse, Datenmodellierung und Auswertung mit SQL und
                  Power BI.
                </dd>
              </div>
              <div>
                <dt className="font-display text-lg font-semibold text-gallery-ink">
                  Geprüfter Wirtschaftsfachwirt (IHK)
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-shell-muted">
                  Betriebswirtschaft, Personal und Unternehmensführung.
                </dd>
              </div>
              <div>
                <dt className="font-display text-lg font-semibold text-gallery-ink">
                  Ausbildereignungsprüfung (AEVO)
                </dt>
                <dd className="mt-1 text-base leading-relaxed text-shell-muted">
                  Bestanden im April 2021 bei der IHK Nürnberg für Mittelfranken.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-gallery-line bg-gallery-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-gallery-ink sm:text-3xl">
            Freies Lernmaterial
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {MATERIAL.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-xl border border-gallery-line bg-gallery-bg px-5 py-5 transition hover:-translate-y-0.5 hover:border-stone-400 dark:hover:border-stone-600"
                >
                  <p className="font-display text-lg font-semibold text-gallery-ink">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-shell-muted">
                    {item.text}
                  </p>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-base text-shell-muted">
            Wie ich KI in Software und Abläufen einsetze, zeigen die{" "}
            <Link to="/software" className={linkClass}>
              Programme von SØRGEL-design
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-stone-950 py-20 sm:py-28">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-stone-100 sm:text-3xl">
              Kurstage für Ihre Gruppe planen
            </h2>
            <p className="mt-3 max-w-xl text-base text-stone-400">
              Schreiben Sie mir Kurs, Zeitraum und Vorwissen der Gruppe. Ich
              antworte innerhalb eines Werktags.
            </p>
          </div>
          <Link
            to="/kontakt"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-stone-100 px-6 py-3.5 text-sm font-medium text-stone-900 transition hover:bg-white"
          >
            Lehrauftrag anfragen
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
