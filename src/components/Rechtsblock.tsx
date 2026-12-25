import type { ReactNode } from 'react'

export function Rechtsblock({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className="grid scroll-mt-20 gap-3 border-t border-ink/30 py-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="max-w-2xl text-[17px] leading-relaxed">{children}</div>
    </div>
  )
}
