'use client'

// A live asasvirtuais app: the real framework, an in-memory database, and a table middleware you can test.
// The source beside it lights up the lines that just ran.
import { useMemo, useRef, useState } from 'react'
import { z } from 'zod'
import { InterfaceProvider } from 'asasvirtuais/context'
import { TableProvider, SingleProvider, useSingle } from 'asasvirtuais/registry'
import { useTable } from 'asasvirtuais/context'
import { CreateForm, UpdateForm } from 'asasvirtuais/forms'
import { ActionProvider } from 'asasvirtuais/action'
import { asasvirtuaisInterface } from 'asasvirtuais/interface'
import { demoLines, type Tag } from './code'

const readable = z.object({ id: z.string(), title: z.string(), done: z.boolean(), author: z.string() })
const writable = readable.pick({ title: true, done: true })
const schema = { readable, writable }
type Todo = z.infer<typeof readable>
type Role = 'owner' | 'guest'
type Op = 'create' | 'update' | 'remove'
type Ran = { op: Op, ok: boolean, n: number, text: string }

const seed: Todo[] = [
  { id: '1', title: 'Model the jobs table', done: true, author: 'owner' },
  { id: '2', title: 'Quote form for the office', done: false, author: 'owner' },
  { id: '3', title: 'Crew schedule view', done: false, author: 'owner' },
]
// One object for the life of the page: TableProvider merges asAbove into its index whenever it changes, so a new
// object on every render would put the seed rows back over every update and delete.
const seedIndex = Object.fromEntries(seed.map(t => [t.id, t]))

const wait = () => new Promise(r => setTimeout(r, 200 + Math.random() * 160))

function lit(ran: Ran | undefined): (tags: Tag[]) => '' | 'on' | 'deny' {
  if (!ran) return () => ''
  const on = new Set<Tag>([ran.op, `${ran.op}-mw` as Tag])
  if (ran.op !== 'create') on.add('guard')
  if (ran.ok) on.add('stats')
  return tags => (!ran.ok && tags.includes('deny')) ? 'deny' : tags.some(t => on.has(t)) ? 'on' : ''
}

