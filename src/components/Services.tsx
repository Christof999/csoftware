import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Globe,
  LayoutTemplate,
  LineChart,
  Mail,
  Palette,
  Phone,
  Printer,
  Search,
  Smartphone,
  Target,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { fadeInUp, staggerContainer } from '../lib/motion'
import { CursorGlow } from './home/tech/CursorGlow'
import { InboxMockup } from './software/inboxMockups'

const CHAPTERS = [
  {
    id: 'chapter-01',
    n: '01',
    eyebrow: 'Web & Sichtbarkeit',
    title: 'Ihr Auftritt — gefunden, verstanden, gebucht.',
    lead: 'Eine Website, die konvertiert: klare Struktur, saubere Technik, SEO-Grundlagen — und auf Wunsch Google Ads mit messbarem Tracking.',
    uses: ['Unternehmenswebsite', 'Landingpage', 'Lokale SEO', 'Google Ads'],
    features: [
      {
        Icon: LayoutTemplate,
        title: 'Webdesign & Struktur',
        text: 'Durchdachter Seitenaufbau, schnelle Ladezeiten, responsiv auf allen Geräten.',
      },
      {
        Icon: Search,
        title: 'SEO & Auffindbarkeit',
        text: 'Technische Basis, relevante Inhalte und Metadaten — damit Google versteht, worum es bei Ihnen geht.',
      },
      {
        Icon: Target,
        title: 'Google Ads & Tracking',
        text: 'Kampagnen strukturieren, Conversion-Ziele einrichten, Budget sinnvoll einsetzen.',
      },
      {
        Icon: Smartphone,
        title: 'Mobile & Performance',
        text: 'Core Web Vitals im Blick — weil Ladezeit direkt Ranking und Absprungrate beeinflusst.',
      },
    ],
    visual: (
      <img
        src="/referenzen/weiss-forst.jpg"
        alt="Website des Forstbetriebs Weiß Forst in Merkendorf"
        width={1400}
        height={875}
        className="h-auto w-full rounded-xl shadow-2xl shadow-black/20"
      />
    ),
    bg: 'bg-gallery-bg',
  },
  {
    id: 'chapter-02',
    n: '02',
    eyebrow: 'Digitale Lösungen',
    title: 'Wenn Standard-Software nicht reicht.',
    lead: 'Individuelle Web-Apps, die genau das abbilden, was Ihr Betrieb braucht — vom internen Tool bis zur kundenseitigen Oberfläche.',
    uses: ['Buchungssystem', 'internes Dashboard', 'Kunden-Portal', 'Prozessautomatisierung'],
    features: [
      {
        Icon: LineChart,
        title: 'Dashboards & Übersichten',
        text: 'Kennzahlen, Status, Auswertungen — immer aktuell, ohne manuellen Aufwand.',
      },
      {
        Icon: Workflow,
        title: 'Prozesse digitalisieren',
        text: 'Abläufe, die heute noch per E-Mail oder Tabelle laufen, lassen sich schlanker und fehlerfreier abbilden.',
      },
      {
        Icon: Globe,
        title: 'Maßgeschneidert, nicht überdimensioniert',
        text: 'Kein monolithisches CMS: wir bauen genau das, was wirklich gebraucht wird.',
      },
    ],
    visual: (
      <img
        src="/projekte/app-buero.webp"
        alt="Übersicht einer Bürosoftware mit Rechnungen, Angeboten und Umsatz"
        width={1820}
        height={1160}
        className="h-auto w-full rounded-xl shadow-2xl shadow-black/20"
      />
    ),
    bg: 'bg-gallery-surface',
  },
  {
    id: 'chapter-03',
    n: '03',
    eyebrow: 'Media & Print',
    title: 'Ein Erscheinungsbild, das hält.',
    lead: 'Drucksachen und Werbemittel, die visuell zu Ihrer Website passen — Farben, Schrift, Tonalität. Alles aus einer Hand.',
    uses: ['Visitenkarte', 'Flyer & Folder', 'Messestand', 'Social-Media-Vorlagen'],
    features: [
      {
        Icon: Printer,
        title: 'Print & Werbemittel',
        text: 'Flyer, Folder, Plakate, Angebotsvorlagen — druckfertig, abgestimmt auf Ihr Erscheinungsbild.',
      },
      {
        Icon: Palette,
        title: 'Konsistente Marke',
        text: 'Schrift, Farben und Bildsprache einheitlich führen — online wie offline erkennbar.',
      },
    ],
    visual: null,
    bg: 'bg-gallery-bg',
  },
  {
    id: 'chapter-04',
    n: '04',
    eyebrow: 'Automatisierung & KI',
    title: 'Wiederkehrende Aufgaben — zuverlässig im Hintergrund.',
    lead:
      'Wir verbinden Postfach, Telefonie, CRM, Shop oder Drucker mit Automatisierungs-Tools wie n8n und sinnvollen KI-Bausteinen: weniger Copy-and-Paste, weniger Fehler, mehr Zeit fürs Kerngeschäft — für KMU, Handwerk und Dienstleister in Mittelfranken.',
    uses: [
      'E-Mail-Kategorisierung & Belege',
      'KI-Telefonassistent',
      'Rechnungs-Workflow & automatischer Druck',
      'n8n-Workflows & Schnittstellen',
    ],
    features: [
      {
        Icon: Bot,
        title: 'KI-gestützte Schritte',
        text: 'Anfragen klassifizieren, Freitexte strukturieren oder Voicemails auswerten — mit klaren Regeln und menschlicher Freigabe, wo es nötig ist.',
      },
      {
        Icon: Phone,
        title: 'Voice & Erreichbarkeit',
        text: 'Telefonassistent, Weiterleitung nach Thema oder Brücke ins Ticketsystem — damit Anrufe nicht in der Mailbox hängen bleiben.',
      },
      {
        Icon: Mail,
        title: 'Postfach & Dokumente',
        text: 'E-Mails nach Absender oder Inhalt sortieren, PDF-Rechnungen erkennen und automatisch drucken oder ins Archiv legen.',
      },
      {
        Icon: Workflow,
        title: 'n8n & Integrationen',
        text: 'Stabile Workflows zwischen Google Workspace, Microsoft 365, ERP/Shop und APIs — dokumentiert, testbar und wartbar.',
      },
    ],
    visual: <InboxMockup />,
    bg: 'bg-gallery-surface',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export function Services() {
  return (
    <div>
      {/* Page header */}
      <section className="kopf border-b border-gallery-line bg-gallery-surface py-14 sm:py-20">
        <div className="rand mx-auto max-w-[1680px]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <div className="flex items-center gap-4 border-b border-gallery-line pb-8">
              <motion.p
                custom={0}
                variants={fadeInUp}
                className="text-xs font-medium uppercase tracking-widest text-shell-muted"
              >
                Leistungen
              </motion.p>
            </div>

            <div className="mt-10 flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
              <motion.h1
                custom={1}
                variants={fadeInUp}
                className="h-seite"
              >
                Was wir für Sie
                <br />
                <span className="text-shell-muted">umsetzen können.</span>
              </motion.h1>

              <motion.nav
                custom={2}
                variants={fadeInUp}
                className="flex flex-wrap gap-2 sm:justify-end"
                aria-label="Kapitel"
              >
                {CHAPTERS.map(ch => (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gallery-line bg-gallery-bg px-4 py-2 text-xs font-medium text-gallery-ink transition hover:border-stone-400"
                  >
                    <span className="font-mono text-shell-subtle">{ch.n}</span>
                    {ch.eyebrow}
                  </a>
                ))}
              </motion.nav>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chapters */}
      {CHAPTERS.map((ch, ci) => {
        const mockupRight = ci % 2 === 0
        return (
          <section
            key={ch.id}
            id={ch.id}
            className={`border-b border-gallery-line ${ch.bg} py-14 sm:py-20`}
          >
            <div className="rand mx-auto max-w-[1680px] space-y-16">
              {/* Chapter header */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={staggerContainer}
              >
                <div className="flex items-center gap-4 border-b border-gallery-line pb-8">
                  <motion.span
                    custom={0}
                    variants={fadeInUp}
                    className="font-mono text-xs text-shell-subtle"
                  >
                    {ch.n}
                  </motion.span>
                  <motion.p
                    custom={0}
                    variants={fadeInUp}
                    className="text-xs font-medium uppercase tracking-widest text-shell-muted"
                  >
                    {ch.eyebrow}
                  </motion.p>
                </div>
                <motion.h2
                  custom={1}
                  variants={fadeInUp}
                  className="mt-10 max-w-xl h-abschnitt"
                >
                  {ch.title}
                </motion.h2>
                <motion.p
                  custom={2}
                  variants={fadeInUp}
                  className="mt-4 max-w-xl text-base leading-relaxed text-shell-muted"
                >
                  {ch.lead}
                </motion.p>
                <motion.div
                  custom={3}
                  variants={fadeInUp}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {ch.uses.map(u => (
                    <span
                      key={u}
                      className="inline-block cursor-default rounded-full border border-gallery-line bg-gallery-bg px-3 py-1 text-xs font-medium text-shell-muted"
                    >
                      {u}
                    </span>
                  ))}
                </motion.div>
              </motion.div>

              <div className={ch.visual ? 'grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20' : ''}>
                {ch.visual ? <motion.div
                  initial={{ y: 24 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={mockupRight ? 'min-w-0 lg:order-last' : 'min-w-0'}
                >
                  {ch.visual}
                </motion.div> : null}

                <motion.ul
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={staggerContainer}
                  className={ch.visual ? 'space-y-3' : 'grid gap-3 lg:grid-cols-2'}
                >
                  {ch.features.map((f, fi) => (
                    <motion.li key={f.title} custom={fi} variants={fadeInUp}>
                      <CursorGlow className="rounded-xl border border-gallery-line bg-gallery-surface">
                        <div className="flex gap-5 px-6 py-5">
                          <span className="mt-0.5 shrink-0 text-gallery-ink">
                            <f.Icon
                              className="h-5 w-5"
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </span>
                          <div>
                            <p className="font-display text-sm font-semibold text-gallery-ink">
                              {f.title}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-shell-muted">
                              {f.text}
                            </p>
                          </div>
                        </div>
                      </CursorGlow>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </section>
        )
      })}

      {/*
       * AEO-Block ohne Framer-Motion-Wrapper: Definitionen, Vergleich und
       * Longtail-Inhalte müssen im prerenderten HTML sichtbar sein
       * (kein opacity:0 / kein whileInView), damit KI-/SEO-Crawler den Text
       * ohne JS-Ausführung lesen.
       */}
      <section className="border-b border-gallery-line bg-gallery-surface py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-14">
            <div>
              <h2 className="h-abschnitt">
                Webdesign in Ansbach und Mittelfranken
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                <strong className="font-medium text-gallery-ink">Webdesign</strong> ist
                mehr als eine schöne Oberfläche: Es verbindet klare Botschaften, schnelle
                Ladezeiten und eine Struktur, mit der Besucherinnen und Besucher sofort
                verstehen, was Sie anbieten und wie sie Kontakt aufnehmen. Für Betriebe
                in Ansbach, Rothenburg, Weißenburg und der weiteren Region Mittelfranken
                ist ein professioneller Auftritt oft der erste „Berührungspunkt" mit
                Neukundinnen — analog zu Schaufenster und Aushang, nur digital.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                Eigene Seiten dazu:{' '}
                <Link
                  to="/webdesign-ansbach"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Webdesign Ansbach
                </Link>
                ,{' '}
                <Link
                  to="/webdesign-merkendorf"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Webdesign Merkendorf
                </Link>
                ,{' '}
                <Link
                  to="/webdesign-gunzenhausen"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Webdesign Gunzenhausen
                </Link>{' '}
                und{' '}
                <Link
                  to="/webdesign-mittelfranken"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Website erstellen lassen in Mittelfranken
                </Link>
                . Umgesetzte Beispiele liegen unter den{' '}
                <Link
                  to="/referenzen"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Referenzen
                </Link>
                .
              </p>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                <strong className="font-medium text-gallery-ink">Eine Web-App</strong>{' '}
                ist eine webbasierte Anwendung mit Logik und Daten: z. B. Buchungen,
                interne Übersichten oder Formularketten, die über den Browser laufen und
                auf Servern gespeichert werden. Typische Websites informieren und
                verweisen auf Kontakt; Web-Apps erledigen wiederkehrende Arbeitsschritte
                digital und sparen Zeit — besonders dort, wo Tabellen und E-Mail-Pingpong
                heute noch den Alltag bestimmen.
              </p>
            </div>

            <div>
              <h2 className="h-abschnitt">
                Was kostet Webdesign in Ansbach?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                Es gibt keine pauschale „Preisliste", die für jeden passt: Umfang,
                Pflegebedarf, Schnittstellen und rechtliche Anforderungen variieren stark.
                Orientierung geben wir im Erstgespräch mit einer nachvollziehbaren
                Einschätzung — von schlanker Landingpage bis zu mehrsprachiger
                Unternehmenswebsite. Wichtig ist: Sie erhalten keine versteckten Pakete,
                sondern eine Aufteilung, die zu Ihren Prioritäten passt (Launch zuerst,
                Erweiterungen später). Mehr zum Ort:{' '}
                <Link
                  to="/webdesign-ansbach"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Webdesign in Ansbach
                </Link>
                .
              </p>
            </div>

            <div>
              <h2 className="h-abschnitt">
                Lokale SEO Ansbach: worum geht es?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                Bei <strong className="font-medium text-gallery-ink">lokaler SEO</strong>{' '}
                geht es darum, dass Menschen in Ihrer Region Sie finden, wenn sie z. B.
                „Handwerker Website Ansbach" oder „Dienstleister Mittelfranken" suchen.
                Dazu gehören konsistente Unternehmensdaten (Name, Adresse, Telefon),
                verständliche Seitentexte und eine technisch saubere Website. Ein
                gepflegtes Google-Unternehmensprofil verstärkt das Signal zusätzlich — wir
                helfen bei der Abstimmung von Website und lokalem Auftritt.
              </p>
            </div>

            <div>
              <h2 className="h-abschnitt">
                Business Automation mit n8n und KI — wofür eignet sich das?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                <strong className="font-medium text-gallery-ink">Business Automation</strong>{' '}
                bedeutet: wiederkehrende Schritte im Betrieb laufen ohne ständiges
                Nachklicken — z. B. wenn eine Rechnung als PDF eintrifft, automatisch
                kategorisiert, abgelegt und zum Drucker geschickt wird, oder wenn ein{' '}
                <strong className="font-medium text-gallery-ink">KI-Telefonassistent</strong>{' '}
                Standardfragen beantwortet und komplexe Fälle an Ihr Team übergibt. Mit
                Tools wie <strong className="font-medium text-gallery-ink">n8n</strong>{' '}
                lassen sich E-Mail, Kalender, Cloud-Speicher und Branchensoftware zuverlässig
                verknüpfen; KI ergänzt dort, wo flexible Text- oder Bildauswertung nötig ist —
                immer im Rahmen von Datenschutz und nachvollziehbaren Regeln.
              </p>
            </div>

            <div>
              <h2 className="h-abschnitt">
                IT-Sicherheits&shy;fragebogen vom Großkunden erhalten?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                Größere Firmen fragen seit dem NIS2-Gesetz bei ihren Zulieferern nach
                Zugängen, Backups und Notfallplänen. Unter dem Namen Bogenfertig füllen
                wir diese Bögen zum Festpreis aus, für Betriebe mit 10 bis 100
                Beschäftigten:{' '}
                <a
                  href="/it-sicherheitsfragebogen"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  IT-Sicherheitsfragebogen ausfüllen lassen
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="h-abschnitt">
                Website vs. Web-App: Wann macht was Sinn?
              </h2>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[280px] border-collapse text-left text-sm text-shell-muted">
                  <caption className="sr-only">
                    Vergleich Website und Web-App für KMU
                  </caption>
                  <thead>
                    <tr className="border-b border-gallery-line">
                      <th className="py-3 pr-4 font-display font-semibold text-gallery-ink">
                        Kriterium
                      </th>
                      <th className="py-3 pr-4 font-display font-semibold text-gallery-ink">
                        Website
                      </th>
                      <th className="py-3 font-display font-semibold text-gallery-ink">
                        Web-App
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gallery-line">
                      <th className="py-3 pr-4 align-top font-medium text-gallery-ink">
                        Hauptziel
                      </th>
                      <td className="py-3 pr-4 align-top">
                        Informieren, Vertrauen aufbauen, Kontakt & Anfragen
                      </td>
                      <td className="py-3 align-top">
                        Prozesse abbilden, Daten erfassen, Rollen & Logik
                      </td>
                    </tr>
                    <tr className="border-b border-gallery-line">
                      <th className="py-3 pr-4 align-top font-medium text-gallery-ink">
                        Typische Nutzerin
                      </th>
                      <td className="py-3 pr-4 align-top">
                        Interessentinnen, die sich orientieren möchten
                      </td>
                      <td className="py-3 align-top">
                        Team, Kundinnen oder Partner mit wiederkehrenden Aufgaben
                      </td>
                    </tr>
                    <tr className="border-b border-gallery-line">
                      <th className="py-3 pr-4 align-top font-medium text-gallery-ink">
                        Beispiel
                      </th>
                      <td className="py-3 pr-4 align-top">
                        Leistungsseiten, Referenzen, Kontaktformular
                      </td>
                      <td className="py-3 align-top">
                        Buchungsstrecke, internes Dashboard, Kundenportal
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 align-top font-medium text-gallery-ink">
                        Wann lohnt es sich?
                      </th>
                      <td className="py-3 pr-4 align-top">
                        Wenn Sichtbarkeit und Glaubwürdigkeit im Vordergrund stehen
                      </td>
                      <td className="py-3 align-top">
                        Wenn derselbe Ablauf oft digital wiederholt werden soll
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="h-abschnitt">
                Website erstellen lassen Mittelfranken — worauf achten?
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-shell-muted">
                <li>
                  <strong className="font-medium text-gallery-ink">Ziele klären:</strong>{' '}
                  Anrufe, Termine, Bewerbungen oder Downloads — eine Seite kann nicht
                  alles gleich stark priorisieren.
                </li>
                <li>
                  <strong className="font-medium text-gallery-ink">Inhalte früh denken:</strong>{' '}
                  Texte und Bilder brauchen oft länger als das Layout; wer früh liefert,
                  startet schneller.
                </li>
                <li>
                  <strong className="font-medium text-gallery-ink">Technik &amp; Pflege:</strong>{' '}
                  SSL, Backups und Updates gehören dazu — wir setzen auf wartbare
                  Standards statt undokumentierter Einmallösungen.
                </li>
                <li>
                  <strong className="font-medium text-gallery-ink">Messbarkeit:</strong>{' '}
                  Für Kampagnen und SEO hilft sauberes Tracking — natürlich
                  datenschutzkonform und mit Ihrer Einwilligung, wo nötig.
                </li>
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-shell-muted">
                Ausführlich zur Region:{' '}
                <Link
                  to="/webdesign-mittelfranken"
                  className="font-medium text-gallery-ink underline decoration-gallery-line underline-offset-4 hover:decoration-gallery-ink"
                >
                  Website erstellen lassen in Mittelfranken
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <section className="bg-brand py-14 sm:py-20">
        <div className="rand mx-auto max-w-[1680px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <motion.p
                custom={0}
                variants={fadeInUp}
                className="text-xs font-medium uppercase tracking-widest text-ink"
              >
                Jetzt starten
              </motion.p>
              <motion.h2
                custom={1}
                variants={fadeInUp}
                className="mt-4 text-ink h-abschnitt"
              >
                Bereit, wenn Sie es sind.
              </motion.h2>
              <motion.p
                custom={2}
                variants={fadeInUp}
                className="mt-3 text-base text-ink"
              >
                Schreiben Sie uns. Wir melden uns innerhalb eines Werktags.
              </motion.p>
            </div>
            <motion.div custom={3} variants={fadeInUp} className="shrink-0">
              <Link
                to="/kontakt"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3.5 text-sm font-medium text-paper transition hover:bg-paper hover:text-ink"
              >
                Projekt anfragen
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
