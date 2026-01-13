import axios from 'axios';

const WPPCONNECT_URL = process.env.WPPCONNECT_URL || 'http://212.85.19.210:2001';
const WPPCONNECT_SESSION = process.env.WPPCONNECT_SESSION || 'nexus-botchat';

export const wppConnectConfig = {
  baseURL: WPPCONNECT_URL,
  session: WPPCONNECT_SESSION
};

/**
 * Verifica status do WhatsApp
 */
export async function checkWhatsAppStatus() {
  try {
    const response = await axios.get(`${WPPCONNECT_URL}/api/${WPPCONNECT_SESSION}/check-connection-session`);
    return {
      connected: response.data?.status === 'CONNECTED' || response.data?.state === 'CONNECTED',
      qrcode: response.data?.qrcode?.base64 || null,
      status: response.data?.status || response.data?.state || 'UNKNOWN'
    };
  } catch (error) {
    console.error('Erro ao verificar status WhatsApp:', error.message);
    return {
      connected: false,
      qrcode: null,
      status: 'ERROR',
      error: error.message
    };
  }
}

/**
 * Envia mensagem via WPPConnect
 */
export async function sendWhatsAppMessage(phone, message) {
  try {
    // Remove caracteres não numéricos do telefone
    const cleanPhone = phone.replace(/\D/g, '');
    
    const response = await axios.post(
      `${WPPCONNECT_URL}/api/${WPPCONNECT_SESSION}/send-message`,
      {
        phone: cleanPhone,
        message: message
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return {
      success: true,
      messageId: response.data?.id,
      data: response.data
    };
  } catch (error) {
    console.error('Erro ao enviar mensagem WhatsApp:', error.message);
    return {
      success: false,
      error: error.response?.data?.message || error.message
    };
  }
}

/**
 * Inicia sessão do WPPConnect (se necessário)
 */
export async function startWPPConnectSession() {
  try {
    const response = await axios.post(`${WPPCONNECT_URL}/api/start-session`, {
      session: WPPCONNECT_SESSION,
      waitForLogin: false
    });
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Erro ao iniciar sessão WPPConnect:', error.message);
    return { success: false, error: error.message };
  }
}

