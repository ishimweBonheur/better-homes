import Hero from '../components/Hero'
import ServiceBar from '../components/services/ServiceBar'
import WhyChooseUs from '../components/whyChooseUs/WhyChooseUs'
import Projects from '../components/projects/Projects'
import ContactUs from '../components/contact/ContactUs'

export default function HomePage() {
  return (
    <>
      <div className="relative">
        <Hero />
        <ServiceBar />
      </div>
      <WhyChooseUs />
      <Projects />
      <ContactUs />
    </>
  )
}
