export const SITE_CONFIG = {
  brandName: 'PIPENEED',
  tagline: 'Research. Connect. Convert.',
  positioning: 'AI-Powered GTM Engineering & B2B Growth Agency',
  businessEmail: 'bilalwrite24@gmail.com',
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '923209635410',
  whatsappDisplay: '+92 320 9635410',
  linkedinUrl: 'https://www.linkedin.com/company/pipeneed',
  instagramUrl: 'https://www.instagram.com/pipeneed__b2b_growth/',
  founderLinkedinUrl: 'https://www.linkedin.com/in/bilal-iqbal-jutt',
  calendlyUrl:
    (import.meta.env.VITE_CALENDLY_URL as string | undefined)?.trim() ||
    'https://calendly.com/bilalwrite24/30min',
  targetMarkets: ['USA', 'UK', 'Canada', 'Australia', 'International'],
  assets: {
    logoMark: '/assets/aistudio/PIPENEED_f60ac21a.jfif',
    founderPortrait: '/assets/aistudio/image_fd0ee2f6.png',
  },
} as const;

export function buildMailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${SITE_CONFIG.businessEmail}${query ? `?${query}` : ''}`;
}

export function getWhatsAppHref(): string | null {
  const digits = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}`;
}

export function getValidCalendlyHref(): string | null {
  if (!SITE_CONFIG.calendlyUrl) return null;
  try {
    const parsed = new URL(SITE_CONFIG.calendlyUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
