'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import {
  getMessageQueue,
  pauseQueue,
  resumeQueue,
  cancelQueue,
  sendMessage,
} from '@/lib/api';
import { FiSend, FiPause, FiPlay, FiX, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';

interface QueueStats {
  total: number;
  pending: number;
  processing: number;
  sent: number;
  failed: number;
  cancelled: number;
  isProcessing: boolean;
  isPaused: boolean;
  estimatedTimeMinutes: number;
  messages: any[];
}

export default function MessagesPage() {
  const [stats, setStats] = useState<QueueStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [testPhone, setTestPhone] = useState('');
  const [testMessage, setTestMessage] = useState('');

  useEffect(() => {
    loadQueue();
    const interval = setInterval(loadQueue, 5000); // Atualizar a cada 5 segundos
    return () => clearInterval(interval);
  }, []);

  const loadQueue = async () => {
    try {
      const data = await getMessageQueue();
      setStats(data);
    } catch (error) {
      console.error('Erro ao carregar fila:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePause = async () => {
    await pauseQueue();
    loadQueue();
  };

  const handleResume = async () => {
    await resumeQueue();
    loadQueue();
  };

  const handleCancel = async () => {
    if (confirm('Tem certeza que deseja cancelar todas as mensagens pendentes?')) {
      await cancelQueue();
      loadQueue();
    }
  };

  const handleSendTest = async () => {
    if (!testPhone || !testMessage) {
      alert('Preencha telefone e mensagem');
      return;
    }
    try {
      await sendMessage(testPhone, testMessage);
      setTestPhone('');
      setTestMessage('');
      loadQueue();
      alert('Mensagem adicionada à fila!');
    } catch (error) {
      alert('Erro ao enviar mensagem');
    }
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${Math.round(minutes)} min`;
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}min`;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Disparos WhatsApp
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Gerenciamento de fila de mensagens
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                  {stats?.total || 0}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pendentes</p>
                <p className="mt-2 text-3xl font-bold text-yellow-600">
                  {stats?.pending || 0}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Enviadas</p>
                <p className="mt-2 text-3xl font-bold text-green-600">
                  {stats?.sent || 0}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Com Erro</p>
                <p className="mt-2 text-3xl font-bold text-red-600">
                  {stats?.failed || 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Controle da Fila
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {stats?.isPaused
                  ? 'Fila pausada'
                  : stats?.isProcessing
                  ? 'Processando...'
                  : 'Fila ativa'}
                {stats && stats.estimatedTimeMinutes > 0 && (
                  <span className="ml-2">
                    • Tempo estimado: {formatTime(stats.estimatedTimeMinutes)}
                  </span>
                )}
              </p>
            </div>
            <div className="flex space-x-3">
              {stats?.isPaused ? (
                <button
                  onClick={handleResume}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <FiPlay className="mr-2" />
                  Retomar
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                >
                  <FiPause className="mr-2" />
                  Pausar
                </button>
              )}
              <button
                onClick={handleCancel}
                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                <FiX className="mr-2" />
                Cancelar Pendentes
              </button>
            </div>
          </div>

          {/* Test Message */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">
              Enviar Mensagem de Teste
            </h4>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Telefone (ex: 5511999999999)"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <textarea
                placeholder="Mensagem"
                value={testMessage}
                onChange={(e) => setTestMessage(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <button
                onClick={handleSendTest}
                className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                <FiSend className="mr-2" />
                Adicionar à Fila
              </button>
            </div>
          </div>
        </div>

        {/* Messages List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Mensagens na Fila
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Telefone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Mensagem
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                      Carregando...
                    </td>
                  </tr>
                ) : !stats?.messages || stats.messages.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                      Nenhuma mensagem na fila
                    </td>
                  </tr>
                ) : (
                  stats.messages.slice().reverse().map((msg: any) => (
                    <tr key={msg.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {msg.phone}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 max-w-md truncate">
                        {msg.text}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            msg.status === 'sent'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : msg.status === 'failed'
                              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              : msg.status === 'processing'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                          }`}
                        >
                          {msg.status === 'sent' && <FiCheckCircle className="inline mr-1" />}
                          {msg.status === 'failed' && <FiXCircle className="inline mr-1" />}
                          {msg.status === 'processing' && <FiClock className="inline mr-1" />}
                          {msg.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(msg.createdAt).toLocaleString('pt-BR')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}

