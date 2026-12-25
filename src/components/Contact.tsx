import { AlertCircle, Loader2 } from 'lucide-react'
import {
  type FormEvent,
  type TextareaHTMLAttributes,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Link } from 'react-router-dom'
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
import { CONTACT_FAQ_ITEMS } from '../seo/contactFaq'
import { Fragen } from './Bausteine'
import {
  DESIGN_FOCUS_OPTIONS,
  type ServiceType,
  SERVICE_TYPE_LABEL,
  type DesignFocusId,
} from './contactFormTypes'

/** Auswahlfeld als Knopf: Radio-Feld im Label oder Schalter mit aria-pressed. */
const AUSWAHL =
  'inline-flex min-h-12 cursor-pointer items-center rounded-lg border border-ink/50 bg-white px-4 text-base transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper'

// ─── Auto-resize textarea ────────────────────────────────────────────────────

function AutoGrowTextarea({
  className = '',
  minRows = 3,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { minRows?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null)

  const sync = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    const line = 22
    const minH = minRows * line + 24
    el.style.height = `${Math.max(minH, el.scrollHeight)}px`
  }, [minRows])

  useEffect(() => {
    sync()
  }, [props.value, sync])

  return (
    <textarea
      ref={ref}
      {...props}
      rows={minRows}
      className={className}
      onInput={(e) => {
        sync()
        props.onInput?.(e)
      }}
    />
  )
}

