import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './cartorios.css'
import { fontClasses } from '@/lib/fonts'
import { EMAIL } from '../rescue/copy'
import { CopyPrompt } from '../rescue/copy-prompt'
import { CartorioDemo } from './demo'
import { MAIL, PROMPT } from './copy'

const dores = [
  'O portal é antigo, lento e difícil de usar no celular.',
  'A recepção atende o telefone o dia inteiro para responder quais documentos levar e quanto custa.',
  'A tabela de emolumentos está em um PDF escondido, e o cidadão chega ao balcão sem saber o valor.',
  'Ninguém tem certeza se o site cumpre acessibilidade, LGPD e as exigências de transparência.',
]

const entregas = [
  { title: 'Acessibilidade de verdade', text: 'Navegação por teclado, leitores de tela, contraste e tamanho de fonte ajustáveis, seguindo as diretrizes WCAG e eMAG, e testados na prática.' },
  { title: 'LGPD e transparência', text: 'Política de privacidade, tratamento de dados e informações de transparência organizados conforme as diretrizes do CNJ e da Corregedoria do seu estado.' },
  { title: 'Atendimento mais claro', text: 'Guia de documentos por ato, prazos, custas e agendamento. O cidadão chega sabendo o que levar, e a equipe atende menos ligações repetidas.' },
  { title: 'Rápido e seguro', text: 'Carregamento veloz no celular e no computador, conexão protegida e hospedagem acompanhada.' },
]

const compromissos = [
  { title: 'Consultoria e acompanhamento', text: 'Você fala com um engenheiro sênior, do primeiro contato à publicação. Depois dela, acompanhamos e damos manutenção enquanto o plano estiver ativo.' },
  { title: 'Entrega funcionando', text: 'Comprometemo-nos a entregar o portal funcionando e revisado frente aos requisitos normativos, técnicos, de segurança e de desempenho que o seu cartório precisa atender.' },
  { title: 'Processo sem burocracia', text: 'Você conta o que o cartório precisa e nós cuidamos do resto. A maior parte do contato acontece por e-mail, no seu tempo, e tudo fica registrado.' },
  { title: 'Preço justo e prazo curto', text: 'Trabalhamos com um processo enxuto para entregar em semanas, sem a lentidão das grandes consultorias. O orçamento é enviado antes de começar.' },
]

const passos = [
  { title: 'Conversa inicial', text: 'Entendemos a especialidade, o site atual e o que mais pesa no atendimento.' },
  { title: 'Proposta', text: 'Você recebe por e-mail o escopo, o prazo e o orçamento do seu caso, antes de qualquer compromisso.' },
  { title: 'Construção e revisão', text: 'Montamos o portal com o conteúdo do seu cartório e você aprova cada etapa.' },
  { title: 'Publicação e acompanhamento', text: 'Publicamos, treinamos a equipe e seguimos cuidando do portal.' },
]

const duvidas = [
  { q: 'Isso serve para qualquer especialidade?', a: 'Sim: Notas, Registro de Imóveis, Registro Civil, Protesto e Títulos e Documentos, além de outros órgãos regulados. Cada projeto usa o conteúdo e as regras da sua especialidade.' },
  { q: 'Vocês garantem a conformidade com a norma?', a: 'Construímos e revisamos o portal frente às diretrizes de acessibilidade, LGPD e transparência aplicáveis. A responsabilidade final pelo cumprimento das normas é do cartório e da sua Corregedoria, e trabalhamos ao seu lado nisso.' },
  { q: 'As custas da demonstração são reais?', a: 'Não. Os valores e os dados da demonstração são fictícios. Em um projeto real, usamos a tabela oficial do seu estado.' },
  { q: 'Quanto custa?', a: 'Depende do que o seu cartório precisa. Enviamos o orçamento por e-mail depois de entender o seu caso, antes de começarmos.' },
  { q: 'Quem cuida de hospedagem e domínio?', a: 'Os custos de funcionamento, como hospedagem e domínio, ficam com o cartório, e nós orientamos e configuramos tudo.' },
]

