// Copies the framework docs (the source of truth) into content/docs, where /docs, llms.txt and the MCP server read them.
// Uses ../asasvirtuais-framework when it's checked out next to this repo, and GitHub otherwise.
//   pnpm sync-docs
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const out = path.join(process.cwd(), 'content/docs')
const local = path.join(process.cwd(), '../asasvirtuais-framework')
const repo = 'asasvirtuais/asasvirtuais-framework'
const extra = ['AGENTS.example.md', 'LICENSE']

async function fromLocal() {
  const names = (await readdir(path.join(local, 'docs'))).filter(n => n.endsWith('.md') && n !== 'README.md')
  const files = await Promise.all(names.map(async n => [n, await readFile(path.join(local, 'docs', n), 'utf8')]))
  for (const n of extra) files.push([n, await readFile(path.join(local, n), 'utf8')])
  return files
}

async function fromGitHub() {
  const list = await fetch(`https://api.github.com/repos/${repo}/contents/docs`).then(r => r.json())
  const names = list.map(f => f.name).filter(n => n.endsWith('.md') && n !== 'README.md')
  const raw = p => fetch(`https://raw.githubusercontent.com/${repo}/main/${p}`).then(r => {
    if (!r.ok) throw new Error(`${p}: ${r.status}`)
    return r.text()
  })
  return Promise.all([...names.map(n => `docs/${n}`), ...extra].map(async p => [path.basename(p), await raw(p)]))
}

const files = existsSync(path.join(local, 'docs')) ? await fromLocal() : await fromGitHub()
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })
for (const [name, text] of files) await writeFile(path.join(out, name), text)
console.log(`Synced ${files.length} files into content/docs from ${existsSync(path.join(local, 'docs')) ? local : `github.com/${repo}`}`)
