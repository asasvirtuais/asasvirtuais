import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './soberania.css'
import { fontClasses } from '@/lib/fonts'

const EMAIL = 'icaro@asasvirtuais.dev'
const LINKEDIN = 'https://www.linkedin.com/company/asasvirtuaiscom'
const MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Projeto corporativo / parceria técnica')}&body=${encodeURIComponent('Olá,\n\nGostaria de conversar sobre um projeto ou parceria técnica.\n\nOrganização:\nContexto (sistema atual, projeto de inovação, auditoria):\n\nObrigado,')}`

const riscos = [
  { t: 'Sistemas “vibe-coded” e caixa-preta', p: 'O uso descontrolado de agentes de IA para criar software gera bases de código entrópicas, com regras de permissão espalhadas e vulnerabilidades invisíveis. Esse tipo de sistema dificulta auditorias de segurança e a prestação de contas a órgãos reguladores.' },
  { t: 'Dependência de SaaS dolarizado', p: 'Licenças recorrentes por usuário em plataformas estrangeiras consomem caixa em moeda forte, não formam patrimônio tecnológico próprio e mantêm dados estratégicos sob jurisdição externa.' },
  { t: 'Exigência de rastreabilidade', p: 'A evolução da regulação financeira e de inteligência artificial tende a exigir que a empresa demonstre quem acessa, altera ou processa cada registro operacional.' },
]

const alinhamentos = [
  { t: 'Nova Indústria Brasil (Missão 4) e Plano Brasileiro de IA (PBIA)', p: 'A Missão 4 da NIB trata da transformação digital da indústria, e o PBIA coloca capacidade tecnológica e infraestrutura nacionais entre suas prioridades. Nosso trabalho caminha na mesma direção: capacidade tecnológica própria, digitalização produtiva e software em que a empresa mantém o controle sobre os dados e as regras de negócio.' },
  { t: 'Fomento à inovação: BNDES, Finep e Lei do Bem (Lei nº 11.196/2005)', p: 'Em vez de importar licenças, o projeto desenvolvido pela Asas Virtuais resulta em código-fonte e propriedade intelectual que passam a pertencer à empresa contratante, com engenharia sediada no Brasil. Esse perfil é compatível com projetos de inovação e transformação digital. A elegibilidade a qualquer linha, incentivo ou subvenção é avaliada caso a caso pela empresa, com a sua consultoria de captação e conforme o edital ou a legislação aplicável; a Asas Virtuais não atua como intermediária nem garante enquadramento.' },
  { t: 'LGPD (Lei nº 13.709/2018) e residência de dados no Brasil', p: 'A arquitetura é desacoplada da infraestrutura e pode ser implantada em data centers e nuvens localizados em território brasileiro, inclusive em São Paulo. Isso facilita manter os dados fora de jurisdições estrangeiras quando a política da empresa assim determinar. O enquadramento jurídico na LGPD continua sendo responsabilidade do controlador, com apoio do seu jurídico e do seu encarregado de dados.' },
  { t: 'Governança algorítmica e auditoria (regulação do setor financeiro e PL 2338/2023)', p: 'Agentes de IA operam confinados por regras determinísticas: não improvisam arquitetura nem acessam o banco de dados livremente, e cada operação segue contratos rígidos de leitura e escrita, validados em tempo de execução. É uma base técnica coerente com as exigências de rastreabilidade das normas de segurança cibernética do Banco Central e com o debate do marco legal de IA em tramitação (PL nº 2.338/2023).' },
]

const auditoria = [
  { t: 'Uma porta de autorização por domínio', p: 'Cada entidade de dados tem um único módulo isolado, em TypeScript puro, que governa todas as leituras e gravações. Quem audita verifica as regras de acesso de um domínio inteiro lendo um único arquivo, sem procurar permissões espalhadas pelo sistema.' },
  { t: 'Contratos rígidos de dados', p: 'Esquemas de leitura e de escrita validados em tempo de execução impedem que clientes ou agentes autônomos enviem campos não autorizados.' },
  { t: 'Independência de banco e de infraestrutura', p: 'Compatível com PostgreSQL e com infraestrutura padrão em contêineres, o que permite migrar para servidores dedicados ou nuvens nacionais sem dependência de um único fornecedor.' },
  { t: 'Sem custo por assento e com propriedade integral', p: 'O código-fonte completo fica sob o domínio da organização contratante. Não há licença por usuário.' },
]

const frentes = [
  { t: 'Desenvolvimento de sistemas próprios sob medida', p: 'Substituição de ferramentas estrangeiras caras por plataformas operacionais da própria empresa: ERPs setoriais, portais, gestão de fluxos críticos e operações internas.' },
  { t: 'Resgate e adequação de sistemas gerados por IA', p: 'Reestruturação de aplicações frágeis para o padrão determinístico asasvirtuais, preparando a empresa para auditorias técnicas, crescimento seguro e requisitos regulatórios.' },
  { t: 'Parceria técnica em projetos de inovação e fomento', p: 'Atuação conjunta com diretorias de inovação e consultorias especializadas em BNDES, Finep e Lei do Bem, executando a parte de engenharia com escopo e governança verificáveis.' },
]

