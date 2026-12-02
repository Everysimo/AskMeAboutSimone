import { spawn } from 'node:child_process';

const procs = [
  spawn(
    process.execPath,
    ['--watch', '--env-file-if-exists=.env', '--import', 'tsx', 'server/devServer.ts'],
    { stdio: 'inherit' },
  ),
  spawn(process.execPath, ['node_modules/vite/bin/vite.js'], {
    stdio: 'inherit',
  }),
];

function shutdown(code = 0) {
  for (const p of procs) {
    if (!p.killed) p.kill();
  }
  process.exit(code);
}

for (const p of procs) {
  p.on('exit', (code) => {
    if (code && code !== 0) shutdown(code);
  });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
