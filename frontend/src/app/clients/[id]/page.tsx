'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Layout from '@/components/Layout';
import { getClientById, getLoans } from '@/lib/api';
import Link from 'next/link';
import { FiArrowLeft, FiUser, FiPhone, FiMail, FiDollarSign } from 'react-icons/fi';

export default function ClientDetailPage() {
  const params = useParams();
  const clientId = params.id as string;
  const [client, setClient] = useState<any>(null);
  const [loans, setLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (clientId) {
      loadData();
    }
  }, [clientId]);

  const loadData = async () => {
    try {
      const [clientData, loansData] = await Promise.all([
        getClientById(clientId),
        getLoans({ client_id: clientId }),
      ]);
      setClient(clientData);
      setLoans(loansData);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Carregando...</p>
        </div>
      </Layout>
    );
  }

  if (!client) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Cliente não encontrado</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href="/clients"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              <FiArrowLeft size={24} />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {client.name}
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Detalhes do cliente</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Informações Pessoais
            </h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <FiUser className="mr-3 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Nome</p>
                  <p className="font-medium text-gray-900 dark:text-white">{client.name}</p>
                </div>
              </div>
              <div className="flex items-center">
                <FiPhone className="mr-3 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Telefone</p>
                  <p className="font-medium text-gray-900 dark:text-white">{client.phone}</p>
                </div>
              </div>
              {client.email && (
                <div className="flex items-center">
                  <FiMail className="mr-3 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">E-mail</p>
                    <p className="font-medium text-gray-900 dark:text-white">{client.email}</p>
                  </div>
                </div>
              )}
              {client.cpf && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">CPF</p>
                  <p className="font-medium text-gray-900 dark:text-white">{client.cpf}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Empréstimos
            </h3>
            <div className="space-y-3">
              {loans.length === 0 ? (
                <p className="text-gray-500">Nenhum empréstimo encontrado</p>
              ) : (
                loans.map((loan) => (
                  <Link
                    key={loan.id}
                    href={`/loans/${loan.id}`}
                    className="block p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          Empréstimo #{loan.id}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Status: {loan.status}
                        </p>
                      </div>
                      <FiDollarSign className="text-gray-400" />
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

