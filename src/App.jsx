import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Stats from './components/Stats'
import PCECSection from './components/PCECSection'
import Normalisation from './components/Normalisation'
import Metrologie from './components/Metrologie'
import Conformite from './components/Conformite'
import News from './components/News'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Normalisation />
      <Metrologie />
      <Conformite />
      <PCECSection />
      <News />
      <Contact />
      <Footer />
    </div>
  )
}
