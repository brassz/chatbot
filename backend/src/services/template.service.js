/**
 * Serviço para processar templates de mensagens
 * Substitui variáveis do template pelos valores reais dos dados
 */

/**
 * Processa um template substituindo as variáveis pelos valores
 * @param {string} template - Template com variáveis {{variavel}}
 * @param {Object} data - Dados para substituição
 * @returns {string} - Mensagem processada
 */
export function processTemplate(template, data) {
  let message = template;

  // Substitui cada variável
  Object.keys(data).forEach((key) => {
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
    message = message.replace(regex, data[key] || '');
  });

  return message;
}

/**
 * Extrai variáveis de um template
 * @param {string} template - Template com variáveis
 * @returns {Array<string>} - Array com nomes das variáveis
 */
export function extractVariables(template) {
  const regex = /\{\{(\w+)\}\}/g;
  const matches = template.matchAll(regex);
  return Array.from(matches, (m) => m[1]);
}

/**
 * Prepara dados para substituição no template a partir de um cliente e empréstimo/parcela
 * @param {Object} client - Dados do cliente
 * @param {Object} loan - Dados do empréstimo (opcional)
 * @param {Object} installment - Dados da parcela (opcional)
 * @returns {Object} - Dados formatados para template
 */
export function prepareTemplateData(client, loan = null, installment = null) {
  const data = {
    client_name: client?.name || '',
    phone: client?.phone || '',
  };

  if (loan) {
    data.loan_amount = formatCurrency(loan.total_amount || loan.amount || 0);
  }

  if (installment) {
    data.installment_number = installment.installment_number || '';
    data.amount = formatCurrency(installment.amount || 0);
    data.due_date = formatDate(installment.due_date);
  } else if (loan) {
    data.due_date = formatDate(loan.due_date);
  }

  return data;
}

/**
 * Formata valor monetário
 */
function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

/**
 * Formata data
 */
function formatDate(date) {
  if (!date) return '';
  try {
    return new Date(date).toLocaleDateString('pt-BR');
  } catch {
    return date;
  }
}

