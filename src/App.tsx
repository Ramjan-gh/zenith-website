import { About } from './components/About'
import { AdmissionInquiry } from './components/AdmissionInquiry'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LearningApproach } from './components/LearningApproach'
import { Navbar } from './components/Navbar'
import { PortalLinks } from './components/PortalLinks'
import { Programs } from './components/Programs'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <LearningApproach />
        <PortalLinks />
        <AdmissionInquiry />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
