# 🔧 Corrigir Erro JSON no package.json

## Problema

Erro ao instalar dependências:
```
npm error JSON.parse Unexpected token ":" (0x3A) in JSON at position 29
```

Isso indica que o arquivo `backend/package.json` na VPS tem um erro de sintaxe JSON.

## ✅ Solução Rápida

### Opção 1: Script Automatizado (Recomendado)

Na VPS, execute:

```bash
cd /var/www/nexus-botchat
bash deploy/fix-package-json.sh
```

Depois:

```bash
cd backend
npm install
```

### Opção 2: Correção Manual

1. **Conectar na VPS:**
   ```bash
   ssh root@212.85.19.210
   ```

2. **Fazer backup:**
   ```bash
   cd /var/www/nexus-botchat/backend
   cp package.json package.json.backup
   ```

3. **Editar o arquivo:**
   ```bash
   nano package.json
   ```

4. **Substituir todo o conteúdo por:**
   ```json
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
   ```

5. **Salvar:** `Ctrl+X`, depois `Y`, depois `Enter`

6. **Validar JSON:**
   ```bash
   node -e "JSON.parse(require('fs').readFileSync('package.json', 'utf8'))"
   ```
   Se não der erro, o JSON está válido.

7. **Instalar dependências:**
   ```bash
   npm install
   ```

### Opção 3: Reenviar Arquivo Correto

Do seu computador local:

```bash
# Enviar package.json correto
scp backend/package.json root@212.85.19.210:/var/www/nexus-botchat/backend/

# Na VPS, instalar
ssh root@212.85.19.210
cd /var/www/nexus-botchat/backend
npm install
```

## 🔍 Verificar se Está Correto

```bash
# Validar JSON
node -e "JSON.parse(require('fs').readFileSync('package.json', 'utf8'))"

# Ver conteúdo
cat package.json

# Tentar instalar
npm install
```

## ⚠️ Causas Comuns do Erro

1. **Vírgula faltando ou extra** - Verifique todas as vírgulas
2. **Aspas incorretas** - Use aspas duplas `"`, não simples `'`
3. **Chaves/colchetes não fechados** - Verifique todos os `{`, `}`, `[`, `]`
4. **Comentários no JSON** - JSON não suporta comentários
5. **Edição manual incorreta** - Alguém editou o arquivo e introduziu erro

## 📝 Após Corrigir

Depois de corrigir o `package.json`:

```bash
cd /var/www/nexus-botchat/backend
npm install
cd ..
npm run install:all
```

Se tudo estiver OK, reinicie o PM2:

```bash
pm2 restart nexus-backend
```

