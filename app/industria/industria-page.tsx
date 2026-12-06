import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './industria.css'
import { fontClasses } from '@/lib/fonts'
import { CopyPrompt } from '../rescue/copy-prompt'
import { Configurador } from './configurador'

const EMAIL = 'icaro@asasvirtuais.dev'
const WHATSAPP = 'https://wa.me/5511999335766?text=' + encodeURIComponent('Olá! Vi a página de indústria da Asas Virtuais e quero conversar sobre um portal/configurador para os nossos equipamentos.')
const MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Portal para indústria e maquinário')}&body=${encodeURIComponent('Olá,\n\nQuero conversar sobre um portal ou configurador para os nossos equipamentos.\n\nEmpresa:\nO que fabricamos, importamos ou alugamos:\nComo o cliente pede cotação hoje:\nLinks (site, catálogo):\n\nObrigado,')}`

const PROMPT =
  'Quero conversar com a Asas Virtuais sobre um portal com configurador técnico para a minha empresa de equipamentos (indústria, agronegócio, logística ou locação). Me entreviste sobre o que a empresa vende ou aluga, as variantes técnicas de cada equipamento e como os clientes pedem cotação hoje. Depois escreva um resumo claro e me ajude a enviá-lo para icaro@asasvirtuais.dev.'

const dores = [
  'O catálogo é um PDF de 80 páginas, e o comprador não acha a variante certa para a máquina dele.',
  'Um template de loja virtual não entende tensão, capacidade, cabeçote ou implemento compatível.',
  'Cada pedido de cotação chega incompleto, e a equipe comercial gasta dias só para descobrir o que o cliente precisa.',
  'Engenheiros e gestores de compras comparam com a concorrência antes de ligar, e a sua informação é a mais difícil de achar.',
]

const entregas = [
  { t: 'Configurador técnico', p: 'O comprador escolhe aplicação, capacidade, alimentação e implemento. Só aparece o que é compatível com a escolha anterior.' },
  { t: 'Ficha técnica que responde', p: 'Parâmetros, requisitos de instalação, produtividade estimada e disponibilidade se atualizam a cada seleção.' },
  { t: 'Cotação que já chega pronta', p: 'O resumo exato da configuração segue para a sua equipe por WhatsApp, e-mail ou formulário, sem retrabalho.' },
  { t: 'Compra e locação no mesmo lugar', p: 'Venda de equipamento novo, locação de frota e consulta de disponibilidade, cada um com o seu fluxo.' },
]

const passos = [
  { t: 'Entendemos o seu equipamento', p: 'Conversamos com quem vende e com quem especifica. Levantamos as variantes e as regras que hoje vivem no PDF e na cabeça da equipe.' },
  { t: 'Entregamos funcionando', p: 'Você vê o portal no ar, com os seus dados reais, e valida com a sua equipe comercial antes da publicação.' },
  { t: 'Acompanhamos depois', p: 'Linha nova, preço novo, variante nova: cada pedido de ajuste é registrado e atendido por quem conhece o seu projeto.' },
]

const pilares = [
  { t: 'Consultoria e acompanhamento', p: 'Um especialista cuida do seu projeto do início à publicação e à manutenção, e fala a língua de quem compra máquina.' },
  { t: 'Entrega testada nos critérios do seu setor', p: 'Segurança, desempenho em celular de obra com sinal fraco e acessibilidade são verificados antes de entregar.' },
  { t: 'Sem dor de cabeça técnica', p: 'Você não precisa entender de tecnologia nem contratar vários fornecedores. Tudo passa por uma pessoa e por e-mail.' },
  { t: 'Preço justo e prazo curto', p: 'Sem a lentidão e o custo de grandes consultorias. O valor é combinado antes de começar, de acordo com o escopo do seu caso.' },
]

const publico = [
  'Fabricantes de máquinas, automação e robótica industrial',
  'Importadores e representantes de tecnologia e maquinário',
  'Máquinas de corte, solda e usinagem',
  'Implementos agrícolas e equipamentos para o agronegócio',
  'Locadoras de equipamentos pesados e linha amarela',
  'Operações de logística e movimentação de carga',
]

const faq = [
  { q: 'Isso é um catálogo online?', a: 'Vai além. O catálogo mostra produtos; o configurador entende as regras técnicas do seu equipamento e monta a configuração certa com o comprador.' },
  { q: 'Os dados do exemplo são reais?', a: 'Não. A demonstração usa uma empresa e valores fictícios, só para mostrar como a navegação funciona. No seu projeto, tudo vem do seu cadastro técnico.' },
  { q: 'Preciso trocar o meu site atual?', a: 'Não necessariamente. O portal pode entrar como uma área do site que você já tem, ou ficar em um endereço próprio.' },
  { q: 'Quanto custa e quanto demora?', a: 'Depende do número de equipamentos e das regras de configuração. Depois de uma primeira conversa, enviamos uma proposta com valor e prazo antes de começar.' },
  { q: 'Como a cotação chega até a minha equipe?', a: 'Por WhatsApp, e-mail ou formulário, como a sua equipe preferir, sempre com a configuração completa e os dados de contato do comprador.' },
]