function BooleanRadios({
  name,
  value,
  onChange,
  legend,
  required: _required,
}: {
  name: string
  value: '' | 'yes' | 'no'
  onChange: (v: 'yes' | 'no') => void
  legend: string
  required?: boolean
}) {
  return (
    <fieldset className="block w-full">
      <legend className="mb-2 text-base font-semibold">
        {legend}
        {_required ? (
          <>
            {' '}
            <span aria-hidden="true">*</span>
            <span className="sr-only">Pflichtfeld</span>
          </>
        ) : null}
      </legend>
      <div className="flex flex-wrap gap-3">
        <label className={AUSWAHL}>
          <input
            type="radio"
            name={name}
            value="yes"
            checked={value === 'yes'}
            onChange={() => onChange('yes')}
            className="sr-only"
          />
          Ja
        </label>
        <label className={AUSWAHL}>
          <input
            type="radio"
            name={name}
            value="no"
            checked={value === 'no'}
            onChange={() => onChange('no')}
            className="sr-only"
          />
          Nein
        </label>
      </div>
    </fieldset>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function Contact() {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [serviceType, setServiceType] = useState<ServiceType | ''>('')
  const [hasWebsite, setHasWebsite] = useState<'' | 'yes' | 'no'>('')
  const [hasLogo, setHasLogo] = useState<'' | 'yes' | 'no'>('')
  const [designFocus, setDesignFocus] = useState<Set<DesignFocusId>>(new Set())

  const yesNoToBool = (v: '' | 'yes' | 'no'): boolean | undefined =>
    v === 'yes' ? true : v === 'no' ? false : undefined

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return

    if (!serviceType) {
      setErrorMessage('Bitte wählen Sie eine Art der Dienstleistung.')
      return
    }

    if (serviceType === 'website') {
      if (!hasWebsite || !hasLogo) {
        setErrorMessage('Bitte beantworten Sie die Fragen zu Website und Logo.')
        return
      }
    }
    if (serviceType === 'design_print') {
      if (!hasLogo) {
        setErrorMessage('Bitte geben Sie an, ob Sie bereits ein Logo haben.')
        return
      }
      if (designFocus.size === 0) {
        setErrorMessage('Bitte wählen Sie mindestens einen Schwerpunkt.')
        return
      }
    }

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const company = String(data.get('company') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()
    const processDescription = String(data.get('processDescription') ?? '').trim()
    const honeypot = String(data.get('website') ?? '')

    if (serviceType === 'webapp' || serviceType === 'business_automation') {
      if (!processDescription) {
        setErrorMessage('Bitte beschreiben Sie Ihr Anliegen.')
        return
      }
    }

    const payload: Record<string, unknown> = {
      name,
      company,
      email,
      website: honeypot,
      serviceType,
      notes: notes || undefined,
    }

    if (serviceType === 'website') {
      payload.hasWebsite = yesNoToBool(hasWebsite)
      payload.hasLogo = yesNoToBool(hasLogo)
    } else if (serviceType === 'webapp' || serviceType === 'business_automation') {
      payload.processDescription = processDescription
    } else {
      payload.hasLogo = yesNoToBool(hasLogo)
      payload.designFocus = Array.from(designFocus)
    }

    setSubmitting(true)
    setErrorMessage(null)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
      }
      if (!response.ok || !result.ok) {
        throw new Error(
          result.error ??
            'Nachricht konnte nicht gesendet werden. Bitte später erneut versuchen.',
        )
      }
      setSent(true)
      form.reset()
      setServiceType('')
      setHasWebsite('')
      setHasLogo('')
      setDesignFocus(new Set())
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Nachricht konnte nicht gesendet werden. Bitte später erneut versuchen.'
      setErrorMessage(message)
    } finally {
      setSubmitting(false)
    }
  }

  function toggleDesignFocus(id: DesignFocusId) {
    setDesignFocus((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const inputClass =
    'w-full rounded-lg border border-ink/50 bg-white px-4 py-3 text-base placeholder:text-shell-subtle focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink'
  const textareaClass = `${inputClass} resize-none overflow-hidden`

  return (
    <div>
      <section className="bg-ink pb-12 pt-12 text-paper sm:pb-16 sm:pt-20">
        <div className="rand">
          <h1 className="h-abschnitt">Projekt anfragen</h1>
          <a
            href={SITE_PHONE_TEL}
            className="plakat mt-5 block whitespace-nowrap text-[min(18.9vw,23rem)] leading-[0.9] tabular-nums transition-colors hover:text-brand"
          >
            {SITE_PHONE_DISPLAY}
          </a>
          <p className="mt-6 max-w-xl text-lg leading-snug text-paper/90 sm:mt-8">
            Rufen Sie an oder schreiben Sie über das Formular. Das Erstgespräch ist kostenlos, die
            Antwort kommt innerhalb eines Werktags.
          </p>
        </div>
      </section>

      <section id="formular" className="scroll-mt-16 bg-paper py-16 sm:py-24">
        <div className="rand">
          <div className="grid gap-16 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-16">
            <div className="lg:order-last">
              {sent ? (
                  <div className="rounded-xl bg-ink px-8 py-16 text-paper" role="status">
                    <h2 className="h-abschnitt">Danke für Ihre Nachricht.</h2>
                    <p className="mt-4 text-lg">
                      Christof Sörgel meldet sich innerhalb eines Werktags bei Ihnen.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    aria-label="Kontaktformular"
                    className="rounded-xl bg-gallery-surface p-5 sm:p-10"
                  >
                    <div aria-hidden="true" className="hidden">
                      <label>
                        Website
                        <input
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          defaultValue=""
                        />
                      </label>
                    </div>

                    <fieldset className="mb-8 block border-0 p-0">
                      <legend className="mb-3 text-base font-semibold">
                        Art der Dienstleistung{' '}
                        <span aria-hidden="true">*</span>
                        <span className="sr-only">Pflichtfeld</span>
                      </legend>
                      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                        {(
                          [
                            ['website', SERVICE_TYPE_LABEL.website],
                            ['webapp', SERVICE_TYPE_LABEL.webapp],
                            [
                              'business_automation',
                              SERVICE_TYPE_LABEL.business_automation,
                            ],
                            ['design_print', SERVICE_TYPE_LABEL.design_print],
                          ] as const
                        ).map(([value, label]) => (
                          <label
                            key={value}
                            className={AUSWAHL}
                          >
                            <input
                              type="radio"
                              name="serviceTypeUi"
                              value={value}
                              checked={serviceType === value}
                              onChange={() => {
                                setServiceType(value)
                                setHasWebsite('')
                                setHasLogo('')
                                setDesignFocus(new Set())
                                setErrorMessage(null)
                              }}
                              className="sr-only"
                            />
                            {label}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label htmlFor="contact-name" className="block">
                        <span className="mb-2 block text-base font-semibold">
                          Name <span aria-hidden="true">*</span>
                          <span className="sr-only">Pflichtfeld</span>
                        </span>
                        <input
                          id="contact-name"
                          name="name"
                          required
                          aria-required="true"
                          autoComplete="name"
                          maxLength={200}
                          className={inputClass}
                          placeholder="Ihr Name"
                        />
                      </label>
                      <label htmlFor="contact-company" className="block">
                        <span className="mb-2 block text-base font-semibold">
                          Firma / Projekt
                        </span>
                        <input
                          id="contact-company"
                          name="company"
                          autoComplete="organization"
                          maxLength={200}
                          className={inputClass}
                          placeholder="Optional"
                        />
                      </label>
                      <label htmlFor="contact-email" className="block sm:col-span-2">
                        <span className="mb-2 block text-base font-semibold">
                          E-Mail <span aria-hidden="true">*</span>
                          <span className="sr-only">Pflichtfeld</span>
                        </span>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          aria-required="true"
                          autoComplete="email"
                          maxLength={254}
                          className={inputClass}
                          placeholder="name@beispiel.de"
                        />
                      </label>

                        {serviceType === 'website' && (
                          <div key="website-fields" className="col-span-1 space-y-5 sm:col-span-2"
                          >
                            <BooleanRadios
                              name="hasWebsite"
                              value={hasWebsite}
                              onChange={setHasWebsite}
                              legend="Haben Sie bereits eine Website?"
                              required
                            />
                            <BooleanRadios
                              name="hasLogo"
                              value={hasLogo}
                              onChange={setHasLogo}
                              legend="Haben Sie bereits ein Logo?"
                              required
                            />
                            <label htmlFor="contact-notes-website" className="block w-full">
                              <span className="mb-2 block text-base font-semibold">
                                Anmerkungen
                              </span>
                              <AutoGrowTextarea
                                id="contact-notes-website"
                                name="notes"
                                maxLength={5000}
                                minRows={3}
                                className={textareaClass}
                                placeholder="Optional, zum Beispiel Wünsche, Zeitrahmen, Links"
                              />
                            </label>
                          </div>
                        )}

                        {serviceType === 'webapp' || serviceType === 'business_automation' ? (
                          <div key={`process-fields-${serviceType}`} className="col-span-1 space-y-5 sm:col-span-2"
                          >
                            <label htmlFor="contact-process" className="block w-full">
                              <span className="mb-2 block text-base font-semibold">
                                {serviceType === 'webapp' ? (
                                  <>
                                    Beschreiben Sie Ihren Prozess{' '}
                                    <span aria-hidden="true">*</span>
                                    <span className="sr-only">Pflichtfeld</span>
                                  </>
                                ) : (
                                  <>
                                    Welche Aufgaben sollen automatisiert werden?{' '}
                                    <span aria-hidden="true">*</span>
                                    <span className="sr-only">Pflichtfeld</span>
                                  </>
                                )}
                              </span>
                              <AutoGrowTextarea
                                id="contact-process"
                                name="processDescription"
                                required
                                aria-required="true"
                                maxLength={5000}
                                minRows={4}
                                className={textareaClass}
                                placeholder={
                                  serviceType === 'webapp'
                                    ? 'Was soll verbessert oder digital abgebildet werden?'
                                    : 'Zum Beispiel: Rechnungen aus E-Mails erkennen und drucken'
                                }
                              />
                            </label>
                            <label htmlFor="contact-notes-process" className="block w-full">
                              <span className="mb-2 block text-base font-semibold">
                                Anmerkungen
                              </span>
                              <AutoGrowTextarea
                                id="contact-notes-process"
                                name="notes"
                                maxLength={5000}
                                minRows={3}
                                className={textareaClass}
                                placeholder="Optional"
                              />
                            </label>
                          </div>
                        ) : null}

                        {serviceType === 'design_print' && (
                          <div key="design-fields" className="col-span-1 space-y-5 sm:col-span-2"
                          >
                            <fieldset className="block w-full">
                              <legend className="mb-2 text-base font-semibold">
                                Worum geht es?{' '}
                                <span aria-hidden="true">*</span>
                                <span className="sr-only">
                                  Mindestens eine Auswahl erforderlich
                                </span>
                              </legend>
                              <div className="flex flex-wrap gap-2">
                                {DESIGN_FOCUS_OPTIONS.map(({ id, label }) => {
                                  const checked = designFocus.has(id)
                                  return (
                                    <button
                                      key={id}
                                      type="button"
                                      onClick={() => toggleDesignFocus(id)}
                                      className={AUSWAHL}
                                      aria-pressed={checked}
                                    >
                                      {label}
                                    </button>
                                  )
                                })}
                              </div>
                              <p className="mt-2 text-shell-muted">
                                Mehrfachauswahl möglich.
                              </p>
                            </fieldset>
                            <BooleanRadios
                              name="hasLogoDesign"
                              value={hasLogo}
                              onChange={setHasLogo}
                              legend="Haben Sie bereits ein Logo?"
                              required
                            />
                            <label htmlFor="contact-notes-design" className="block w-full">
                              <span className="mb-2 block text-base font-semibold">
                                Anmerkungen
                              </span>
                              <AutoGrowTextarea
                                id="contact-notes-design"
                                name="notes"
                                maxLength={5000}
                                minRows={3}
                                className={textareaClass}
                                placeholder="Optional"
                              />
                            </label>
                          </div>
                        )}
                    </div>

                    {errorMessage && (
                      <div
                        id="contact-error"
                        role="alert"
                        className="mt-6 flex items-start gap-3 rounded-lg border border-red-300/60 bg-red-50 px-4 py-3 text-base text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        <p>{errorMessage}</p>
                      </div>
                    )}

                    <div className="mt-6 flex flex-col gap-4 border-t border-gallery-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[15px] leading-snug text-shell-muted">
                        Mit dem Absenden stimmen Sie der Kontaktaufnahme zu. Mehr dazu im{' '}
                        <Link to="/datenschutz" className="underline underline-offset-4">
                          Datenschutz
                        </Link>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={submitting || !serviceType}
                        className="btn-schwarz shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                            Wird gesendet…
                          </>
                        ) : (
                          'Nachricht senden'
                        )}
                      </button>
                    </div>
                  </form>
                )}
            </div>

            <div>
              <h2 className="h-abschnitt">Direkt erreichbar</h2>
              <dl className="mt-8 border-t border-ink text-lg sm:mt-10">
                <div className="border-b border-ink/30 py-4">
                  <dt className="text-shell-muted">E-Mail</dt>
                  <dd>
                    <a href={SITE_EMAIL_MAILTO} className="text-xl font-semibold tracking-tight underline underline-offset-4 hover:text-brand-text">
                      {SITE_EMAIL}
                    </a>
                  </dd>
                </div>
                <div className="border-b border-ink/30 py-4">
                  <dt className="text-shell-muted">Adresse</dt>
                  <dd className="text-xl font-semibold tracking-tight">
                    {SITE_STREET}, {SITE_POSTAL_CODE} {SITE_LOCALITY}
                  </dd>
                  {SITE_GOOGLE_BUSINESS_URL ? (
                    <dd className="mt-1">
                      <a href={SITE_GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brand-text">
                        Auf Google Maps ansehen
                      </a>
                    </dd>
                  ) : null}
                </div>
                <div className="border-b border-ink/30 py-4">
                  <dt className="text-shell-muted">Erstes Gespräch</dt>
                  <dd className="text-xl font-semibold tracking-tight">Bei Ihnen, in Ansbach oder online</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-16 bg-gallery-surface py-20 sm:py-28">
        <Fragen items={CONTACT_FAQ_ITEMS} />
      </section>
    </div>
  )
}
