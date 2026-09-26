import './App.css'
import CTA from './components/Sections/CTA'
import FAQ from './components/Sections/FAQ'
import Feature from './components/Sections/Feature'
import Footer from './components/Sections/Footer'
import Hero from './components/Sections/Hero'
import LogoCloud from './components/Sections/LogoCloud'
import Matrics from './components/Sections/Matrics'
import Navbar from './components/Sections/Navbar'
import Pricing from './components/Sections/Pricing'
import Solutions from './components/Sections/Solutions'
import Testimonials from './components/Sections/Testimonials'

function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Feature />
        <Solutions />
        <Matrics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
