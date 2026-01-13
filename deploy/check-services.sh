#!/bin/bash

# Script para verificar status dos serviços na VPS
# Execute: bash deploy/check-services.sh

echo "🔍 Verificando serviços NEXUS BOTCHAT..."
echo ""

# Verificar Node.js
if command -v node &> /dev/null; then
    echo "✅ Node.js: $(node -v)"
else
    echo "❌ Node.js: Não instalado"
fi

# Verificar PM2
if command -v pm2 &> /dev/null; then
    echo "✅ PM2: $(pm2 -v)"
    echo ""
    echo "📊 Status PM2:"
    pm2 status
else
    echo "❌ PM2: Não instalado"
fi

echo ""

# Verificar Backend
if curl -s http://localhost:3001/health > /dev/null; then
    echo "✅ Backend API: Online (porta 3001)"
    curl -s http://localhost:3001/health | head -1
else
    echo "❌ Backend API: Offline (porta 3001)"
fi

echo ""

# Verificar WPPConnect
if curl -s http://localhost:2001/api/status > /dev/null 2>&1; then
    echo "✅ WPPConnect: Online (porta 2001)"
else
    echo "⚠️  WPPConnect: Não verificado ou offline (porta 2001)"
fi

echo ""

# Verificar portas
echo "🔌 Portas em uso:"
netstat -tulpn | grep -E ':(3001|2001)' || echo "Nenhuma porta encontrada"

echo ""

# Verificar firewall
if command -v ufw &> /dev/null; then
    echo "🔥 Status Firewall (UFW):"
    sudo ufw status
fi

echo ""
echo "✅ Verificação concluída!"

