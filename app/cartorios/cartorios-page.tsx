import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './cartorios.css'
import { fontClasses } from '@/lib/fonts'
import { CartorioDemo } from './demo'

export function CartoriosPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="pt-BR">
      <header className="sx-header">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <a href="https://asasvirtuais.dev/#work">Ícaro Capobianco ↗</a>
      </header>
      <main id="main">
        <section className="band" id="demo" aria-labelledby="ct-demo">
          <div className="rs-head">
            <p className="rs-eyebrow">Demonstração funcional</p>
            <h1 id="ct-demo">Portal de cartório</h1>
            <p>Experimente a consulta de documentos, os controles de acessibilidade e a simulação de atendimento de um cartório fictício.</p>
          </div>
          <div className="ct-demo-wrap"><CartorioDemo /></div>
          <p className="ct-note">Dados e valores ilustrativos: o 2º Tabelionato e Registro Modelo não existe. No projeto real, usamos o conteúdo e as tabelas do seu cartório e do seu estado.</p>
        </section>
      </main>
    </div>
  )
}
