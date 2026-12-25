import { Menu, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { WEBDESIGN_LOCAL_PAGES } from '../content/webdesignLocal'
import {
  SITE_EMAIL,
  SITE_EMAIL_MAILTO,
  SITE_GOOGLE_BUSINESS_URL,
  SITE_LOCALITY,
  SITE_NAME,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
  SITE_POSTAL_CODE,
  SITE_SAME_AS,
  SITE_STREET,
} from '../site'
import { HashScroller } from './HashScroller'
import { ScrollToTop } from './ScrollToTop'
import { Wortmarke } from './Wortmarke'

const NAV = [
  { to: '/leistungen', label: 'Leistungen' },
  { to: '/software', label: 'Software' },
  { to: '/referenzen', label: 'Referenzen' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/blog', label: 'Blog' },
]

function socialLabel(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, '')
  const names = { linkedin: 'LinkedIn', instagram: 'Instagram', xing: 'Xing', facebook: 'Facebook' }
  return Object.entries(names).find(([key]) => host.includes(key))?.[1] ?? host
}

const footerLink = 'inline-block py-1.5 text-[15px] text-paper/80 transition-colors hover:text-paper'
const footerHead = 'text-[15px] font-semibold'

export function Layout() {
  const menu = useRef<HTMLDialogElement>(null)
  const closeMenu = () => menu.current?.close()

  return (
    <div className="min-h-screen bg-gallery-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[100] focus:bg-brand focus:px-4 focus:py-3 focus:text-ink"
      >
        Zum Inhalt springen
      </a>
      <ScrollToTop />
      <HashScroller />

      <header className="sticky top-0 z-50 bg-ink text-paper">
        <div className="rand flex h-16 items-center justify-between gap-6">
          <Link to="/" aria-label={SITE_NAME} className="flex items-baseline gap-1.5">
            <Wortmarke className="h-[1.6rem] w-auto translate-y-[0.12rem]" />
            <span className="text-lg font-medium tracking-tight">design</span>
          </Link>
          <nav aria-label="Hauptnavigation" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[15px] font-medium transition-colors hover:text-paper ${
                    isActive ? 'text-paper underline decoration-brand decoration-2 underline-offset-8' : 'text-paper/75'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-6">
            <a
              href={SITE_PHONE_TEL}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 text-[15px] font-medium hover:text-brand"
              aria-label={`Anrufen: ${SITE_PHONE_DISPLAY}`}
            >
              <Phone className="h-5 w-5 xl:hidden" aria-hidden />
              <span className="hidden xl:inline">{SITE_PHONE_DISPLAY}</span>
            </a>
            <Link
              to="/kontakt"
              className="hidden h-10 items-center rounded-lg bg-paper px-4 text-[15px] font-semibold text-ink transition-colors hover:bg-brand sm:inline-flex"
            >
              Projekt anfragen
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
              onClick={() => menu.current?.showModal()}
              aria-haspopup="dialog"
              aria-label="Menü öffnen"
            >
              <Menu className="h-7 w-7" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menü"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-brand p-0 text-ink"
      >
        <div className="rand flex h-full flex-col pb-6">
          <div className="flex h-16 shrink-0 items-center justify-end">
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center"
              aria-label="Menü schließen"
            >
              <X className="h-7 w-7" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile Navigation" className="mt-4 flex flex-1 flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className="plakat py-1.5 text-[clamp(3rem,17vw,5.5rem)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 grid gap-3">
            <Link to="/kontakt" onClick={closeMenu} className="btn bg-ink text-paper">
              Projekt anfragen
            </Link>
            <a href={SITE_PHONE_TEL} className="btn border border-ink">
              <Phone className="h-5 w-5" aria-hidden />
              {SITE_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </dialog>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>

      <footer className="overflow-hidden bg-ink pt-14 text-paper sm:pt-20">
        <div className="rand">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <address className="not-italic">
              <p className={footerHead}>{SITE_NAME}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-paper/80">
                Christof Sörgel
                <br />
                {SITE_STREET}
                <br />
                {SITE_POSTAL_CODE} {SITE_LOCALITY}
              </p>
              <a href={SITE_PHONE_TEL} className={`${footerLink} mt-3`}>
                {SITE_PHONE_DISPLAY}
              </a>
              <br />
              <a href={SITE_EMAIL_MAILTO} className={footerLink}>
                {SITE_EMAIL}
              </a>
            </address>

            <nav aria-label="Seiten">
              <h2 className={footerHead}>Seiten</h2>
              <ul className="mt-3">
                {[...NAV, { to: '/dozent', label: 'Dozent für Power BI & KI' }, { to: '/kontakt', label: 'Kontakt' }].map(
                  (item) => (
                    <li key={item.to}>
                      <Link to={item.to} className={footerLink}>
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <nav aria-label="Webdesign in der Region">
              <h2 className={footerHead}>In der Region</h2>
              <ul className="mt-3">
                {WEBDESIGN_LOCAL_PAGES.map((page) => (
                  <li key={page.path}>
                    <Link to={page.path} className={footerLink}>
                      {page.breadcrumb}
                    </Link>
                  </li>
                ))}
                {SITE_GOOGLE_BUSINESS_URL ? (
                  <li>
                    <a
                      href={SITE_GOOGLE_BUSINESS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={footerLink}
                    >
                      Google-Unternehmensprofil
                    </a>
                  </li>
                ) : null}
                {SITE_SAME_AS.map((url) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className={footerLink}>
                      {socialLabel(url)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Vorlagen und Hilfen">
              <h2 className={footerHead}>Vorlagen und Hilfen</h2>
              <ul className="mt-3">
                <li>
                  <a href="/it-sicherheitsfragebogen" className={footerLink}>
                    IT-Sicherheitsfragebogen ausfüllen lassen
                  </a>
                </li>
                <li>
                  <a href="/lieferantenselbstauskunft-vorlage" className={footerLink}>
                    Vorlage Lieferantenselbstauskunft
                  </a>
                </li>
                <li>
                  <a href="https://vorlagen.soergel-design.de/" className={footerLink}>
                    Vorlagen und kostenlose Website-Checks
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-paper/20 pt-6 text-[15px]">
            <Link to="/impressum" className={footerLink}>
              Impressum
            </Link>
            <Link to="/datenschutz" className={footerLink}>
              Datenschutz
            </Link>
            <span className="text-paper/80">© {new Date().getFullYear()} {SITE_NAME}</span>
          </div>
          <Wortmarke className="mt-12 h-auto w-full translate-y-[14%] sm:mt-16" />
        </div>
      </footer>
    </div>
  )
}
