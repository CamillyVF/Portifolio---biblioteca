import Atmosphere from './components/Atmosphere'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Catalog from './components/Catalog'
import Shelf from './components/Shelf'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * Componente raiz da aplicação. Cada seção da página é um
 * componente separado dentro de src/components — assim fica
 * fácil reordenar, remover ou reaproveitar partes do site.
 */
export default function App() {
  return (
    <div className="relative bg-shelf-dark text-parchment">
      <Atmosphere />
      <Header />
      <main>
        <Hero />
        <About />
        <Catalog />
        <Shelf />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
