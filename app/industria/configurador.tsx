'use client'

import { useMemo, useState } from 'react'

// Demonstração ilustrativa: fabricante e valores fictícios, só para mostrar como o comprador técnico navega.
type Aplicacao = 'chapa' | 'tubo'
type Material = 'carbono' | 'inox' | 'aluminio'
type Cabecote = 'padrao' | 'bevel' | 'rotativo'
type Modalidade = 'compra' | 'locacao'

const WHATSAPP = '5511999335766'
const EMAIL = 'icaro@asasvirtuais.dev'

const MATERIAIS: Record<Material, { nome: string; gas: string; k: number; limite: Record<number, number> }> = {
  carbono: { nome: 'Aço carbono', gas: 'Oxigênio (corte) ou nitrogênio (acabamento sem óxido)', k: 4.6, limite: { 3: 12, 6: 20, 12: 25 } },
  inox: { nome: 'Aço inoxidável', gas: 'Nitrogênio de alta pureza, até 20 bar', k: 5.5, limite: { 3: 8, 6: 16, 12: 25 } },
  aluminio: { nome: 'Alumínio', gas: 'Nitrogênio de alta pureza, até 20 bar', k: 5.0, limite: { 3: 6, 6: 12, 12: 20 } },
}

const POTENCIAS = [3, 6, 12] as const
const INSTALACAO: Record<number, { kva: number; area: string; massa: string }> = {
  3: { kva: 25, area: '4,5 × 7,5 m', massa: '4,8 t' },
  6: { kva: 40, area: '5,0 × 8,0 m', massa: '6,2 t' },
  12: { kva: 75, area: '6,0 × 10,0 m', massa: '8,9 t' },
}

const CABECOTES: Record<Cabecote, { nome: string; descricao: string; para: Aplicacao }> = {
  padrao: { nome: 'Cabeçote 2D com foco automático', descricao: 'Corte plano de chapas, troca de bocal em menos de 1 minuto.', para: 'chapa' },
  bevel: { nome: 'Cabeçote 3D com chanfro (±45°)', descricao: 'Chanfros para solda em chapas grossas, no mesmo ciclo de corte.', para: 'chapa' },
  rotativo: { nome: 'Cabeçote com mandril rotativo', descricao: 'Tubos redondos, quadrados e perfis de 20 a 220 mm.', para: 'tubo' },
}

const TENSOES = ['220 V', '380 V', '440 V'] as const
type Tensao = (typeof TENSOES)[number]

function potenciaMinima(material: Material, espessura: number): number | null {
  for (const p of POTENCIAS) if (MATERIAIS[material].limite[p] >= espessura) return p
  return null
}

function prazo(potencia: number, tensao: Tensao, modalidade: Modalidade): { texto: string; tom: 'ok' | 'wait' } {
  if (modalidade === 'locacao') {
    if (potencia === 12) return { texto: 'Locação do modelo de 12 kW sob consulta, conforme agenda de frota.', tom: 'wait' }
    return { texto: `Disponível para locação em até ${potencia === 3 ? 10 : 15} dias úteis após o contrato.`, tom: 'ok' }
  }
  const base = potencia === 3 ? 15 : potencia === 6 ? 30 : 60
  const extra = tensao === '440 V' ? 10 : 0
  if (potencia === 3 && tensao !== '440 V') return { texto: `Pronta entrega: embarque em ${base} dias úteis, com instalação.`, tom: 'ok' }
  return { texto: `Sob encomenda: ${base + extra} dias úteis até a instalação${extra ? ' (inclui adaptação de alimentação para 440 V)' : ''}.`, tom: 'wait' }
}

