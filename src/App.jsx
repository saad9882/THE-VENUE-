import { useState } from 'react'
import About from './components/About'
import Footer from './components/Footer'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import Navigation from './components/Navigation'
import Services from './components/Services'
import SplashScreen from './components/SplashScreen'
import Workspace from './components/Workspace'

export default function App() {
  const [splashDone, setSplashDone] = useState(false)

  return (
    <>
      {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}

      <div
        className={splashDone ? 'opacity-100' : 'opacity-0'}
        style={{ transition: 'opacity 0.3s ease' }}
      >
        <Navigation />
        <main>
          <Hero />
          <About />
          <Workspace />
          <Services />
          <MenuSection />
        </main>
        <Footer />
      </div>
    </>
  )
}
