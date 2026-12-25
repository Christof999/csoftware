import { useScroll, type MotionValue } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { Schleife } from './Schleife'
import { Wortmarke } from './Wortmarke'

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Einstieg: Im Ø läuft der Film. Beim Scrollen zieht sich der Strich zurück,
 * das Ø wächst über den Bildrand und gibt das erste Projekt frei.
 */
export function HeldenStufe({ children, project }: { children: ReactNode; project: ReactNode }) {
  const track = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })

  return (
    <section ref={track} className="relative bg-ink text-paper motion-safe:h-[260svh]">
      <Buehne progress={scrollYProgress} project={project}>
        {children}
      </Buehne>
    </section>
  )
}

function Buehne({
  progress,
  children,
  project,
}: {
  progress: MotionValue<number>
  children: ReactNode
  project: ReactNode
}) {
  const stage = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLDivElement>(null)
  const filmInner = useRef<HTMLDivElement>(null)
  const intro = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lens = { x: 0, y: 0, r: 0, wx: 0, wy: 0, w: 0, h: 0, max: 1 }

    const draw = () => {
      const p = progress.get()
      const zoom = clamp((p - 0.1) / 0.55)
      const scale = lens.max ** zoom
      const radius = lens.r * scale
      const spread = clamp(((radius - lens.r) / (lens.r * lens.max - lens.r)) * 4)
      const start = ((lens.r * 2) / Math.min(lens.w, lens.h)) * 1.9
      const w = word.current!
      w.style.setProperty('--strich', String(clamp(p / 0.16)))
      w.style.transformOrigin = `${lens.wx}px ${lens.wy}px`
      w.style.transform = `scale(${scale})`
      w.style.visibility = zoom === 1 ? 'hidden' : 'visible'
      film.current!.style.clipPath = `circle(${radius}px at ${lens.x}px ${lens.y}px)`
      const dx = mix(lens.x - lens.w / 2, 0, spread)
      const dy = mix(lens.y - lens.h / 2, 0, spread)
      filmInner.current!.style.transform = `translate(${dx}px, ${dy}px) scale(${mix(start, 1, spread)})`
      const gone = clamp((p - 0.06) / 0.2)
      intro.current!.style.opacity = String(1 - gone)
      intro.current!.style.visibility = gone === 1 ? 'hidden' : 'visible'
      const shown = clamp((p - 0.58) / 0.14)
      first.current!.style.opacity = String(shown)
      first.current!.style.visibility = shown === 0 ? 'hidden' : 'visible'
    }

    const measure = () => {
      const s = stage.current!.getBoundingClientRect()
      const w = word.current!
      w.style.transform = 'none'
      const box = w.getBoundingClientRect()
      const ring = [...w.querySelectorAll<SVGCircleElement>('[data-linse]')].find(
        (el) => el.getBoundingClientRect().width > 0,
      )!
      const o = ring.getBoundingClientRect()
      const x = o.left + o.width / 2 - s.left
      const y = o.top + o.height / 2 - s.top
      const r = o.width / 2
      const far = Math.hypot(Math.max(x, s.width - x), Math.max(y, s.height - y))
      lens = {
        x,
        y,
        r,
        wx: x + s.left - box.left,
        wy: y + s.top - box.top,
        w: s.width,
        h: s.height,
        max: (far * 1.02) / r,
      }
      film.current!.style.visibility = 'visible'
      draw()
    }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(stage.current!)
    // Der Text darüber schiebt die Wortmarke, sobald die Schrift geladen ist.
    resize.observe(intro.current!)
    const stop = progress.on('change', draw)
    return () => {
      stop()
      resize.disconnect()
    }
  }, [progress])

  return (
    <div
      ref={stage}
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden motion-safe:sticky motion-safe:top-16 motion-safe:h-[calc(100svh-4rem)]"
    >
      <div ref={intro} className="rand relative z-20 pt-8 sm:pt-12">
        {children}
      </div>
      <div ref={word} className="rand relative z-10 pb-6 pt-8 sm:pb-9">
        <Wortmarke lensImage="/projekte/forst.webp" className="hidden h-auto w-full sm:block" />
        <Wortmarke stacked lensImage="/projekte/forst.webp" className="h-auto w-full sm:hidden" />
      </div>
      <div
        ref={film}
        className="absolute inset-0 motion-safe:invisible motion-reduce:relative motion-reduce:min-h-[100svh]"
      >
        <div ref={filmInner} className="absolute inset-0">
          <Schleife
            src="/projekte/forst.mp4"
            poster="/projekte/forst.webp"
            className="object-[50%_22%]"
          />
        </div>
        <div ref={first} className="absolute inset-0 motion-safe:opacity-0">
          {project}
        </div>
      </div>
    </div>
  )
}
