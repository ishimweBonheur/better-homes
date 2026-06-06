import PageHero from '../components/ui/PageHero'
import ContactUs from '../components/contact/ContactUs'

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Reach our Kigali team for construction, renovation, and property inquiries across Rwanda."
      />
      <ContactUs />
    </>
  )
}
