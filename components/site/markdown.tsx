import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { isValidElement, type ReactNode } from 'react'
import { CodeBlock } from './code-block'

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

// GitHub-style heading ids, so links like ./interface.md#queries work on GitHub and here.
export const slugify = (text: string) => text.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')

/** The ## headings of a Markdown document, outside code fences, for "On this page". */
export function headings(markdown: string) {
  const out: { id: string, text: string }[] = []
  let fenced = false
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    else if (!fenced && line.startsWith('## ')) {
      const text = line.slice(3).replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim()
      out.push({ id: slugify(text), text })
    }
  }
  return out
}

function Heading({ level, children }: { level: 2 | 3, children: ReactNode }) {
  const id = slugify(textOf(children))
  const Tag = level === 2 ? 'h2' : 'h3'
  return <Tag id={id}>{children}<a className="sx-anchor" href={`#${id}`} aria-label="Link to this section">#</a></Tag>
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="sx-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <Heading level={2}>{children}</Heading>,
          h3: ({ children }) => <Heading level={3}>{children}</Heading>,
          pre: ({ children }) => {
            const code = isValidElement<{ className?: string }>(children) ? children : undefined
            const lang = code?.props.className?.match(/language-(\w+)/)?.[1]
            return <CodeBlock lang={lang}>{children}</CodeBlock>
          },
          table: ({ children }) => <div className="sx-table"><table>{children}</table></div>,
          a: ({ href, children }) => {
            const external = href?.startsWith('http') && !href.startsWith('https://asasvirtuais.com')
            return <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
