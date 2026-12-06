export type Lang = 'en' | 'pt'

const EMAIL = 'icaro@asasvirtuais.dev'

const mail = (subject: string, body: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

type Item = { title: string; text: string }

export type Copy = {
  htmlLang: string
  other: { href: string; label: string }
  nav: { how: string; commitment: string; price: string; faq: string }
  cta: string
  hero: { eyebrow: string; titleA: string; titleB: string; text: string; secondary: string; checks: string[] }
  owner: { eyebrow: string; name: string; role: string; text: string }
  problem: { eyebrow: string; title: string; items: string[] }
  how: { eyebrow: string; title: string; text: string; steps: Item[]; note: string }
  outcomes: { eyebrow: string; title: string; items: Item[] }
  commitment: { eyebrow: string; title: string; text: string; points: Item[] }
  price: { eyebrow: string; title: string; amount?: string; amountNote?: string; text: string; items: string[]; button: string; href: string }
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] }
  contact: { titleA: string; titleB: string; text: string }
  footer: string
  footerLinks: { label: string; href: string }[]
}

export const COPY: Record<Lang, Copy> = {
  en: {
    htmlLang: 'en',
    other: { href: '/resgate', label: 'Português' },
    nav: { how: 'How it works', commitment: 'Commitment', price: 'Pricing', faq: 'Questions' },
    cta: 'Request a quote',
    hero: {
      eyebrow: 'Technological rescue',
      titleA: 'Your software is in trouble. ',
      titleB: 'We take it from here.',
      text:
        'For businesses whose software is stuck, abandoned or breaks with every change. We take over the technology, fix the foundation and stay with you from there. You deal with a person, by email.',
      secondary: 'See how it works',
      checks: ['A senior engineer answers for it', 'You start with an email', 'Support for as long as you are with us'],
    },
    owner: {
      eyebrow: 'Who answers for it',
      name: 'Ícaro Capobianco',
      role: 'Senior engineer and CTO on demand, Asas Virtuais',
      text: 'I lead every rescue myself, with the method and infrastructure of Asas Virtuais behind me. I have spent more than seven years building production systems for companies in Brazil and the United States, and I am Top Rated on Upwork. When something needs a decision, you hear it from me.',
    },
    problem: {
      eyebrow: 'Sound familiar?',
      title: 'Most rescues start in one of these places.',
      items: [
        'The developer or agency disappeared, and nobody understands the code.',
        'Every change breaks something else, and every fix takes longer.',
        'The business outgrew a no-code tool or an old system.',
        'The app built with AI works when it feels like it, and nobody can say if it is secure.',
        'Nobody answers for the technology, and the bills keep growing.',
      ],
    },
    how: {
      eyebrow: 'The process',
      title: 'How the rescue works.',
      text: 'You do not need to understand technology. You just need to tell us what is going on.',
      steps: [
        { title: 'You write to us', text: 'A short email: what your business does and what is going wrong. No form to fill in.' },
        { title: 'We talk', text: 'I read it, reply by email and, if it is worth it, we book a short meeting. You talk to the person who will do the work.' },
        { title: 'You sign, and we start', text: 'We agree on the plan and sign the contract. From there, the rescue is under way.' },
        { title: 'We fix the foundation', text: 'We set up your repository on our Next.js solution and start with what weighs most on your business.' },
        { title: 'Requests become tickets', text: 'From then on, every request is a ticket: support, a bug or a new feature. Send them by email, or through our plugin if you already use an AI assistant such as Claude or Gemini. We track each one.' },
        { title: 'We take care of it', text: 'We work through the tickets within what your plan covers. Anything bigger, such as a whole new module, we quote separately before we start.' },
      ],
      note: 'Almost everything happens by email, and that helps: you answer when it suits you, nothing depends on both of us being free at the same time, and it is all written down. We meet only when it is worth it.',
    },
    outcomes: {
      eyebrow: 'What changes',
      title: 'What you get.',
      items: [
        { title: 'Someone answers for it', text: 'One engineer responsible for the technology, instead of a line of contractors.' },
        { title: 'It stops breaking', text: 'The system grows again without breaking what already works, and without piling up technical debt.' },
        { title: 'Nothing half-built', text: 'Every business rule is built and tested.' },
        { title: 'Someone looking out for you', text: 'For as long as you are with us, we guide the technical decisions and keep security and quality in check.' },
      ],
    },
    commitment: {
      eyebrow: 'Commitment',
      title: 'Both sides commit.',
      text: 'Rescuing a system is like caring for a patient in critical condition: it cannot be done in pieces. We go all in, and we ask the same of you.',
      points: [
        { title: 'Support while you are with us', text: 'We commit to advisory and support for as long as your plan is active.' },
        { title: 'Running costs are yours', text: 'Hosting, domains, third-party services and payment fees stay with you.' },
        { title: 'A 1-year contract', text: 'The rescue is for one year, so the groundwork gets done without the risk of walking away halfway.' },
      ],
    },
    price: {
      eyebrow: 'Pricing',
      title: 'Every business is different, so every quote is too.',
      text: 'Send us a request. We read it and reply by email with a quote for your case. Bigger features are always quoted separately, before we start.',
      items: ['Tell us what is wrong and what you need', 'We reply by email, usually with a quote', 'Then we meet, if it helps'],
      button: 'Request a quote',
      href: mail(
        'Rescue request',
        'Hi,\n\nI would like a quote for a technological rescue.\n\nMy business:\nWhat is going wrong with the software:\nWhat I need it to do:\nLinks (site, repository, app):\n\nThanks,'
      ),
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Before you write to us.',
      items: [
        { q: 'Do I need to understand technology?', a: 'No. Explain your business in your own words and we take care of the rest.' },
        { q: 'Do I need an AI assistant?', a: 'No. You can do everything by email. If you already use Claude or Gemini, our plugin lets you send requests from there.' },
        { q: 'What if the software does not exist yet?', a: 'We can help, but the focus is rescuing what already exists and got stuck. A new project or a large feature is quoted separately.' },
        { q: 'How do we talk?', a: 'Mostly by email. We meet when it helps.' },
      ],
    },
    contact: { titleA: 'Tell us what is ', titleB: 'going wrong.', text: 'The first message is free and carries no obligation. We reply by email.' },
    footer: 'Asas Virtuais · Technological rescue',
    footerLinks: [
      { label: 'Fractional CTO', href: 'https://asasvirtuais.dev' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/asasvirtuaiscom' },
    ],
  },
  pt: {
    htmlLang: 'pt-BR',
    other: { href: '/rescue', label: 'English' },
    nav: { how: 'Como funciona', commitment: 'Compromisso', price: 'Valor', faq: 'Dúvidas' },
    cta: 'Começar o resgate',
    hero: {
      eyebrow: 'Resgate tecnológico',
      titleA: 'Seu software deu problema. ',
      titleB: 'Deixa com a gente.',
      text:
        'Para negócios com software travado, abandonado ou que quebra a cada mudança. A gente assume a tecnologia, arruma a base e acompanha você daí em diante. Quem atende é uma pessoa, por e-mail.',
      secondary: 'Veja como funciona',
      checks: ['Um engenheiro sênior responde por tudo', 'Você começa com um e-mail', 'Acompanhamento enquanto você estiver conosco'],
    },
    owner: {
      eyebrow: 'Quem responde por isso',
      name: 'Ícaro Capobianco',
      role: 'Engenheiro sênior e CTO sob demanda, Asas Virtuais',
      text: 'Eu conduzo cada resgate pessoalmente, com o método e a estrutura da Asas Virtuais por trás. São mais de sete anos construindo sistemas em produção para empresas do Brasil e dos Estados Unidos, e sou Top Rated no Upwork. Quando algo precisa de decisão, você ouve de mim.',
    },
    problem: {
      eyebrow: 'Reconhece algum destes?',
      title: 'Quase todo resgate começa por um destes.',
      items: [
        'O desenvolvedor ou a agência sumiu, e ninguém entende o código.',
        'Cada mudança quebra outra coisa, e cada conserto demora mais.',
        'O negócio cresceu, e a ferramenta no-code ou o sistema antigo não aguenta mais.',
        'O app feito com IA só funciona quando dá sorte, e ninguém sabe dizer se é seguro.',
        'Ninguém responde pela tecnologia, e a conta só aumenta.',
      ],
    },
    how: {
      eyebrow: 'O processo',
      title: 'Como o resgate funciona.',
      text: 'Você não precisa entender de tecnologia. Basta contar o que está acontecendo.',
      steps: [
        { title: 'Você escreve para a gente', text: 'Um e-mail curto: o que o seu negócio faz e o que está dando errado. Sem formulário.' },
        { title: 'A gente conversa', text: 'Eu leio, respondo por e-mail e, se valer a pena, marcamos uma reunião rápida. Você fala com quem vai fazer o trabalho.' },
        { title: 'Você assina e a gente começa', text: 'Combinamos o plano e assinamos o contrato. A partir daí, o resgate está em andamento.' },
        { title: 'Arrumamos a base', text: 'Montamos o seu repositório na nossa solução em Next.js e começamos pelo que mais pesa no seu negócio.' },
        { title: 'Os pedidos viram tickets', text: 'Daí em diante, cada pedido é um ticket: suporte, bug ou funcionalidade nova. Você manda por e-mail ou pelo nosso plugin, se já usa um assistente de IA como Claude ou Gemini. A gente acompanha cada um.' },
        { title: 'A gente cuida', text: 'Resolvemos os tickets dentro do que o seu plano cobre. Coisa maior, como um módulo novo inteiro, a gente orça à parte antes de começar.' },
      ],
      note: 'Quase tudo é por e-mail, e isso ajuda: você responde quando der, nada depende de nós dois estarmos livres na mesma hora, e fica tudo registrado. Só nos reunimos quando vale a pena.',
    },
    outcomes: {
      eyebrow: 'O que muda',
      title: 'O que você ganha.',
      items: [
        { title: 'Alguém responde por isso', text: 'Um engenheiro responsável pela tecnologia, em vez de uma fila de prestadores.' },
        { title: 'Para de quebrar', text: 'O sistema volta a crescer sem quebrar o que já funciona e sem acumular dívida técnica.' },
        { title: 'Nada pela metade', text: 'Cada regra do negócio é construída e testada.' },
        { title: 'Alguém olhando por você', text: 'Enquanto você estiver conosco, orientamos as decisões técnicas e cuidamos da segurança e da qualidade.' },
      ],
    },
    commitment: {
      eyebrow: 'Compromisso',
      title: 'Compromisso dos dois lados.',
      text: 'Resgatar um sistema é como cuidar de um paciente em estado grave: não dá para fazer aos pedaços. A gente entra de verdade e pede o mesmo de você.',
      points: [
        { title: 'Acompanhamento enquanto você estiver conosco', text: 'Nos comprometemos com assessoria e suporte enquanto o seu plano estiver ativo.' },
        { title: 'Os custos de funcionamento são seus', text: 'Hospedagem, domínios, serviços de terceiros e taxas de pagamento ficam por sua conta.' },
        { title: 'Contrato de 1 ano', text: 'O resgate é de um ano, para fazermos o trabalho de base sem o risco de largar no meio.' },
      ],
    },
    price: {
      eyebrow: 'Valor',
      title: 'Quanto custa.',
      amount: 'R$ 1.200',
      amountNote: 'em 12 parcelas de R$ 100',
      text: 'Esse valor cobre o resgate e o acompanhamento do plano. Funcionalidades maiores são orçadas à parte, antes de começar, e só seguem com a sua aprovação.',
      items: ['Resgate tecnológico do negócio', 'Acompanhamento enquanto o plano estiver ativo', 'Contrato de 1 ano'],
      button: 'Começar o resgate',
      href: mail(
        'Resgate',
        'Olá,\n\nQuero começar o resgate tecnológico do meu negócio.\n\nMeu negócio:\nO que está dando errado no software:\nO que eu preciso que ele faça:\nLinks (site, repositório, app):\n\nObrigado,'
      ),
    },
    faq: {
      eyebrow: 'Dúvidas',
      title: 'Antes de escrever para a gente.',
      items: [
        { q: 'Preciso entender de tecnologia?', a: 'Não. Você explica o negócio do seu jeito, e a gente cuida do resto.' },
        { q: 'Preciso usar um assistente de IA?', a: 'Não. Dá para fazer tudo por e-mail. Se você já usa Claude ou Gemini, o nosso plugin deixa você mandar os pedidos por lá.' },
        { q: 'E se o software ainda não existe?', a: 'A gente pode ajudar, mas o foco é resgatar o que já existe e travou. Projeto novo ou funcionalidade grande a gente orça à parte.' },
        { q: 'Como a gente conversa?', a: 'Principalmente por e-mail. Reunião só quando ajuda.' },
      ],
    },
    contact: { titleA: 'Conte o que está ', titleB: 'dando errado.', text: 'A primeira mensagem é gratuita e não compromete. A gente responde por e-mail.' },
    footer: 'Asas Virtuais · Resgate tecnológico',
    footerLinks: [
      { label: 'CTO fracionado', href: 'https://asasvirtuais.dev' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/asasvirtuaiscom' },
    ],
  },
}

export const CONTACT_HREF: Record<Lang, string> = {
  en: COPY.en.price.href,
  pt: COPY.pt.price.href,
}
export { EMAIL }
