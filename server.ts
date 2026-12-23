import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  escapeHtml,
  isSafeWebhookUrl,
  validateContactForm,
  type ContactFormInput,
} from './src/utils/contactValidation';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const BUSINESS_EMAIL = process.env.BUSINESS_EMAIL?.trim() || 'bilalwrite24@gmail.com';
const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim() || '';
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL?.trim() || '';
const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL?.trim() || '';
const CRM_WEBHOOK_SECRET = process.env.CRM_WEBHOOK_SECRET?.trim() || '';

interface StoredEnquiry extends ContactFormInput {
  referenceId: string;
  receivedAt: string;
  deliveryStatus: 'stored_locally' | 'email_sent' | 'webhook_sent' | 'email_and_webhook_sent';
}

const MAX_STORED_ENQUIRIES = 200;
const enquiryLog: StoredEnquiry[] = [];

// Sliding-window rate limiter per client IP (max 6 submissions per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const ipRequests = new Map<string, number[]>();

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

function generateReferenceId(): string {
  return `PN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

async function sendResendEmail(enquiry: StoredEnquiry): Promise<boolean> {
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL) return false;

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
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [BUSINESS_EMAIL],
      reply_to: enquiry.businessEmail,
      subject: `[PIPENEED] ${enquiry.requiredService} — ${enquiry.companyName} (${enquiry.referenceId})`,
      html,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.warn(`[PIPENEED Email] Resend returned ${response.status}: ${errText.slice(0, 240)}`);
    return false;
  }

  return true;
}

async function sendCrmWebhook(enquiry: StoredEnquiry): Promise<boolean> {
  if (!CRM_WEBHOOK_URL || !isSafeWebhookUrl(CRM_WEBHOOK_URL)) return false;

  const payload = JSON.stringify({
    source: 'pipeneed_website',
    referenceId: enquiry.referenceId,
    receivedAt: enquiry.receivedAt,
    fullName: enquiry.fullName,
    businessEmail: enquiry.businessEmail,
    companyName: enquiry.companyName,
    website: enquiry.website,
    industry: enquiry.industry,
    requiredService: enquiry.requiredService,
    monthlyGoal: enquiry.monthlyGoal,
    projectDetails: enquiry.projectDetails,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (CRM_WEBHOOK_SECRET) {
    headers['X-Pipeneed-Signature'] = crypto
      .createHmac('sha256', CRM_WEBHOOK_SECRET)
      .update(payload)
      .digest('hex');
  }

  const response = await fetch(CRM_WEBHOOK_URL, {
    method: 'POST',
    headers,
    body: payload,
  });

  return response.ok;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      emailConfigured: Boolean(RESEND_API_KEY && CONTACT_FROM_EMAIL),
      webhookConfigured: Boolean(CRM_WEBHOOK_URL && isSafeWebhookUrl(CRM_WEBHOOK_URL)),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted from this address. Please try again in a few minutes.',
      });
      return;
    }

    if (!req.body || typeof req.body !== 'object') {
      res.status(400).json({
        ok: false,
        error: 'Invalid request body.',
      });
      return;
    }

    const validation = validateContactForm(req.body);
    if (!validation.isValid) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const referenceId = generateReferenceId();
    const receivedAt = new Date().toISOString();
    const enquiry: StoredEnquiry = {
      ...validation.sanitized,
      referenceId,
      receivedAt,
      deliveryStatus: 'stored_locally',
    };

    let emailSent = false;
    let webhookSent = false;
    const deliveryErrors: string[] = [];

    if (RESEND_API_KEY && CONTACT_FROM_EMAIL) {
      try {
        emailSent = await sendResendEmail(enquiry);
        if (!emailSent) deliveryErrors.push('Email delivery service returned an error.');
      } catch {
        deliveryErrors.push('Email delivery service could not be reached.');
      }
    }

    if (CRM_WEBHOOK_URL && isSafeWebhookUrl(CRM_WEBHOOK_URL)) {
      try {
        webhookSent = await sendCrmWebhook(enquiry);
        if (!webhookSent) deliveryErrors.push('CRM webhook returned an error.');
      } catch {
        deliveryErrors.push('CRM webhook could not be reached.');
      }
    }

    if (emailSent && webhookSent) {
      enquiry.deliveryStatus = 'email_and_webhook_sent';
    } else if (emailSent) {
      enquiry.deliveryStatus = 'email_sent';
    } else if (webhookSent) {
      enquiry.deliveryStatus = 'webhook_sent';
    } else {
      enquiry.deliveryStatus = 'stored_locally';
    }

    enquiryLog.unshift(enquiry);
    if (enquiryLog.length > MAX_STORED_ENQUIRIES) {
      enquiryLog.length = MAX_STORED_ENQUIRIES;
    }

    console.info(
      `[PIPENEED Enquiry] ref=${referenceId} company="${enquiry.companyName}" service="${enquiry.requiredService}" delivery=${enquiry.deliveryStatus}`,
    );

    const forwardingConfigured = Boolean(
      (RESEND_API_KEY && CONTACT_FROM_EMAIL) || (CRM_WEBHOOK_URL && isSafeWebhookUrl(CRM_WEBHOOK_URL)),
    );

    const message = emailSent || webhookSent
      ? `Thank you, ${enquiry.fullName}. Your enquiry has been received and forwarded to our team (Reference: ${referenceId}).`
      : forwardingConfigured && deliveryErrors.length > 0
        ? `Your enquiry was received and logged on this server (Reference: ${referenceId}), though automated forwarding did not complete. Please follow up directly at ${BUSINESS_EMAIL}.`
        : `Your enquiry was received and logged on this server (Reference: ${referenceId}). Automated email forwarding is not yet configured in this environment — please also send a quick email to ${BUSINESS_EMAIL} if urgent.`;

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      deliveryStatus: enquiry.deliveryStatus,
      forwardingConfigured,
      message,
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.use((req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Endpoint not found.' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  if (!process.env.VERCEL) {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`PIPENEED server running on http://localhost:${PORT}`);
    });
  }

  return app;
}

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start PIPENEED server:', err);
    process.exit(1);
  });
}
