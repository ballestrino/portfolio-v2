import About from '@/components/about'
import Companies from '@/components/companies'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import Header from '@/components/header'
import Hero from '@/components/hero'
import { Hatch } from '@/components/section'
import Services from '@/components/services'
import Technologies from '@/components/technologies'

export default function Page() {
  return (
    <div className="frame" id="inicio">
      <Header />
      <main>
        <Hero />
        <Technologies />
        <About />
        <Hatch />
        <Services />
        <Companies />
        <Hatch />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