export function Configurador() {
  const [aplicacao, setAplicacao] = useState<Aplicacao>('chapa')
  const [material, setMaterial] = useState<Material>('carbono')
  const [espessura, setEspessura] = useState(10)
  const [tensao, setTensao] = useState<Tensao>('380 V')
  const [cabecote, setCabecote] = useState<Cabecote>('padrao')
  const [modalidade, setModalidade] = useState<Modalidade>('compra')
  const [meses, setMeses] = useState(24)
  const [empresa, setEmpresa] = useState('')
  const [contato, setContato] = useState('')
  const [cidade, setCidade] = useState('')
  const [copiado, setCopiado] = useState(false)

  const maxEsp = aplicacao === 'tubo' ? 12 : 25
  const esp = Math.min(espessura, maxEsp)
  const cabecotesValidos = (Object.keys(CABECOTES) as Cabecote[]).filter(c => CABECOTES[c].para === aplicacao)
  const cab: Cabecote = CABECOTES[cabecote].para === aplicacao ? cabecote : cabecotesValidos[0]

  const r = useMemo(() => {
    const potencia = potenciaMinima(material, esp)
    if (!potencia) return null
    const m = MATERIAIS[material]
    const v = (m.k * potencia) / esp
    const turno = Math.round(v * 60 * 8 * 0.7)
    const volts = parseInt(tensao)
    const corrente = Math.round((INSTALACAO[potencia].kva * 1000) / (Math.sqrt(3) * volts))
    const area = INSTALACAO[potencia].area
    const areaFinal = aplicacao === 'tubo' ? `${area} + 1,5 m de carga de tubos` : area
    return { potencia, v, turno, corrente, areaFinal, massa: INSTALACAO[potencia].massa, kva: INSTALACAO[potencia].kva, gas: m.gas, prazo: prazo(potencia, tensao, modalidade) }
  }, [material, esp, tensao, aplicacao, modalidade])

  const resumo = useMemo(() => {
    const linhas = [
      'Solicitação de cotação técnica: Cortadora a laser de fibra Série FL (modelo de demonstração)',
      '',
      `Aplicação: ${aplicacao === 'chapa' ? 'Corte de chapas' : 'Corte de tubos e perfis'}`,
      `Material: ${MATERIAIS[material].nome}, ${esp} mm de ${aplicacao === 'tubo' ? 'parede' : 'espessura'}`,
      `Fonte laser recomendada: ${r ? `${r.potencia} kW` : 'sob análise de engenharia'}`,
      `Alimentação: ${tensao} trifásico${r ? ` (cerca de ${r.corrente} A, ${r.kva} kVA)` : ''}`,
      `Cabeçote: ${CABECOTES[cab].nome}`,
      `Modalidade: ${modalidade === 'compra' ? 'Compra' : `Locação por ${meses} meses`}`,
      r ? `Prazo informado: ${r.prazo.texto}` : '',
      '',
      `Empresa: ${empresa || '(não informado)'}`,
      `Contato: ${contato || '(não informado)'}`,
      `Cidade/UF: ${cidade || '(não informado)'}`,
    ]
    return linhas.filter((l, i) => l !== '' || linhas[i - 1] !== '').join('\n')
  }, [aplicacao, material, esp, r, tensao, cab, modalidade, meses, empresa, contato, cidade])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(resumo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2200)
    } catch {
      /* o texto continua visível e selecionável */
    }
  }

  return (
    <div className="in-demo" role="group" aria-label="Demonstração: configurador técnico de uma cortadora a laser">
      <div className="in-demo-bar">
        <span className="in-dot" aria-hidden="true" />
        <strong>Metalix Indústria</strong>
        <span className="in-demo-tag">Exemplo ilustrativo: empresa, modelo e valores fictícios</span>
      </div>

      <div className="in-demo-body">
        <form className="in-config" onSubmit={e => e.preventDefault()}>
          <h3>Monte a sua configuração</h3>

          <fieldset>
            <legend>Aplicação</legend>
            <div className="in-seg">
              {([['chapa', 'Corte de chapas'], ['tubo', 'Tubos e perfis']] as const).map(([v, l]) => (
                <label key={v} className={aplicacao === v ? 'on' : ''}>
                  <input type="radio" name="aplicacao" checked={aplicacao === v} onChange={() => { setAplicacao(v); setCabecote(v === 'chapa' ? 'padrao' : 'rotativo') }} />
                  {l}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Material</legend>
            <div className="in-seg">
              {(Object.keys(MATERIAIS) as Material[]).map(m => (
                <label key={m} className={material === m ? 'on' : ''}>
                  <input type="radio" name="material" checked={material === m} onChange={() => setMaterial(m)} />
                  {MATERIAIS[m].nome}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="in-field">
            <label htmlFor="in-esp">{aplicacao === 'tubo' ? 'Espessura da parede' : 'Espessura da chapa'}: <strong>{esp} mm</strong></label>
            <input id="in-esp" type="range" min={1} max={maxEsp} value={esp} onChange={e => setEspessura(Number(e.target.value))} aria-valuetext={`${esp} milímetros`} />
            <div className="in-scale" aria-hidden="true"><span>1 mm</span><span>{maxEsp} mm</span></div>
          </div>

          <fieldset>
            <legend>Alimentação elétrica (trifásica)</legend>
            <div className="in-seg">
              {TENSOES.map(t => (
                <label key={t} className={tensao === t ? 'on' : ''}>
                  <input type="radio" name="tensao" checked={tensao === t} onChange={() => setTensao(t)} />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Cabeçote compatível</legend>
            <div className="in-stack">
              {cabecotesValidos.map(c => (
                <label key={c} className={cab === c ? 'on' : ''}>
                  <input type="radio" name="cabecote" checked={cab === c} onChange={() => setCabecote(c)} />
                  <span><strong>{CABECOTES[c].nome}</strong><small>{CABECOTES[c].descricao}</small></span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Modalidade</legend>
            <div className="in-seg">
              {([['compra', 'Compra'], ['locacao', 'Locação']] as const).map(([v, l]) => (
                <label key={v} className={modalidade === v ? 'on' : ''}>
                  <input type="radio" name="modalidade" checked={modalidade === v} onChange={() => setModalidade(v)} />
                  {l}
                </label>
              ))}
            </div>
            {modalidade === 'locacao' && (
              <div className="in-field in-inline">
                <label htmlFor="in-meses">Prazo do contrato</label>
                <select id="in-meses" value={meses} onChange={e => setMeses(Number(e.target.value))}>
                  {[12, 24, 36].map(m => <option key={m} value={m}>{m} meses</option>)}
                </select>
              </div>
            )}
          </fieldset>
        </form>

        <div className="in-result" aria-live="polite">
          <h3>Ficha técnica desta configuração</h3>
          {r ? (
            <>
              <p className="in-model">Série FL-{r.potencia}0 · fonte laser de fibra de {r.potencia} kW</p>
              <dl className="in-specs">
                <div><dt>Capacidade nesta aplicação</dt><dd>até {MATERIAIS[material].limite[r.potencia]} mm em {MATERIAIS[material].nome.toLowerCase()}</dd></div>
                <div><dt>Velocidade de corte estimada</dt><dd>{r.v.toFixed(1).replace('.', ',')} m/min a {esp} mm</dd></div>
                <div><dt>Produtividade estimada</dt><dd>cerca de {r.turno.toLocaleString('pt-BR')} m de corte por turno de 8 h</dd></div>
                <div><dt>Alimentação elétrica</dt><dd>{tensao} trifásico, {r.kva} kVA (cerca de {r.corrente} A)</dd></div>
                <div><dt>Gás de assistência</dt><dd>{r.gas}</dd></div>
                <div><dt>Área e peso para instalação</dt><dd>{r.areaFinal}, {r.massa}</dd></div>
                <div><dt>Disponibilidade</dt><dd className={`in-${r.prazo.tom}`}>{r.prazo.texto}</dd></div>
              </dl>
            </>
          ) : (
            <p className="in-warn">Essa espessura passa do limite dos modelos desta linha. Descreva a aplicação na cotação e a engenharia indica a alternativa.</p>
          )}
          <p className="in-fine">Valores ilustrativos de demonstração. Em um projeto real, cada parâmetro vem do cadastro técnico do fabricante.</p>
        </div>
      </div>

      <div className="in-quote">
        <h3>Cotação técnica, já montada</h3>
        <p>O resumo abaixo muda sozinho a cada escolha e segue completo para a equipe comercial, sem perguntar tudo de novo.</p>
        <div className="in-quote-grid">
          <div className="in-fields">
            <div className="in-field"><label htmlFor="in-emp">Empresa</label><input id="in-emp" value={empresa} onChange={e => setEmpresa(e.target.value)} autoComplete="organization" /></div>
            <div className="in-field"><label htmlFor="in-con">Seu nome e telefone</label><input id="in-con" value={contato} onChange={e => setContato(e.target.value)} autoComplete="name" /></div>
            <div className="in-field"><label htmlFor="in-cid">Cidade e UF da instalação</label><input id="in-cid" value={cidade} onChange={e => setCidade(e.target.value)} autoComplete="address-level2" /></div>
          </div>
          <div>
            <pre className="in-summary" tabIndex={0} aria-label="Resumo da cotação">{resumo}</pre>
            <div className="rs-ctas">
              <a className="sx-btn blue" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(resumo)}`} target="_blank" rel="noopener noreferrer">Enviar por WhatsApp</a>
              <a className="sx-btn alt" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Cotação técnica (demonstração)')}&body=${encodeURIComponent(resumo)}`}>Enviar por e-mail</a>
              <button type="button" className="sx-btn alt" onClick={copiar} aria-live="polite">{copiado ? 'Copiado' : 'Copiar resumo'}</button>
            </div>
            <p className="in-fine">Nesta demonstração o envio chega à Asas Virtuais, que pode mostrar como o mesmo fluxo funcionaria para a sua equipe comercial.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
