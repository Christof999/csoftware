import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { HeldenStufe } from '../components/HeldenStufe'
import { Schleife } from '../components/Schleife'
import { REFERENZEN } from '../content/referenzen'
import { formatBlogDate } from '../lib/blogPosts'
import { getLocalBlogListItems } from '../lib/localBlogPosts'
import { HOME_PROCESS_STEPS } from '../seo/homeProcessSteps'
import { SITE_EMAIL, SITE_EMAIL_MAILTO, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '../site'

const RIESIG = 'plakat text-[clamp(3.25rem,10.4vw,11.5rem)]'

const OFFERS = [
  {
    name: 'Websites',
    text: 'Unternehmensseite oder Landingpage, gebaut fürs Handy und für Google. Eine klar abgegrenzte Website liegt meist im unteren bis mittleren vierstelligen Bereich.',
    to: '/webdesign-ansbach',
  },
  {
    name: 'Google',
    text: 'Lokale SEO, Unternehmensprofil und Google Ads. Wer im Landkreis nach Ihrer Leistung sucht, soll Ihren Betrieb sehen.',
    to: '/leistungen#chapter-01',
  },
  {
    name: 'Automatisierung',
    text: 'n8n und KI sortieren E-Mails, lesen Rechnungen aus und nehmen Standardanfragen am Telefon an.',
    to: '/leistungen#chapter-04',
  },
  {
    name: 'Print',
    text: 'Visitenkarten, Flyer und Messestand im selben Look wie Ihre Website.',
    to: '/leistungen#chapter-03',
  },
]

const PROGRAMS = [
  {
    name: 'Zeiterfassung',
    text: 'Das Team stempelt am Handy aufs Projekt. Material und Fotos hängen am Eintrag, das Lohnbüro bekommt den DATEV-Nachweis.',
    to: '/software#zeiterfassung',
  },
  {
    name: 'Auftrag & Rechnung',
    text: 'Vom Angebot bis zur Zahlung. Die Nachkalkulation zeigt vor der Rechnung, ob das Projekt Gewinn bringt.',
    to: '/software#auftrag-rechnung',
  },
  {
    name: 'Posteingang',
    text: 'KI liest Mails und PDF-Anhänge. Lieferantenrechnungen landen mit Betrag und Fälligkeit in der Buchhaltung.',
    to: '/software#posteingang',
  },
]

const PERSON = [
  ['Abschlüsse', 'Data Analyst (IHK), Geprüfter Wirtschaftsfachwirt (IHK)'],
  ['Beruf', 'Product Owner für Reporting und Softwareentwicklung in der Fertigung'],
  ['Unterricht', 'Dozent für Power BI, KI und Automatisierung'],
  ['Standort', 'Merkendorf, Landkreis Ansbach'],
]

const QUESTIONS = [
  {
    q: 'Was kostet eine Website?',
    a: 'Eine klar abgegrenzte Unternehmenswebsite liegt meist im unteren bis mittleren vierstelligen Bereich, eine Landingpage darunter. Nach dem kostenlosen Erstgespräch bekommen Sie eine nachvollziehbare Einschätzung.',
  },
  {
    q: 'Wie lange dauert die Umsetzung?',
    a: 'Häufig zwei bis vier Wochen, sofern Texte und Bilder zeitnah vorliegen. Web-Apps und Schnittstellen brauchen mehrere Monate.',
  },
  {
    q: 'Übernehmen Sie auch kleine Aufgaben?',
    a: 'Ja. Ein neuer Abschnitt, bessere Seitentitel oder eine technische Korrektur gehören zum Alltag.',
  },
  {
    q: 'Kommen Sie zum Gespräch vorbei?',
    a: 'Ja. Das erste Gespräch findet bei Ihnen, in Ansbach oder online statt.',
  },
]

const POSTS = getLocalBlogListItems().slice(0, 4)

type ProjektProps = { id: string; titel: ReactNode; hell?: boolean }

/** Name, Satz und echte Website eines Projekts, über dem Bild seines Betriebs. */
function Projekt({ id, titel, hell = false }: ProjektProps) {
  const r = REFERENZEN.find((x) => x.id === id)!
  return (
    <div
      className={`rand relative flex h-full flex-col justify-end gap-8 pb-8 pt-20 sm:pb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12 ${
        hell ? '' : 'bg-gradient-to-t from-ink via-ink/55 to-ink/10 lg:bg-gradient-to-tr lg:via-ink/50'
      }`}
    >
      <a
        href={r.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="group order-first block w-full shrink-0 overflow-hidden rounded-xl shadow-2xl shadow-black/50 ring-1 ring-white/15 sm:w-2/3 lg:order-last lg:mb-2 lg:w-[44vw]"
      >
        <img
          src={r.image}
          alt=""
          width={1400}
          height={875}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </a>
      <div className="min-w-0">
        <h2 className="plakat text-[clamp(4rem,10.4vw,11.5rem)]">{titel}</h2>
        <p className={`mt-5 max-w-md text-lg leading-snug ${hell ? '' : 'text-paper/90'}`}>{r.claim}</p>
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn mt-6 ${hell ? 'btn-schwarz hover:bg-paper' : 'bg-paper text-ink hover:bg-brand'}`}
        >
          {r.host}
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </a>
      </div>
    </div>
  )
}

const TAFEL =
  'relative overflow-hidden motion-safe:sticky motion-safe:top-16 h-[calc(100svh-4rem)] min-h-[620px] text-paper'

export function HomePage() {
  return (
    <>
      <HeldenStufe project={<Projekt id="weiss-forst" titel={<>Weiß<br />Forst</>} />}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <h1 className="plakat text-[clamp(2.6rem,min(5.9vw,10svh),7rem)] sm:max-lg:portrait:text-[12vw]">
            Websites und Software
            <br />
            für Betriebe
            <br />
            in Mittelfranken.
          </h1>
          <div className="max-w-sm shrink-0 lg:pt-1">
            <p className="text-lg leading-snug text-paper/90">
              Christof Sörgel aus Merkendorf entwirft, baut und betreut beides selbst.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/kontakt" className="btn-rot group">
                Projekt anfragen
                <ArrowRight className="pfeil h-5 w-5" aria-hidden />
              </Link>
              <a href={SITE_PHONE_TEL} className="py-2 font-medium underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
                {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </HeldenStufe>

      <div id="referenzen" className="scroll-mt-16">
        <section className={`${TAFEL} bg-ink`}>
          <img
            src="/projekte/glas.webp"
            alt=""
            width={1600}
            height={1200}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <Projekt id="glasermeister" titel={<>Der Glaser&shy;meister</>} />
        </section>
        <section className={`${TAFEL} bg-ink`}>
          <Schleife src="/projekte/handwerk.mp4" poster="/projekte/handwerk.webp" />
          <Projekt id="allinhandwerk" titel={<>All in<br />Handwerk</>} />
        </section>
        <section className={`${TAFEL} bg-[#f3c300] !text-ink`}>
          <img
            src="/projekte/tape.webp"
            alt=""
            width={700}
            height={626}
            loading="lazy"
            className="absolute -left-10 top-6 w-52 -rotate-12 sm:left-[4%] sm:top-[7%] sm:w-72 lg:w-[22vw]"
          />
          <img
            src="/projekte/mug.webp"
            alt=""
            width={634}
            height={700}
            loading="lazy"
            className="absolute right-4 top-2 hidden w-[13vw] rotate-6 lg:right-[5%] lg:block"
          />
          <Projekt id="werkbank" titel="Werkbank" hell />
        </section>
      </div>

      <section id="leistungen" className="relative scroll-mt-16 bg-paper py-20 sm:py-28">
        <div className="rand flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-abschnitt">Leistungen für Ihren Betrieb</h2>
          <Link to="/leistungen" className="group inline-flex items-center gap-2 py-2 font-semibold">
            Alle Leistungen
            <ArrowRight className="pfeil h-5 w-5" aria-hidden />
          </Link>
        </div>
        <ul className="mt-10 border-t border-ink sm:mt-14">
          {OFFERS.map((o) => (
            <li key={o.name} className="border-b border-ink">
              <Link
                to={o.to}
                className="rand group grid gap-x-12 gap-y-3 py-6 transition-colors duration-300 hover:bg-ink hover:text-paper sm:py-7 lg:grid-cols-[minmax(0,1fr)_24rem_2.5rem] lg:items-center"
              >
                <h3 className="plakat text-[clamp(min(12.4vw,3.1rem),7.6vw,9rem)]">{o.name}</h3>
                <p className="max-w-md text-[17px] leading-snug">{o.text}</p>
                <ArrowRight className="pfeil hidden h-10 w-10 lg:block" strokeWidth={1.5} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="software" className="relative scroll-mt-16 overflow-hidden bg-ink pt-20 text-paper sm:pt-28">
        <div className="rand">
          <h2 className={RIESIG}>
            Software für Zeit,
            <br className="hidden sm:block" /> Büro und Post.
          </h2>
          <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-3 lg:gap-12">
            {PROGRAMS.map((p) => (
              <Link key={p.name} to={p.to} className="group block border-t border-paper/40 pt-5 transition-colors hover:border-brand">
                <h3 className="flex items-center justify-between text-2xl font-semibold tracking-tight">
                  {p.name}
                  <ArrowRight className="pfeil h-6 w-6" aria-hidden />
                </h3>
                <p className="mt-3 max-w-md text-[17px] leading-snug text-paper/80">{p.text}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="rand relative mt-14 h-[62vw] sm:mt-20 lg:h-[46vw]">
          <img
            src="/projekte/app-buero.webp"
            alt="Übersicht im Büro: offene Rechnungen, aktive Angebote und Umsatz eines Musterbetriebs"
            width={1820}
            height={1160}
            loading="lazy"
            className="absolute left-4 top-0 w-[116vw] max-w-none rounded-t-xl sm:left-8 sm:w-[84vw] lg:left-12 lg:w-[74vw]"
          />
          <div className="absolute right-4 top-[14vw] w-[34vw] overflow-hidden rounded-[2.2vw] border-[0.7vw] border-black bg-black shadow-2xl shadow-black/60 sm:right-8 sm:w-[25vw] lg:right-12 lg:top-[7vw] lg:w-[20vw]">
            <img
              src="/projekte/app-nachtrag.webp"
              alt="Nachtrag auf dem Handy: Menge und Foto auf der Baustelle erfassen"
              width={780}
              height={1688}
              loading="lazy"
              className="block h-auto w-full rounded-[1.6vw]"
            />
          </div>
        </div>
      </section>

      <section id="ablauf" className="relative scroll-mt-16 bg-brand py-20 text-ink sm:py-28">
        <div className="rand">
          <h2 className={RIESIG}>In fünf Schritten online.</h2>
          <p className="mt-6 max-w-xl text-lg leading-snug sm:text-xl">
            Häufig zwei bis vier Wochen, sofern Texte und Bilder zeitnah vorliegen.
          </p>
          <ol className="mt-14 grid gap-x-8 sm:mt-20 sm:grid-cols-2 lg:grid-cols-5">
            {HOME_PROCESS_STEPS.map((s, i) => (
              <li key={s.name} className="flex gap-6 border-t-2 border-ink py-5 lg:block lg:py-0 lg:pt-5">
                <span className="plakat w-[0.6em] shrink-0 text-[5.5rem] lg:block lg:text-[13vw]">{i + 1}</span>
                <div className="lg:mt-6">
                  <h3 className="text-xl font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-2 text-[17px] leading-snug">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="ansprechpartner" className="relative scroll-mt-16 bg-paper py-20 sm:py-28">
        <div className="rand">
          <h2 className={RIESIG}>
            Sie sprechen mit dem, der es baut.
          </h2>
          <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <p className="max-w-md text-xl leading-snug">
                Christof Sörgel plant, gestaltet und programmiert selbst. Auch nach dem Start der
                Website erreichen Sie ihn direkt.
              </p>
              <Link to="/ueber-uns" className="btn-schwarz group mt-7">
                Christof Sörgel kennenlernen
                <ArrowRight className="pfeil h-5 w-5" aria-hidden />
              </Link>
            </div>
            <dl className="border-t border-ink">
              {PERSON.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b border-ink/30 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="text-[17px] text-shell-muted">{label}</dt>
                  <dd className="text-[17px] font-semibold leading-snug sm:text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="fragen" className="relative scroll-mt-16 bg-gallery-surface py-20 sm:py-28">
        <div className="rand grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 className="plakat text-[clamp(3.25rem,7.4vw,8rem)]">Häufige Fragen</h2>
          <div className="border-t border-ink">
            {QUESTIONS.map((item, i) => (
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
        <div id="blog" className="rand mt-20 scroll-mt-20 sm:mt-28">
          <div className="flex items-end justify-between gap-6">
            <h2 className="h-abschnitt">Neu im Blog</h2>
            <Link to="/blog" className="group inline-flex items-center gap-2 py-2 font-semibold">
              Alle Beiträge
              <ArrowRight className="pfeil h-5 w-5" aria-hidden />
            </Link>
          </div>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {POSTS.map((post) => (
              <li key={post.slug} className="border-t border-ink">
                <Link to={`/blog/${post.slug}`} className="block py-5 hover:text-brand-text">
                  <time dateTime={post.publishedAt.toISOString()} className="text-[15px] text-shell-muted">
                    {formatBlogDate(post.publishedAt)}
                  </time>
                  <span className="mt-2 block text-lg font-semibold leading-snug tracking-tight">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kontakt" className="relative scroll-mt-16 bg-ink pb-10 pt-20 text-paper sm:pt-28">
        <div className="rand">
          <h2 className="h-abschnitt">Was braucht Ihr Betrieb?</h2>
          <a
            href={SITE_PHONE_TEL}
            className="plakat mt-6 block whitespace-nowrap text-[min(18.9vw,23rem)] leading-[0.9] tabular-nums transition-colors hover:text-brand"
          >
            {SITE_PHONE_DISPLAY}
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-10">
            <Link to="/kontakt" className="btn-rot group">
              Projekt anfragen
              <ArrowRight className="pfeil h-5 w-5" aria-hidden />
            </Link>
            <a href={SITE_EMAIL_MAILTO} className="py-2 text-lg font-medium underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
              {SITE_EMAIL}
            </a>
            <p className="text-lg text-paper/80">Erstgespräch kostenlos, Antwort innerhalb eines Werktags.</p>
          </div>
        </div>
      </section>
    </>
  )
}
