# Deploy NEXUS BOTCHAT na VPS

Guia completo para deploy do NEXUS BOTCHAT na VPS (212.85.19.210).

## 📋 Pré-requisitos

- Acesso SSH à VPS (212.85.19.210)
- Permissões de root ou sudo
- WPPConnect já rodando na porta 2001

## 🚀 Opção 1: Setup Inicial Automatizado

### Passo 1: Executar script de configuração

```bash
# No seu computador local, faça upload do script
scp deploy/vps-setup.sh root@212.85.19.210:/tmp/

# Conecte na VPS
ssh root@212.85.19.210

# Execute o script
bash /tmp/vps-setup.sh
```

### Passo 2: Fazer upload do código

**Opção A: Via Git (Recomendado)**
```bash
# Na VPS
cd /var/www
git clone seu-repositorio.git nexus-botchat
cd nexus-botchat
```

**Opção B: Via rsync**
```bash
# No seu computador local
bash deploy/deploy.sh
```

**Opção C: Manual (scp/sftp)**
```bash
# Compactar projeto
tar -czf nexus-botchat.tar.gz --exclude='node_modules' --exclude='.git' --exclude='.next' .

# Enviar para VPS
scp nexus-botchat.tar.gz root@212.85.19.210:/var/www/

# Na VPS, extrair
cd /var/www
tar -xzf nexus-botchat.tar.gz -C nexus-botchat
```

### Passo 3: Configurar variáveis de ambiente

```bash
cd /var/www/nexus-botchat/backend
cp env.example .env
nano .env
```

Configure:
```env
SUPABASE_URL=https://pebwoerzslfzhjptyjwh.supabase.co
SUPABASE_ANON_KEY=sua_chave_aqui
SUPABASE_SERVICE_KEY=sua_chave_service_aqui

WPPCONNECT_URL=http://212.85.19.210:2001
WPPCONNECT_SESSION=nexus-botchat

PORT=3001
NODE_ENV=production
```

### Passo 4: Instalar dependências

```bash
cd /var/www/nexus-botchat
npm run install:all
```

### Passo 5: Criar diretório de logs

```bash
mkdir -p /var/www/nexus-botchat/logs
```

### Passo 6: Iniciar com PM2

```bash
cd /var/www/nexus-botchat
pm2 start deploy/ecosystem.config.js
pm2 save
pm2 startup  # Seguir instruções exibidas
```

## 🔧 Opção 2: Setup Manual

### 1. Instalar Node.js 18+

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Instalar PM2

```bash
sudo npm install -g pm2
```

### 3. Configurar Firewall

```bash
sudo ufw allow 3001/tcp
sudo ufw allow 2001/tcp  # WPPConnect (já deve estar aberta)
sudo ufw status
```

### 4. (Opcional) Configurar Nginx como Proxy Reverso

```bash
# Copiar configuração
sudo cp deploy/nginx.conf /etc/nginx/sites-available/nexus-botchat
sudo ln -s /etc/nginx/sites-available/nexus-botchat /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Reiniciar Nginx
sudo systemctl restart nginx
```

## 📊 Comandos PM2 Úteis

```bash
# Status
pm2 status

# Logs em tempo real
pm2 logs nexus-backend

# Reiniciar
pm2 restart nexus-backend

# Parar
pm2 stop nexus-backend

# Deletar
pm2 delete nexus-backend

# Monitoramento
pm2 monit

# Listar processos
pm2 list
```

## 🔍 Verificar se está funcionando

```bash
# Verificar se o backend está respondendo
curl http://localhost:3001/health

# Ou via IP externo (se firewall permitir)
curl http://212.85.19.210:3001/health

# Verificar status do WhatsApp
curl http://212.85.19.210:3001/api/whatsapp/status
```

## 🔄 Atualizar Aplicação

### Método 1: Script de Deploy

```bash
bash deploy/deploy.sh
```

### Método 2: Manual

```bash
# Na VPS
cd /var/www/nexus-botchat
git pull  # ou fazer upload dos arquivos
npm run install:all
pm2 restart nexus-backend
```

## 🐛 Troubleshooting

### Backend não inicia

```bash
# Ver logs
pm2 logs nexus-backend --lines 100

# Verificar porta
netstat -tulpn | grep 3001

# Verificar variáveis de ambiente
cd /var/www/nexus-botchat/backend
cat .env
```

### Erro de conexão com Supabase

- Verifique as chaves no `.env`
- Teste a conexão: `curl https://pebwoerzslfzhjptyjwh.supabase.co`

### Erro de conexão com WPPConnect

- Verifique se WPPConnect está rodando: `curl http://212.85.19.210:2001/api/status`
- Verifique firewall: `sudo ufw status`

### Porta 3001 não acessível externamente

```bash
# Verificar firewall
sudo ufw status
sudo ufw allow 3001/tcp

# Verificar se aplicação está ouvindo
netstat -tulpn | grep 3001

# Se usar Nginx, verificar configuração
sudo nginx -t
```

## 📝 Notas Importantes

1. **WPPConnect**: Deve estar rodando na porta 2001 antes de iniciar o backend
2. **Portas**: Backend usa 3001, WPPConnect usa 2001
3. **Firewall**: Certifique-se que as portas necessárias estão abertas
4. **Logs**: Logs ficam em `/var/www/nexus-botchat/logs/`
5. **PM2**: Configurado para reiniciar automaticamente em caso de crash

## 🔐 Segurança

- Mantenha o `.env` seguro (não commite no git)
- Use firewall (ufw) para proteger portas desnecessárias
- Considere usar SSL/HTTPS em produção
- Mantenha Node.js e dependências atualizadas

## 📞 Suporte

Em caso de problemas:
1. Verifique os logs: `pm2 logs nexus-backend`
2. Verifique status: `pm2 status`
3. Verifique saúde da API: `curl http://localhost:3001/health`

