'use client'

import { useId, useMemo, useState } from 'react'
import { ATOS, AREAS, EMOLUMENTOS } from './data'

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function CartorioDemo() {
  const uid = useId()
  const [contrast, setContrast] = useState(false)
  const [size, setSize] = useState(0) // -1, 0, 1, 2
  const [tab, setTab] = useState<'guia' | 'custas' | 'triagem'>('guia')
  const [atoId, setAtoId] = useState(ATOS[0].id)
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [q, setQ] = useState('')
  const [area, setArea] = useState('Todas')
  const [sort, setSort] = useState<'ato' | 'valor'>('ato')
  const [form, setForm] = useState({ nome: '', servico: ATOS[0].id, quando: '', canal: 'agendamento' })
  const [proto, setProto] = useState<string | null>(null)

  const ato = ATOS.find(a => a.id === atoId)!
  const checked = ato.docs.filter((_, i) => done[`${ato.id}-${i}`]).length

  const rows = useMemo(() => {
    const n = norm(q)
    const r = EMOLUMENTOS.filter(e => (area === 'Todas' || e.area === area) && (!n || norm(`${e.ato} ${e.faixa} ${e.area}`).includes(n) || String(e.valor).includes(n)))
    return [...r].sort((a, b) => (sort === 'valor' ? a.valor - b.valor : a.ato.localeCompare(b.ato, 'pt-BR')))
  }, [q, area, sort])

  const tabs = [
    ['guia', 'Atos e documentos'],
    ['custas', 'Emolumentos'],
    ['triagem', 'Atendimento'],
  ] as const

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length][0]
    setTab(next)
    document.getElementById(`${uid}-tab-${next}`)?.focus()
  }

  return (
    <div className={`ct-demo ${contrast ? 'hc' : ''} fs${size}`} data-demo>
      <div className="ct-a11y" role="toolbar" aria-label="Controles de acessibilidade">
        <span className="ct-a11y-title">Acessibilidade</span>
        <button type="button" onClick={() => setSize(s => Math.max(-1, s - 1))} aria-label="Diminuir o tamanho da fonte" disabled={size <= -1}>A−</button>
        <button type="button" onClick={() => setSize(0)} aria-label="Tamanho padrão da fonte">A</button>
        <button type="button" onClick={() => setSize(s => Math.min(2, s + 1))} aria-label="Aumentar o tamanho da fonte" disabled={size >= 2}>A+</button>
        <button type="button" aria-pressed={contrast} onClick={() => setContrast(c => !c)}>Alto contraste</button>
        <span className="ct-a11y-state" aria-live="polite">{contrast ? 'Alto contraste ligado' : 'Contraste padrão'} · fonte {['menor', 'padrão', 'maior', 'muito maior'][size + 1]}</span>
      </div>

      <div className="ct-demo-head">
        <p className="ct-demo-brand">2º Tabelionato e Registro Modelo</p>
        <p className="ct-demo-sub">Atendimento ao cidadão · Seg. a sex., 9h às 17h · Dados de demonstração</p>
      </div>

      <div role="tablist" aria-label="Serviços do cartório" className="ct-tabs">
        {tabs.map(([id, label], i) => (
          <button key={id} type="button" role="tab" id={`${uid}-tab-${id}`} aria-selected={tab === id} aria-controls={`${uid}-panel-${id}`} tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)} onKeyDown={e => onKey(e, i)}>{label}</button>
        ))}
      </div>

      {tab === 'guia' && (
        <div role="tabpanel" id={`${uid}-panel-guia`} aria-labelledby={`${uid}-tab-guia`} className="ct-panel ct-guia">
          <fieldset className="ct-picker">
            <legend>O que você precisa fazer?</legend>
            {ATOS.map(a => (
              <label key={a.id} className={atoId === a.id ? 'on' : ''}>
                <input type="radio" name={`${uid}-ato`} value={a.id} checked={atoId === a.id} onChange={() => setAtoId(a.id)} />
                <span>{a.nome}<small>{a.area}</small></span>
              </label>
            ))}
          </fieldset>
          <article aria-live="polite" className="ct-result">
            <h3>{ato.nome}</h3>
            <p>{ato.resumo}</p>
            <p className="ct-prazo"><b>Prazo:</b> {ato.prazo}</p>
            <h4>Documentos necessários <span className="ct-count">{checked} de {ato.docs.length} conferidos</span></h4>
            <ul className="ct-check">
              {ato.docs.map((d, i) => {
                const key = `${ato.id}-${i}`
                return <li key={key}><label><input type="checkbox" checked={!!done[key]} onChange={e => setDone(s => ({ ...s, [key]: e.target.checked }))} /><span>{d}</span></label></li>
              })}
            </ul>
            <h4>Etapas</h4>
            <ol className="ct-steps">{ato.etapas.map(e => <li key={e}>{e}</li>)}</ol>
            <button type="button" className="ct-btn" onClick={() => { setForm(f => ({ ...f, servico: ato.id })); setTab('triagem') }}>Agendar este atendimento</button>
          </article>
        </div>
      )}

      {tab === 'custas' && (
        <div role="tabpanel" id={`${uid}-panel-custas`} aria-labelledby={`${uid}-tab-custas`} className="ct-panel">
          <div className="ct-filters">
            <div><label htmlFor={`${uid}-q`}>Buscar ato ou faixa de valor</label><input id={`${uid}-q`} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Ex.: escritura, certidão, 300.000" /></div>
            <div><label htmlFor={`${uid}-area`}>Especialidade</label><select id={`${uid}-area`} value={area} onChange={e => setArea(e.target.value)}>{AREAS.map(a => <option key={a}>{a}</option>)}</select></div>
            <div><label htmlFor={`${uid}-sort`}>Ordenar por</label><select id={`${uid}-sort`} value={sort} onChange={e => setSort(e.target.value as 'ato' | 'valor')}><option value="ato">Nome do ato</option><option value="valor">Menor valor</option></select></div>
          </div>
          <p className="ct-live" role="status">{rows.length} {rows.length === 1 ? 'resultado' : 'resultados'}</p>
          <div className="ct-table" role="region" aria-label="Tabela de emolumentos" tabIndex={0}>
            <table>
              <caption>Tabela de emolumentos (valores ilustrativos da demonstração)</caption>
              <thead><tr><th scope="col">Ato</th><th scope="col">Especialidade</th><th scope="col">Faixa</th><th scope="col" className="num">Valor</th></tr></thead>
              <tbody>
                {rows.map((r, i) => <tr key={i}><th scope="row">{r.ato}</th><td>{r.area}</td><td>{r.faixa}</td><td className="num">{brl(r.valor)}</td></tr>)}
                {!rows.length && <tr><td colSpan={4}>Nenhum ato encontrado. Tente outro termo.</td></tr>}
              </tbody>
            </table>
          </div>
          <p className="ct-fine">Os valores acima são fictícios e servem apenas para demonstrar a consulta. Em um projeto real, a tabela vem da Corregedoria do seu estado, e a atualização é parte do acompanhamento.</p>
        </div>
      )}

      {tab === 'triagem' && (
        <div role="tabpanel" id={`${uid}-panel-triagem`} aria-labelledby={`${uid}-tab-triagem`} className="ct-panel">
          {proto ? (
            <div className="ct-ok" role="status">
              <h3>Solicitação registrada</h3>
              <p>Protocolo <b>{proto}</b>. {form.nome ? `${form.nome}, ` : ''}a equipe do 2º Tabelionato e Registro Modelo responde em até 1 dia útil com o horário confirmado e a lista de documentos para {ATOS.find(a => a.id === form.servico)?.nome.toLowerCase()}.</p>
              <p className="ct-fine">Demonstração: nenhuma informação foi enviada.</p>
              <button type="button" className="ct-btn" onClick={() => setProto(null)}>Nova solicitação</button>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setProto(`2TM-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000)}`) }}>
              <div className="ct-filters">
                <div><label htmlFor={`${uid}-nome`}>Seu nome</label><input id={`${uid}-nome`} required autoComplete="name" value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} /></div>
                <div><label htmlFor={`${uid}-srv`}>Serviço</label><select id={`${uid}-srv`} value={form.servico} onChange={e => setForm({ ...form, servico: e.target.value })}>{ATOS.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}</select></div>
                <div><label htmlFor={`${uid}-qd`}>Melhor dia</label><input id={`${uid}-qd`} type="date" required value={form.quando} onChange={e => setForm({ ...form, quando: e.target.value })} /></div>
              </div>
              <fieldset className="ct-radios"><legend>Como prefere ser atendido?</legend>
                {[['agendamento', 'Agendamento no balcão'], ['online', 'Atendimento online'], ['retorno', 'Retorno por telefone ou WhatsApp']].map(([v, l]) => (
                  <label key={v}><input type="radio" name={`${uid}-canal`} value={v} checked={form.canal === v} onChange={() => setForm({ ...form, canal: v })} /> {l}</label>
                ))}
              </fieldset>
              <button className="ct-btn" type="submit">Solicitar atendimento</button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
