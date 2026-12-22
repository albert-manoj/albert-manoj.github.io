import { Nav, Hero, Footer } from '../components/StaticSections.jsx'
import Portfolio from '../components/Portfolio.jsx'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap">
        <Hero />
        <Portfolio />
      </main>
      <Footer />
    </>
  )
}
