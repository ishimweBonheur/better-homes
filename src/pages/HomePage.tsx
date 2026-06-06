import Hero from '../components/Hero'
import ServiceBar from '../components/services/ServiceBar'
import WhyChooseUs from '../components/whyChooseUs/WhyChooseUs'
import ClientThoughts from '../components/testimonials/ClientThoughts'
import { PartnersMarquee } from '../components/partners/PartnersBanner'

import Projects from '../components/projects/Projects'


export default function HomePage() {
  return (
    <>
      <div className="relative">
        <Hero />
        <ServiceBar />
      </div>

      <WhyChooseUs />
      <Projects />

      <ClientThoughts />

      <PartnersMarquee />
    </>
  )
}
