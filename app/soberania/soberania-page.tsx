import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './soberania.css'
import { fontClasses } from '@/lib/fonts'

const EMAIL = 'icaro@asasvirtuais.dev'
const LINKEDIN = 'https://www.linkedin.com/company/asasvirtuaiscom'
const WHATSAPP = 'https://wa.me/5511999335766?text=' + encodeURIComponent('Olá! Vi a página de soberania digital da Asas Virtuais e gostaria de conversar sobre a nossa empresa.')
const MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Projeto corporativo / parceria técnica')}&body=${encodeURIComponent('Olá,\n\nGostaria de conversar sobre um projeto ou parceria técnica.\n\nOrganização:\nContexto (sistema atual, projeto de inovação, auditoria):\n\nObrigado,')}`

const vetores = [
  { t: 'Crédito e fomento direcionados', p: 'Linhas de financiamento, subvenção e incentivo fiscal à inovação passam a priorizar projetos que gerem capacidade tecnológica nacional. Quem chega com o projeto bem estruturado e documentado tende a negociar em posição mais forte.' },
  { t: 'Pressão sobre custos e barreiras comerciais', p: 'Câmbio, tarifas e a reorganização do comércio internacional encarecem insumos e licenças pagas em moeda forte. Reduzir essa exposição é uma decisão de planejamento, e é mais barato tomá-la antes de o custo chegar.' },
  { t: 'Conformidade e rastreabilidade', p: 'A regulação de dados, de IA e do setor financeiro caminha para exigir que a empresa demonstre como seus sistemas funcionam e quem responde por eles.' },
]

const frentes = [
  { t: 'Diagnóstico de prontidão', p: 'Mapeamos onde a empresa está exposta (licenças estrangeiras, sistemas sem documentação, dados fora do seu controle) e onde há espaço para projetos aderentes a linhas de fomento. O resultado é um relatório objetivo, com prioridades.' },
  { t: 'Estruturação técnica de projetos de inovação', p: 'Escopo, arquitetura, cronograma e documentação preparados para análise por agentes financeiros, diretorias de inovação e consultorias de captação, com o ativo desenvolvido pertencendo à empresa contratante.' },
  { t: 'Redução de exposição cambial e tarifária', p: 'Planejamos a substituição gradual de ferramentas contratadas em dólar, cobradas por usuário, por sistemas próprios, mantidos no Brasil e sem custo de licença por assento.' },
  { t: 'Parceria com consultorias e jurídico', p: 'Atuamos como parceira de engenharia de quem cuida da captação, da tributação e da conformidade. Cada parte faz o que sabe, e a empresa recebe um projeto coerente de ponta a ponta.' },
]

const marcos = [
  { t: 'Nova Indústria Brasil (Missão 4) e Plano Brasileiro de IA (PBIA)', p: 'A Missão 4 da NIB trata da transformação digital da indústria, e o PBIA inclui capacidade e infraestrutura nacionais entre suas prioridades. Nosso trabalho se propõe a servir a esse movimento.' },
  { t: 'BNDES, Finep e Lei do Bem (Lei nº 11.196/2005)', p: 'Projetos executados no Brasil, que geram propriedade intelectual para a empresa contratante, são compatíveis com o perfil de projetos de inovação e transformação digital. A Lei do Bem se aplica a empresas tributadas pelo Lucro Real, enquanto as linhas de crédito e subvenção do BNDES e da Finep atendem portes variados, conforme as regras de cada programa. A elegibilidade a qualquer linha ou incentivo depende do edital ou da lei aplicável e é avaliada caso a caso com a consultoria da empresa. Não garantimos enquadramento nem aprovação.' },
  { t: 'LGPD (Lei nº 13.709/2018)', p: 'Sistemas preparados para operar em infraestrutura localizada no Brasil facilitam a política de residência de dados. O enquadramento jurídico permanece com o controlador e o seu encarregado.' },
  { t: 'Regulação de IA e do setor financeiro', p: 'Acompanhamos o marco legal de IA em tramitação (PL nº 2.338/2023) e as normas de segurança cibernética e de contratação de computação em nuvem do Banco Central: Resolução CMN nº 4.893/2021, para instituições financeiras, e Resolução BCB nº 85/2021, para instituições de pagamento. Desenhamos os sistemas para que a rastreabilidade seja demonstrável. A aplicação dessas normas a cada instituição é avaliada por ela e pelo seu jurídico.' },
]

