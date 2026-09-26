import './App.css'
import CTA from './components/sections/CTA'
import FAQ from './components/sections/FAQ'
import Feature from './components/sections/Feature'
import Footer from './components/sections/Footer'
import Hero from './components/sections/Hero'
import LogoCloud from './components/sections/LogoCloud'
import Matrics from './components/sections/Matrics'
import Navbar from './components/sections/Navbar'
import Pricing from './components/sections/Pricing'
import Solutions from './components/sections/Solutions'
import Testimonials from './components/sections/Testimonials'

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
