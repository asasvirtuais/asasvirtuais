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
    <section className="cases" aria-labelledby="cases-title">
      <small>{t('Two case studies, one conclusion','Dois estudos de caso, uma conclusão')}</small>
      <h2 id="cases-title">{t('Many of the mistakes we attribute to AI began in the architecture.','Muitos dos erros que atribuímos à IA começaram na arquitetura.')}</h2>
      <p>{t('For about two decades, our industry never quite agreed on how a web application should be structured. Each team, agency and vendor settled the same questions again, in its own way, and a large part of what software cost went into deciding them over and over. Coding agents inherited those open questions. When an agent removes a working feature or invents a new pattern, it is very often filling a gap that the architecture left open.','Por cerca de duas décadas, nossa indústria nunca chegou a um acordo sobre como estruturar uma aplicação web. Cada equipe, agência e fornecedor resolveu as mesmas questões de novo, à sua maneira, e boa parte do custo do software foi para decidi-las repetidas vezes. Os agentes de IA herdaram essas questões em aberto. Quando um agente remove uma funcionalidade que funcionava ou inventa um padrão novo, muitas vezes está preenchendo uma lacuna que a arquitetura deixou.')}</p>
      <p>{t('asasvirtuais settles those decisions once, so neither a person nor an agent has to make them again. We put that to the test twice, under very different conditions.','O asasvirtuais resolve essas decisões uma única vez, para que nem uma pessoa nem um agente precise tomá-las de novo. Colocamos isso à prova duas vezes, em condições bem diferentes.')}</p>
      <div className="case-grid">
        <a href="/never-broke-architecture">
          <small>01 · Never Broke Architecture</small>
          <h3>{t('Guild RPG, from a written specification','Guild RPG, a partir de uma especificação escrita')}</h3>
          <p>{t('About ten working days with Claude Code. A separate economy for each guild, a game engine and a redesign of the economy in the middle of the build. The architecture from the first day was the one that went live.','Cerca de dez dias úteis com o Claude Code. Uma economia própria por guilda, um motor de jogo e uma reformulação da economia no meio do projeto. A arquitetura do primeiro dia foi a que entrou no ar.')}</p>
          <aside>240 commits · {t('50 schema changes · 5 full-app refactors','50 alterações no modelo de dados · 5 refatorações gerais')}</aside>
          <span>{t('Read the case study','Ler o estudo de caso')} →</span>
        </a>
        <a href="/discover-while-building-it">
          <small>02 · Discover While Building It</small>
          <h3>{t('Quick Roleplays, with no specification at all','Quick Roleplays, sem especificação nenhuma')}</h3>
          <p>{t('Five days with OpenAI’s Astra, the product defined while it was being built. More than half the code written was later removed, the generation layer changed five times, and the same four tables reached production ready to take payments.','Cinco dias com o Astra, da OpenAI, com o produto definido enquanto era construído. Mais da metade do código escrito foi removida depois, a camada de geração mudou cinco vezes, e as mesmas quatro tabelas chegaram à produção prontas para receber pagamentos.')}</p>
          <aside>141 commits · {t('23 schema changes · 5 providers','23 alterações no modelo de dados · 5 provedores')}</aside>
          <span>{t('Read the case study','Ler o estudo de caso')} →</span>
        </a>
      </div>
      <p>{t('Two products, two different coding agents, the same outcome: once the structure is settled, AI builds software that holds together.','Dois produtos, dois agentes de IA diferentes, o mesmo resultado: com a estrutura definida, a IA constrói software que se sustenta.')}</p>
      <p>{t('WordPress made it possible for people who understood their subject to publish websites without learning how to engineer a content management system. asasvirtuais aims to do the same for applications: people who understand their industry can build what it needs without first learning how to engineer an application architecture. You can build on it yourself. It is free to use, and it does not depend on hiring a developer, an agency or a proprietary platform.','O WordPress permitiu que quem entendia do seu assunto publicasse sites sem precisar aprender a construir um sistema de gerenciamento de conteúdo. O asasvirtuais busca fazer o mesmo pelas aplicações: quem entende do seu setor pode construir o que ele precisa sem antes aprender a projetar a arquitetura de uma aplicação. Você mesmo pode construir com ele. O uso é gratuito e não depende de contratar um programador, uma agência ou uma plataforma proprietária.')}</p>
      <nav><a className="primary" href="/docs/getting-started">{t('Start building','Começar a construir')} →</a><a href="/framework">{t('See how it works','Ver como funciona')}</a></nav>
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
