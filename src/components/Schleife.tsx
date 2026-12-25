import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Props = { src: string; poster: string; className?: string }

/** Stumme Filmschleife. Läuft nur, solange sie zu sehen ist, und lässt sich anhalten. */
export function Schleife({ src, poster, className = '' }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = video.current!
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || paused) {
      el.pause()
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      // play() wird abgelehnt, wenn der Browser Autoplay sperrt: dann bleibt das Standbild.
      if (entry.isIntersecting) el.play().catch(() => {})
      else el.pause()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [paused])

  return (
    <>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Film abspielen' : 'Film anhalten'}
        className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-ink/60 text-paper hover:bg-ink motion-reduce:hidden sm:right-8 lg:right-12"
      >
        {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
      </button>
    </>
  )
}
