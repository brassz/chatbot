#!/bin/bash

# Script para corrigir package.json na VPS
# Execute na VPS: bash fix-package-json.sh

echo "🔧 Corrigindo package.json..."

BACKEND_DIR="/var/www/nexus-botchat/backend"

if [ ! -d "$BACKEND_DIR" ]; then
    echo "❌ Diretório não encontrado: $BACKEND_DIR"
    exit 1
fi

cd "$BACKEND_DIR"

# Fazer backup
if [ -f "package.json" ]; then
    cp package.json package.json.backup
    echo "✅ Backup criado: package.json.backup"
fi

# Criar package.json correto
cat > package.json << 'EOF'
{
  "name": "nexus-botchat-backend",
  "version": "1.0.0",
  "description": "Backend NEXUS BOTCHAT",
  "main": "src/server.js",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "@supabase/supabase-js": "^2.38.4",
    "axios": "^1.6.2",
    "ws": "^8.14.2",
    "bull": "^4.11.5",
    "redis": "^4.6.11",
    "node-cron": "^3.0.3"
  }
}
EOF

# Validar JSON
if node -e "JSON.parse(require('fs').readFileSync('package.json', 'utf8'))" 2>/dev/null; then
    echo "✅ package.json corrigido e válido!"
    echo ""
    echo "Agora execute:"
    echo "  cd /var/www/nexus-botchat/backend"
    echo "  npm install"
else
    echo "❌ Erro ao validar JSON. Restaurando backup..."
    if [ -f "package.json.backup" ]; then
        mv package.json.backup package.json
    fi
    exit 1
fi

