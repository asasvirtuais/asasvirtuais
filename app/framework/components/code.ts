// Code samples shown on /framework.

export const demoCode = `// packages/todos/middleware.ts: authorization, once
export const todos = asasvirtuaisInterface(schema, {
  update: async (props) => {
    const todo = await db.find(props)
    if (todo.author !== user.id) throw new Error('Forbidden')
    return db.update(props)
  },
  // find, list, create, remove the same way
})

// packages/todos/forms.tsx: one click, one column
function ToggleTodo() {
  const { single: todo } = useTodo()
  return (
    <UpdateForm table='todos' schema={schema} id={todo.id}>
      {toggle => (
        <input type='checkbox' checked={todo.done}
          disabled={toggle.loading}
          onChange={() => toggle.callback({ done: !todo.done })} />
      )}
    </UpdateForm>
  )
}

// Any other view of the table just follows it
function Stats() {
  const { array } = useTodos()
  return <b>{array.filter(t => t.done).length} done</b>
}`

export const before = `// actions.ts
'use server'
export async function setTodoDone(id: string, done: boolean) {
  const user = await currentUser()
  const todo = await db.todos.find(id)
  if (todo.author !== user.id) throw new Error('Forbidden')
  await db.todos.update(id, { done })
  revalidatePath('/todos')
}

// todo-item.tsx
const [done, setDone] = useState(todo.done)
const [pending, startTransition] = useTransition()

<input type='checkbox' checked={done} disabled={pending}
  onChange={() => {
    setDone(!done)
    startTransition(() => setTodoDone(todo.id, !done))
  }} />

// ...and again for every field of every table,
// each copy with its own permission check.`

export const after = `<UpdateForm table='todos' schema={schema} id={todo.id}>
  {form => (
    <input type='checkbox' checked={todo.done}
      disabled={form.loading}
      onChange={() => form.callback({ done: !todo.done })} />
  )}
</UpdateForm>

// The permission check lives once, in the todos middleware.
// When the update resolves, every view of that todo updates.`

export const mcpConfig = `{
  "mcpServers": {
    "asasvirtuais-docs": { "type": "http", "url": "https://asasvirtuais.com/mcp" },
    "fast-track-bta": { "type": "http", "url": "https://fasttrackbta.us/mcp" }
  }
}`
