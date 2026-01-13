// Configuração PM2 para NEXUS BOTCHAT
// Execute na VPS: pm2 start ecosystem.config.js
// Colocar este arquivo na raiz do projeto (/var/www/nexus-botchat/)

module.exports = {
  apps: [
    {
      name: 'nexus-backend',
      script: 'backend/src/server.js',
      cwd: '/var/www/nexus-botchat',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3001
      },
      error_file: './logs/backend-error.log',
      out_file: './logs/backend-out.log',
      log_file: './logs/backend-combined.log',
      time: true,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      node_args: '--max-old-space-size=512'
    }
  ]
};

