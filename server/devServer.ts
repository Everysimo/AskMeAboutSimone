import { existsSync } from 'node:fs';
import path from 'node:path';
import express from 'express';
import { extractClientIp, handleChatRequest } from './chatHandler.js';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '4mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/chat', async (req, res) => {
  const clientIp = extractClientIp(req.headers, req.socket.remoteAddress);

  const result = await handleChatRequest({
    body: req.body,
    clientIp,
  });

  res.status(result.status).json(result.json);
});

const distDir = path.resolve(process.cwd(), 'dist');
if (process.env.NODE_ENV === 'production' && existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server AskMeAboutSimone attivo su http://localhost:${port}`);
});