export function LiveDemo() {
  const [role, setRole] = useState<Role>('owner')
  const roleRef = useRef<Role>('owner')
  roleRef.current = role
  const [ran, setRan] = useState<Ran>()
  const counter = useRef(0)
  const rows = useRef(new Map(seed.map(t => [t.id, t])))

  // app/actions.ts → packages/todos/middleware.ts → app/db.ts, in the browser.
  const actions = useMemo(() => {
    const report = (op: Op, ok: boolean, text: string) => setRan({ op, ok, text, n: ++counter.current })
    const db = {
      async find({ id }: { id: string }) { await wait(); const row = rows.current.get(id); if (!row) throw new Error('Not found'); return row },
      async list() { await wait(); return [...rows.current.values()] },
      async create({ data }: { data: Omit<Todo, 'id' | 'author'> }) {
        await wait(); const row = { ...data, id: String(Date.now()), author: roleRef.current }; rows.current.set(row.id, row); return row
      },
      async update({ id, data }: { id: string, data: Partial<Todo> }) {
        await wait(); const row = rows.current.get(id); if (!row) throw new Error('Not found')
        const next = { ...row, ...data }; rows.current.set(id, next); return next
      },
      async remove({ id }: { id: string }) {
        await wait(); const row = rows.current.get(id); if (!row) throw new Error('Not found'); rows.current.delete(id); return row
      },
    }
    const guard = (op: Op, id?: string) => {
      const row = id ? rows.current.get(id) : undefined
      const who = roleRef.current
      if (id && !row) {
        report(op, false, `${op} todos/${id} as ${who}: not found`)
        throw new Error('Not found: this todo was deleted.')
      }
      if (row && row.author !== who) {
        report(op, false, `${op} todos/${id} as ${who}: refused by the middleware`)
        throw new Error(`Forbidden: only the ${row.author} can ${op} this todo.`)
      }
      report(op, true, `${op} todos${id ? `/${id}` : ''} as ${who}: allowed, every view updated`)
    }
    return asasvirtuaisInterface(schema, {
      find: async props => db.find(props),
      list: async () => db.list(),
      create: async props => { guard('create'); return db.create(props as any) },
      update: async props => { guard('update', props.id); return db.update(props as any) },
      remove: async props => { guard('remove', props.id); return db.remove(props) },
    })
  }, [])

  const state = lit(ran)

  return (
    <div className="fw-live">
      <pre className="fw-source" aria-label="Source of this demo"><code>
        {demoLines.map(([tags, line], i) => (
          <span key={i} className={`ln ${state(tags)}`}>{line || ' '}{'\n'}</span>
        ))}
      </code></pre>

      <div className="fw-window">
        <div className="fw-window-bar">
          <span className="fw-url">todos.app</span>
          <div className="fw-role" role="group" aria-label="Signed in as">
            <span>Signed in as</span>
            {(['owner', 'guest'] as Role[]).map(r => (
              <button key={r} aria-pressed={role === r} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
        </div>
        <InterfaceProvider {...actions}>
          <TableProvider table='todos' schema={schema} asAbove={seedIndex}>
            <div className="fw-app" key={role}>
              <Stats />
              <CreateTodo />
              <Todos />
            </div>
          </TableProvider>
        </InterfaceProvider>
        <p className={`fw-status ${ran ? (ran.ok ? 'ok' : 'no') : ''}`} aria-live="polite" key={ran?.n}>
          {ran ? ran.text : 'Check a todo, add one, or delete one. Then sign in as guest and try the owner’s todos.'}
        </p>
      </div>
    </div>
  )
}

function CreateTodo() {
  return (
    <CreateForm table='todos' schema={schema} defaults={{ title: '', done: false }}>
      {todo => (
        <form className="fw-create" onSubmit={e => { e.preventDefault(); if (todo.fields.title.trim()) todo.callback(todo.fields).then(() => todo.setField('title', '')).catch(() => {}) }}>
          <input id="fw-new-todo" placeholder='New todo' value={todo.fields.title} onChange={e => todo.setField('title', e.target.value)} aria-label='New todo' />
          <button disabled={todo.loading}>{todo.loading ? 'Adding…' : 'Add'}</button>
        </form>
      )}
    </CreateForm>
  )
}

function Todos() {
  const { array } = useTable('todos', schema)
  return (
    <ul className="fw-todos">
      {array.map(t => (
        <SingleProvider key={t.id} id={t.id} table='todos' schema={schema}>
          {({ single }) => single ? <TodoItem /> : null}
        </SingleProvider>
      ))}
      {array.length === 0 && <li className="fw-empty">No todos. Add one above.</li>}
    </ul>
  )
}

function TodoItem() {
  const { single: todo } = useSingle(schema, 'todos')
  const { remove } = useTable('todos', schema)
  return (
    <UpdateForm table='todos' schema={schema} id={todo.id}>
      {toggle => (
        <ActionProvider action={remove.trigger} params={{ id: todo.id }}>
          {del => (
            <li className={todo.done ? 'done' : ''}>
              <label>
                <input type='checkbox' checked={todo.done} disabled={toggle.loading}
                  onChange={() => toggle.callback({ done: !todo.done }).catch(() => {})} />
                <span>{todo.title}</span>
              </label>
              <em>{todo.author}</em>
              <button className="del" onClick={() => del.callback({ id: todo.id }).catch(() => {})} disabled={del.loading} aria-label={`Delete ${todo.title}`}>×</button>
              {(toggle.error || del.error) && !toggle.loading && !del.loading && (
                <small className="err">{(toggle.error ?? del.error)!.message}</small>
              )}
            </li>
          )}
        </ActionProvider>
      )}
    </UpdateForm>
  )
}

// A second view of the same table. No props, no state, no refetch: it follows the index.
function Stats() {
  const { array } = useTable('todos', schema)
  const done = array.filter(t => t.done).length
  const pct = array.length ? Math.round((done / array.length) * 100) : 0
  return (
    <div className="fw-stats">
      <div className="fw-stats-row">
        <span><b>{array.length - done}</b> open</span>
        <span><b>{done}</b> done</span>
        <span className="pct"><b>{pct}%</b></span>
      </div>
      <div className="fw-meter" aria-hidden><i style={{ width: `${pct}%` }} /></div>
    </div>
  )
}
