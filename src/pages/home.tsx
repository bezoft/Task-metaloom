import Hero from '../components/sections/hero'
import Header from '../components/header'
import About from '../components/sections/about'
import Clients from '../components/sections/clients'
import Catalog from '../components/sections/catalog'
import Process from '../components/sections/process'
import Testimonials from '../components/sections/testimonials'
import ContactForm from '../components/sections/contactform'
import Footer from '../components/sections/footer'

function Home() {
  return (
    <>
      {/* main header */}
      <Header />

      {/* Hero section – main headline and introductory message */}
      <Hero />

      {/* About section – brief company information */}
      <About />

      {/* Clients section – partner / client logos */}
      <Clients />

      {/* Catalog section – list or showcase of properties */}
      <Catalog />

      {/* Process section – steps explaining how the service works */}
      <Process />

      {/* Testimonials section – client reviews */}
      <Testimonials />

      {/* Contact section – user inquiry form */}
      <ContactForm />

      {/* Footer – site links and copyright */}
      <Footer />
    </>

  )
}



export default Home