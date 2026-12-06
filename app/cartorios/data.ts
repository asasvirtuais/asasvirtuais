// Dados fictícios e verossímeis para a demonstração. Valores ilustrativos: não correspondem a nenhuma tabela oficial.

export type Ato = {
  id: string
  nome: string
  area: string
  resumo: string
  prazo: string
  docs: string[]
  etapas: string[]
  atendimento: 'Agendamento' | 'Online' | 'Presencial'
}

export const ATOS: Ato[] = [
  {
    id: 'escritura',
    nome: 'Escritura pública de compra e venda',
    area: 'Notas',
    resumo: 'Formaliza a venda de um imóvel entre vendedor e comprador.',
    prazo: 'Lavratura em até 5 dias úteis após a documentação completa',
    docs: [
      'Documento de identidade e CPF de vendedor e comprador',
      'Certidão de casamento ou nascimento atualizada (até 90 dias)',
      'Matrícula do imóvel atualizada (até 30 dias)',
      'Certidão negativa de débitos de IPTU',
      'Certidões negativas do vendedor (ações pessoais, trabalhistas e protestos)',
      'Comprovante de pagamento do ITBI',
    ],
    etapas: ['Conferência prévia dos documentos', 'Cálculo de emolumentos e ITBI', 'Minuta aprovada pelas partes', 'Assinatura e lavratura', 'Registro da escritura na matrícula'],
    atendimento: 'Agendamento',
  },
  {
    id: 'procuracao',
    nome: 'Procuração pública',
    area: 'Notas',
    resumo: 'Autoriza outra pessoa a agir em seu nome, com poderes definidos.',
    prazo: 'Lavrada no mesmo dia, com agendamento',
    docs: ['Documento de identidade original com foto e CPF do outorgante', 'Dados completos do outorgado (nome, CPF, estado civil, endereço)', 'Descrição clara dos poderes concedidos', 'Dados do imóvel ou veículo, se a procuração for específica'],
    etapas: ['Agendamento', 'Conferência de identidade', 'Leitura e assinatura', 'Entrega da certidão da procuração'],
    atendimento: 'Agendamento',
  },
  {
    id: 'firma',
    nome: 'Reconhecimento de firma',
    area: 'Notas',
    resumo: 'Confirma que a assinatura no documento é da pessoa indicada.',
    prazo: 'Na hora, no balcão',
    docs: ['Documento de identidade original com foto', 'Documento a ser reconhecido (não assine antes, se for por autenticidade)', 'Cartão de assinatura, quando for o primeiro reconhecimento'],
    etapas: ['Cartão de assinatura (primeira vez)', 'Conferência do documento', 'Selo e entrega'],
    atendimento: 'Presencial',
  },
  {
    id: 'autenticacao',
    nome: 'Autenticação de cópia',
    area: 'Notas',
    resumo: 'Atesta que a cópia é fiel ao documento original.',
    prazo: 'Na hora, no balcão',
    docs: ['Documento original', 'Cópia a ser autenticada (pode ser feita no local)'],
    etapas: ['Conferência original e cópia', 'Selo de autenticação', 'Entrega'],
    atendimento: 'Presencial',
  },
  {
    id: 'usucapiao',
    nome: 'Usucapião extrajudicial',
    area: 'Registro de Imóveis',
    resumo: 'Reconhece a propriedade de quem possui o imóvel por tempo e forma previstos em lei, sem ação judicial.',
    prazo: 'Em média 6 a 12 meses, conforme notificações e impugnações',
    docs: [
      'Ata notarial lavrada em tabelionato de notas',
      'Planta e memorial descritivo assinados por profissional habilitado, com ART/RRT',
      'Certidões negativas dos distribuidores da comarca',
      'Justo título ou documentos que comprovem a posse e o tempo',
      'Comprovantes de pagamento de tributos e taxas do imóvel',
      'Procuração ao advogado, que é obrigatório no procedimento',
    ],
    etapas: ['Ata notarial', 'Protocolo no Registro de Imóveis', 'Notificação de confrontantes e órgãos', 'Análise e prazo de impugnação', 'Registro da propriedade'],
    atendimento: 'Agendamento',
  },
  {
    id: 'certidao-nascimento',
    nome: 'Certidão de nascimento (2ª via)',
    area: 'Registro Civil',
    resumo: 'Cópia do registro de nascimento, para uso civil.',
    prazo: 'Imediata, no balcão, ou em até 3 dias úteis pelo pedido online',
    docs: ['Documento de identidade de quem solicita', 'Nome completo, data e local do nascimento', 'Nome dos pais, se disponível'],
    etapas: ['Pedido (balcão ou online)', 'Pagamento das custas', 'Emissão e entrega'],
    atendimento: 'Online',
  },
  {
    id: 'protesto',
    nome: 'Consulta e pagamento de protesto',
    area: 'Protesto',
    resumo: 'Consulta de títulos protestados e emissão de guia para quitação.',
    prazo: 'Consulta imediata; carta de anuência em até 2 dias úteis após o pagamento',
    docs: ['CPF ou CNPJ do devedor', 'Número do protocolo, se houver'],
    etapas: ['Consulta pelo documento', 'Emissão da guia atualizada', 'Pagamento', 'Carta de anuência e cancelamento'],
    atendimento: 'Online',
  },
  {
    id: 'titulos',
    nome: 'Registro de contrato (Títulos e Documentos)',
    area: 'Títulos e Documentos',
    resumo: 'Dá validade perante terceiros a contratos particulares, como locação e financiamento.',
    prazo: 'Em até 3 dias úteis',
    docs: ['Contrato original assinado, ou via digital com assinatura eletrônica válida', 'Documento de identidade do apresentante', 'Pagamento das custas do registro'],
    etapas: ['Protocolo', 'Qualificação do documento', 'Registro', 'Devolução com a certidão'],
    atendimento: 'Online',
  },
]

