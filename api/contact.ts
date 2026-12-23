import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

interface ContactFormInput {
  fullName: string;
  businessEmail: string;
  companyName: string;
  website: string;
  industry: string;
  requiredService: string;
  monthlyGoal: string;
  projectDetails: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
  query?: Record<string, string | string[] | undefined>;
}

interface VercelLikeResponse extends ServerResponse {
  status?: (code: number) => VercelLikeResponse;
  json?: (payload: unknown) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const ipRequests = new Map<string, number[]>();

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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeWebsiteUrl(raw: string): { valid: boolean; normalized: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: true, normalized: '' };

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    return { valid: false, normalized: '' };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return { valid: false, normalized: '' };
    }
    if (!url.hostname || !url.hostname.includes('.')) {
      return { valid: false, normalized: '' };
    }
    return { valid: true, normalized: url.toString() };
  } catch {
    return { valid: false, normalized: '' };
  }
}

function validateContactForm(input: Partial<ContactFormInput>) {
  const sanitized: ContactFormInput = {
    fullName: typeof input.fullName === 'string' ? input.fullName.trim().slice(0, 120) : '',
    businessEmail:
      typeof input.businessEmail === 'string' ? input.businessEmail.trim().slice(0, 180) : '',
    companyName:
      typeof input.companyName === 'string' ? input.companyName.trim().slice(0, 140) : '',
    website: typeof input.website === 'string' ? input.website.trim().slice(0, 240) : '',
    industry: typeof input.industry === 'string' ? input.industry.trim().slice(0, 100) : '',
    requiredService:
      typeof input.requiredService === 'string' ? input.requiredService.trim().slice(0, 140) : '',
    monthlyGoal:
      typeof input.monthlyGoal === 'string' ? input.monthlyGoal.trim().slice(0, 120) : '',
    projectDetails:
      typeof input.projectDetails === 'string' ? input.projectDetails.trim().slice(0, 3000) : '',
  };

  const errors: ContactFormErrors = {};
  if (sanitized.fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (!EMAIL_PATTERN.test(sanitized.businessEmail)) {
    errors.businessEmail = 'Please enter a valid business email address.';
  }
  if (sanitized.companyName.length < 2) errors.companyName = 'Please enter your company name.';

  const websiteCheck = normalizeWebsiteUrl(sanitized.website);
  if (!websiteCheck.valid) {
    errors.website = 'Please enter a valid website URL (e.g. company.com).';
  } else {
    sanitized.website = websiteCheck.normalized;
  }

  if (!sanitized.industry) errors.industry = 'Please select your industry.';
  if (!sanitized.requiredService) errors.requiredService = 'Please select the service you need.';
  if (sanitized.projectDetails.length < 20) {
    errors.projectDetails = 'Please share at least 20 characters about your goals or project.';
  }

  return { isValid: Object.keys(errors).length === 0, sanitized, errors };
}

function isSafeWebhookUrl(raw: string): boolean {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;

    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]' ||
      host === '169.254.169.254' ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }

    const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ipv4) {
      const a = Number(ipv4[1]);
      const b = Number(ipv4[2]);
      if (a === 10 || a === 127 || a === 0) return false;
      if (a === 172 && b >= 16 && b <= 31) return false;
      if (a === 192 && b === 168) return false;
      if (a === 169 && b === 254) return false;
    }

    return true;
  } catch {
    return false;
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

async function readBody(req: VercelLikeRequest): Promise<unknown> {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    if (req.body.length > 65536) return null;
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > 65536) {
        settled = true;
        resolve(null);
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        resolve(null);
      }
    });

    req.on('error', () => {
      if (!settled) resolve(null);
    });
  });
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '') ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many enquiries submitted from this address. Please try again in a few minutes.',
    });
    return;
  }

  const body = await readBody(req);
  if (!body || typeof body !== 'object') {
    sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
    return;
  }

  const validation = validateContactForm(body as Partial<ContactFormInput>);
  if (!validation.isValid) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: validation.errors,
    });
    return;
  }

  const businessEmail = process.env.BUSINESS_EMAIL?.trim() || 'bilalwrite24@gmail.com';
  const resendApiKey = process.env.RESEND_API_KEY?.trim() || '';
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || '';
  const crmWebhookUrl = process.env.CRM_WEBHOOK_URL?.trim() || '';
  const crmWebhookSecret = process.env.CRM_WEBHOOK_SECRET?.trim() || '';

  const referenceId = `PN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  const enquiry = { ...validation.sanitized, referenceId, receivedAt };

  let emailSent = false;
  let webhookSent = false;
  const deliveryErrors: string[] = [];

  if (resendApiKey && contactFromEmail) {
    try {
      const html = `
        <h2>New PIPENEED Enquiry (${escapeHtml(enquiry.referenceId)})</h2>
        <p><strong>Name:</strong> ${escapeHtml(enquiry.fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(enquiry.businessEmail)}</p>
        <p><strong>Company:</strong> ${escapeHtml(enquiry.companyName)}</p>
        <p><strong>Website:</strong> ${escapeHtml(enquiry.website || 'Not provided')}</p>
        <p><strong>Industry:</strong> ${escapeHtml(enquiry.industry)}</p>
        <p><strong>Required Service:</strong> ${escapeHtml(enquiry.requiredService)}</p>
        <p><strong>Monthly Growth Goals:</strong> ${escapeHtml(enquiry.monthlyGoal || 'Not specified')}</p>
        <p><strong>Project Details:</strong><br/>${escapeHtml(enquiry.projectDetails).replace(/\n/g, '<br/>')}</p>
        <p><em>Received at ${escapeHtml(enquiry.receivedAt)}</em></p>
      `;

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [businessEmail],
          reply_to: enquiry.businessEmail,
          subject: `[PIPENEED] ${enquiry.requiredService} — ${enquiry.companyName} (${enquiry.referenceId})`,
          html,
        }),
      });

      if (response.ok) {
        emailSent = true;
      } else {
        const errText = await response.text().catch(() => '');
        console.warn(`[PIPENEED Email] Resend returned ${response.status}: ${errText.slice(0, 240)}`);
        deliveryErrors.push('Email delivery service returned an error.');
      }
    } catch {
      deliveryErrors.push('Email delivery service could not be reached.');
    }
  }

  if (crmWebhookUrl && isSafeWebhookUrl(crmWebhookUrl)) {
    try {
      const payload = JSON.stringify({ source: 'pipeneed_website', ...enquiry });
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (crmWebhookSecret) {
        headers['X-Pipeneed-Signature'] = crypto
          .createHmac('sha256', crmWebhookSecret)
          .update(payload)
          .digest('hex');
      }
      const response = await fetch(crmWebhookUrl, { method: 'POST', headers, body: payload });
      if (response.ok) {
        webhookSent = true;
      } else {
        deliveryErrors.push('CRM webhook returned an error.');
      }
    } catch {
      deliveryErrors.push('CRM webhook could not be reached.');
    }
  }

  const deliveryStatus =
    emailSent && webhookSent
      ? 'email_and_webhook_sent'
      : emailSent
        ? 'email_sent'
        : webhookSent
          ? 'webhook_sent'
          : 'stored_locally';

  const forwardingConfigured = Boolean(
    (resendApiKey && contactFromEmail) || (crmWebhookUrl && isSafeWebhookUrl(crmWebhookUrl)),
  );

  const message =
    emailSent || webhookSent
      ? `Thank you, ${enquiry.fullName}. Your enquiry has been received and forwarded to our team (Reference: ${referenceId}).`
      : forwardingConfigured && deliveryErrors.length > 0
        ? `Your enquiry was received (Reference: ${referenceId}), though automated forwarding did not complete. Please follow up directly at ${businessEmail}.`
        : `Your enquiry was received (Reference: ${referenceId}). Automated email forwarding is not yet configured in this environment — please also send a quick email to ${businessEmail} if urgent.`;

  sendJson(res, 201, {
    ok: true,
    referenceId,
    receivedAt,
    deliveryStatus,
    forwardingConfigured,
    message,
  });
}
