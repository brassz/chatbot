#!/bin/bash

# Script de deploy para VPS
# Uso: bash deploy/deploy.sh

set -e

VPS_USER="root"
VPS_HOST="212.85.19.210"
VPS_PATH="/var/www/nexus-botchat"
BACKEND_PATH="$VPS_PATH/backend"

echo "🚀 Iniciando deploy para VPS..."

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script da raiz do projeto"
    exit 1
fi

# Perguntar método de deploy
echo ""
echo "Escolha o método de deploy:"
echo "1) rsync (recomendado - sincroniza arquivos)"
echo "2) git pull (requer git configurado na VPS)"
read -p "Opção (1 ou 2): " deploy_method

case $deploy_method in
    1)
        echo "📤 Enviando arquivos via rsync..."
        rsync -avz --exclude 'node_modules' --exclude '.git' --exclude '.next' \
            --exclude 'backend/node_modules' --exclude 'frontend/node_modules' \
            --exclude 'backend/.env' --exclude 'frontend/.env.local' \
            ./ $VPS_USER@$VPS_HOST:$VPS_PATH/
        ;;
    2)
        echo "📥 Fazendo pull do código..."
        ssh $VPS_USER@$VPS_HOST "cd $VPS_PATH && git pull"
        ;;
    *)
        echo "❌ Opção inválida"
        exit 1
        ;;
esac

# Instalar dependências
echo "📦 Instalando dependências..."
ssh $VPS_USER@$VPS_HOST "cd $VPS_PATH && npm run install:all"

# Configurar ambiente (se necessário)
echo "⚙️  Verificando configuração..."
ssh $VPS_USER@$VPS_HOST "cd $BACKEND_PATH && [ ! -f .env ] && echo '⚠️  Arquivo .env não encontrado! Configure antes de iniciar.'"

# Reiniciar aplicação
echo "🔄 Reiniciando aplicação..."
ssh $VPS_USER@$VPS_HOST "cd $VPS_PATH && pm2 restart ecosystem.config.js || pm2 start ecosystem.config.js"

echo "✅ Deploy concluído!"
echo ""
echo "Verificar status: ssh $VPS_USER@$VPS_HOST 'pm2 status'"
echo "Ver logs: ssh $VPS_USER@$VPS_HOST 'pm2 logs nexus-backend'"

