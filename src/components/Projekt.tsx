import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { REFERENZEN, type ReferenzId } from '../content/referenzen'
import { Schleife } from './Schleife'

const TITEL: Record<ReferenzId, ReactNode> = {
  'weiss-forst': <>Weiß<br />Forst</>,
  glasermeister: <>Der Glaser&shy;meister</>,
  allinhandwerk: <>All in<br />Handwerk</>,
  werkbank: 'Werkbank',
}

const GRUND: Record<ReferenzId, ReactNode> = {
  'weiss-forst': <Schleife src="/projekte/forst.mp4" poster="/projekte/forst.webp" />,
  glasermeister: (
    <img
      src="/projekte/glas.webp"
      alt=""
      width={1600}
      height={1200}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
    />
  ),
  allinhandwerk: <Schleife src="/projekte/handwerk.mp4" poster="/projekte/handwerk.webp" />,
  werkbank: (
    <>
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
    </>
  ),
}

/** Name, Satz und echte Website eines Projekts, über dem Bild seines Betriebs. */
export function Projekt({ id }: { id: ReferenzId }) {
  const r = REFERENZEN.find((x) => x.id === id)!
  const hell = id === 'werkbank'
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
        <h2 className="plakat text-[clamp(4rem,10.4vw,11.5rem)]">{TITEL[id]}</h2>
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

/** Bildschirmfüllende Tafel eines Projekts. `haften`: Die nächste Tafel schiebt sich darüber. */
export function ProjektTafel({ id, haften = false }: { id: ReferenzId; haften?: boolean }) {
  return (
    <section
      className={`relative h-[calc(100svh-4rem)] min-h-[620px] overflow-hidden ${
        haften ? 'motion-safe:sticky motion-safe:top-16' : ''
      } ${id === 'werkbank' ? 'bg-[#f3c300] text-ink' : 'bg-ink text-paper'}`}
    >
      {GRUND[id]}
      <Projekt id={id} />
    </section>
  )
}
