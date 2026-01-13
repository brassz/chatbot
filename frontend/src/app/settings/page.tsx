'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { getWhatsAppStatus } from '@/lib/api';
import { FiWifi, FiWifiOff, FiSave, FiServer, FiDatabase, FiSend } from 'react-icons/fi';

export default function SettingsPage() {
  const [whatsappStatus, setWhatsappStatus] = useState<any>(null);
  const [settings, setSettings] = useState({
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    wppconnectUrl: 'http://212.85.19.210:2001',
    supabaseUrl: 'https://pebwoerzslfzhjptyjwh.supabase.co',
    messageDelay: 5,
  });

  useEffect(() => {
    loadWhatsAppStatus();
    const interval = setInterval(loadWhatsAppStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadWhatsAppStatus = async () => {
    try {
      const status = await getWhatsAppStatus();
      setWhatsappStatus(status);
    } catch (error) {
      console.error('Erro ao carregar status:', error);
    }
  };

  const handleSave = () => {
    localStorage.setItem('settings', JSON.stringify(settings));
    alert('Configurações salvas! (Nota: Algumas configurações requerem reinicialização)');
  };

  useEffect(() => {
    const saved = localStorage.getItem('settings');
    if (saved) {
      setSettings({ ...settings, ...JSON.parse(saved) });
    }
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Configurações</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Configurações do sistema NEXUS BOTCHAT
          </p>
        </div>

        {/* WhatsApp Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Status do WhatsApp
            </h3>
            <button
              onClick={loadWhatsAppStatus}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Atualizar
            </button>
          </div>
          <div className="flex items-center space-x-4">
            {whatsappStatus?.connected ? (
              <div className="flex items-center text-green-600">
                <FiWifi size={24} className="mr-2" />
                <span className="font-medium">Conectado</span>
              </div>
            ) : (
              <div className="flex items-center text-red-600">
                <FiWifiOff size={24} className="mr-2" />
                <span className="font-medium">Desconectado</span>
              </div>
            )}
            {whatsappStatus?.status && (
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Status: {whatsappStatus.status}
              </span>
            )}
          </div>
        </div>

        {/* Connection Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Configurações de Conexão
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FiServer className="inline mr-2" />
                URL da API Backend
              </label>
              <input
                type="text"
                value={settings.apiUrl}
                onChange={(e) => setSettings({ ...settings, apiUrl: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FiSend className="inline mr-2" />
                URL do WPPConnect (VPS)
              </label>
              <input
                type="text"
                value={settings.wppconnectUrl}
                onChange={(e) => setSettings({ ...settings, wppconnectUrl: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                disabled
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                IP Fixo: 212.85.19.210:2001
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FiDatabase className="inline mr-2" />
                URL do Supabase
              </label>
              <input
                type="text"
                value={settings.supabaseUrl}
                onChange={(e) => setSettings({ ...settings, supabaseUrl: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Delay entre Mensagens (minutos)
              </label>
              <input
                type="number"
                value={settings.messageDelay}
                onChange={(e) =>
                  setSettings({ ...settings, messageDelay: parseInt(e.target.value) || 5 })
                }
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                min="1"
                max="60"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Tempo de espera entre cada mensagem (padrão: 5 minutos)
              </p>
            </div>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              <FiSave className="mr-2" />
              Salvar Configurações
            </button>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Informações do Sistema
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Versão:</span>
              <span className="font-medium text-gray-900 dark:text-white">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Ambiente:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {process.env.NODE_ENV || 'development'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

