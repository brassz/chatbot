/**
 * Utilitários gerais
 */

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatDate(date: string | Date): string {
  if (!date) return '';
  try {
    return new Date(date).toLocaleDateString('pt-BR');
  } catch {
    return String(date);
  }
}

export function formatDateTime(date: string | Date): string {
  if (!date) return '';
  try {
    return new Date(date).toLocaleString('pt-BR');
  } catch {
    return String(date);
  }
}

export function clsx(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

