import { getWebdesignLocalByPath } from '../content/webdesignLocal'
import { SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from '../site'

export type RouteMeta = {
  title: string
  description: string
  /** Für bekannte Routen true, sonst noindex */
  indexable: boolean
}

/** Titel mit Marken-Unicode (Ø) — konsistent mit Logo und Schema name */
const HOME_TITLE = `Websites & Software für Betriebe | ${SITE_NAME}`

/** Bekannte Pfade (ohne trailing slash), konsistent mit dem Router */
export const KNOWN_PATHS = [
  '/',
  '/leistungen',
  '/webdesign-ansbach',
  '/webdesign-merkendorf',
  '/webdesign-gunzenhausen',
  '/webdesign-mittelfranken',
  '/software',
  '/referenzen',
  '/blog',
  '/kontakt',
  '/ueber-uns',
  '/dozent',
  '/impressum',
  '/datenschutz',
] as const

/** Einzelner Firebase-Blog-Beitrag unter /blog/:slug */
export function isBlogPostPath(pathname: string): boolean {
  const path = normalizeRoutePath(pathname)
  return /^\/blog\/[^/]+$/.test(path)
}

export type KnownPath = (typeof KNOWN_PATHS)[number]

const KNOWN_SET = new Set<string>(KNOWN_PATHS)

/**
 * Gleicht Pfade mit dem Router ab: ohne trailing slash (außer Root `/`).
 * Sonst liefert z. B. `/blog/` keine Treffer in KNOWN_PATHS und die Seite
 * bekäme fälschlich noindex (404-Meta).
 */
export function normalizeRoutePath(pathname: string): string {
  const raw = pathname.trim()
  if (raw === '' || raw === '/') return '/'
  return raw.replace(/\/+$/, '')
}

export function isKnownPath(pathname: string): boolean {
  return KNOWN_SET.has(normalizeRoutePath(pathname))
}

type SeitenMeta = Omit<RouteMeta, 'indexable'>

const ROUTE_META: Record<Exclude<KnownPath, `/webdesign-${string}`>, SeitenMeta> = {
  '/': {
    title: HOME_TITLE,
    description:
      'Christof Sörgel aus Merkendorf baut Websites und Software für Betriebe in Mittelfranken. Erstgespräch kostenlos, Antwort innerhalb eines Werktags.',
  },
  '/leistungen': {
    title: `Webdesign, SEO, Google Ads & Software | ${SITE_NAME}`,
    description:
      'Websites, lokale SEO, Google Ads, Software, Automatisierung mit n8n und Print für Betriebe in Ansbach und Mittelfranken. Ein Ansprechpartner für alles.',
  },
  '/software': {
    title: `Zeiterfassung, Rechnung, Posteingang | ${SITE_NAME}`,
    description:
      'Software für Handwerk: Zeiterfassung mit DATEV-Nachweis, Rechnungsprogramm mit Nachkalkulation und KI-Posteingang. Einzeln oder zusammen nutzbar.',
  },
  '/referenzen': {
    title: `Referenzen: umgesetzte Websites | ${SITE_NAME}`,
    description:
      'Vier Websites, die online sind: Weiß Forst, Glaserei Patrick Stettner, AllinHandwerk und Werkbank. Gestaltet und gebaut von Christof Sörgel in Merkendorf.',
  },
  '/blog': {
    title: `Blog für Handwerk und Bau | ${SITE_NAME}`,
    description:
      'Praxis für Handwerk und Bau: E-Rechnung, Arbeitszeit, Nachkalkulation und Posteingang, dazu Beiträge über Websites, SEO und Automatisierung.',
  },
  '/kontakt': {
    title: `Kontakt und Projektanfrage | ${SITE_NAME}`,
    description:
      'Website, Software oder Automatisierung anfragen: per Telefon, E-Mail oder Formular. Erstgespräch kostenlos, Antwort innerhalb eines Werktags.',
  },
  '/ueber-uns': {
    title: `Christof Sörgel, Inhaber | ${SITE_NAME}`,
    description:
      'Christof Sörgel plant, gestaltet und programmiert Websites und Software in Merkendorf für Betriebe in Ansbach und Mittelfranken.',
  },
  '/dozent': {
    title: `Dozent für Power BI und KI | ${SITE_NAME}`,
    description:
      'Christof Sörgel, Data Analyst (IHK), unterrichtet Power BI, KI im Arbeitsalltag und Automatisierung mit n8n. Für Bildungsträger und Firmen, vor Ort oder online.',
  },
  '/impressum': {
    title: `Impressum | ${SITE_NAME}`,
    description: `Anbieterkennzeichnung von ${SITE_NAME}: Adresse in Merkendorf, Kontakt und Umsatzsteuer-Hinweis.`,
  },
  '/datenschutz': {
    title: `Datenschutz | ${SITE_NAME}`,
    description: `Datenschutzerklärung von ${SITE_NAME}: Kontaktformular, Hosting bei Vercel und Ihre Rechte nach der DSGVO.`,
  },
}

/**
 * Meta eines konkreten Blog-Beitrags — gemeinsame Quelle für den Build-Prerender
 * (statisches HTML) und die Client-Navigation, damit beide dieselben Werte setzen.
 */
export function blogPostRouteMeta(post: {
  title: string
  metaDescription?: string
}): RouteMeta {
  const title = post.title.trim() || 'Beitrag'
  return {
    title: `${title} | ${SITE_NAME}`,
    description:
      post.metaDescription?.trim() ||
      `${title}. Ein Beitrag aus dem Blog von ${SITE_NAME} in Merkendorf.`,
    indexable: true,
  }
}

export function getRouteMeta(pathname: string): RouteMeta {
  const path = normalizeRoutePath(pathname)
  if (isBlogPostPath(path)) {
    return {
      title: `Blog | ${SITE_NAME}`,
      description:
        'Beitrag aus dem Blog für Handwerk und Bau von SØRGEL-design in Merkendorf.',
      indexable: true,
    }
  }
  const lokal = getWebdesignLocalByPath(path)
  if (lokal) {
    return { title: lokal.metaTitle, description: lokal.metaDescription, indexable: true }
  }
  if (path in ROUTE_META) {
    return { ...ROUTE_META[path as keyof typeof ROUTE_META], indexable: true }
  }
  return {
    title: `Seite nicht gefunden | ${SITE_NAME}`,
    description: `Die Seite wurde nicht gefunden. ${SITE_DESCRIPTION}`,
    indexable: false,
  }
}

/**
 * Canonical pro Route. Root behält den Trailing-Slash (`/`), damit er mit
 * sitemap.xml übereinstimmt und Google keine zwei Varianten der Startseite
 * als unterschiedliche URLs interpretiert.
 */
export function canonicalUrl(pathname: string): string {
  if (!SITE_ORIGIN) return ''
  const path = normalizeRoutePath(pathname)
  return `${SITE_ORIGIN}${path}`
}
