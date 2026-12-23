export interface ContactFormInput {
  fullName: string;
  businessEmail: string;
  companyName: string;
  website: string;
  industry: string;
  requiredService: string;
  monthlyGoal: string;
  projectDetails: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

export interface ContactValidationResult {
  isValid: boolean;
  sanitized: ContactFormInput;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeWebsiteUrl(raw: string): { valid: boolean; normalized: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, normalized: '' };
  }

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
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

export function validateContactForm(input: Partial<ContactFormInput>): ContactValidationResult {
  const sanitized: ContactFormInput = {
    fullName: typeof input.fullName === 'string' ? input.fullName.trim().slice(0, 120) : '',
    businessEmail: typeof input.businessEmail === 'string' ? input.businessEmail.trim().slice(0, 180) : '',
    companyName: typeof input.companyName === 'string' ? input.companyName.trim().slice(0, 140) : '',
    website: typeof input.website === 'string' ? input.website.trim().slice(0, 240) : '',
    industry: typeof input.industry === 'string' ? input.industry.trim().slice(0, 100) : '',
    requiredService: typeof input.requiredService === 'string' ? input.requiredService.trim().slice(0, 140) : '',
    monthlyGoal: typeof input.monthlyGoal === 'string' ? input.monthlyGoal.trim().slice(0, 120) : '',
    projectDetails: typeof input.projectDetails === 'string' ? input.projectDetails.trim().slice(0, 3000) : '',
  };

  const errors: ContactFormErrors = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!EMAIL_PATTERN.test(sanitized.businessEmail)) {
    errors.businessEmail = 'Please enter a valid business email address.';
  }

  if (sanitized.companyName.length < 2) {
    errors.companyName = 'Please enter your company name.';
  }

  const websiteCheck = normalizeWebsiteUrl(sanitized.website);
  if (!websiteCheck.valid) {
    errors.website = 'Please enter a valid website URL (e.g. company.com).';
  } else {
    sanitized.website = websiteCheck.normalized;
  }

  if (!sanitized.industry) {
    errors.industry = 'Please select your industry.';
  }

  if (!sanitized.requiredService) {
    errors.requiredService = 'Please select the service you need.';
  }

  if (sanitized.projectDetails.length < 20) {
    errors.projectDetails = 'Please share at least 20 characters about your goals or project.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    sanitized,
    errors,
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSafeWebhookUrl(raw: string): boolean {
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

    // Block RFC 1918 private IPv4 ranges and link-local addresses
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

export function filterByCategory<T extends { filterCategory: string }>(
  items: T[],
  category: string,
): T[] {
  if (category === 'All') return items;
  return items.filter((item) => item.filterCategory === category);
}
