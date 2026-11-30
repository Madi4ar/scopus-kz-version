// pm2: pm2 start deploy/ecosystem.config.cjs && pm2 save
module.exports = {
  apps: [
    {
      name: 'dereksci',
      script: 'dist/server/entry.mjs',
      cwd: __dirname + '/..',
      env: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: '4321',
        SITE_URL: 'https://dereksci.kz',
      },
      max_memory_restart: '400M',
    },
  ],
};
