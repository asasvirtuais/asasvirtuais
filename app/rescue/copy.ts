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
  problem: { eyebrow: string; title: string; items: string[] }
  how: { eyebrow: string; title: string; text: string; steps: Item[]; note: string }
  outcomes: { eyebrow: string; title: string; items: Item[] }
  commitment: { eyebrow: string; title: string; text: string; points: Item[] }
  price: { eyebrow: string; title: string; amount?: string; amountNote?: string; text: string; items: string[]; button: string; href: string }
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] }
  contact: { titleA: string; titleB: string; text: string }
  footer: string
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
        'For businesses whose software is stuck, abandoned or falling apart. We take over the technology, rebuild it on a solid foundation, and guide it for you, with an AI assistant that speaks to us on your behalf.',
      secondary: 'See how the rescue works',
      checks: ['One team answering for the technology', 'You talk to your own AI assistant', 'Support for as long as you are with us'],
    },
    problem: {
      eyebrow: 'Sound familiar?',
      title: 'Most rescues start in one of these places.',
      items: [
        'A developer or agency disappeared, and nobody understands the code.',
        'Every change breaks something else, and fixes take longer each time.',
        'The business outgrew a no-code tool or a legacy system.',
        'An app built with AI works on a good day, and nobody can say if it is secure.',
        'Nobody answers for the technology, and the bills keep growing.',
      ],
    },
    how: {
      eyebrow: 'The process',
      title: 'How the rescue works.',
      text: 'You do not need technical knowledge. You talk to your AI assistant, and it talks to us.',
      steps: [
        { title: 'Install our plugin', text: 'Add the plugin to the AI assistant you already use: Claude, Gemini or another. It gives the assistant the tools and skills for the rescue.' },
        { title: 'Your assistant learns your business', text: 'By talking with you, it understands what your business needs and what is going wrong.' },
        { title: 'It speaks to us for you', text: 'It explains the problems of your business to us, and books a meeting when a conversation is worth having.' },
        { title: 'You sign, and you are in', text: 'The rescue plan and contract are started and signed through the same assistant. From then on you are part of the program.' },
        { title: 'We prepare your foundation', text: 'We set up your repository on our Next.js solution and start building what your business needs: an app, a site, an online store, or whatever it takes.' },
        { title: 'You ask, we deliver', text: 'Every request becomes a ticket: technical support, a new feature or a bug report. Your assistant files it, and we handle it. It also guides you through what we need from you, such as opening a Stripe account.' },
      ],
      note: 'Most of the contact is by email. We meet only when it helps.',
    },
    outcomes: {
      eyebrow: 'What changes',
      title: 'What you get at the end of a rescue.',
      items: [
        { title: 'Someone answers for it', text: 'One accountable team for the technology, instead of a chain of contractors.' },
        { title: 'It keeps growing', text: 'New features keep arriving without breaking what already works, and without piling up technical debt.' },
        { title: 'Nothing left half-built', text: 'Every business rule is built and tested, none left for later.' },
        { title: 'Guided and secure', text: 'For as long as you are with us, we advise on the technology and keep security and quality in check.' },
      ],
    },
    commitment: {
      eyebrow: 'Commitment',
      title: 'Total commitment, on both sides.',
      text: 'A rescue works like rescuing a patient in critical condition: it cannot be done in pieces or by committee. We commit fully to advising and guiding your technology, and we ask the same seriousness from you.',
      points: [
        { title: 'Support while you are with us', text: 'We commit to advisory and support for as long as you keep your plan active.' },
        { title: 'Costs are yours', text: 'Hosting and every other running cost, such as domains, third-party services and payment fees, stay with you.' },
        { title: 'A 1-year contract', text: 'The rescue is signed for one year, so we can do the deep work without the risk of leaving halfway.' },
      ],
    },
    price: {
      eyebrow: 'Pricing',
      title: 'Every business is different, so every quote is too.',
      text: 'Send us a request. We read it and reply by email with a quote for your case.',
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
        { q: 'Do I need technical knowledge?', a: 'No. You describe your business in your own words, and your assistant and we deal with the technology.' },
        { q: 'Which AI assistant do I need?', a: 'The one you already use. The plugin is meant for Claude, Gemini and other assistants that accept plugins. If you prefer, you can start by email with no assistant at all.' },
        { q: 'Is it only for software that is broken?', a: 'No. It also fits businesses that need something built from scratch: an app, a site or an online store.' },
        { q: 'How do we communicate?', a: 'Mostly by email. Meetings are booked when they help, including through your assistant.' },
      ],
    },
    contact: { titleA: 'Tell us what is ', titleB: 'going wrong.', text: 'The first message is free and carries no obligation. We reply by email.' },
    footer: 'Asas Virtuais · Technological rescue',
  },
  pt: {
    htmlLang: 'pt-BR',
    other: { href: '/rescue', label: 'English' },
    nav: { how: 'Como funciona', commitment: 'Compromisso', price: 'Valor', faq: 'Dúvidas' },
    cta: 'Começar o resgate',
    hero: {
      eyebrow: 'Resgate tecnológico',
      titleA: 'O seu software está em apuros. ',
      titleB: 'A partir de agora é com a gente.',
      text:
        'Para negócios cujo software está travado, abandonado ou desmoronando. Assumimos a tecnologia, reconstruímos sobre uma base sólida e orientamos você, com um assistente de IA que fala conosco em seu nome.',
      secondary: 'Veja como funciona o resgate',
      checks: ['Um time responsável pela tecnologia', 'Você conversa com o seu próprio assistente de IA', 'Assessoria enquanto você estiver conosco'],
    },
    problem: {
      eyebrow: 'Isso soa familiar?',
      title: 'A maioria dos resgates começa em um destes lugares.',
      items: [
        'Um desenvolvedor ou agência sumiu, e ninguém entende o código.',
        'Cada mudança quebra outra coisa, e cada conserto demora mais.',
        'O negócio cresceu além de uma ferramenta no-code ou de um sistema antigo.',
        'Um app feito com IA funciona em dia bom, e ninguém sabe dizer se é seguro.',
        'Ninguém responde pela tecnologia, e a conta só aumenta.',
      ],
    },
    how: {
      eyebrow: 'O processo',
      title: 'Como funciona o resgate.',
      text: 'Você não precisa de conhecimento técnico. Você conversa com o seu assistente de IA, e ele conversa com a gente.',
      steps: [
        { title: 'Instale o nosso plugin', text: 'Adicione o plugin ao assistente de IA que você já usa: Claude, Gemini ou outro. Ele dá ao assistente as ferramentas e habilidades do resgate.' },
        { title: 'O assistente aprende o seu negócio', text: 'Conversando com você, ele entende do que o seu negócio precisa e o que está dando errado.' },
        { title: 'Ele fala conosco por você', text: 'Ele explica para nós os problemas do seu negócio e marca uma reunião quando uma conversa valer a pena.' },
        { title: 'Você assina e entra', text: 'O plano de resgate e o contrato são iniciados e assinados pelo mesmo assistente. A partir daí você faz parte do programa.' },
        { title: 'Preparamos a sua base', text: 'Montamos o seu repositório sobre a nossa solução em Next.js e começamos a construir o que o seu negócio precisa: um aplicativo, um site, uma loja virtual ou o que for preciso.' },
        { title: 'Você pede, nós entregamos', text: 'Cada pedido vira um ticket: suporte técnico, nova funcionalidade ou relato de bug. O seu assistente abre o ticket e nós cuidamos dele. Ele também orienta o que precisamos de você, como abrir uma conta no Stripe.' },
      ],
      note: 'A maior parte do contato é por e-mail. Só nos reunimos quando ajuda.',
    },
    outcomes: {
      eyebrow: 'O que muda',
      title: 'O que você tem no fim de um resgate.',
      items: [
        { title: 'Alguém responde por isso', text: 'Um time responsável pela tecnologia, em vez de uma cadeia de prestadores.' },
        { title: 'Continua crescendo', text: 'As novas funcionalidades continuam chegando sem quebrar o que já funciona e sem acumular dívida técnica.' },
        { title: 'Nada pela metade', text: 'Cada regra de negócio é construída e testada, nenhuma fica para depois.' },
        { title: 'Orientado e seguro', text: 'Enquanto você estiver conosco, orientamos a tecnologia e cuidamos da segurança e da qualidade.' },
      ],
    },
    commitment: {
      eyebrow: 'Compromisso',
      title: 'Comprometimento total, dos dois lados.',
      text: 'Um resgate funciona como salvar um paciente em estado crítico: não se faz aos pedaços nem por comitê. Nos comprometemos por inteiro a orientar e acompanhar a sua tecnologia, e pedimos a mesma seriedade de você.',
      points: [
        { title: 'Assessoria enquanto você estiver conosco', text: 'Nos comprometemos com assessoria e suporte enquanto o seu plano estiver ativo.' },
        { title: 'Os custos são seus', text: 'Hospedagem e todos os demais custos de funcionamento, como domínios, serviços de terceiros e taxas de pagamento, ficam por sua conta.' },
        { title: 'Contrato de 1 ano', text: 'O resgate é contratado por um ano, para fazermos o trabalho profundo sem o risco de largar no meio.' },
      ],
    },
    price: {
      eyebrow: 'Valor',
      title: 'Um valor claro para o seu resgate.',
      amount: 'R$ 1.200',
      amountNote: 'em 12 parcelas de R$ 100',
      text: 'Fale com a gente por e-mail e comece o resgate do seu negócio.',
      items: ['Resgate tecnológico do seu negócio', 'Assessoria enquanto o plano estiver ativo', 'Contrato de 1 ano'],
      button: 'Começar o resgate',
      href: mail(
        'Resgate',
        'Olá,\n\nQuero começar o resgate tecnológico do meu negócio.\n\nMeu negócio:\nO que está dando errado no software:\nO que eu preciso que ele faça:\nLinks (site, repositório, app):\n\nObrigado,'
      ),
    },
    faq: {
      eyebrow: 'Dúvidas',
      title: 'Antes de nos escrever.',
      items: [
        { q: 'Preciso de conhecimento técnico?', a: 'Não. Você descreve o seu negócio com as suas palavras, e o seu assistente e nós cuidamos da tecnologia.' },
        { q: 'Qual assistente de IA eu preciso ter?', a: 'O que você já usa. O plugin é pensado para o Claude, o Gemini e outros assistentes que aceitam plugins. Se preferir, você pode começar por e-mail, sem assistente nenhum.' },
        { q: 'Serve só para software quebrado?', a: 'Não. Serve também para quem precisa de algo novo: um aplicativo, um site ou uma loja virtual.' },
        { q: 'Como conversamos?', a: 'Principalmente por e-mail. Marcamos reunião quando ajuda, inclusive pelo seu assistente.' },
      ],
    },
    contact: { titleA: 'Conte o que está ', titleB: 'dando errado.', text: 'A primeira mensagem é gratuita e sem compromisso. Respondemos por e-mail.' },
    footer: 'Asas Virtuais · Resgate tecnológico',
  },
}

export const CONTACT_HREF: Record<Lang, string> = {
  en: COPY.en.price.href,
  pt: COPY.pt.price.href,
}
export { EMAIL }
