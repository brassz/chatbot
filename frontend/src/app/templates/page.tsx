'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { FiSave, FiTrash2, FiPlus, FiFileText } from 'react-icons/fi';

interface Template {
  id: string;
  name: string;
  content: string;
  variables: string[];
}

const defaultTemplates: Template[] = [
  {
    id: '1',
    name: 'Cobrança Parcela Vencida',
    content: 'Olá {{client_name}}, identificamos que a parcela {{installment_number}} do seu contrato venceu em {{due_date}}. Entre em contato para regularização.',
    variables: ['client_name', 'installment_number', 'due_date'],
  },
  {
    id: '2',
    name: 'Lembrete Vencimento Hoje',
    content: 'Olá {{client_name}}, lembramos que a parcela {{installment_number}} vence hoje ({{due_date}}). Valor: R$ {{amount}}. Entre em contato para pagamento.',
    variables: ['client_name', 'installment_number', 'due_date', 'amount'],
  },
];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>(defaultTemplates);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newTemplate, setNewTemplate] = useState({ name: '', content: '' });

  useEffect(() => {
    // Carregar templates do localStorage
    const saved = localStorage.getItem('templates');
    if (saved) {
      setTemplates(JSON.parse(saved));
    }
  }, []);

  const saveTemplates = (newTemplates: Template[]) => {
    setTemplates(newTemplates);
    localStorage.setItem('templates', JSON.stringify(newTemplates));
  };

  const handleEdit = (template: Template) => {
    setEditingId(template.id);
    setEditingTemplate({ ...template });
  };

  const handleSave = () => {
    if (editingTemplate) {
      const updated = templates.map((t) =>
        t.id === editingId ? editingTemplate : t
      );
      saveTemplates(updated);
      setEditingId(null);
      setEditingTemplate(null);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este template?')) {
      const updated = templates.filter((t) => t.id !== id);
      saveTemplates(updated);
    }
  };

  const handleCreate = () => {
    if (!newTemplate.name || !newTemplate.content) {
      alert('Preencha nome e conteúdo do template');
      return;
    }

    const variables = extractVariables(newTemplate.content);
    const template: Template = {
      id: Date.now().toString(),
      name: newTemplate.name,
      content: newTemplate.content,
      variables,
    };

    saveTemplates([...templates, template]);
    setNewTemplate({ name: '', content: '' });
    setShowNewForm(false);
  };

  const extractVariables = (content: string): string[] => {
    const regex = /\{\{(\w+)\}\}/g;
    const matches = content.matchAll(regex);
    return Array.from(matches, (m) => m[1]);
  };

  const availableVariables = [
    { key: 'client_name', label: 'Nome do Cliente', description: 'clients.name' },
    { key: 'phone', label: 'Telefone', description: 'clients.phone' },
    { key: 'loan_amount', label: 'Valor do Empréstimo', description: 'loans.total_amount' },
    { key: 'due_date', label: 'Data de Vencimento', description: 'loans.due_date ou installment_items.due_date' },
    { key: 'installment_number', label: 'Número da Parcela', description: 'installment_items.installment_number' },
    { key: 'amount', label: 'Valor da Parcela', description: 'installment_items.amount' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Templates</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Gerenciamento de templates de mensagens
            </p>
          </div>
          <button
            onClick={() => setShowNewForm(true)}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <FiPlus className="mr-2" />
            Novo Template
          </button>
        </div>

        {/* Variables Info */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
            Variáveis Disponíveis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableVariables.map((variable) => (
              <div
                key={variable.key}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {variable.label}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {variable.description}
                    </p>
                  </div>
                  <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm">
                    {`{{${variable.key}}}`}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Template Form */}
        {showNewForm && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Novo Template
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nome do template"
                value={newTemplate.name}
                onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <textarea
                placeholder="Conteúdo do template (use {{variavel}} para variáveis)"
                value={newTemplate.content}
                onChange={(e) => setNewTemplate({ ...newTemplate, content: e.target.value })}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <div className="flex space-x-3">
                <button
                  onClick={handleCreate}
                  className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  <FiSave className="mr-2" />
                  Salvar
                </button>
                <button
                  onClick={() => {
                    setShowNewForm(false);
                    setNewTemplate({ name: '', content: '' });
                  }}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Templates List */}
        <div className="grid grid-cols-1 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <FiFileText className="mr-3 text-primary-600" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {editingId === template.id ? (
                        <input
                          type="text"
                          value={editingTemplate?.name || ''}
                          onChange={(e) =>
                            setEditingTemplate({
                              ...editingTemplate!,
                              name: e.target.value,
                            })
                          }
                          className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      ) : (
                        template.name
                      )}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Variáveis: {template.variables.join(', ')}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {editingId === template.id ? (
                    <button
                      onClick={handleSave}
                      className="flex items-center px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      <FiSave className="mr-2" size={16} />
                      Salvar
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(template)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Editar
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(template.id)}
                    className="flex items-center px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
              {editingId === template.id ? (
                <textarea
                  value={editingTemplate?.content || ''}
                  onChange={(e) =>
                    setEditingTemplate({
                      ...editingTemplate!,
                      content: e.target.value,
                      variables: extractVariables(e.target.value),
                    })
                  }
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              ) : (
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {template.content}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

