#!/bin/bash

# Script de configuração inicial da VPS para NEXUS BOTCHAT
# Execute com: bash deploy/vps-setup.sh

set -e

echo "🚀 Configurando VPS para NEXUS BOTCHAT..."

# Atualizar sistema
echo "📦 Atualizando sistema..."
sudo apt-get update
sudo apt-get upgrade -y

# Instalar Node.js 18.x
echo "📦 Instalando Node.js..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# Verificar versão
node_version=$(node -v)
echo "✅ Node.js instalado: $node_version"

# Instalar PM2 globalmente
echo "📦 Instalando PM2..."
if ! command -v pm2 &> /dev/null; then
    sudo npm install -g pm2
fi

# Instalar Nginx (opcional, para proxy reverso)
echo "📦 Instalando Nginx..."
if ! command -v nginx &> /dev/null; then
    sudo apt-get install -y nginx
fi

# Criar diretório do projeto
PROJECT_DIR="/var/www/nexus-botchat"
echo "📁 Criando diretório: $PROJECT_DIR"
sudo mkdir -p $PROJECT_DIR
sudo chown $USER:$USER $PROJECT_DIR

# Configurar firewall
echo "🔥 Configurando firewall..."
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw allow 3001/tcp  # Backend API
sudo ufw allow 2001/tcp  # WPPConnect (já deve estar aberta)
sudo ufw --force enable

echo "✅ Configuração inicial concluída!"
echo ""
echo "Próximos passos:"
echo "1. Faça upload do código para: $PROJECT_DIR"
echo "2. Configure o arquivo .env no backend"
echo "3. Execute: cd $PROJECT_DIR && npm run install:all"
echo "4. Execute: pm2 start ecosystem.config.js"
echo "5. Execute: pm2 save"
echo "6. Execute: pm2 startup"

