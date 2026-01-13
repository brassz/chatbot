# 🔧 Troubleshooting - Erro 404 "Cannot GET /"

## Problema

Ao acessar o backend, recebe:
```
Cannot GET /
Failed to load resource: the server responded with a status of 404 (Not Found)
```

## ✅ Solução

### Se você está acessando o Backend diretamente

O backend é uma **API REST**, não serve páginas HTML. Ele só responde a requisições na rota `/api/*`.

**Rotas disponíveis:**
- `GET /` - Informações da API (agora disponível)
- `GET /health` - Health check
- `GET /api/*` - Todas as rotas da API

**Exemplos:**
```bash
# Informações da API
curl http://localhost:3001/

# Health check
curl http://localhost:3001/health

# Dashboard stats
curl http://localhost:3001/api/dashboard/stats
```

### Se você está tentando acessar o Frontend

O **Frontend Next.js** roda em uma porta diferente (padrão: 3000).

**Para acessar o frontend:**
```bash
# Iniciar frontend
cd frontend
npm run dev

# Acessar no navegador
http://localhost:3000
```

## 🏗️ Arquitetura

```
Frontend (Next.js)  →  Porta 3000  →  http://localhost:3000
Backend (API)       →  Porta 3001  →  http://localhost:3001/api
```

O frontend faz requisições para o backend via `/api/*`.

## 📋 Checklist

### 1. Verificar se Backend está rodando

```bash
# Testar health check
curl http://localhost:3001/health

# Ou no navegador
http://localhost:3001/health
```

**Se não funcionar:**
```bash
# Verificar se está rodando
cd backend
npm run dev

# Verificar porta
netstat -an | grep 3001  # Linux/Mac
netstat -an | findstr 3001  # Windows
```

### 2. Verificar se Frontend está rodando

```bash
# Testar frontend
curl http://localhost:3000

# Ou iniciar
cd frontend
npm run dev
```

### 3. Verificar configuração do Frontend

O frontend precisa apontar para o backend correto.

**Arquivo: `frontend/.env.local`**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Ou se backend estiver na VPS:**
```env
NEXT_PUBLIC_API_URL=http://212.85.19.210:3001
```

### 4. Verificar CORS (se frontend e backend em portas diferentes)

O backend já está configurado com CORS, mas verifique se está correto:

```javascript
// backend/src/server.js
app.use(cors()); // Permite todas as origens
```

## 🔍 Diagnóstico

### Backend não responde

```bash
# Verificar processo
ps aux | grep node  # Linux/Mac
tasklist | findstr node  # Windows

# Verificar logs
cd backend
npm run dev  # Ver mensagens no console
```

### Frontend não consegue conectar ao Backend

1. **Verificar URL da API:**
   ```bash
   # No console do navegador (F12)
   console.log(process.env.NEXT_PUBLIC_API_URL)
   ```

2. **Verificar erro no Network:**
   - Abra DevTools (F12)
   - Aba Network
   - Veja qual requisição está falhando
   - Verifique a URL completa

3. **Testar API diretamente:**
   ```bash
   curl http://localhost:3001/api/dashboard/stats
   ```

## ✅ Testes Rápidos

```bash
# 1. Backend health check
curl http://localhost:3001/health

# 2. Backend root
curl http://localhost:3001/

# 3. API endpoint
curl http://localhost:3001/api/dashboard/stats

# 4. Frontend (deve retornar HTML)
curl http://localhost:3000
```

## 🚀 Iniciar tudo

```bash
# Opção 1: Rodar separado
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Opção 2: Rodar junto (raiz do projeto)
npm run dev
```

## 📝 Notas

- O backend **NÃO serve páginas HTML**
- O backend é apenas uma **API REST**
- O frontend **NEXT.js** serve as páginas HTML
- O frontend faz requisições AJAX para o backend
- Acesse `http://localhost:3000` para ver a aplicação
- Acesse `http://localhost:3001/api/*` para testar a API

