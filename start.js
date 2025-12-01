const { spawn } = require('child_process');

console.log('Starting SneakerMarket...');

const server = spawn('node', ['server/index.js'], {
  stdio: 'inherit',
  cwd: __dirname,
  shell: false
});

setTimeout(() => {
  console.log('Starting frontend...');
  const client = spawn('pnpm', ['run', 'dev'], {
    stdio: 'inherit',
    cwd: __dirname + '/client',
    shell: false
  });

  client.on('error', (err) => {
    console.error('Client error:', err);
  });

  process.on('SIGTERM', () => {
    server.kill();
    client.kill();
    process.exit(0);
  });

  process.on('SIGINT', () => {
    server.kill();
    client.kill();
    process.exit(0);
  });
}, 2000);

server.on('error', (err) => {
  console.error('Server error:', err);
});
