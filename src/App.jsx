import './App.css'
import Feature from './components/sections/Feature'
import Hero from './components/sections/Hero'
import LogoCloud from './components/sections/LogoCloud'
import Matrics from './components/sections/Matrics'
import Navbar from './components/sections/Navbar'
import Spotlight from './components/sections/Spotlight'
import Testimonials from './components/sections/Testimonials'

function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Feature />
        <Spotlight />
        <Matrics />
        <Testimonials />
      </main>
    </>
  )
}

export default App
