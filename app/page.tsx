import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Prijslijst from './components/Prijslijst'
import OverOns from './components/OverOns'
import Contact from './components/Contact'
import SectionDivider from './components/SectionDivider'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <Prijslijst />
      <SectionDivider />
      <OverOns />
      <SectionDivider />
      <Contact />
    </main>
  )
}
