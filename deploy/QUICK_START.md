# 🚀 Guia Rápido - Deploy na VPS 212.85.19.210

## Passo a Passo Simplificado

### 1️⃣ Conectar na VPS

```bash
ssh root@212.85.19.210
```

### 2️⃣ Instalar Dependências do Sistema

```bash
# Atualizar sistema
apt-get update && apt-get upgrade -y

# Instalar Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Instalar PM2
npm install -g pm2

# Verificar instalação
node -v  # Deve mostrar v18.x.x
pm2 -v   # Deve mostrar versão do PM2
```

### 3️⃣ Criar Diretório do Projeto

```bash
mkdir -p /var/www/nexus-botchat
cd /var/www/nexus-botchat
```

### 4️⃣ Fazer Upload do Código

**Opção A - Via Git (se tiver repositório):**
```bash
git clone SEU_REPOSITORIO.git .
```

**Opção B - Via SCP (do seu computador local):**
```bash
# No seu computador (Windows PowerShell ou Linux/Mac)
# Compactar projeto (excluindo node_modules)
tar -czf nexus-botchat.tar.gz --exclude=node_modules --exclude=.git --exclude=.next --exclude=frontend/.next .

# Enviar para VPS
scp nexus-botchat.tar.gz root@212.85.19.210:/var/www/

# Na VPS, extrair
cd /var/www
tar -xzf nexus-botchat.tar.gz -C nexus-botchat --strip-components=0
cd nexus-botchat
```

**Opção C - Via rsync (recomendado para atualizações):**
```bash
# Do seu computador local
rsync -avz --exclude 'node_modules' --exclude '.git' --exclude '.next' \
  --exclude 'backend/node_modules' --exclude 'frontend/node_modules' \
  ./ root@212.85.19.210:/var/www/nexus-botchat/
```

### 5️⃣ Configurar Variáveis de Ambiente

```bash
cd /var/www/nexus-botchat/backend
cp env.example .env
nano .env  # ou vi .env
```

Configure o arquivo `.env`:
```env
SUPABASE_URL=https://pebwoerzslfzhjptyjwh.supabase.co
SUPABASE_ANON_KEY=SUA_CHAVE_AQUI
SUPABASE_SERVICE_KEY=SUA_CHAVE_SERVICE_AQUI

WPPCONNECT_URL=http://212.85.19.210:2001
WPPCONNECT_SESSION=nexus-botchat

PORT=3001
NODE_ENV=production
```

Salve: `Ctrl+X`, depois `Y`, depois `Enter`

### 6️⃣ Instalar Dependências do Projeto

```bash
cd /var/www/nexus-botchat
npm run install:all
```

Ou manualmente:
```bash
npm install
cd backend && npm install --production
cd ../frontend && npm install --production
cd ..
```

### 7️⃣ Criar Diretório de Logs

```bash
mkdir -p /var/www/nexus-botchat/logs
```

### 8️⃣ Iniciar com PM2

```bash
cd /var/www/nexus-botchat

# Copiar ecosystem.config.js para a raiz (se ainda não estiver)
cp deploy/ecosystem.config.js .

# Iniciar aplicação
pm2 start ecosystem.config.js

# Salvar configuração PM2
pm2 save

# Configurar PM2 para iniciar no boot
pm2 startup
# Siga as instruções exibidas (copiar e colar o comando sugerido)
```

### 9️⃣ Configurar Firewall

```bash
# Verificar status
ufw status

# Abrir portas necessárias
ufw allow 3001/tcp  # Backend API
ufw allow 2001/tcp  # WPPConnect (já deve estar aberta)

# Ativar firewall (se não estiver ativo)
ufw enable
```

### 🔟 Verificar se Está Funcionando

```bash
# Verificar status PM2
pm2 status

# Ver logs
pm2 logs nexus-backend

# Testar API
curl http://localhost:3001/health

# Testar endpoint de status WhatsApp
curl http://localhost:3001/api/whatsapp/status
```

### ✅ Testar do Seu Computador

```bash
# Testar health check
curl http://212.85.19.210:3001/health

# Testar status WhatsApp
curl http://212.85.19.210:3001/api/whatsapp/status

# Testar dashboard stats
curl http://212.85.19.210:3001/api/dashboard/stats
```

## 📊 Comandos Úteis PM2

```bash
# Ver status
pm2 status

# Ver logs em tempo real
pm2 logs nexus-backend

# Ver últimas 100 linhas
pm2 logs nexus-backend --lines 100

# Reiniciar
pm2 restart nexus-backend

# Parar
pm2 stop nexus-backend

# Iniciar
pm2 start nexus-backend

# Monitoramento
pm2 monit

# Deletar do PM2
pm2 delete nexus-backend
```

## 🔄 Atualizar Aplicação

```bash
cd /var/www/nexus-botchat

# Se usar Git
git pull

# Se usar SCP/rsync, fazer upload novamente

# Reinstalar dependências (se necessário)
npm run install:all

# Reiniciar
pm2 restart nexus-backend
```

## 🐛 Problemas Comuns

### Porta 3001 não acessível
```bash
# Verificar se aplicação está rodando
pm2 status

# Verificar se porta está aberta
netstat -tulpn | grep 3001

# Verificar firewall
ufw status
ufw allow 3001/tcp
```

### Erro ao conectar no WPPConnect
```bash
# Verificar se WPPConnect está rodando
curl http://localhost:2001/api/status

# Verificar porta 2001
netstat -tulpn | grep 2001
```

### Erro no Supabase
```bash
# Verificar arquivo .env
cat /var/www/nexus-botchat/backend/.env

# Testar conexão
curl https://pebwoerzslfzhjptyjwh.supabase.co
```

### Aplicação não inicia
```bash
# Ver logs detalhados
pm2 logs nexus-backend --lines 200

# Tentar executar manualmente para ver erro
cd /var/www/nexus-botchat/backend
node src/server.js
```

## ✅ Checklist de Deploy

- [ ] Node.js 18+ instalado
- [ ] PM2 instalado
- [ ] Código na VPS (`/var/www/nexus-botchat`)
- [ ] Arquivo `.env` configurado no backend
- [ ] Dependências instaladas (`npm run install:all`)
- [ ] Diretório `logs` criado
- [ ] PM2 iniciado e configurado
- [ ] Firewall configurado (porta 3001)
- [ ] Health check funcionando
- [ ] API respondendo corretamente

## 📞 Próximos Passos

1. ✅ Backend rodando na VPS
2. 🔄 Configurar frontend (pode rodar na VPS ou em outro serviço)
3. 🔄 Configurar domínio (opcional)
4. 🔄 Configurar SSL/HTTPS (opcional, mas recomendado)

