import './App.css'
import Feature from './components/sections/Feature'
import Hero from './components/sections/Hero'
import LogoCloud from './components/sections/LogoCloud'
import Navbar from './components/sections/Navbar'
import Spotlight from './components/sections/Spotlight'

function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Feature />
        <Spotlight/>
      </main>
    </>
  )
}

export default App
