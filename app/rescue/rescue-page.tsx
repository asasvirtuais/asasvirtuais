'use client'

import {
  Container, Title, Text, Group, Button, Stack, SimpleGrid, Box, ThemeIcon, Anchor, Image, Accordion, rem,
} from '@mantine/core'
import { FaArrowRight, FaEnvelope, FaCheck, FaExclamationTriangle } from 'react-icons/fa'
import { GlassCard } from '@/components/ui/glass-card'
import { ColorSchemeToggle } from '@/components/ui/color-scheme-toggle'
import { Logo } from '@/components/ui/logo'
import { COPY, EMAIL, type Lang } from './copy'

export function RescuePage({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const contact = t.price.href

  return (
    <Box lang={t.htmlLang} style={{ backgroundColor: 'var(--site-bg)', minHeight: '100vh', color: 'var(--site-text)', overflowX: 'hidden' }}>
      {/* Header */}
      <Box component="header" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--site-header-bg)', backdropFilter: 'saturate(180%) blur(12px)', borderBottom: '1px solid var(--site-border)' }}>
        <Container size="lg" h={68}>
          <Group justify="space-between" h="100%" wrap="nowrap">
            <Anchor href="/" aria-label="Asas Virtuais" style={{ display: 'flex' }}><Logo h={32} /></Anchor>
            <Group gap="xl" visibleFrom="md">
              <NavLink href="#como-funciona">{t.nav.how}</NavLink>
              <NavLink href="#compromisso">{t.nav.commitment}</NavLink>
              <NavLink href="#valor">{t.nav.price}</NavLink>
              <NavLink href="#duvidas">{t.nav.faq}</NavLink>
            </Group>
            <Group gap="xs" wrap="nowrap">
              <Anchor href={t.other.href} size="sm" c="var(--site-text-body)">{t.other.label}</Anchor>
              <ColorSchemeToggle {...(lang === 'pt' ? { lightLabel: 'Modo claro', darkLabel: 'Modo escuro' } : {})} />
              <Button component="a" href={contact} radius="md" size="sm" visibleFrom="sm">{t.cta}</Button>
            </Group>
          </Group>
        </Container>
      </Box>

      {/* Hero */}
      <Container size="lg" pt={{ base: 56, md: 104 }} pb={{ base: 64, md: 104 }}>
        <Box maw={760}>
          <Eyebrow>{t.hero.eyebrow}</Eyebrow>
          <Title order={1} fz={{ base: rem(34), sm: rem(44), md: rem(52) }} lh={1.1} fw={800} mb="lg" style={{ letterSpacing: '-0.02em' }}>
            {t.hero.titleA}<Text span c="var(--site-accent)" inherit>{t.hero.titleB}</Text>
          </Title>
          <Text size="lg" c="var(--site-text-body)" lh={1.65} mb="xl">{t.hero.text}</Text>
          <Group gap="sm" mb="xl">
            <Button size="lg" radius="md" rightSection={<FaArrowRight size={14} />} component="a" href={contact}>{t.cta}</Button>
            <Button size="lg" radius="md" variant="default" component="a" href="#como-funciona">{t.hero.secondary}</Button>
          </Group>
          <Group gap="lg">
            {t.hero.checks.map(c => <Check key={c}>{c}</Check>)}
          </Group>
        </Box>
      </Container>

      {/* Problem */}
      <Section band>
        <Heading eyebrow={t.problem.eyebrow} title={t.problem.title} />
        <Stack gap="md" maw={760}>
          {t.problem.items.map(item => (
            <Group key={item} gap="md" wrap="nowrap" align="flex-start">
              <ThemeIcon size={28} radius="xl" style={{ background: 'var(--site-accent-soft)', color: 'var(--site-accent)', flexShrink: 0 }}>
                <FaExclamationTriangle size={12} />
              </ThemeIcon>
              <Text c="var(--site-text-body)" lh={1.6}>{item}</Text>
            </Group>
          ))}
        </Stack>
      </Section>

      {/* How it works */}
      <Section id="como-funciona">
        <Heading eyebrow={t.how.eyebrow} title={t.how.title} description={t.how.text} />
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="xl" mb="xl">
          {t.how.steps.map((s, i) => <Step key={s.title} n={String(i + 1)} title={s.title} text={s.text} />)}
        </SimpleGrid>
        <Text c="dimmed" size="sm">{t.how.note}</Text>
      </Section>

      {/* Outcomes */}
      <Section band>
        <Heading eyebrow={t.outcomes.eyebrow} title={t.outcomes.title} />
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
          {t.outcomes.items.map(o => (
            <Box key={o.title}>
              <Text fw={700} size="lg" mb={6}>{o.title}</Text>
              <Text size="sm" c="var(--site-text-body)" lh={1.7}>{o.text}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Section>

      {/* Commitment: deliberately below the process */}
      <Section id="compromisso">
        <Heading eyebrow={t.commitment.eyebrow} title={t.commitment.title} description={t.commitment.text} />
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" maw={860}>
          {t.commitment.points.map(p => (
            <GlassCard key={p.title} style={{ borderLeft: '3px solid var(--site-blue)' }}>
              <Text fw={700} size="lg" mb={6}>{p.title}</Text>
              <Text size="sm" c="var(--site-text-body)" lh={1.7}>{p.text}</Text>
            </GlassCard>
          ))}
        </SimpleGrid>
      </Section>

      {/* Price */}
      <Section id="valor" band>
        <GlassCard padding="xl" maw={760} mx="auto" style={{ textAlign: 'center' }}>
          <Eyebrow>{t.price.eyebrow}</Eyebrow>
          <Title order={2} fz={{ base: rem(26), md: rem(32) }} mb="md">{t.price.title}</Title>
          {t.price.amount && (
            <Box mb="md">
              <Text ff="heading" fw={800} fz={{ base: rem(44), md: rem(56) }} lh={1.1} c="var(--site-text-strong)">{t.price.amount}</Text>
              <Text c="var(--site-text-body)" size="lg">{t.price.amountNote}</Text>
            </Box>
          )}
          <Text c="var(--site-text-body)" lh={1.7} mb="lg">{t.price.text}</Text>
          <Stack gap="xs" align="center" mb="xl">
            {t.price.items.map(i => <Check key={i}>{i}</Check>)}
          </Stack>
          <Button size="lg" radius="md" rightSection={<FaArrowRight size={14} />} component="a" href={t.price.href}>{t.price.button}</Button>
        </GlassCard>
      </Section>

      {/* FAQ */}
      <Section id="duvidas">
        <Heading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Accordion variant="separated" radius="md" maw={760}>
          {t.faq.items.map(f => (
            <Accordion.Item key={f.q} value={f.q}>
              <Accordion.Control>{f.q}</Accordion.Control>
              <Accordion.Panel><Text c="var(--site-text-body)" lh={1.7}>{f.a}</Text></Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Section>

      {/* Contact */}
      <Container size="lg" pb={{ base: 64, md: 96 }}>
        <Box
          px={{ base: 'xl', md: rem(64) }}
          py={{ base: rem(48), md: rem(72) }}
          style={{ background: 'var(--site-cta-bg)', border: '1px solid var(--site-border)', borderRadius: 'var(--mantine-radius-xl)', textAlign: 'center', color: '#eef0f4' }}
        >
          <Image src="/brand/mark-dark.png" alt="" h={56} w="auto" mx="auto" mb="lg" />
          <Title order={2} c="#ffffff" mb="sm" fz={{ base: rem(28), sm: rem(36) }}>
            {t.contact.titleA}<Text span c="#fb7a2c" inherit>{t.contact.titleB}</Text>
          </Title>
          <Text c="#a6aab5" size="lg" mb="xl" maw={560} mx="auto">{t.contact.text}</Text>
          <Stack align="center" gap="sm">
            <Button size="lg" radius="md" leftSection={<FaEnvelope size={16} />} component="a" href={contact}>{t.cta}</Button>
            <Anchor href={`mailto:${EMAIL}`} c="#a6aab5" size="sm">{EMAIL}</Anchor>
          </Stack>
        </Box>
      </Container>

      <Box style={{ borderTop: '1px solid var(--site-border)' }}>
        <Container size="lg" py="xl">
          <Group justify="space-between" gap="md">
            <Group gap="md"><Logo h={26} /><Text size="sm" c="dimmed">© 2026 · {t.footer}</Text></Group>
            <Anchor href={`mailto:${EMAIL}`} c="dimmed" size="sm">{EMAIL}</Anchor>
          </Group>
        </Container>
      </Box>
    </Box>
  )
}

function NavLink({ href, children }: { href: string, children: React.ReactNode }) {
  return <Anchor href={href} size="sm" fw={500} c="var(--site-text-body)" underline="never">{children}</Anchor>
}

function Section({ id, band, children }: { id?: string, band?: boolean, children: React.ReactNode }) {
  return (
    <Box component="section" id={id} py={{ base: 64, md: 96 }} style={{ background: band ? 'var(--site-band)' : undefined, scrollMarginTop: rem(68) }}>
      <Container size="lg">{children}</Container>
    </Box>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <Text size="sm" fw={600} c="var(--site-accent)" tt="uppercase" mb="sm" style={{ letterSpacing: '0.08em' }}>{children}</Text>
}

function Heading({ eyebrow, title, description }: { eyebrow: string, title: string, description?: string }) {
  return (
    <Box mb={{ base: 32, md: 48 }} maw={720}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title order={2} fz={{ base: rem(26), md: rem(34) }} lh={1.2} style={{ letterSpacing: '-0.01em' }}>{title}</Title>
      {description && <Text size="lg" c="var(--site-text-body)" mt="sm" lh={1.6}>{description}</Text>}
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

function Step({ n, title, text }: { n: string, title: string, text: string }) {
  return (
    <Box>
      <Box w={40} h={40} mb="md" style={{ borderRadius: '50%', border: '2px solid var(--site-accent)', color: 'var(--site-accent)', display: 'grid', placeItems: 'center' }}>
        <Text ff="heading" fw={700}>{n}</Text>
      </Box>
      <Text fw={700} size="lg" mb={6}>{title}</Text>
      <Text size="sm" c="var(--site-text-body)" lh={1.7}>{text}</Text>
    </Box>
  )
}