export function CartoriosPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="pt-BR">
      <header className="sx-header">
        <a href="#main" className="sx-skip">Ir para o conteúdo</a>
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
        <nav className="sx-nav" aria-label="Principal">
          <a href="#demo">Demonstração</a>
          <a href="#entrega">O que entregamos</a>
          <a href="#compromisso">Compromisso</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <div className="sx-actions"><a href="#comecar" className="sx-solid">Falar com a gente</a></div>
      </header>

      <main id="main">
        <section className="rs-hero band" aria-labelledby="ct-title">
          <div>
            <p className="rs-eyebrow">Cartórios e serviços regulados</p>
            <h1 id="ct-title">O site do seu cartório, <em>claro para o cidadão.</em></h1>
            <p className="rs-lead">Modernizamos o digital de cartórios extrajudiciais com acessibilidade rigorosa, conformidade normativa e informação clara sobre documentos, prazos e custas. Menos fila, menos ligação, mais confiança.</p>
            <div className="rs-ctas">
              <a className="sx-btn blue" href="#demo">Ver a demonstração</a>
              <a className="sx-btn alt" href="#comecar">Falar com a gente</a>
            </div>
          </div>
          <ul className="rs-rail">
            <li>Acessível por teclado, leitor de tela e alto contraste</li>
            <li>Documentos, prazos e custas à vista</li>
            <li>Notas, Imóveis, Civil, Protesto e Títulos</li>
            <li>Atendimento por um engenheiro sênior</li>
          </ul>
        </section>

        <section className="rs-problem band" aria-labelledby="ct-dor">
          <div className="rs-head"><p className="rs-eyebrow">O ponto de partida</p><h2 id="ct-dor">O que costuma pesar no dia a dia.</h2></div>
          <ol className="rs-list">{dores.map(d => <li key={d}>{d}</li>)}</ol>
        </section>

        <section className="band" id="demo" aria-labelledby="ct-demo">
          <div className="rs-head">
            <p className="rs-eyebrow">Demonstração funcional</p>
            <h2 id="ct-demo">Veja como seria o portal do seu cartório.</h2>
            <p>Um exemplo do que entregamos, com um cartório fictício. Teste os controles de acessibilidade, escolha um ato e veja os documentos exigidos, consulte emolumentos e solicite atendimento.</p>
          </div>
          <div className="ct-demo-wrap"><CartorioDemo /></div>
          <p className="ct-note">Dados e valores ilustrativos: o 2º Tabelionato e Registro Modelo não existe. No projeto real, usamos o conteúdo e as tabelas do seu cartório e do seu estado.</p>
        </section>

        <section className="rs-outcomes band" id="entrega" aria-labelledby="ct-entrega">
          <div className="rs-head"><p className="rs-eyebrow">O que entregamos</p><h2 id="ct-entrega">Um portal que o cidadão entende e a Corregedoria respeita.</h2></div>
          <div className="ct-pillars">{entregas.map(e => <div key={e.title}><h3>{e.title}</h3><p>{e.text}</p></div>)}</div>
        </section>

        <section className="rs-commit band" id="compromisso" aria-labelledby="ct-comp">
          <div className="rs-head"><p className="rs-eyebrow">Nosso compromisso</p><h2 id="ct-comp">Do primeiro contato à manutenção.</h2></div>
          <div className="rs-points" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {compromissos.map(c => <div key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
          </div>
        </section>

        <section className="band" aria-labelledby="ct-como">
          <div className="rs-head"><p className="rs-eyebrow">Como funciona</p><h2 id="ct-como">Simples e sem burocracia.</h2></div>
          <ol className="rs-steps" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>{passos.map(s => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </section>

        <section className="rs-outcomes band" id="duvidas" aria-labelledby="ct-faq">
          <div className="rs-head"><p className="rs-eyebrow">Dúvidas</p><h2 id="ct-faq">Antes de escrever para nós.</h2></div>
          <div className="rs-faq">{duvidas.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>

        <section className="rs-cta band" id="comecar" aria-labelledby="ct-cta">
          <h2 id="ct-cta">Copie para a sua IA, e vamos começar.</h2>
          <p>Cole a mensagem no Claude, Gemini, ChatGPT ou no assistente que você já usa. Ele pergunta sobre o seu cartório e, com o seu OK, envia o pedido para nós. A primeira conversa é gratuita e sem compromisso.</p>
          <CopyPrompt prompt={PROMPT} label="Mensagem para o seu assistente de IA" copy="Copiar" copied="Copiado" />
          <p className="rs-fallback"><a href={MAIL}>Sem assistente de IA? Escreva por e-mail</a></p>
        </section>
      </main>

      <footer className="rs-footer">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <nav aria-label="Rodapé">
          <a href="/resgate">Resgate tecnológico</a>
          <a href="https://www.linkedin.com/company/asasvirtuaiscom">LinkedIn</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
        <p>© {new Date().getFullYear()} Asas Virtuais · Cartórios</p>
      </footer>
    </div>
  )
}
