const { createApp } = require('./app');
const { log } = require('./lib/logger');

const port = Number(process.env.PORT) || 3000;
const app = createApp();

app.listen(port, () => {
  log('info', 'server_listening', { port });
});
