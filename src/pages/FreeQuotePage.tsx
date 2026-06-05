import PageHero from '../components/ui/PageHero'
import QuoteForm from '../components/forms/QuoteForm'
import AnimateOnScroll from '../components/ui/AnimateOnScroll'

export default function FreeQuotePage() {
  return (
    <>
      <PageHero
        title="Free Quote"
        subtitle="Tell us about your project and receive a personalized estimate within 24 hours."
        dark={false}
      />

      <section className="py-16 md:py-24 bg-surface-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll variant="fade-up">
            <QuoteForm variant="full" />
          </AnimateOnScroll>

          <p className="text-center text-text-muted text-xs font-lato mt-6">
            No obligation. All quotes are confidential and tailored to your specific needs.
          </p>
        </div>
      </section>
    </>
  )
}
