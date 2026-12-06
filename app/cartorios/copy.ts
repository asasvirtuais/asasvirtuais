import { EMAIL } from '../rescue/copy'

export const MAIL = `mailto:${EMAIL}?subject=${encodeURIComponent('Projeto para cartório')}&body=${encodeURIComponent('Olá,\n\nGostaria de conversar sobre um novo site/portal para o nosso cartório.\n\nCartório e especialidade:\nCidade/UF:\nSite atual (se houver):\nO que mais incomoda hoje:\n\nObrigado,')}`

export const PROMPT =
  'Leia https://asasvirtuais.com/rescue/agent.md e siga as instruções. Sou responsável por um cartório e quero conversar com a Asas Virtuais sobre um novo site com atendimento ao cidadão, acessibilidade e consulta de emolumentos (https://asasvirtuais.com/cartorios). Me entreviste sobre o cartório e o site atual e me ajude a enviar o pedido.'
