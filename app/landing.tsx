'use client'

import { IntlProvider, LanguageToggle, useIntl } from './IntlProvider'
import './profiles.css'

export default function Landing() {
  return <IntlProvider><Company /></IntlProvider>
}

function Company() {
  const { language } = useIntl()
  const t = (en: string, pt: string) => language === 'pt' ? pt : en
  return <main className="profile company" lang={t('en','pt-BR')}>
    <header><strong><span>&lt;/&gt;</span> Asas Virtuais</strong><a href="/docs">{t('Docs','Documentação')}</a><LanguageToggle /></header>
    <section>
      <small>{t('Software engineering consultancy','Consultoria em engenharia de software')}</small>
      <h1>{t('Asas Virtuais builds web applications with AI.', 'A Asas Virtuais desenvolve aplicações web com IA.')}</h1>
      <p>{t('We created the asasvirtuais framework to give every new feature a consistent architecture. We work with engineering teams starting a product or rewriting an existing application.', 'Criamos o framework asasvirtuais para que cada nova funcionalidade siga a mesma arquitetura. Acompanhamos equipes que vão lançar um produto ou reescrever uma aplicação.')}</p>
      <nav><a className="primary" href="/framework">{t('Explore the framework','Conhecer o framework')} →</a><a href="#consulting">{t('Consulting','Consultoria')} ↓</a></nav>
    </section>
    <section className="feature">
      <div>
        <small>{t('Featured project', 'Projeto em destaque')}</small>
        <h2>{t('We launched Guild RPG in ten working days.', 'Lançamos o Guild RPG em dez dias úteis.')}</h2>
        <p>{t('Guild RPG is a multiplayer game where each guild manages its own economy. Players collect cards, trade them and complete missions together.', 'Guild RPG é um jogo multijogador em que cada guilda administra a própria economia. Os jogadores colecionam e trocam cartas e participam de missões em grupo.')}</p>
        <a href="/never-broke-architecture">{t('Read the Guild RPG case study', 'Ler o estudo de caso do Guild RPG')} →</a>
      </div>
      <img src="/software/guild-rpg.png" alt={t('A group mission in Guild RPG', 'Missão em grupo no Guild RPG')} />
    </section>
    <section>
      <h2>{t('Is asasvirtuais the next WordPress?', 'O asasvirtuais é o próximo WordPress?')}</h2>
      <p>{t('WordPress lets people publish a website without building a content management system. Our goal with asasvirtuais is to make application development more accessible. The framework provides a standard way to build forms, manage data and control access.', 'Com o WordPress, é possível publicar um site sem desenvolver um sistema de gestão de conteúdo. Com o asasvirtuais, queremos tornar o desenvolvimento de aplicações mais acessível. O framework oferece uma forma padronizada de criar formulários, gerenciar dados e controlar o acesso.')}</p>
      <nav><a className="primary" href="/docs/getting-started">{t('Get started', 'Primeiros passos')} →</a><a href="/framework">{t('Explore the framework', 'Conhecer o framework')}</a></nav>
    </section>
    <section className="cases" aria-labelledby="cases-title">
      <h2 id="cases-title">{t('The Proof', 'A prova')}</h2>
      <p>{t('Guild RPG followed the model of Adventurers League guilds on Discord. For Quick Roleplays, we knew the experience we wanted, but we had to discover how to create it.', 'O Guild RPG seguiu o modelo das guildas de Adventurers League no Discord. No Quick Roleplays, sabíamos que experiência queríamos oferecer, mas ainda precisávamos descobrir como criá-la.')}</p>
      <div className="case-grid">
        <a href="/never-broke-architecture">
          <small>Guild RPG</small>
          <h3>{t('Testing the architecture', 'A arquitetura em teste')}</h3>
          <p>{t('Our first case study proved that the asasvirtuais architecture could withstand five full-application refactors. We shipped Guild RPG in ten working days with its original architecture intact.', 'Nosso primeiro estudo de caso comprovou que a arquitetura do asasvirtuais resistiu a cinco refatorações completas da aplicação. Lançamos o Guild RPG em dez dias úteis com a arquitetura original intacta.')}</p>
          <aside>240 commits · {t('50 schema changes', '50 alterações no modelo de dados')}</aside>
          <span>{t('Read the case study', 'Ler o estudo de caso')} →</span>
        </a>
        <a href="/discover-while-building-it">
          <small>Quick Roleplays</small>
          <h3>{t('Discovering the product', 'Descoberta do produto')}</h3>
          <p>{t('Then we did it again, this time focusing on feature discovery. We tested features in production, decided which ones to keep and shipped Quick Roleplays in five days.', 'Repetimos a experiência, desta vez para descobrir quais funcionalidades fariam parte do produto. Testamos cada uma em produção, decidimos quais manter e lançamos o Quick Roleplays em cinco dias.')}</p>
          <aside>141 commits · {t('23 schema changes', '23 alterações no modelo de dados')}</aside>
          <span>{t('Read the case study', 'Ler o estudo de caso')} →</span>
        </a>
      </div>
    </section>
    <section><h2>{t('The framework','O framework')}</h2>
      <p>{t('asasvirtuais brings architectural decisions together in a Feature-Driven Development framework. We originally designed it for junior developers. With the architecture settled, a developer or an AI agent can focus on the interface and the business rules of each feature.', 'O asasvirtuais reúne decisões de arquitetura em um framework de desenvolvimento orientado a funcionalidades. Criamos a primeira versão pensando em desenvolvedores júnior. Com a arquitetura definida, tanto uma pessoa quanto um agente de IA podem se concentrar na interface e nas regras de negócio de cada funcionalidade.')}</p>
      <nav><a href="/framework#demo">{t('Try the live demo','Testar a demonstração')} →</a><a href="/docs">{t('Documentation','Documentação')}</a></nav>
    </section>
    <section id="consulting"><h2>{t('Consulting','Consultoria')}</h2>
      <p>{t('For a new product, we work with your team on the first feature and review the changes your coding agents make. For an existing system, we assess what can stay, what needs repair and whether a rewrite is worth the investment.', 'Em um produto novo, desenvolvemos a primeira funcionalidade com a equipe e revisamos as alterações feitas pelos agentes de IA. Em sistemas existentes, avaliamos o que preservar, o que corrigir e se vale a pena reescrever a aplicação.')}</p>
      <p>{t('Our founder, ', 'Nosso fundador, ')}<a href="https://asasvirtuais.dev">Ícaro Capobianco</a>{t(', leads each engagement. For a custom build with an agreed scope and delivery date, visit ', ', conduz cada projeto. Para encomendar um sistema com escopo e prazo definidos, conheça a ')}<a href="https://fasttrackbta.us">Fast Track BTA</a>.</p>
      <nav aria-label={t('Ícaro Capobianco’s profile', 'Perfil de Ícaro Capobianco')}>
        <a href="https://asasvirtuais.dev/#about">{t('About Me', 'Sobre mim')}</a>
        <a href="https://linkedin.com/in/asasvirtuais">LinkedIn ↗</a>
      </nav>
      <nav><a className="primary" href="mailto:icaro@asasvirtuais.dev">{t('Talk to us','Fale conosco')} ↗</a><a href={t('/rescue','/resgate')}>{t('Get help with an existing system','Recuperar um sistema')} →</a></nav>
    </section>
    <footer><a href="mailto:icaro@asasvirtuais.dev">icaro@asasvirtuais.dev</a><a href="https://www.linkedin.com/company/asasvirtuaiscom">LinkedIn</a><a href="https://github.com/asasvirtuais/asasvirtuais-framework">GitHub</a></footer>
  </main>
}