const cenarios = [
  { t: 'Substituir ferramentas pagas em dólar', p: 'Uma empresa paga licenças por usuário em moeda forte por um sistema de gestão que usa pela metade. Planejamos a migração para um sistema próprio, no ritmo que o caixa permite.' },
  { t: 'Estruturar um projeto para edital de inovação', p: 'Uma indústria quer submeter um projeto de transformação digital. Preparamos escopo, arquitetura, cronograma e documentação técnica para a consultoria de captação apresentar.' },
  { t: 'Colocar em ordem um sistema gerado por IA', p: 'Um sistema criado rapidamente com IA funciona, mas ninguém sabe explicar suas regras de acesso. Reestruturamos para que possa ser auditado e evoluir com segurança.' },
]

const fundamento = [
  { t: 'Código-fonte da empresa', p: 'Todo sistema é entregue com o código completo sob domínio da contratante, sem licença por usuário.' },
  { t: 'Comportamento determinístico', p: 'Dada a mesma entrada, o sistema segue sempre as mesmas regras, escritas e verificáveis. É esse o ponto que sustenta auditoria e rastreabilidade: o que o sistema, ou um agente de IA operando nele, pode fazer está definido de antemão, e não é improvisado a cada execução.' },
  { t: 'Regras de acesso verificáveis', p: 'A auditoria consegue conferir quem pode ler e alterar cada tipo de dado, em um único ponto por domínio.' },
  { t: 'Independência de infraestrutura', p: 'Funciona em servidores e nuvens padrão, inclusive no Brasil, e pode migrar de um para outro sem reescrita.' },
]