export function SoberaniaPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="pt-BR">
      <header className="sx-header">
        <a href="#main" className="sx-skip">Ir para o conteúdo</a>
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
        <nav className="sx-nav" aria-label="Principal">
          <a href="#risco">O problema</a>
          <a href="#alinhamento">Alinhamento</a>
          <a href="#auditabilidade">Auditabilidade</a>
          <a href="#frentes">Frentes</a>
        </nav>
        <div className="sx-actions">
          <a href="#contato" className="sx-solid">Contato</a>
        </div>
      </header>

      <main id="main">
        <section className="rs-hero band" aria-labelledby="so-title">
          <div>
            <p className="rs-eyebrow">Engenharia Nacional • Sede em São Paulo, SP</p>
            <h1 id="so-title">Soberania Digital, Governança Determinística de IA e <em>Arquitetura Auditável</em></h1>
            <p className="rs-lead">A Asas Virtuais estrutura, resgata e desenvolve sistemas corporativos críticos no Brasil, usando arquitetura determinística para agentes de Inteligência Artificial. Substituímos passivos tecnológicos, como softwares estrangeiros cobrados por assento (<i>per seat</i>) e aplicações frágeis geradas por IA sem controle arquitetural, por ativos próprios: código-fonte nacional, auditável linha a linha e preparado para manter os dados em território brasileiro.</p>
            <div className="rs-ctas">
              <a className="sx-btn blue" href={MAIL}>{EMAIL}</a>
              <a className="sx-btn alt" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn da Asas Virtuais</a>
            </div>
          </div>
          <ul className="rs-rail">
            <li>Código-fonte sob domínio da empresa contratante</li>
            <li>Regras de acesso verificáveis em um único arquivo por domínio</li>
            <li>Implantação possível em infraestrutura no Brasil</li>
          </ul>
        </section>

        <section className="rs-problem band" id="risco" aria-labelledby="so-risco">
          <div className="rs-head">
            <p className="rs-eyebrow">O problema de 2027</p>
            <h2 id="so-risco">Entropia de IA, risco cibernético e exposição cambial.</h2>
            <p>Três riscos que empresas brasileiras já enfrentam ao adotar software e IA sem controle sobre a própria arquitetura.</p>
          </div>
          <ol className="rs-list">{riscos.map(r => <li key={r.t}><span><strong>{r.t}.</strong> {r.p}</span></li>)}</ol>
        </section>

        <section className="rs-outcomes band" id="alinhamento" aria-labelledby="so-alin">
          <div className="rs-head">
            <p className="rs-eyebrow">Diretrizes nacionais e marcos regulatórios</p>
            <h2 id="so-alin">Engenharia estruturada em alinhamento técnico com o cenário brasileiro.</h2>
            <p>A arquitetura e os serviços da Asas Virtuais são estruturados em alinhamento técnico com as diretrizes de fomento e de regulação vigentes no Brasil. Isso não constitui certificação, homologação ou selo de qualquer órgão público, e não substitui a análise jurídica e regulatória de cada organização.</p>
          </div>
          <div className="so-grid">{alinhamentos.map(a => <div key={a.t}><h3>{a.t}</h3><p>{a.p}</p></div>)}</div>
        </section>

        <section className="band" id="auditabilidade" aria-labelledby="so-aud">
          <div className="rs-head">
            <p className="rs-eyebrow">Framework asasvirtuais</p>
            <h2 id="so-aud">Por que a auditoria é rápida onde sistemas convencionais falham.</h2>
            <p>Os diferenciais técnicos do nosso framework, traduzidos para quem responde por tecnologia, finanças e conformidade.</p>
          </div>
          <div className="rs-cols so-cols">{auditoria.map(a => <div key={a.t}><h3>{a.t}</h3><p>{a.p}</p></div>)}</div>
        </section>

        <section className="rs-commit band" id="frentes" aria-labelledby="so-frentes">
          <div className="rs-head">
            <p className="rs-eyebrow">Frentes de atuação no Brasil</p>
            <h2 id="so-frentes">Como podemos trabalhar com a sua organização.</h2>
          </div>
          <div className="rs-points">{frentes.map(f => <div key={f.t}><h3>{f.t}</h3><p>{f.p}</p></div>)}</div>
        </section>

        <section className="rs-cta band" id="contato" aria-labelledby="so-cta">
          <h2 id="so-cta">Projetos corporativos e parcerias técnicas.</h2>
          <p>Escreva para o contato executivo com uma descrição breve do sistema atual ou do projeto. A equipe de engenharia ou de auditoria pode validar a arquitetura na <a href="/docs" className="so-link">documentação técnica do framework</a>.</p>
          <p className="rs-fallback"><a href={MAIL}>{EMAIL}</a> · <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="/docs">Documentação técnica</a></p>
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
      </footer>
    </div>
  )
}
