import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { isValidElement, type ReactNode } from 'react'

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ''
}

// GitHub-style heading ids, so links like ./crud.md#queries work on GitHub and here.
const slugify = (children: ReactNode) =>
  textOf(children).toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')

export function Markdown({ children }: { children: string }) {
  return (
    <div className="sx-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 id={slugify(children)}>{children}</h2>,
          h3: ({ children }) => <h3 id={slugify(children)}>{children}</h3>,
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
