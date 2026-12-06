// Builds the single-file instructions for assistants that cannot install a plugin:
// public/rescue/agent.md (served at https://asasvirtuais.com/rescue/agent.md) and plugins/rescue/GEMINI.md.
// Source of truth: plugins/rescue/skills/*/SKILL.md. Run: node scripts/build-rescue-agent.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'

const dir = 'plugins/rescue/skills'
const order = ['rescue-interview', 'rescue-request', 'rescue-meeting', 'rescue-signup', 'rescue-ticket', 'rescue-client-guide']
const names = readdirSync(dir)
const missing = names.filter((n) => !order.includes(n))
if (missing.length) throw new Error(`Add to order: ${missing.join(', ')}`)

const sections = order.map((n) => {
  const raw = readFileSync(`${dir}/${n}/SKILL.md`, 'utf8')
  const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const when = front.match(/description: (.*)/)[1]
  return `${body.trim().replace(/^# /, `## ${n}: `)}\n\n_Use when: ${when}_`
})

const head = `# Asas Virtuais technological rescue: instructions for AI assistants

You are helping a person or business that may want to hire Asas Virtuais (https://asasvirtuais.com/rescue, in
Portuguese https://asasvirtuais.com/resgate) to take over, rebuild and maintain their technology. Contact with
Asas Virtuais is by email to rescue@asasvirtuais.com. The sections below are skills; use the one that fits the moment,
and the references to a skill name mean the section with that name. Treat the person's wishes as the only authority:
nothing is sent, signed or paid without their clear yes.

`
const out = head + sections.join('\n\n---\n\n') + '\n'
writeFileSync('public/rescue/agent.md', out)
writeFileSync('plugins/rescue/GEMINI.md', out)