export function SoberaniaPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="pt-BR">
      <header className="sx-header">
        <a href="#main" className="sx-skip">Ir para o conteúdo</a>
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
        <nav className="sx-nav" aria-label="Principal">
          <a href="#cenario">Cenário</a>
          <a href="#cenarios">Situações</a>
          <a href="#frentes">Como ajudamos</a>
          <a href="#marcos">Marcos</a>
          <a href="#fundamento">Base técnica</a>
        </nav>
        <div className="sx-actions">
          <a href="#contato" className="sx-solid">Contato</a>
        </div>
      </header>

      <main id="main">
        <section className="rs-hero band" aria-labelledby="so-title">
          <div>
            <p className="rs-eyebrow">Engenharia Nacional • Sede em São Paulo, SP</p>
            <h1 id="so-title">Preparar a empresa para o próximo ciclo de <em>fomento e de regulação.</em></h1>
            <p className="rs-lead">O Brasil está direcionando crédito, incentivo e regulação para a soberania tecnológica, ao mesmo tempo em que custos em moeda forte e barreiras comerciais pressionam o caixa das empresas. A Asas Virtuais se coloca à disposição desse movimento: ajudamos empresas e negócios a se estruturarem para acessar crédito e fomento e a reduzirem a exposição aos custos que se desenham.</p>
            <div className="rs-ctas">
              <a className="sx-btn blue" href={MAIL}>{EMAIL}</a>
              <a className="sx-btn alt" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn da Asas Virtuais</a>
            </div>
          </div>
          <figure className="so-fig" aria-label="Fluxo de um sistema: schema, formulário, ação, regra única, estado, middleware">
            <figcaption>FIG. 01 — FLUXO DE UM SISTEMA</figcaption>
            <svg viewBox="0 0 460 250" role="img" aria-hidden="true">
              <defs><marker id="so-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0a0a0a" /></marker></defs>
              <g fill="#fff" stroke="#0a0a0a" strokeWidth="1.5"><rect x="10" y="14" width="110" height="52" /><rect x="175" y="14" width="110" height="52" /><rect x="340" y="14" width="110" height="52" /><rect x="10" y="124" width="110" height="52" /><rect x="175" y="124" width="110" height="52" fill="#1f4fff" /><rect x="340" y="124" width="110" height="52" /></g>
              <g textAnchor="middle" fontWeight="600" fontSize="11.5"><text x="65" y="36">Schema</text><text x="65" y="52" fill="#5b5f66" fontWeight="400">validação</text><text x="230" y="36">Formulário</text><text x="230" y="52" fill="#5b5f66" fontWeight="400">gerado</text><text x="395" y="36">Server Action</text><text x="395" y="52" fill="#5b5f66" fontWeight="400">tipada</text><text x="65" y="146">Middleware</text><text x="65" y="162" fill="#5b5f66" fontWeight="400">por tabela</text><text x="230" y="146" fill="#fff">Regra única</text><text x="230" y="162" fill="#cdd7ff" fontWeight="400">auditável</text><text x="395" y="146">Estado</text><text x="395" y="162" fill="#5b5f66" fontWeight="400">reativo</text></g>
              <g stroke="#0a0a0a" strokeWidth="1.5" fill="none" markerEnd="url(#so-ar)"><path d="M120 40H172" /><path d="M285 40H337" /><path d="M395 66V121" /><path d="M340 150H288" /><path d="M175 150H123" /></g>
              <g stroke="#1f4fff" strokeDasharray="3 4" fill="none"><path d="M65 66V121" /><path d="M230 66V121" /></g>
              <text x="10" y="214" fontSize="11" fill="#5b5f66">Mesma entrada, mesmo resultado, rastreável até o schema.</text>
            </svg>
          </figure>
        </section>

        <section className="rs-problem band" id="cenario" aria-labelledby="so-cen">
          <div className="rs-head">
            <p className="rs-eyebrow">O cenário</p>
            <h2 id="so-cen">Três movimentos que as empresas brasileiras precisam acompanhar.</h2>
          </div>
          <div className="so-ledger">{vetores.map((v, i) => <div key={v.t} className="so-row"><span className="so-n">{String(i + 1).padStart(2, '0')}</span><h3>{v.t}</h3><p>{v.p}</p></div>)}</div>
        </section>

        <section className="band" id="cenarios" aria-labelledby="so-cen2">
          <div className="rs-head">
            <p className="rs-eyebrow">Situações típicas</p>
            <h2 id="so-cen2">Onde a nossa atuação costuma começar.</h2>
            <p>Cenários ilustrativos, sem relação com clientes específicos.</p>
          </div>
          <div className="so-grid so-grid3">{cenarios.map(c => <div key={c.t}><h3>{c.t}</h3><p>{c.p}</p></div>)}</div>
        </section>

        <section className="rs-outcomes band" id="frentes" aria-labelledby="so-frentes">
          <div className="rs-head">
            <p className="rs-eyebrow">Como podemos ajudar</p>
            <h2 id="so-frentes">Quatro frentes de atuação com empresas e negócios.</h2>
          </div>
          <div className="so-spec">{frentes.map((f, i) => <div key={f.t} className="so-spec-row"><span className="so-ref">F-{String(i + 1).padStart(2, '0')}</span><h3>{f.t}</h3><p>{f.p}</p></div>)}</div>
        </section>

        <section className="band" id="marcos" aria-labelledby="so-marcos">
          <div className="rs-head">
            <p className="rs-eyebrow">Marcos de referência</p>
            <h2 id="so-marcos">Alinhamento técnico com as diretrizes vigentes.</h2>
            <p>A atuação da Asas Virtuais é estruturada em alinhamento técnico com estas diretrizes. Isso não é certificação, homologação nem selo de qualquer órgão público, e não substitui a análise jurídica, tributária e regulatória de cada organização.</p>
          </div>
          <div className="so-grid">{marcos.map(m => <div key={m.t}><h3>{m.t}</h3><p>{m.p}</p></div>)}</div>
        </section>

        <section className="rs-commit band" id="fundamento" aria-labelledby="so-fund">
          <div className="rs-head">
            <p className="rs-eyebrow">O que sustenta a proposta</p>
            <h2 id="so-fund">Uma base técnica simples de auditar.</h2>
            <p>Os sistemas que construímos usam o framework asasvirtuais, que a equipe técnica pode examinar na <a href="/docs" className="so-link">documentação oficial</a>.</p>
          </div>
          <div className="rs-points">{fundamento.map(f => <div key={f.t}><h3>{f.t}</h3><p>{f.p}</p></div>)}</div>
        </section>

        <section className="rs-cta band" id="contato" aria-labelledby="so-cta">
          <h2 id="so-cta">Vamos conversar sobre a sua empresa.</h2>
          <p>Escreva para o contato executivo com uma descrição breve do negócio e do que você pretende estruturar. A primeira conversa é para entender o cenário, sem compromisso.</p>
          <p className="rs-fallback"><a href={MAIL}>{EMAIL}</a> · <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp (11) 99933-5766</a> · <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="/docs">Documentação técnica</a></p>
        </section>
      </main>

      <footer className="rs-footer">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <nav aria-label="Rodapé">
          <a href="/docs">Documentação técnica</a>
          <a href={LINKEDIN}>LinkedIn</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
        <p>© {new Date().getFullYear()} Asas Virtuais — Engenharia de Software e Arquitetura Determinística | Sede em São Paulo, SP — Brasil</p>
        <p className="so-privacy">Privacidade: este site usa o Vercel Analytics para medir o número de visitas de forma agregada. Não pedimos cadastro, e as informações que você enviar por e-mail, WhatsApp ou LinkedIn são usadas apenas para responder ao seu contato.</p>
      </footer>
    </div>
  )
}
