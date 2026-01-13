# 🚀 Guia de Deploy - NEXUS BOTCHAT na VPS

## 📍 VPS: 212.85.19.210

Este guia fornece instruções completas para fazer deploy do NEXUS BOTCHAT na VPS.

## 🎯 Visão Geral

- **IP da VPS**: 212.85.19.210
- **Backend Port**: 3001
- **WPPConnect Port**: 2001 (já configurado)
- **Diretório**: `/var/www/nexus-botchat`

## ⚡ Guia Rápido

Para deploy rápido, siga o arquivo: [`deploy/QUICK_START.md`](deploy/QUICK_START.md)

## 📋 Arquivos de Deploy

Todos os arquivos de deploy estão na pasta `deploy/`:

- `QUICK_START.md` - Guia passo a passo simplificado
- `README.md` - Documentação completa de deploy
- `vps-setup.sh` - Script de configuração inicial da VPS
- `deploy.sh` - Script de deploy automatizado
- `ecosystem.config.js` - Configuração PM2
- `nginx.conf` - Configuração Nginx (opcional)
- `systemd.service` - Configuração systemd (alternativa ao PM2)
- `check-services.sh` - Script para verificar serviços

## 🚀 Passos Principais

1. **Conectar na VPS**
   ```bash
   ssh root@212.85.19.210
   ```

2. **Executar Setup Inicial** (primeira vez)
   ```bash
   bash deploy/vps-setup.sh
   ```

3. **Fazer Upload do Código**
   ```bash
   # Opção A: Git
   git clone SEU_REPO /var/www/nexus-botchat
   
   # Opção B: rsync (do seu computador)
   rsync -avz --exclude 'node_modules' ./ root@212.85.19.210:/var/www/nexus-botchat/
   ```

4. **Configurar Ambiente**
   ```bash
   cd /var/www/nexus-botchat/backend
   cp env.example .env
   nano .env  # Configure as variáveis
   ```

5. **Instalar e Iniciar**
   ```bash
   cd /var/www/nexus-botchat
   npm run install:all
   mkdir -p logs
   cp deploy/ecosystem.config.js .
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

6. **Verificar**
   ```bash
   pm2 status
   curl http://localhost:3001/health
   ```

## 📚 Documentação Completa

Para instruções detalhadas, consulte:
- [`deploy/README.md`](deploy/README.md) - Guia completo
- [`deploy/QUICK_START.md`](deploy/QUICK_START.md) - Guia rápido

## ✅ Checklist

- [ ] Node.js 18+ instalado
- [ ] PM2 instalado
- [ ] Código na VPS
- [ ] Arquivo `.env` configurado
- [ ] Dependências instaladas
- [ ] PM2 rodando
- [ ] Firewall configurado
- [ ] API respondendo
- [ ] WPPConnect acessível

## 🔧 Troubleshooting

Veja a seção de troubleshooting em [`deploy/README.md`](deploy/README.md)

