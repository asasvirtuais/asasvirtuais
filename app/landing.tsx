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
      <div><small>Never Broke Architecture</small>
        <h2>{t('Guild RPG went live in ten days.', 'O Guild RPG entrou no ar em dez dias.')}</h2>
        <p>{t('On October 9, we redesigned the game economy. We separated the definition of a card from the copies held by players. We changed the rules across the game and kept shipping features throughout the redesign.', 'Em 9 de outubro, reformulamos a economia do jogo. Vários jogadores podiam ter cópias da mesma carta, cada um com seu inventário. Mudamos as regras em todo o jogo e continuamos entregando funcionalidades.')}</p>
        <p>{t('By day ten the complete MVP was in production, with a game engine, group activities and a separate economy for each guild.', 'No décimo dia, o MVP completo já estava em produção, com motor de jogo, atividades em grupo e uma economia própria por guilda.')}</p>
        <aside>240 commits · {t('50 schema changes · 5 full-app refactors','50 alterações no modelo de dados · 5 refatorações gerais')}</aside>
        <a href="/never-broke-architecture">{t('Read the case study','Ler o estudo de caso')} →</a>
      </div>
      <img src="/software/guild-rpg.png" alt={t('A group mission in Guild RPG','Missão em grupo no Guild RPG')} />
    </section>
    <section><h2>{t('The framework','O framework')}</h2>
      <p>{t('asasvirtuais brings architectural decisions together in a Feature-Driven Development framework. We originally designed it for junior developers. With the architecture settled, a developer or an AI agent can focus on the interface and the business rules of each feature.', 'O asasvirtuais reúne decisões de arquitetura em um framework de desenvolvimento orientado a funcionalidades. Criamos a primeira versão pensando em desenvolvedores júnior. Com a arquitetura definida, tanto uma pessoa quanto um agente de IA podem se concentrar na interface e nas regras de negócio de cada funcionalidade.')}</p>
      <nav><a href="/framework#demo">{t('Try the live demo','Testar a demonstração')} →</a><a href="/docs">{t('Documentation','Documentação')}</a></nav>
    </section>
    <section id="consulting"><h2>{t('Consulting','Consultoria')}</h2>
      <p>{t('For a new product, we work with your team on the first feature and review the changes your coding agents make. For an existing system, we assess what can stay, what needs repair and whether a rewrite is worth the investment.', 'Em um produto novo, desenvolvemos a primeira funcionalidade com a equipe e revisamos as alterações feitas pelos agentes de IA. Em sistemas existentes, avaliamos o que preservar, o que corrigir e se vale a pena reescrever a aplicação.')}</p>
      <p>{t('Our founder, ', 'Nosso fundador, ')}<a href="https://asasvirtuais.dev">Ícaro Capobianco</a>{t(', leads each engagement. For a custom build with an agreed scope and delivery date, visit ', ', conduz cada projeto. Para encomendar um sistema com escopo e prazo definidos, conheça a ')}<a href="https://fasttrackbta.us">Fast Track BTA</a>.</p>
      <nav><a className="primary" href="mailto:icaro@asasvirtuais.dev">{t('Talk to us','Fale conosco')} ↗</a><a href={t('/rescue','/resgate')}>{t('Get help with an existing system','Recuperar um sistema')} →</a></nav>
    </section>
    <footer><a href="mailto:icaro@asasvirtuais.dev">icaro@asasvirtuais.dev</a><a href="https://www.linkedin.com/company/asasvirtuaiscom">LinkedIn</a><a href="https://github.com/asasvirtuais/asasvirtuais-framework">GitHub</a></footer>
  </main>
}
