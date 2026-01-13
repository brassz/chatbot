import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Dashboard
export const getDashboardStats = () => api.get('/dashboard/stats').then(res => res.data);

// Clientes
export const getClients = (filters?: any) => api.get('/clients', { params: filters }).then(res => res.data);
export const getClientById = (id: string) => api.get(`/clients/${id}`).then(res => res.data);

// Empréstimos
export const getLoans = (filters?: any) => api.get('/loans', { params: filters }).then(res => res.data);
export const getLoanById = (id: string) => api.get(`/loans/${id}`).then(res => res.data);
export const getLoansWithDetails = (filters?: any) => api.get('/loans-with-details', { params: filters }).then(res => res.data);
export const getOverdueLoans = () => api.get('/overdue-loans').then(res => res.data);

// Parcelas
export const getInstallments = (filters?: any) => api.get('/installments', { params: filters }).then(res => res.data);
export const getInstallmentsWithDetails = (filters?: any) => api.get('/installments-with-details', { params: filters }).then(res => res.data);

// Avalistas
export const getGuarantors = (filters?: any) => api.get('/guarantors', { params: filters }).then(res => res.data);

// Contatos de Emergência
export const getEmergencyContacts = (filters?: any) => api.get('/emergency-contacts', { params: filters }).then(res => res.data);

// Resumo Financeiro
export const getFinancialSummary = () => api.get('/financial-summary').then(res => res.data);

// WhatsApp
export const getWhatsAppStatus = () => api.get('/whatsapp/status').then(res => res.data);

// Mensagens
export const getMessageQueue = () => api.get('/messages/queue').then(res => res.data);
export const sendMessage = (phone: string, message: string) => api.post('/messages/send', { phone, message }).then(res => res.data);
export const pauseQueue = () => api.post('/messages/pause').then(res => res.data);
export const resumeQueue = () => api.post('/messages/resume').then(res => res.data);
export const cancelQueue = () => api.post('/messages/cancel').then(res => res.data);

