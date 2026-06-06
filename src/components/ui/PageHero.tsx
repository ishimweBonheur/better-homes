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
      <div className="container-site text-center">
        <h1 className="text-page-title mb-3">{title}</h1>
        {subtitle && (
          <p
            className={`text-section-subtitle max-w-2xl mx-auto ${
              dark ? 'text-text-muted' : 'text-text-secondary'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
