import { supabase } from '../config/supabase.js';

/**
 * Clientes
 */
export async function getClients(filters = {}) {
  let query = supabase.from('clients').select('*').order('name', { ascending: true });

  if (filters.name) {
    query = query.ilike('name', `%${filters.name}%`);
  }
  if (filters.phone) {
    query = query.ilike('phone', `%${filters.phone}%`);
  }
  if (filters.cpf) {
    query = query.eq('cpf', filters.cpf);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function getClientById(id) {
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Empréstimos
 */
export async function getLoans(filters = {}) {
  let query = supabase.from('loans').select('*').order('due_date', { ascending: false });

  if (filters.client_id) {
    query = query.eq('client_id', filters.client_id);
  }
  if (filters.status) {
    query = query.eq('status', filters.status);
  }
  if (filters.overdue === true) {
    query = query.eq('status', 'overdue');
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function getLoanById(id) {
  const { data, error } = await supabase
    .from('loans')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Parcelas (Installment Items)
 */
export async function getInstallmentItems(filters = {}) {
  let query = supabase
    .from('installment_items')
    .select('*')
    .order('due_date', { ascending: true });

  if (filters.status) {
    query = query.eq('status', filters.status);
  }
  if (filters.overdue === true) {
    query = query.eq('status', 'overdue');
  }
  if (filters.dueToday === true) {
    const today = new Date().toISOString().split('T')[0];
    query = query.eq('due_date', today).eq('status', 'pending');
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Avalistas
 */
export async function getGuarantors(filters = {}) {
  let query = supabase.from('guarantors').select('*').order('name', { ascending: true });

  if (filters.client_id) {
    query = query.eq('client_id', filters.client_id);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Contatos de Emergência
 */
export async function getEmergencyContacts(filters = {}) {
  let query = supabase.from('emergency_contacts').select('*').order('name', { ascending: true });

  if (filters.client_id) {
    query = query.eq('client_id', filters.client_id);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Views disponíveis
 */
export async function getOverdueLoans() {
  const { data, error } = await supabase.from('overdue_loans').select('*');
  if (error) throw error;
  return data || [];
}

export async function getLoansWithDetails(filters = {}) {
  let query = supabase.from('loans_with_details').select('*');
  
  if (filters.status) {
    query = query.eq('status', filters.status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function getFinancialSummary() {
  const { data, error } = await supabase.from('financial_summary').select('*').single();
  if (error) throw error;
  return data || {};
}

export async function getInstallmentsWithDetails(filters = {}) {
  let query = supabase.from('installments_with_details').select('*');
  
  if (filters.status) {
    query = query.eq('status', filters.status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Dashboard - Estatísticas
 */
export async function getDashboardStats() {
  try {
    // Total de clientes
    const { count: clientsCount } = await supabase
      .from('clients')
      .select('*', { count: 'exact', head: true });

    // Total de empréstimos ativos
    const { count: activeLoansCount } = await supabase
      .from('loans')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active');

    // Parcelas vencidas
    const { count: overdueInstallmentsCount } = await supabase
      .from('installment_items')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'overdue');

    // Parcelas que vencem hoje
    const today = new Date().toISOString().split('T')[0];
    const { count: dueTodayCount } = await supabase
      .from('installment_items')
      .select('*', { count: 'exact', head: true })
      .eq('due_date', today)
      .eq('status', 'pending');

    // Total de avalistas
    const { count: guarantorsCount } = await supabase
      .from('guarantors')
      .select('*', { count: 'exact', head: true });

    // Total de contatos de emergência
    const { count: emergencyContactsCount } = await supabase
      .from('emergency_contacts')
      .select('*', { count: 'exact', head: true });

    return {
      clients: clientsCount || 0,
      activeLoans: activeLoansCount || 0,
      overdueInstallments: overdueInstallmentsCount || 0,
      dueTodayInstallments: dueTodayCount || 0,
      guarantors: guarantorsCount || 0,
      emergencyContacts: emergencyContactsCount || 0
    };
  } catch (error) {
    console.error('Erro ao buscar estatísticas do dashboard:', error);
    throw error;
  }
}

