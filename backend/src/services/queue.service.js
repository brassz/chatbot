import Bull from 'bull';
import { sendWhatsAppMessage } from '../config/wppconnect.js';

// Simulação de fila (sem Redis necessário inicialmente)
// Se tiver Redis, usar: new Bull('whatsapp-messages', { redis: { host: 'localhost', port: 6379 } })
class MessageQueue {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
    this.isPaused = false;
    this.processed = 0;
    this.failed = 0;
    this.currentDelay = 5 * 60 * 1000; // 5 minutos em milissegundos
  }

  /**
   * Adiciona mensagem à fila
   */
  add(message) {
    this.queue.push({
      ...message,
      id: Date.now() + Math.random(),
      status: 'pending',
      createdAt: new Date(),
      attempts: 0
    });
    this.process();
    return this.queue[this.queue.length - 1];
  }

  /**
   * Processa a fila
   */
  async process() {
    if (this.isProcessing || this.isPaused || this.queue.length === 0) {
      return;
    }

    this.isProcessing = true;

    while (this.queue.length > 0 && !this.isPaused) {
      const message = this.queue.find(m => m.status === 'pending');
      if (!message) break;

      message.status = 'processing';
      
      try {
        const result = await sendWhatsAppMessage(message.phone, message.text);
        
        if (result.success) {
          message.status = 'sent';
          message.sentAt = new Date();
          message.messageId = result.messageId;
          this.processed++;
        } else {
          message.status = 'failed';
          message.error = result.error;
          message.attempts++;
          this.failed++;
        }
      } catch (error) {
        message.status = 'failed';
        message.error = error.message;
        message.attempts++;
        this.failed++;
      }

      // Delay de 5 minutos entre mensagens
      if (this.queue.some(m => m.status === 'pending')) {
        await this.delay(this.currentDelay);
      }
    }

    this.isProcessing = false;
  }

  /**
   * Pausa a fila
   */
  pause() {
    this.isPaused = true;
  }

  /**
   * Retoma a fila
   */
  resume() {
    this.isPaused = false;
    this.process();
  }

  /**
   * Cancela mensagens pendentes
   */
  cancelPending() {
    this.queue.forEach(msg => {
      if (msg.status === 'pending') {
        msg.status = 'cancelled';
      }
    });
  }

  /**
   * Retorna estatísticas da fila
   */
  getStats() {
    const pending = this.queue.filter(m => m.status === 'pending').length;
    const processing = this.queue.filter(m => m.status === 'processing').length;
    const sent = this.queue.filter(m => m.status === 'sent').length;
    const failed = this.queue.filter(m => m.status === 'failed').length;
    const cancelled = this.queue.filter(m => m.status === 'cancelled').length;

    const estimatedTime = pending * (this.currentDelay / 1000 / 60); // minutos

    return {
      total: this.queue.length,
      pending,
      processing,
      sent,
      failed,
      cancelled,
      processed: this.processed,
      isProcessing: this.isProcessing,
      isPaused: this.isPaused,
      estimatedTimeMinutes: estimatedTime
    };
  }

  /**
   * Retorna todas as mensagens
   */
  getAll() {
    return this.queue;
  }

  /**
   * Delay helper
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const messageQueue = new MessageQueue();