export type Emolumento = { ato: string; area: string; faixa: string; valor: number }

// Valores ilustrativos, apenas para demonstrar a consulta filtrável.
export const EMOLUMENTOS: Emolumento[] = [
  { ato: 'Reconhecimento de firma por semelhança', area: 'Notas', faixa: 'Por assinatura', valor: 9.8 },
  { ato: 'Reconhecimento de firma por autenticidade', area: 'Notas', faixa: 'Por assinatura', valor: 18.4 },
  { ato: 'Autenticação de cópia', area: 'Notas', faixa: 'Por página', valor: 5.2 },
  { ato: 'Procuração pública sem valor declarado', area: 'Notas', faixa: 'Sem valor', valor: 142.3 },
  { ato: 'Escritura de compra e venda', area: 'Notas', faixa: 'Até R$ 100.000', valor: 1180.5 },
  { ato: 'Escritura de compra e venda', area: 'Notas', faixa: 'De R$ 100.000 a R$ 300.000', valor: 2320.9 },
  { ato: 'Escritura de compra e venda', area: 'Notas', faixa: 'De R$ 300.000 a R$ 600.000', valor: 3640.0 },
  { ato: 'Escritura de compra e venda', area: 'Notas', faixa: 'Acima de R$ 600.000', valor: 5120.75 },
  { ato: 'Registro de escritura na matrícula', area: 'Registro de Imóveis', faixa: 'Até R$ 100.000', valor: 960.2 },
  { ato: 'Registro de escritura na matrícula', area: 'Registro de Imóveis', faixa: 'De R$ 100.000 a R$ 300.000', valor: 1875.4 },
  { ato: 'Registro de escritura na matrícula', area: 'Registro de Imóveis', faixa: 'Acima de R$ 300.000', valor: 2990.0 },
  { ato: 'Certidão de matrícula', area: 'Registro de Imóveis', faixa: 'Por certidão', valor: 78.6 },
  { ato: 'Ata notarial para usucapião', area: 'Notas', faixa: 'Por ato', valor: 690.0 },
  { ato: 'Certidão de nascimento, 2ª via', area: 'Registro Civil', faixa: 'Por certidão', valor: 64.1 },
  { ato: 'Certidão de casamento, 2ª via', area: 'Registro Civil', faixa: 'Por certidão', valor: 64.1 },
  { ato: 'Certidão de protesto', area: 'Protesto', faixa: 'Por certidão', valor: 52.3 },
  { ato: 'Cancelamento de protesto', area: 'Protesto', faixa: 'Por título', valor: 88.9 },
  { ato: 'Registro de contrato particular', area: 'Títulos e Documentos', faixa: 'Sem valor', valor: 71.4 },
  { ato: 'Registro de contrato particular', area: 'Títulos e Documentos', faixa: 'Até R$ 50.000', valor: 139.8 },
]

export const AREAS = ['Todas', 'Notas', 'Registro de Imóveis', 'Registro Civil', 'Protesto', 'Títulos e Documentos']
