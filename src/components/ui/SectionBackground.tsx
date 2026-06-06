import type { ReactNode } from 'react'

type SectionBackgroundProps = {
  image: string
  overlayClass?: string
  className?: string
  id?: string
  children: ReactNode
}

export default function SectionBackground({
  image,
  overlayClass = 'bg-surface-white/92',
  className = '',
  id,
  children,
}: SectionBackgroundProps) {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url('${image}')` }}
        aria-hidden
      />
      <div className={`absolute inset-0 ${overlayClass}`} aria-hidden />
      <div className="relative z-10">{children}</div>
    </section>
  )
}
