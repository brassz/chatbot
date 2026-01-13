# NEXUS BOTCHAT - Backend

Backend do sistema NEXUS BOTCHAT desenvolvido em Node.js com Express.

## 🚀 Instalação

```bash
npm install
```

## ⚙️ Configuração

1. Copie `.env.example` para `.env`
2. Configure as variáveis de ambiente:

```env
SUPABASE_URL=https://pebwoerzslfzhjptyjwh.supabase.co
SUPABASE_ANON_KEY=sua_chave_aqui
SUPABASE_SERVICE_KEY=sua_chave_service_aqui

WPPCONNECT_URL=http://212.85.19.210:2001
WPPCONNECT_SESSION=nexus-botchat

PORT=3001
NODE_ENV=development
```

## 🏃 Execução

### Desenvolvimento

```bash
npm run dev
```

### Produção

```bash
npm start
```

## 📡 Endpoints da API

### Dashboard
- `GET /api/dashboard/stats` - Estatísticas do dashboard

### Clientes
- `GET /api/clients` - Lista todos os clientes
- `GET /api/clients/:id` - Busca cliente por ID

### Empréstimos
- `GET /api/loans` - Lista empréstimos
- `GET /api/loans/:id` - Busca empréstimo por ID
- `GET /api/loans-with-details` - Empréstimos com detalhes (view)
- `GET /api/overdue-loans` - Empréstimos vencidos (view)

### Parcelas
- `GET /api/installments` - Lista parcelas
- `GET /api/installments-with-details` - Parcelas com detalhes (view)

### Avalistas
- `GET /api/guarantors` - Lista avalistas

### Contatos de Emergência
- `GET /api/emergency-contacts` - Lista contatos

### Resumo Financeiro
- `GET /api/financial-summary` - Resumo financeiro (view)

### WhatsApp
- `GET /api/whatsapp/status` - Status da conexão WhatsApp

### Mensagens
- `GET /api/messages/queue` - Estatísticas da fila
- `POST /api/messages/send` - Adiciona mensagem à fila
- `POST /api/messages/pause` - Pausa a fila
- `POST /api/messages/resume` - Retoma a fila
- `POST /api/messages/cancel` - Cancela mensagens pendentes

## 🔧 Estrutura

```
backend/
├── src/
│   ├── config/
│   │   ├── supabase.js      # Configuração Supabase
│   │   └── wppconnect.js    # Configuração WPPConnect
│   ├── services/
│   │   ├── database.service.js  # Serviços de banco de dados
│   │   └── queue.service.js     # Serviço de fila de mensagens
│   ├── routes/
│   │   └── api.routes.js    # Rotas da API
│   └── server.js            # Servidor Express
├── .env.example
└── package.json
```

