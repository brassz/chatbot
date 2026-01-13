# NEXUS BOTCHAT

Sistema completo de gestão e disparo de mensagens WhatsApp integrado com PostgreSQL (Supabase).

## 📋 Descrição

NEXUS BOTCHAT é um painel web completo para gerenciar clientes, empréstimos, parcelas e realizar disparos automatizados de mensagens WhatsApp através do WPPConnect.

## 🏗️ Arquitetura

```
Frontend (Next.js) → Backend (Node.js) → WPPConnect (VPS) → WhatsApp
                              ↓
                        Supabase (PostgreSQL)
```

### Infraestrutura

- **Frontend**: Next.js 14 com React, TypeScript e Tailwind CSS
- **Backend**: Node.js com Express
- **Banco de Dados**: PostgreSQL no Supabase
- **WhatsApp**: WPPConnect rodando na VPS (212.85.19.210:2001)

## ⚠️ REGRAS CRÍTICAS

- ❌ **NÃO ALTERAR** o banco de dados
- ❌ **NÃO CRIAR** novas tabelas
- ❌ **NÃO MODIFICAR** colunas
- ✅ **APENAS LEITURA E INSERÇÃO DE LOGS** (quando necessário)

## 🚀 Instalação

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Credenciais do Supabase
- Acesso à VPS com WPPConnect

### Instalação Completa

```bash
# Instalar dependências de todos os workspaces
npm run install:all

# Ou instalar separadamente
cd backend && npm install
cd ../frontend && npm install
```

### Configuração do Backend

1. Copie o arquivo `.env.example` para `.env` no diretório `backend/`:

```bash
cd backend
cp .env.example .env
```

2. Configure as variáveis no arquivo `.env`:

```env
# Supabase
SUPABASE_URL=https://pebwoerzslfzhjptyjwh.supabase.co
SUPABASE_ANON_KEY=sua_chave_anon_aqui
SUPABASE_SERVICE_KEY=sua_chave_service_aqui

# WPPConnect
WPPCONNECT_URL=http://212.85.19.210:2001
WPPCONNECT_SESSION=nexus-botchat

# Server
PORT=3001
NODE_ENV=development
```

### Configuração do Frontend

O frontend usa variáveis de ambiente. Crie um arquivo `.env.local` no diretório `frontend/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🎯 Uso

### Desenvolvimento

Para rodar frontend e backend simultaneamente:

```bash
npm run dev
```

Ou rodar separadamente:

```bash
# Backend
npm run dev:backend
# ou
cd backend && npm run dev

# Frontend
npm run dev:frontend
# ou
cd frontend && npm run dev
```

### Produção

#### Backend (VPS)

```bash
cd backend
npm install --production
npm start
```

Recomenda-se usar PM2 ou similar para manter o processo rodando:

```bash
pm2 start src/server.js --name nexus-backend
```

#### Frontend

```bash
cd frontend
npm run build
npm start
```

Ou deploy em serviços como Vercel, Netlify, etc.

## 📊 Funcionalidades

### Dashboard

- Total de clientes
- Total de empréstimos ativos
- Total de parcelas vencidas
- Total de parcelas que vencem hoje
- Quantidade de avalistas
- Quantidade de contatos de emergência
- Status do WhatsApp (online/offline)

### Módulos

1. **Clientes**: Visualização e busca de clientes
2. **Empréstimos**: Listagem de empréstimos com filtros (todos, vencidos, ativos)
3. **Parcelas**: Gestão de parcelas (vencidas, vencem hoje, todas)
4. **Avalistas**: Lista de avalistas cadastrados
5. **Contatos de Emergência**: Lista de contatos de emergência
6. **Disparos WhatsApp**: Gerenciamento de fila de mensagens
7. **Templates**: Criação e edição de templates de mensagens
8. **Configurações**: Configurações do sistema

### Sistema de Fila de Mensagens

- Delay fixo de **5 minutos** entre mensagens
- Fila sequencial (anti-spam)
- Controles: Pausar, Retomar, Cancelar
- Estatísticas em tempo real
- Histórico de envios

### Templates

Templates suportam as seguintes variáveis:

- `{{client_name}}` - Nome do cliente (clients.name)
- `{{phone}}` - Telefone (clients.phone)
- `{{loan_amount}}` - Valor do empréstimo (loans.total_amount)
- `{{due_date}}` - Data de vencimento (loans.due_date ou installment_items.due_date)
- `{{installment_number}}` - Número da parcela (installment_items.installment_number)
- `{{amount}}` - Valor da parcela (installment_items.amount)

## 🗄️ Estrutura do Banco de Dados

### Tabelas Utilizadas

- `users`
- `clients`
- `loans`
- `guarantors`
- `emergency_contacts`
- `installment_items`
- `installments`
- `payments`

### Views Disponíveis

- `overdue_loans`
- `loans_with_details`
- `financial_summary`
- `installments_with_details`
- `cash_summary`

## 🎨 Interface

- Design moderno estilo SaaS Premium
- Tema claro e escuro
- Layout responsivo (mobile-first)
- Sidebar com navegação
- Componentes reutilizáveis

## 🔧 Tecnologias

### Backend

- Express.js
- @supabase/supabase-js
- axios
- ws (WebSocket)

### Frontend

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- React Icons
- date-fns
- axios

## 📝 Notas Importantes

1. **Delay de Mensagens**: O sistema implementa um delay fixo de 5 minutos entre cada mensagem para evitar bloqueios do WhatsApp.

2. **Conexão WPPConnect**: O backend se conecta ao WPPConnect via HTTP na VPS. Certifique-se de que o WPPConnect está rodando e acessível.

3. **Banco de Dados**: O sistema **NÃO modifica** o schema do banco. Apenas realiza leituras e, se necessário, inserções de logs.

4. **Segurança**: Mantenha as chaves do Supabase seguras. Não commite arquivos `.env` no repositório.

## 🐛 Troubleshooting

### Backend não conecta ao WPPConnect

- Verifique se o WPPConnect está rodando na VPS
- Confirme o IP e porta (212.85.19.210:2001)
- Verifique firewall/portas abertas

### Erro ao conectar ao Supabase

- Verifique as credenciais no `.env`
- Confirme que a URL do Supabase está correta
- Verifique permissões da chave (ANON_KEY vs SERVICE_KEY)

### Frontend não conecta ao Backend

- Verifique se o backend está rodando
- Confirme a URL da API no `.env.local`
- Verifique CORS no backend

## 📄 Licença

Este projeto é privado e proprietário.

## 👤 Suporte

Para suporte, entre em contato com a equipe de desenvolvimento.

