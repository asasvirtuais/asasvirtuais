'use client'

import { IntlProvider, LanguageToggle, useIntl } from '../IntlProvider'
import { ColorSchemeToggle } from '@/components/ui/color-scheme-toggle'
import { Logo } from '@/components/ui/logo'
import '../profiles.css'

export default function Home() {
  return <IntlProvider><Portfolio /></IntlProvider>
}

const company = 'https://asasvirtuais.com'

function Portfolio() {
  const { language } = useIntl()
  const t = (en: string, pt: string) => language === 'pt' ? pt : en
  const experience = [
    ['The Get Smart Group', t('I led the move from PHP and jQuery to React and TypeScript. For Latham Pools, I built the tool that qualifies prospective customers.', 'Liderei a migração do front-end de PHP e jQuery para React e TypeScript. Para a Latham Pools, desenvolvi a ferramenta de qualificação de clientes potenciais.')],
    ['SDK Co', t('I wrote technical documentation, helped developers get started and researched blockchain integrations.', 'Escrevi documentação técnica, acompanhei os primeiros passos de novos desenvolvedores e pesquisei integrações com blockchain.')],
    ['Expert Ready', t('I started my career building WordPress themes and writing custom plugins in PHP.', 'Comecei minha carreira criando temas para WordPress e desenvolvendo plugins em PHP.')],
  ]
  const roles: [string, React.ReactNode][] = [
    [t('Full-stack development', 'Desenvolvimento full-stack'), t('I can join your team for a specific project or take a product from the first screen to production myself.', 'Posso integrar sua equipe em um projeto específico ou desenvolver o produto inteiro, da primeira tela à publicação.')],
    [t('Fractional CTO', 'CTO fracionado'), <>
      {t('I help founders take AI-built products from prototype to paying customers. Whether you have an idea or a prototype that’s getting hard to maintain, I take responsibility for getting it into production. We decide what to build first and when to hire. I write the software, too.', 'Ajudo fundadores a levar produtos feitos com IA do protótipo aos primeiros clientes pagantes. Se você tem uma ideia ou um protótipo difícil de manter, assumo a responsabilidade de colocar o produto em produção. Juntos decidimos o que construir primeiro e quando contratar. Também escrevo o código.')}
      <br /><br />
      {t('I built two products with accounts and payments. I shipped the first in ', 'Desenvolvi dois produtos com contas de usuário e pagamentos. Lancei o primeiro em ')}
      <a href={company+'/never-broke-architecture'}>{t('ten working days', 'dez dias úteis')}</a>
      {t(' while changing how ownership worked throughout the app. In ', ' enquanto mudava as regras de propriedade de itens em toda a aplicação. Em ')}
      <a href={company+'/discover-while-building-it'}>{t('five days', 'cinco dias')}</a>
      {t(' I took the second from an idea to a working checkout while testing the experience and changing how users would pay.', ' levei o segundo da ideia ao checkout funcionando enquanto testava a experiência de uso e mudava o modelo de cobrança.')}
    </>],
    [t('AI technical leadership', 'Liderança técnica em IA'), t('I help teams decide which work to entrust to coding agents, how to review their changes and how to keep features consistent across sessions.', 'Ajudo a equipe a decidir o que delegar aos agentes de IA, como revisar o código e como manter a arquitetura consistente entre sessões.')],
  ]
  return <main className="profile personal" lang={t('en','pt-BR')}>
    <header><strong><Logo mark h={25} /> Ícaro Capobianco</strong><LanguageToggle /><ColorSchemeToggle /></header>
    <section className="portrait">
      <img src="/brand/icaro-ai-brasil.webp" alt="Ícaro Capobianco" />
      <div>
        <h1>{t('Full-stack engineer','Engenheiro full-stack')} <em>{t('and technical lead.', 'e líder técnico.')}</em></h1>
        <p>{t('Since 2019 I’ve built software for businesses in Brazil and the US. I work with founders launching their first product and with teams changing how they build software.', 'Desde 2019 desenvolvo software para empresas no Brasil e nos Estados Unidos. Trabalho com fundadores que vão lançar o primeiro produto e com equipes que querem mudar a forma de desenvolver software.')}</p>
        <p>{t('I created the asasvirtuais framework for junior developers. I later used it with AI to build Guild RPG in ten days.', 'Criei o framework asasvirtuais para desenvolvedores júnior. Com essa mesma arquitetura e a ajuda de IA, construí o Guild RPG em dez dias.')}</p>
        <nav><a className="primary" href="mailto:icaro@asasvirtuais.dev">{t('Let’s talk','Fale comigo')}</a><a href={company+'/never-broke-architecture'}>{t('Read the case study','Ver estudo de caso')} ↗</a></nav>
      </div>
    </section>
    <aside>2019 — {t('present','hoje')} · São Paulo, Brasil <span>Top Rated · {t('5,000+ hours on Upwork','Mais de 5.000 horas no Upwork')}</span></aside>
    <section id="work" className="feature">
      <div><small>{t('Selected work','Projetos selecionados')}</small>
        <h2>Guild RPG</h2>
        <p>{t('Each guild runs its own campaigns, store and player economy. During development I changed how ownership worked across the game. I kept adding features throughout the redesign and shipped the complete MVP in ten days.', 'Cada guilda tem suas campanhas, loja e economia. Durante o desenvolvimento, mudei a forma de registrar a posse de itens em todo o jogo. Continuei entregando funcionalidades durante a mudança e publiquei o MVP completo em dez dias.')}</p>
        <nav><a href="https://guildrpg.vercel.app">{t('Open Guild RPG','Abrir Guild RPG')} ↗</a><a href={company+'/framework'}>{t('Explore the framework','Conhecer o framework')} ↗</a></nav>
        <h3>CertWorld</h3><p>{t('I was the sole engineer on this online learning platform, from the initial specification through launch. I built the course and exam experience, account access and payments.', 'Fui o único engenheiro da plataforma de cursos, da especificação ao lançamento. Desenvolvi a experiência das aulas e provas, o acesso às contas e os pagamentos.')}</p>
      </div>
      <img src="/software/guild-rpg.png" alt={t('Players taking turns in Guild RPG','Turnos dos jogadores no Guild RPG')} />
    </section>
    {[{title:t('Experience','Experiência'), rows:experience},{title:t('Working with me','Como posso ajudar'),rows:roles}].map(({title,rows})=>
      <section key={title}><h2>{title}</h2>{rows.map(([label,body])=><div className="entry" key={label}><b>{label}</b><p>{body}</p></div>)}</section>)}
    <section id="about"><h2>{t('About me','Sobre mim')}</h2>
      <p>{t('I’m a self-taught engineer based in São Paulo. I started freelancing on Upwork in 2019. Today I run ', 'Sou engenheiro autodidata e moro em São Paulo. Comecei como freelancer no Upwork em 2019. Hoje estou à frente da ')}<a href={company}>Asas Virtuais</a>{t(', the consultancy behind the framework, and ', ', consultoria responsável pelo framework, e da ')}<a href="https://fasttrackbta.us">Fast Track BTA</a>.</p>
      <small>{t('Interactive demos in Portuguese','Demonstrações interativas')}</small>
      <nav><a href={company+'/industria'}>{t('Equipment configurator','Configurador industrial')} ↗</a><a href={company+'/cartorios'}>{t('Accessible registry portal','Portal de cartório')} ↗</a></nav>
    </section>
    <footer><a href="mailto:icaro@asasvirtuais.dev">icaro@asasvirtuais.dev</a><a href="https://linkedin.com/in/asasvirtuais">LinkedIn</a><a href="https://github.com/asasvirtuais">GitHub</a></footer>
  </main>
}
