'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { getDashboardStats } from '@/lib/api';
import { FiUsers, FiDollarSign, FiAlertCircle, FiCalendar, FiUserCheck, FiPhone, FiWifi, FiWifiOff } from 'react-icons/fi';

interface DashboardStats {
  clients: number;
  activeLoans: number;
  overdueInstallments: number;
  dueTodayInstallments: number;
  guarantors: number;
  emergencyContacts: number;
  whatsapp: {
    connected: boolean;
    status: string;
  };
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 30000); // Atualizar a cada 30 segundos
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total de Clientes',
      value: stats?.clients || 0,
      icon: FiUsers,
      color: 'bg-blue-500',
    },
    {
      title: 'Empréstimos Ativos',
      value: stats?.activeLoans || 0,
      icon: FiDollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Parcelas Vencidas',
      value: stats?.overdueInstallments || 0,
      icon: FiAlertCircle,
      color: 'bg-red-500',
    },
    {
      title: 'Vencem Hoje',
      value: stats?.dueTodayInstallments || 0,
      icon: FiCalendar,
      color: 'bg-yellow-500',
    },
    {
      title: 'Avalistas',
      value: stats?.guarantors || 0,
      icon: FiUserCheck,
      color: 'bg-purple-500',
    },
    {
      title: 'Contatos Emergência',
      value: stats?.emergencyContacts || 0,
      icon: FiPhone,
      color: 'bg-indigo-500',
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Visão geral do sistema NEXUS BOTCHAT
          </p>
        </div>

        {/* WhatsApp Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {stats?.whatsapp.connected ? (
                <FiWifi className="text-green-500" size={24} />
              ) : (
                <FiWifiOff className="text-red-500" size={24} />
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Status WhatsApp
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {stats?.whatsapp.connected ? 'Conectado' : 'Desconectado'}
                  {stats?.whatsapp.status && ` (${stats.whatsapp.status})`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {card.title}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                      {loading ? '...' : card.value}
                    </p>
                  </div>
                  <div className={`${card.color} p-3 rounded-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