export function IndustriaPage() {
  const start = '#comecar'
  return (
    <div className={`sx ${fontClasses}`} lang="pt-BR">
      <header className="sx-header">
        <a href="#main" className="sx-skip">Ir para o conteúdo</a>
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
        <nav className="sx-nav" aria-label="Principal">
          <a href="#demonstracao">Demonstração</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#compromisso">Compromisso</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <div className="sx-actions">
          <a href={start} className="sx-solid">Pedir proposta</a>
        </div>
      </header>

      <main id="main">
        <section className="rs-hero band" aria-labelledby="in-title">
          <div>
            <p className="rs-eyebrow">Indústria, agronegócio, logística e maquinário</p>
            <h1 id="in-title">Máquina complexa precisa de uma <em>vitrine que explica.</em></h1>
            <p className="rs-lead">Criamos portais e configuradores técnicos para quem vende ou aluga equipamento pesado. O comprador entende a especificação, monta a configuração certa e a cotação chega pronta para a sua equipe.</p>
            <div className="rs-ctas">
              <a className="sx-btn blue" href="#demonstracao">Testar a demonstração</a>
              <a className="sx-btn alt" href={start}>Pedir proposta</a>
            </div>
          </div>
          <ul className="rs-rail">
            <li>Especificação técnica que o comprador entende</li>
            <li>Cotação que chega completa, sem retrabalho</li>
            <li>Acompanhamento do início à manutenção</li>
          </ul>
        </section>

        <section className="rs-problem band" aria-labelledby="in-dor">
          <div className="rs-head">
            <p className="rs-eyebrow">O problema</p>
            <h2 id="in-dor">Catálogo em PDF e template de varejo não vendem máquina.</h2>
          </div>
          <ol className="rs-list">{dores.map(d => <li key={d}>{d}</li>)}</ol>
        </section>

        <section className="band" id="demonstracao" aria-labelledby="in-demo-t">
          <div className="rs-head">
            <p className="rs-eyebrow">Demonstração funcional</p>
            <h2 id="in-demo-t">Veja como o seu comprador navegaria.</h2>
            <p>Um exemplo real de funcionamento, com uma cortadora a laser fictícia. Mude as opções e acompanhe a ficha técnica e a cotação se atualizarem.</p>
          </div>
          <Configurador />
        </section>

        <section className="rs-outcomes band" aria-labelledby="in-entrega">
          <div className="rs-head">
            <p className="rs-eyebrow">O que entregamos</p>
            <h2 id="in-entrega">Um portal que vende, não só informa.</h2>
          </div>
          <div className="rs-cols">{entregas.map(e => <div key={e.t}><h3>{e.t}</h3><p>{e.p}</p></div>)}</div>
        </section>

        <section className="band" aria-labelledby="in-publico">
          <div className="rs-head">
            <p className="rs-eyebrow">Para quem é</p>
            <h2 id="in-publico">Equipamento com variantes técnicas é o nosso terreno.</h2>
          </div>
          <ul className="rs-list in-plain">{publico.map(p => <li key={p}>{p}</li>)}</ul>
        </section>

        <section className="rs-outcomes band" id="como-funciona" aria-labelledby="in-how">
          <div className="rs-head">
            <p className="rs-eyebrow">Como funciona</p>
            <h2 id="in-how">Da primeira conversa ao portal no ar.</h2>
          </div>
          <ol className="rs-steps">{passos.map(s => <li key={s.t}><h3>{s.t}</h3><p>{s.p}</p></li>)}</ol>
        </section>

        <section className="rs-commit band" id="compromisso" aria-labelledby="in-commit">
          <div className="rs-head">
            <p className="rs-eyebrow">Nosso compromisso</p>
            <h2 id="in-commit">Você cuida de vender máquina. A gente cuida do portal.</h2>
          </div>
          <div className="rs-points in-points">{pilares.map(p => <div key={p.t}><h3>{p.t}</h3><p>{p.p}</p></div>)}</div>
        </section>

        <section className="rs-outcomes band" id="duvidas" aria-labelledby="in-faq">
          <div className="rs-head">
            <p className="rs-eyebrow">Dúvidas</p>
            <h2 id="in-faq">Antes de escrever para a gente.</h2>
          </div>
          <div className="rs-faq">{faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>

        <section className="rs-cta band" id="comecar" aria-labelledby="in-cta">
          <h2 id="in-cta">Copie para a sua IA e vamos começar.</h2>
          <p>Cole no Claude, no Gemini, no ChatGPT ou em qualquer assistente que você já use. Ele pergunta sobre os seus equipamentos e, com a sua autorização, manda o pedido para a gente. A primeira conversa é gratuita e não compromete.</p>
          <CopyPrompt prompt={PROMPT} label="Mensagem para o seu assistente de IA" copy="Copiar" copied="Copiado" />
          <p className="rs-fallback">Prefere falar direto? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp (11) 99933-5766</a> · <a href={MAIL}>Escreva por e-mail</a></p>
        </section>
      </main>

      <footer className="rs-footer">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <nav aria-label="Rodapé">
          <a href="https://www.linkedin.com/company/asasvirtuaiscom">LinkedIn</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
        <p>© {new Date().getFullYear()} Asas Virtuais · Portais para indústria e maquinário</p>
      </footer>
    </div>
  )
}
