// Code samples shown on /framework.

// The live demo's source. Each line carries tags; the demo lights up the lines that just ran.
export type Tag = 'mw' | 'guard' | 'deny' | 'create-mw' | 'update-mw' | 'remove-mw' | 'create' | 'update' | 'remove' | 'stats'

export const demoLines: [Tag[], string][] = [
  [[], '// packages/todos/middleware.ts: authorization, once'],
  [['guard'], 'const guard = async ({ id }) => {'],
  [['guard'], '  const todo = await db.find({ id })'],
  [['guard', 'deny'], "  if (todo.author !== user.id) throw new Error('Forbidden')"],
  [['guard'], '}'],
  [[], 'export const todos = asasvirtuaisInterface(schema, {'],
  [[], '  find: db.find, list: db.list,'],
  [['create-mw'], '  create: (props) => db.create({ ...props, author: user.id }),'],
  [['update-mw'], '  update: async (props) => { await guard(props); return db.update(props) },'],
  [['remove-mw'], '  remove: async (props) => { await guard(props); return db.remove(props) },'],
  [[], '})'],
  [[], ''],
  [[], '// packages/todos/forms.tsx: the UI is forms on top of the table'],
  [['create'], "<CreateForm table='todos' schema={schema}>"],
  [['create'], '  {todo => <input value={todo.fields.title} onChange={…} />}'],
  [['create'], '</CreateForm>'],
  [[], ''],
  [['update'], "<UpdateForm table='todos' schema={schema} id={todo.id}>"],
  [['update'], "  {toggle => <input type='checkbox' checked={todo.done}"],
  [['update'], '    onChange={() => toggle.callback({ done: !todo.done })} />}'],
  [['update'], '</UpdateForm>'],
  [[], ''],
  [['remove'], '<ActionProvider action={remove.trigger} params={{ id: todo.id }}>'],
  [['remove'], '  {del => <button onClick={del.submit}>×</button>}'],
  [['remove'], '</ActionProvider>'],
  [[], ''],
  [[], '// Any other view of the table follows the index. No state code.'],
  [['stats'], "const { array } = useTable('todos', schema)"],
  [['stats'], 'const done = array.filter(t => t.done).length'],
]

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
  }} />`

export const after = `<UpdateForm table='todos' schema={schema} id={todo.id}>
  {form => (
    <input type='checkbox' checked={todo.done}
      disabled={form.loading}
      onChange={() => form.callback({ done: !todo.done })} />
  )}
</UpdateForm>`

export const countLines = (s: string) => s.split('\n').filter(l => l.trim() && !l.trim().startsWith('//')).length

export const mcpConfig = `{
  "mcpServers": {
    "asasvirtuais-docs": { "type": "http", "url": "https://asasvirtuais.com/mcp" },
    "fast-track-bta": { "type": "http", "url": "https://fasttrackbta.us/mcp" }
  }
}`

export const pluginInstall = `/plugin marketplace add asasvirtuais/asasvirtuais-framework
/plugin install asasvirtuais@asasvirtuais`
