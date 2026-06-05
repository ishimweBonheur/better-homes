type PageHeroProps = {
  title: string
  subtitle?: string
  dark?: boolean
}

export default function PageHero({ title, subtitle, dark = true }: PageHeroProps) {
  return (
    <section
      className={`pt-28 md:pt-32 pb-14 md:pb-16 ${
        dark ? 'bg-dark-navy text-text-inverse' : 'bg-surface-light text-dark-navy'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-oswald font-bold text-3xl md:text-5xl uppercase tracking-wider mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className={`font-lato text-sm md:text-base max-w-2xl mx-auto ${dark ? 'text-text-muted' : 'text-text-secondary'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
