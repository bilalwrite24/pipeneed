// server.ts
import "dotenv/config";
import express from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// src/utils/contactValidation.ts
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function normalizeWebsiteUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, normalized: "" };
  }
  const lower = trimmed.toLowerCase();
  if (lower.startsWith("javascript:") || lower.startsWith("data:") || lower.startsWith("vbscript:")) {
    return { valid: false, normalized: "" };
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return { valid: false, normalized: "" };
    }
    if (!url.hostname || !url.hostname.includes(".")) {
      return { valid: false, normalized: "" };
    }
    return { valid: true, normalized: url.toString() };
  } catch {
    return { valid: false, normalized: "" };
  }
}
function validateContactForm(input) {
  const sanitized = {
    fullName: typeof input.fullName === "string" ? input.fullName.trim().slice(0, 120) : "",
    businessEmail: typeof input.businessEmail === "string" ? input.businessEmail.trim().slice(0, 180) : "",
    companyName: typeof input.companyName === "string" ? input.companyName.trim().slice(0, 140) : "",
    website: typeof input.website === "string" ? input.website.trim().slice(0, 240) : "",
    industry: typeof input.industry === "string" ? input.industry.trim().slice(0, 100) : "",
    requiredService: typeof input.requiredService === "string" ? input.requiredService.trim().slice(0, 140) : "",
    monthlyGoal: typeof input.monthlyGoal === "string" ? input.monthlyGoal.trim().slice(0, 120) : "",
    projectDetails: typeof input.projectDetails === "string" ? input.projectDetails.trim().slice(0, 3e3) : ""
  };
  const errors = {};
  if (sanitized.fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!EMAIL_PATTERN.test(sanitized.businessEmail)) {
    errors.businessEmail = "Please enter a valid business email address.";
  }
  if (sanitized.companyName.length < 2) {
    errors.companyName = "Please enter your company name.";
  }
  const websiteCheck = normalizeWebsiteUrl(sanitized.website);
  if (!websiteCheck.valid) {
    errors.website = "Please enter a valid website URL (e.g. company.com).";
  } else {
    sanitized.website = websiteCheck.normalized;
  }
  if (!sanitized.industry) {
    errors.industry = "Please select your industry.";
  }
  if (!sanitized.requiredService) {
    errors.requiredService = "Please select the service you need.";
  }
  if (sanitized.projectDetails.length < 20) {
    errors.projectDetails = "Please share at least 20 characters about your goals or project.";
  }
  return {
    isValid: Object.keys(errors).length === 0,
    sanitized,
    errors
  };
}
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function isSafeWebhookUrl(raw) {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0" || host === "::1" || host === "[::1]" || host === "169.254.169.254" || host.endsWith(".local") || host.endsWith(".internal")) {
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

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var PORT = Number(process.env.PORT) || 3e3;
var BUSINESS_EMAIL = process.env.BUSINESS_EMAIL?.trim() || "bilalwrite24@gmail.com";
var RESEND_API_KEY = process.env.RESEND_API_KEY?.trim() || "";
var CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL?.trim() || "";
var CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL?.trim() || "";
var CRM_WEBHOOK_SECRET = process.env.CRM_WEBHOOK_SECRET?.trim() || "";
var MAX_STORED_ENQUIRIES = 200;
var enquiryLog = [];
var RATE_WINDOW_MS = 10 * 60 * 1e3;
var RATE_MAX_REQUESTS = 6;
var ipRequests = /* @__PURE__ */ new Map();
function isRateLimited(ip) {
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
function generateReferenceId() {
  return `PN-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}
async function sendResendEmail(enquiry) {
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL) return false;
  const html = `
    <h2>New PIPENEED Enquiry (${escapeHtml(enquiry.referenceId)})</h2>
    <p><strong>Name:</strong> ${escapeHtml(enquiry.fullName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(enquiry.businessEmail)}</p>
    <p><strong>Company:</strong> ${escapeHtml(enquiry.companyName)}</p>
    <p><strong>Website:</strong> ${escapeHtml(enquiry.website || "Not provided")}</p>
    <p><strong>Industry:</strong> ${escapeHtml(enquiry.industry)}</p>
    <p><strong>Required Service:</strong> ${escapeHtml(enquiry.requiredService)}</p>
    <p><strong>Monthly Growth Goals:</strong> ${escapeHtml(enquiry.monthlyGoal || "Not specified")}</p>
    <p><strong>Project Details:</strong><br/>${escapeHtml(enquiry.projectDetails).replace(/\n/g, "<br/>")}</p>
    <p><em>Received at ${escapeHtml(enquiry.receivedAt)}</em></p>
  `;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [BUSINESS_EMAIL],
      reply_to: enquiry.businessEmail,
      subject: `[PIPENEED] ${enquiry.requiredService} \u2014 ${enquiry.companyName} (${enquiry.referenceId})`,
      html
    })
  });
  return response.ok;
}
async function sendCrmWebhook(enquiry) {
  if (!CRM_WEBHOOK_URL || !isSafeWebhookUrl(CRM_WEBHOOK_URL)) return false;
  const payload = JSON.stringify({
    source: "pipeneed_website",
    referenceId: enquiry.referenceId,
    receivedAt: enquiry.receivedAt,
    fullName: enquiry.fullName,
    businessEmail: enquiry.businessEmail,
    companyName: enquiry.companyName,
    website: enquiry.website,
    industry: enquiry.industry,
    requiredService: enquiry.requiredService,
    monthlyGoal: enquiry.monthlyGoal,
    projectDetails: enquiry.projectDetails
  });
  const headers = {
    "Content-Type": "application/json"
  };
  if (CRM_WEBHOOK_SECRET) {
    headers["X-Pipeneed-Signature"] = crypto.createHmac("sha256", CRM_WEBHOOK_SECRET).update(payload).digest("hex");
  }
  const response = await fetch(CRM_WEBHOOK_URL, {
    method: "POST",
    headers,
    body: payload
  });
  return response.ok;
}
async function startServer() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(express.json({ limit: "64kb" }));
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      emailConfigured: Boolean(RESEND_API_KEY && CONTACT_FROM_EMAIL),
      webhookConfigured: Boolean(CRM_WEBHOOK_URL && isSafeWebhookUrl(CRM_WEBHOOK_URL))
    });
  });
  app.post("/api/contact", async (req, res) => {
    const clientIp = req.ip || "unknown";
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: "Too many enquiries submitted from this address. Please try again in a few minutes."
      });
      return;
    }
    if (!req.body || typeof req.body !== "object") {
      res.status(400).json({
        ok: false,
        error: "Invalid request body."
      });
      return;
    }
    const validation = validateContactForm(req.body);
    if (!validation.isValid) {
      res.status(400).json({
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors: validation.errors
      });
      return;
    }
    const referenceId = generateReferenceId();
    const receivedAt = (/* @__PURE__ */ new Date()).toISOString();
    const enquiry = {
      ...validation.sanitized,
      referenceId,
      receivedAt,
      deliveryStatus: "stored_locally"
    };
    let emailSent = false;
    let webhookSent = false;
    const deliveryErrors = [];
    if (RESEND_API_KEY && CONTACT_FROM_EMAIL) {
      try {
        emailSent = await sendResendEmail(enquiry);
        if (!emailSent) deliveryErrors.push("Email delivery service returned an error.");
      } catch {
        deliveryErrors.push("Email delivery service could not be reached.");
      }
    }
    if (CRM_WEBHOOK_URL && isSafeWebhookUrl(CRM_WEBHOOK_URL)) {
      try {
        webhookSent = await sendCrmWebhook(enquiry);
        if (!webhookSent) deliveryErrors.push("CRM webhook returned an error.");
      } catch {
        deliveryErrors.push("CRM webhook could not be reached.");
      }
    }
    if (emailSent && webhookSent) {
      enquiry.deliveryStatus = "email_and_webhook_sent";
    } else if (emailSent) {
      enquiry.deliveryStatus = "email_sent";
    } else if (webhookSent) {
      enquiry.deliveryStatus = "webhook_sent";
    } else {
      enquiry.deliveryStatus = "stored_locally";
    }
    enquiryLog.unshift(enquiry);
    if (enquiryLog.length > MAX_STORED_ENQUIRIES) {
      enquiryLog.length = MAX_STORED_ENQUIRIES;
    }
    console.info(
      `[PIPENEED Enquiry] ref=${referenceId} company="${enquiry.companyName}" service="${enquiry.requiredService}" delivery=${enquiry.deliveryStatus}`
    );
    const forwardingConfigured = Boolean(
      RESEND_API_KEY && CONTACT_FROM_EMAIL || CRM_WEBHOOK_URL && isSafeWebhookUrl(CRM_WEBHOOK_URL)
    );
    const message = emailSent || webhookSent ? `Thank you, ${enquiry.fullName}. Your enquiry has been received and forwarded to our team (Reference: ${referenceId}).` : forwardingConfigured && deliveryErrors.length > 0 ? `Your enquiry was received and logged on this server (Reference: ${referenceId}), though automated forwarding did not complete. Please follow up directly at ${BUSINESS_EMAIL}.` : `Your enquiry was received and logged on this server (Reference: ${referenceId}). Automated email forwarding is not yet configured in this environment \u2014 please also send a quick email to ${BUSINESS_EMAIL} if urgent.`;
    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      deliveryStatus: enquiry.deliveryStatus,
      forwardingConfigured,
      message
    });
  });
  const isProd = process.env.NODE_ENV === "production";
  const distDir = path.resolve(__dirname, "dist");
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.use((req, res) => {
      if (req.path.startsWith("/api/")) {
        res.status(404).json({ ok: false, error: "Endpoint not found." });
        return;
      }
      res.sendFile(path.join(distDir, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PIPENEED server running on http://localhost:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start PIPENEED server:", err);
  process.exit(1);
});
