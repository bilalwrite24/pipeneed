import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

function sendJson(res: VercelLikeResponse, statusCode: number, payload: unknown): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const next = res.status(statusCode);
    if (typeof next?.json === 'function') {
      next.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default function handler(_req: IncomingMessage, res: VercelLikeResponse) {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim(),
  );
  const webhookConfigured = Boolean(
    process.env.CRM_WEBHOOK_URL?.trim()?.startsWith('https://'),
  );

  sendJson(res, 200, {
    status: 'ok',
    emailConfigured,
    webhookConfigured,
  });
}
