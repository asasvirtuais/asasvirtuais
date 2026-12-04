'use client'

// A live asasvirtuais app: the real framework, an in-memory database, and a table middleware you can test.
import { useMemo, useRef, useState } from 'react'
import { z } from 'zod'
import { InterfaceProvider } from 'asasvirtuais/context'
import { TableProvider, SingleProvider, useSingle } from 'asasvirtuais/registry'
import { useTable } from 'asasvirtuais/context'
import { CreateForm, UpdateForm } from 'asasvirtuais/forms'
import { ActionProvider } from 'asasvirtuais/action'
import { asasvirtuaisInterface } from 'asasvirtuais/interface'

const readable = z.object({ id: z.string(), title: z.string(), done: z.boolean(), author: z.string() })
const writable = readable.pick({ title: true, done: true })
const schema = { readable, writable }
type Todo = z.infer<typeof readable>
type Role = 'owner' | 'guest'

const seed: Todo[] = [
  { id: '1', title: 'Model the jobs table', done: true, author: 'owner' },
  { id: '2', title: 'Quote form for the office', done: false, author: 'owner' },
  { id: '3', title: 'Crew schedule view', done: false, author: 'owner' },
]

type Log = { id: number, text: string, ok: boolean }

const wait = () => new Promise(r => setTimeout(r, 220 + Math.random() * 180))

export function LiveDemo() {
  const [role, setRole] = useState<Role>('owner')
  const roleRef = useRef<Role>('owner')
  roleRef.current = role
  const [log, setLog] = useState<Log[]>([])
  const counter = useRef(0)
  const rows = useRef(new Map(seed.map(t => [t.id, t])))

  // app/actions.ts → packages/todos/middleware.ts → app/db.ts, in the browser.
  const actions = useMemo(() => {
    const write = (text: string, ok: boolean) => setLog(l => [{ id: ++counter.current, text, ok }, ...l].slice(0, 7))
    const db = {
      async find({ id }: { id: string }) { await wait(); const row = rows.current.get(id); if (!row) throw new Error('Not found'); return row },
      async list() { await wait(); return [...rows.current.values()] },
      async create({ data }: { data: Omit<Todo, 'id' | 'author'> }) {
        await wait(); const row = { ...data, id: String(Date.now()), author: roleRef.current }; rows.current.set(row.id, row); return row
      },
      async update({ id, data }: { id: string, data: Partial<Todo> }) {
        await wait(); const row = { ...rows.current.get(id)!, ...data }; rows.current.set(id, row); return row
      },
      async remove({ id }: { id: string }) { await wait(); const row = rows.current.get(id)!; rows.current.delete(id); return row },
    }
    const guard = (op: string, id?: string) => {
      const row = id ? rows.current.get(id) : undefined
      const who = roleRef.current
      if (row && row.author !== who) {
        write(`${op} todos/${id} · middleware: ${who} ✗ Forbidden`, false)
        throw new Error(`Forbidden: only the ${row.author} can ${op} this todo.`)
      }
      write(`${op} todos${id ? `/${id}` : ''} · middleware: ${who} ✓`, true)
    }
    return asasvirtuaisInterface(schema, {
      find: async props => db.find(props),
      list: async props => db.list(),
      create: async props => { guard('create'); return db.create(props as any) },
      update: async props => { guard('update', props.id); return db.update(props as any) },
      remove: async props => { guard('remove', props.id); return db.remove(props) },
    })
  }, [])

  return (
    <div className="fw-demo">
      <div className="fw-demo-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="url">todos.app — running asasvirtuais</span>
        <div className="fw-role" role="group" aria-label="Signed in as">
          <span>Signed in as</span>
          {(['owner', 'guest'] as Role[]).map(r => (
            <button key={r} aria-pressed={role === r} onClick={() => setRole(r)}>{r}</button>
          ))}
        </div>
      </div>
      <InterfaceProvider {...actions}>
        <TableProvider table='todos' schema={schema} asAbove={Object.fromEntries(seed.map(t => [t.id, t]))}>
          <div className="fw-demo-body">
            <div className="fw-demo-app">
              <CreateTodo />
              <Todos />
            </div>
            <div className="fw-demo-side">
              <Stats />
              <div className="fw-log">
                <div className="fw-log-title">CRUD → middleware</div>
                {log.length === 0 && <div className="fw-log-empty">Add, check or delete a todo. Then switch to guest and try again.</div>}
                {log.map(l => <div key={l.id} className={l.ok ? 'ok' : 'no'}>{l.text}</div>)}
              </div>
            </div>
          </div>
        </TableProvider>
      </InterfaceProvider>
    </div>
  )
}

function CreateTodo() {
  return (
    <CreateForm table='todos' schema={schema} defaults={{ title: '', done: false }}>
      {todo => (
        <form className="fw-create" onSubmit={e => { e.preventDefault(); if (todo.fields.title.trim()) todo.callback(todo.fields).then(() => todo.setField('title', '')).catch(() => {}) }}>
          <input placeholder='New todo…' value={todo.fields.title} onChange={e => todo.setField('title', e.target.value)} aria-label='New todo' />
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
  return (
    <div className="fw-stats">
      <div><b>{array.length - done}</b><span>open</span></div>
      <div><b>{done}</b><span>done</span></div>
      <div><b>{array.length ? Math.round((done / array.length) * 100) : 0}%</b><span>progress</span></div>
    </div>
  )
}
