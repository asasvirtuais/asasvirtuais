import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './industria.css'
import { fontClasses } from '@/lib/fonts'
import { Configurador } from './configurador'

export function IndustriaPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="pt-BR">
      <header className="sx-header">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <a href="https://asasvirtuais.dev/#work">Ícaro Capobianco ↗</a>
      </header>
      <main id="main">
        <section className="band" id="demonstracao" aria-labelledby="in-demo-t">
          <div className="rs-head">
            <p className="rs-eyebrow">Demonstração funcional</p>
            <h1 id="in-demo-t">Configurador industrial</h1>
            <p>Configure uma cortadora a laser fictícia e acompanhe a ficha técnica e a cotação.</p>
          </div>
          <Configurador />
        </section>
      </main>
    </div>
  )
}
