import express from 'express';
import {
  getClients,
  getClientById,
  getLoans,
  getLoanById,
  getInstallmentItems,
  getGuarantors,
  getEmergencyContacts,
  getOverdueLoans,
  getLoansWithDetails,
  getFinancialSummary,
  getInstallmentsWithDetails,
  getDashboardStats
} from '../services/database.service.js';
import { checkWhatsAppStatus } from '../config/wppconnect.js';
import { messageQueue } from '../services/queue.service.js';

const router = express.Router();

/**
 * Dashboard
 */
router.get('/dashboard/stats', async (req, res) => {
  try {
    const stats = await getDashboardStats();
    const whatsappStatus = await checkWhatsAppStatus();
    
    res.json({
      ...stats,
      whatsapp: {
        connected: whatsappStatus.connected,
        status: whatsappStatus.status
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Clientes
 */
router.get('/clients', async (req, res) => {
  try {
    const clients = await getClients(req.query);
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/clients/:id', async (req, res) => {
  try {
    const client = await getClientById(req.params.id);
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Empréstimos
 */
router.get('/loans', async (req, res) => {
  try {
    const filters = {};
    if (req.query.client_id) filters.client_id = req.query.client_id;
    if (req.query.status) filters.status = req.query.status;
    if (req.query.overdue === 'true') filters.overdue = true;

    const loans = await getLoans(filters);
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/loans/:id', async (req, res) => {
  try {
    const loan = await getLoanById(req.params.id);
    res.json(loan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/loans-with-details', async (req, res) => {
  try {
    const loans = await getLoansWithDetails(req.query);
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/overdue-loans', async (req, res) => {
  try {
    const loans = await getOverdueLoans();
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Parcelas
 */
router.get('/installments', async (req, res) => {
  try {
    const filters = {};
    if (req.query.status) filters.status = req.query.status;
    if (req.query.overdue === 'true') filters.overdue = true;
    if (req.query.dueToday === 'true') filters.dueToday = true;

    const installments = await getInstallmentItems(filters);
    res.json(installments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/installments-with-details', async (req, res) => {
  try {
    const installments = await getInstallmentsWithDetails(req.query);
    res.json(installments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Avalistas
 */
router.get('/guarantors', async (req, res) => {
  try {
    const guarantors = await getGuarantors(req.query);
    res.json(guarantors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Contatos de Emergência
 */
router.get('/emergency-contacts', async (req, res) => {
  try {
    const contacts = await getEmergencyContacts(req.query);
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Resumo Financeiro
 */
router.get('/financial-summary', async (req, res) => {
  try {
    const summary = await getFinancialSummary();
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * WhatsApp Status
 */
router.get('/whatsapp/status', async (req, res) => {
  try {
    const status = await checkWhatsAppStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Fila de Mensagens
 */
router.get('/messages/queue', (req, res) => {
  try {
    const stats = messageQueue.getStats();
    const allMessages = messageQueue.getAll();
    res.json({ ...stats, messages: allMessages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/messages/send', async (req, res) => {
  try {
    const { phone, message } = req.body;
    
    if (!phone || !message) {
      return res.status(400).json({ error: 'phone e message são obrigatórios' });
    }

    const messageItem = messageQueue.add({
      phone,
      text: message
    });

    res.json({ success: true, message: messageItem });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/messages/pause', (req, res) => {
  try {
    messageQueue.pause();
    res.json({ success: true, message: 'Fila pausada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/messages/resume', (req, res) => {
  try {
    messageQueue.resume();
    res.json({ success: true, message: 'Fila retomada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/messages/cancel', (req, res) => {
  try {
    messageQueue.cancelPending();
    res.json({ success: true, message: 'Mensagens pendentes canceladas' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

