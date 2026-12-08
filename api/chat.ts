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

  const startedAt = performance.now();
  const clientIp = extractClientIp(req.headers, req.socket.remoteAddress);

  const result = await handleChatRequest({
    body: req.body,
    clientIp,
  });

  const payload =
    req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
  console.info(
    JSON.stringify({
      event: 'chat_api',
      status: result.status,
      mode: payload.jdPdfBase64 ? 'jd_fit' : payload.mode === 'jd_fit' ? 'jd_fit' : 'chat',
      lang: typeof payload.lang === 'string' ? payload.lang : 'en',
      company: typeof payload.company === 'string' ? payload.company.slice(0, 60) : undefined,
      role: typeof payload.role === 'string' ? payload.role.slice(0, 80) : undefined,
      ref: typeof payload.ref === 'string' ? payload.ref.slice(0, 40) : undefined,
      durationMs: Math.round(performance.now() - startedAt),
    }),
  );

  res.status(result.status).json(result.json);
}
