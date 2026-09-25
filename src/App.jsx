import './App.css'
import Hero from './components/sections/Hero'
import LogoCloud from './components/sections/LogoCloud'
import Navbar from './components/sections/Navbar'

function App() {

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud/>
      </main>
    </>
  )
}

export default App
