import { AppProvider } from '@/components/portfolio/app-provider'
import { Navbar } from '@/components/portfolio/navbar'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Certifications } from '@/components/portfolio/certifications'
import { Contact } from '@/components/portfolio/contact'
import ShapeGrid from '@/components/ShapeGrid' 

export default function Page() {
  return (
    <AppProvider>
      <div className="fixed inset-0 z-0" style={{ width: '100vw', height: '100vh', filter: 'blur(0.67x)' }}>
        <ShapeGrid
          speed={1}
          squareSize={50}
          direction="diagonal"
          borderColor="#1e293b" /* Gris oscuro/azulado muy sutil para la cuadrícula */
          hoverFillColor="#2563eb" /* Azul primary cuando pasas el ratón */
          shape="square"
          hoverTrailAmount={0} /* Deja una pequeña estela al mover el ratón */
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
      </div>
    </AppProvider>
  )
}