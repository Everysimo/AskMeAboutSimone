import type { IncomingMessage, ServerResponse } from 'node:http';
import { extractClientIp, handleChatRequest } from '../server/chatHandler.js';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const clientIp = extractClientIp(req.headers, req.socket.remoteAddress);

  const result = await handleChatRequest({
    body: req.body,
    clientIp,
  });

  res.status(result.status).json(result.json);
}
