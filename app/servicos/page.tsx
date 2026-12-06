'use client'

import {
  Container,
  Title,
  Text,
  Group,
  Button,
  Stack,
  SimpleGrid,
  Grid,
  Image,
  Box,
  ThemeIcon,
  Anchor,
  ActionIcon,
  Tooltip,
  rem,
} from '@mantine/core'
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaEnvelope,
  FaRocket,
  FaCheck,
  FaShieldAlt,
  FaCompass,
  FaSyncAlt,
} from 'react-icons/fa'

import { IntlProvider, Intl, LanguageToggle } from '../IntlProvider'
import { GlassCard } from '@/components/ui/glass-card'
import { ColorSchemeToggle } from '@/components/ui/color-scheme-toggle'
import { Logo } from '@/components/ui/logo'

// asasvirtuais.dev is the Fractional CTO site. There are no prices here: they are agreed in the first conversation.
const CONTACT = 'mailto:icaro@asasvirtuais.dev?subject=Fractional%20CTO'
const RESCUE = 'https://asasvirtuais.com/rescue'

export default function Home() {
  return (
    <IntlProvider>
      <LandingPage />
    </IntlProvider>
  )
}

function LandingPage() {
  return (
    <Box style={{ backgroundColor: 'var(--site-bg)', minHeight: '100vh', color: 'var(--site-text)', overflowX: 'hidden' }}>
      <Header />

      {/* ========== HERO ========== */}
      <Container size="lg" pt={{ base: 48, md: 88 }} pb={{ base: 64, md: 104 }}>
        <Grid gap={{ base: 48, md: 64 }} align="center">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Eyebrow><Intl en="Fractional CTO" pt="CTO fracionado" /></Eyebrow>
            <Title order={1} fz={{ base: rem(32), sm: rem(40), md: rem(48) }} lh={1.12} fw={800} mb="lg" style={{ letterSpacing: '-0.02em' }}>
              <Intl
                en={<>The technical leader your product needs, <Text span c="var(--site-accent)" inherit>without building a dev team first.</Text></>}
                pt={<>O líder técnico que o seu produto precisa, <Text span c="var(--site-accent)" inherit>sem precisar montar um time antes.</Text></>}
              />
            </Title>
            <Text size="lg" c="var(--site-text-body)" lh={1.65} mb="xl" maw={600}>
              <Intl
                en="I am your CTO: I build the MVP, take responsibility for the technology, and keep the product growing, feature after feature, without breaking and without piling up technical debt."
                pt="Eu sou o seu CTO: construo o MVP, assumo a responsabilidade pela tecnologia e mantenho o produto crescendo, funcionalidade após funcionalidade, sem quebrar e sem acumular dívida técnica."
              />
            </Text>
            <Group gap="sm" mb="xl">
              <Button size="lg" radius="md" rightSection={<FaArrowRight size={14} />} component="a" href={CONTACT}>
                <Intl en="Let's talk" pt="Vamos conversar" />
              </Button>
              <Button size="lg" radius="md" variant="default" component="a" href="#como-funciona">
                <Intl en="How it works" pt="Como funciona" />
              </Button>
            </Group>
            <Group gap="lg">
              <Check><Intl en="MVP live in about five days" pt="MVP no ar em cerca de cinco dias" /></Check>
              <Check><Intl en="Direct contact with the engineer" pt="Contato direto com o engenheiro" /></Check>
              <Check><Intl en="Built to be maintained for 5 years" pt="Feito para ser mantido por 5 anos" /></Check>
            </Group>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Box mx="auto" maw={rem(380)} style={{ aspectRatio: '1 / 1', borderRadius: '50%', background: 'linear-gradient(160deg, var(--site-blue-soft), var(--site-accent-soft))', border: '1px solid var(--site-border)', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
              <Image src="/brand/icaro-ai-brasil.webp" alt="Ícaro Capobianco" w="100%" h="100%" fit="cover" />
            </Box>
          </Grid.Col>
        </Grid>
      </Container>

      {/* ========== CREDENTIALS ========== */}
      <Box style={{ background: 'var(--site-band)', borderTop: '1px solid var(--site-border)', borderBottom: '1px solid var(--site-border)' }}>
        <Container size="lg" py={{ base: 32, md: 40 }}>
          <SimpleGrid cols={{ base: 2, md: 4 }} spacing="xl">
            <Stat value={<Intl en="7+ years" pt="7+ anos" />} label={<Intl en="building production systems" pt="construindo sistemas em produção" />} />
            <Stat value="20+" label={<Intl en="projects delivered" pt="projetos entregues" />} />
            <Stat value="Top Rated" label={<Intl en="5,000+ hours on Upwork" pt="mais de 5.000 horas no Upwork" />} />
            <Stat value={<Intl en="5 years" pt="5 anos" />} label={<Intl en="the foundation is built to last" pt="de base feita para durar" />} />
          </SimpleGrid>
        </Container>
      </Box>

      {/* ========== WHAT YOU GET ========== */}
      <Section id="o-que-voce-recebe">
        <SectionHeading
          eyebrow={<Intl en="What you get" pt="O que você recebe" />}
          title={<Intl en="A partner who answers for the technology." pt="Um parceiro que responde pela tecnologia." />}
        />
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
          <Feature
            icon={<FaRocket size={18} />}
            title={<Intl en="An MVP to validate" pt="Um MVP para validar" />}
            text={<Intl en="A working first version, usually in about five days once we align on the essential scope, so you can start learning from real users." pt="Uma primeira versão funcionando, em geral em cerca de cinco dias depois de alinharmos o escopo essencial, para você começar a aprender com usuários reais." />}
          />
          <Feature
            icon={<FaCompass size={18} />}
            title={<Intl en="Technical decisions made for you" pt="Decisões técnicas por você" />}
            text={<Intl en="Stack, architecture, hiring and vendors: you get a clear recommendation and someone accountable for it." pt="Stack, arquitetura, contratações e fornecedores: você recebe uma recomendação clara e alguém responsável por ela." />}
          />
          <Feature
            icon={<FaSyncAlt size={18} />}
            title={<Intl en="A product that keeps growing" pt="Um produto que continua crescendo" />}
            text={<Intl en="New features keep arriving without breaking what already works, and every business rule is built and tested, none left for later." pt="As novas funcionalidades continuam chegando sem quebrar o que já funciona, e cada regra de negócio é construída e testada, nenhuma fica para depois." />}
          />
          <Feature
            icon={<FaShieldAlt size={18} />}
            title={<Intl en="Built to last" pt="Feito para durar" />}
            text={<Intl en="The foundation is designed to last 5 years without technological obsolescence, and it is maintained with AI, so the product does not age while you grow." pt="A base é pensada para durar 5 anos sem obsolescência tecnológica e é mantida com IA, para o produto não envelhecer enquanto você cresce." />}
          />
        </SimpleGrid>
      </Section>

      {/* ========== HOW IT WORKS ========== */}
      <Section id="como-funciona" band>
        <SectionHeading
          eyebrow={<Intl en="How it works" pt="Como funciona" />}
          title={<Intl en="Simple, and mostly by email." pt="Simples, e quase tudo por e-mail." />}
        />
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
          <Step
            n="1"
            title={<Intl en="A first conversation" pt="Uma primeira conversa" />}
            text={<Intl en="We talk about your product, your stage and what worries you. It is free and carries no obligation." pt="Conversamos sobre o seu produto, o momento em que está e o que preocupa você. É gratuita e sem compromisso." />}
          />
          <Step
            n="2"
            title={<Intl en="The MVP" pt="O MVP" />}
            text={<Intl en="We align the essential scope and I build the first version, on a foundation made to be maintained for years." pt="Alinhamos o escopo essencial e eu construo a primeira versão, sobre uma base feita para ser mantida por anos." />}
          />
          <Step
            n="3"
            title={<Intl en="Monthly partnership" pt="Parceria mensal" />}
            text={<Intl en="One call a week, everything else by email: decisions, maintenance and the new features the product needs." pt="Uma conversa por semana e o resto por e-mail: decisões, manutenção e as novas funcionalidades que o produto pede." />}
          />
          <Step
            n="4"
            title={<Intl en="Growth" pt="Crescimento" />}
            text={<Intl en="The product keeps evolving, feature after feature, with no cap on features, while you focus on customers." pt="O produto segue evoluindo, funcionalidade após funcionalidade, sem limite de funcionalidades, enquanto você cuida dos clientes." />}
          />
        </SimpleGrid>
      </Section>

      {/* ========== PROOF ========== */}
      <Section id="prova">
        <GlassCard padding={0} style={{ overflow: 'hidden' }}>
          <Grid gap={0} align="stretch">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Box p={{ base: 'xl', md: rem(48) }} h="100%" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Text size="sm" fw={600} c="var(--site-accent)" mb="xs">
                  <Intl en="Case study" pt="Estudo de caso" />
                </Text>
                <Title order={3} mb="sm" fz={{ base: rem(24), md: rem(28) }}>
                  <Intl en="A multi-tenant SaaS, built and in production in 10 days." pt="Um SaaS multi-tenant, construído e em produção em 10 dias." />
                </Title>
                <Text c="var(--site-text-body)" mb="xl" lh={1.7}>
                  <Intl
                    en="A product with an internal economy, authenticated users and Stripe subscriptions, where customers subscribe, pay and cancel on their own. Every feature, business rule and screen was built, tested and production-ready."
                    pt="Um produto com economia interna, usuários autenticados e assinaturas via Stripe, em que os clientes assinam, pagam e cancelam sozinhos. Cada funcionalidade, regra de negócio e tela foi construída, testada e entregue pronta para produção."
                  />
                </Text>
                <Box>
                  <Button component="a" href="/never-broke-architecture" variant="default" radius="md" rightSection={<FaArrowRight size={12} />}>
                    <Intl en="Read the case study" pt="Ler o estudo de caso" />
                  </Button>
                </Box>
              </Box>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Box h="100%" mih={rem(340)} style={{ background: 'var(--site-blue-soft)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingTop: rem(40), overflow: 'hidden' }}>
                <Box w={rem(240)} style={{ borderRadius: '28px 28px 0 0', border: '8px solid #1b202c', borderBottom: 0, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.25)', maxHeight: rem(380) }}>
                  <Image src="/software/guild-rpg.png" alt="Multi-tenant SaaS in production" w="100%" />
                </Box>
              </Box>
            </Grid.Col>
          </Grid>
        </GlassCard>
      </Section>

      {/* ========== WHO ========== */}
      <Section id="sobre" band>
        <Grid gap={{ base: 40, md: 72 }} align="center">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Eyebrow><Intl en="Who's behind it" pt="Quem está por trás" /></Eyebrow>
            <Title order={2} fz={{ base: rem(28), md: rem(34) }} mb="md">Ícaro Capobianco</Title>
            <Text size="lg" c="var(--site-text-body)" lh={1.7} mb="xl">
              <Intl
                en="Senior full-stack engineer and software architect, with more than seven years taking products from the first idea to production for companies in Brazil and the United States. Top Rated on Upwork, with more than 5,000 hours. I also run Asas Virtuais, a technology consultancy, and Fast Track BTA, which builds custom software for businesses."
                pt="Engenheiro full-stack sênior e arquiteto de software, com mais de sete anos levando produtos da primeira ideia à produção para empresas no Brasil e nos Estados Unidos. Top Rated no Upwork, com mais de 5.000 horas. Também conduzo a Asas Virtuais, consultoria de tecnologia, e a Fast Track BTA, que constrói software sob medida para negócios."
              />
            </Text>
            <Group gap="sm">
              <Tooltip label="LinkedIn">
                <ActionIcon component="a" href="https://linkedin.com/in/asasvirtuais" target="_blank" variant="default" size={36} radius="md" aria-label="LinkedIn">
                  <FaLinkedin size={18} />
                </ActionIcon>
              </Tooltip>
              <Tooltip label="GitHub">
                <ActionIcon component="a" href="https://github.com/asasvirtuais" target="_blank" variant="default" size={36} radius="md" aria-label="GitHub">
                  <FaGithub size={18} />
                </ActionIcon>
              </Tooltip>
            </Group>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <GlassCard style={{ borderLeft: '3px solid var(--site-accent)' }}>
              <Text fw={700} mb={6}><Intl en="Business in trouble?" pt="Negócio em apuros?" /></Text>
              <Text size="sm" c="var(--site-text-body)" lh={1.7} mb="md">
                <Intl en="If your software is stuck, abandoned or falling apart, there is a full rescue program." pt="Se o seu software está travado, abandonado ou desmoronando, existe um programa completo de resgate." />
              </Text>
              <Anchor href={RESCUE} size="sm" fw={600}><Intl en="See the rescue program" pt="Conhecer o programa de resgate" /> →</Anchor>
            </GlassCard>
          </Grid.Col>
        </Grid>
      </Section>

      {/* ========== CONTACT ========== */}
      <Container size="lg" id="contato" py={{ base: 64, md: 96 }}>
        <Box
          px={{ base: 'xl', md: rem(64) }}
          py={{ base: rem(48), md: rem(72) }}
          style={{ background: 'var(--site-cta-bg)', border: '1px solid var(--site-border)', borderRadius: 'var(--mantine-radius-xl)', textAlign: 'center', color: '#eef0f4' }}
        >
          <Image src="/brand/mark-dark.png" alt="" h={56} w="auto" mx="auto" mb="lg" />
          <Title order={2} c="#ffffff" mb="sm" fz={{ base: rem(28), sm: rem(36) }}>
            <Intl
              en={<>Let's talk about <Text span c="#fb7a2c" inherit>your product.</Text></>}
              pt={<>Vamos conversar sobre <Text span c="#fb7a2c" inherit>o seu produto.</Text></>}
            />
          </Title>
          <Text c="#a6aab5" size="lg" mb="xl" maw={560} mx="auto">
            <Intl
              en="Tell me where your product stands and what you need from a CTO. The first conversation is free and carries no obligation."
              pt="Conte em que pé está o seu produto e o que você espera de um CTO. A primeira conversa é gratuita e sem compromisso."
            />
          </Text>
          <Stack align="center" gap="sm">
            <Button size="lg" radius="md" leftSection={<FaEnvelope size={16} />} component="a" href={CONTACT}>
              <Intl en="Let's talk" pt="Vamos conversar" />
            </Button>
            <Anchor href={CONTACT} c="#a6aab5" size="sm">icaro@asasvirtuais.dev</Anchor>
          </Stack>
        </Box>
      </Container>

      {/* Footer */}
      <Box style={{ borderTop: '1px solid var(--site-border)' }}>
        <Container size="lg" py="xl">
          <Group justify="space-between" gap="md">
            <Group gap="md">
              <Logo h={26} />
              <Text size="sm" c="dimmed">© 2026</Text>
            </Group>
            <Group gap="lg">
              <Anchor href={CONTACT} c="dimmed" size="sm">icaro@asasvirtuais.dev</Anchor>
              <Anchor href="https://linkedin.com/in/asasvirtuais" target="_blank" c="dimmed" size="sm">LinkedIn</Anchor>
              <Anchor href="https://github.com/asasvirtuais" target="_blank" c="dimmed" size="sm">GitHub</Anchor>
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  )
}

function Header() {
  return (
    <Box
      component="header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--site-header-bg)',
        backdropFilter: 'saturate(180%) blur(12px)',
        borderBottom: '1px solid var(--site-border)',
      }}
    >
      <Container size="lg" h={68}>
        <Group justify="space-between" h="100%" wrap="nowrap">
          <Anchor href="/" aria-label="Asas Virtuais" style={{ display: 'flex' }}>
            <Logo h={32} />
          </Anchor>
          <Group gap="xl" visibleFrom="md">
            <NavLink href="#o-que-voce-recebe"><Intl en="What you get" pt="O que você recebe" /></NavLink>
            <NavLink href="#como-funciona"><Intl en="How it works" pt="Como funciona" /></NavLink>
            <NavLink href="#prova"><Intl en="Proof" pt="Prova" /></NavLink>
            <NavLink href="#sobre"><Intl en="About" pt="Sobre" /></NavLink>
            <NavLink href={RESCUE}><Intl en="Business in trouble?" pt="Negócio em apuros?" /></NavLink>
          </Group>
          <Group gap="xs" wrap="nowrap">
            <LanguageToggle />
            <Intl
              en={<ColorSchemeToggle />}
              pt={<ColorSchemeToggle lightLabel="Modo claro" darkLabel="Modo escuro" />}
            />
            <Button component="a" href={CONTACT} radius="md" size="sm" visibleFrom="sm">
              <Intl en="Contact us" pt="Fale conosco" />
            </Button>
          </Group>
        </Group>
      </Container>
    </Box>
  )
}

function NavLink({ href, children }: { href: string, children: React.ReactNode }) {
  return <Anchor href={href} size="sm" fw={500} c="var(--site-text-body)" underline="never">{children}</Anchor>
}

function Section({ id, band, children }: { id?: string, band?: boolean, children: React.ReactNode }) {
  return (
    <Box
      component="section"
      id={id}
      py={{ base: 64, md: 96 }}
      style={{ background: band ? 'var(--site-band)' : undefined, scrollMarginTop: rem(68) }}
    >
      <Container size="lg">{children}</Container>
    </Box>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Text size="sm" fw={600} c="var(--site-accent)" tt="uppercase" mb="sm" style={{ letterSpacing: '0.08em' }}>
      {children}
    </Text>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: React.ReactNode, title: React.ReactNode, description?: React.ReactNode }) {
  return (
    <Box mb={{ base: 32, md: 48 }} maw={720}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title order={2} fz={{ base: rem(26), md: rem(34) }} lh={1.2} style={{ letterSpacing: '-0.01em' }}>{title}</Title>
      {description && <Text size="lg" c="var(--site-text-body)" mt="sm">{description}</Text>}
    </Box>
  )
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <Group gap={8} wrap="nowrap" align="flex-start">
      <FaCheck size={12} color="var(--site-blue)" style={{ flexShrink: 0, marginTop: 5 }} />
      <Text size="sm" c="var(--site-text-body)">{children}</Text>
    </Group>
  )
}

function Stat({ value, label }: { value: React.ReactNode, label: React.ReactNode }) {
  return (
    <Box>
      <Text ff="heading" fw={700} fz={{ base: rem(22), md: rem(26) }} c="var(--site-text-strong)" lh={1.2}>{value}</Text>
      <Text size="sm" c="dimmed">{label}</Text>
    </Box>
  )
}

function Feature({ icon, title, text }: { icon: React.ReactNode, title: React.ReactNode, text: React.ReactNode }) {
  return (
    <Box>
      <ThemeIcon size={44} radius="md" mb="md" style={{ background: 'var(--site-accent-soft)', color: 'var(--site-accent)' }}>{icon}</ThemeIcon>
      <Text fw={700} size="lg" mb={6}>{title}</Text>
      <Text size="sm" c="var(--site-text-body)" lh={1.7}>{text}</Text>
    </Box>
  )
}

function Step({ n, title, text }: { n: string, title: React.ReactNode, text: React.ReactNode }) {
  return (
    <Box>
      <Box
        w={40}
        h={40}
        mb="md"
        style={{ borderRadius: '50%', border: '2px solid var(--site-accent)', color: 'var(--site-accent)', display: 'grid', placeItems: 'center' }}
      >
        <Text ff="heading" fw={700}>{n}</Text>
      </Box>
      <Text fw={700} size="lg" mb={6}>{title}</Text>
      <Text size="sm" c="var(--site-text-body)" lh={1.7}>{text}</Text>
    </Box>
  )
}
