import { useState } from 'react';
import {
  SITE_CONFIG,
  buildMailtoHref,
  getValidCalendlyHref,
  getWhatsAppHref,
} from '../config/site';

export function Footer() {
  const [logoError, setLogoError] = useState(false);
  const year = new Date().getFullYear();
  const whatsappHref = getWhatsAppHref();
  const calendlyHref = getValidCalendlyHref();

  return (
    <footer className="bg-[#091426] border-t border-white/10 py-14">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              {!logoError ? (
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white overflow-hidden shrink-0">
                  <img
                    src={SITE_CONFIG.assets.logoMark}
                    alt="PIPENEED"
                    className="h-7 w-7 object-contain"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                  />
                </span>
              ) : (
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#1B84E1] text-white font-display font-bold text-sm">
                  P
                </span>
              )}
              <span className="font-display text-[19px] font-bold tracking-[0.06em] text-white">
                {SITE_CONFIG.brandName}
              </span>
            </a>

            <p className="mt-4 text-[14px] font-medium text-[#D6B46A]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-[#E9EDF3]/68 max-w-[40ch]">
              {SITE_CONFIG.positioning}. Helping B2B technology companies turn market signals into
              structured, scalable sales pipelines.
            </p>
            <p className="mt-4 text-[12.5px] text-[#E9EDF3]/52">
              {SITE_CONFIG.targetMarkets.join(' · ')}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="font-display text-[14px] font-semibold text-white mb-4">Navigation</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-[14px] text-[#E9EDF3]/70">
              <li>
                <a href="#home" className="hover:text-[#D6B46A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#D6B46A] transition-colors">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D6B46A] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#D6B46A] transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#D6B46A] transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D6B46A] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#insights" className="hover:text-[#D6B46A] transition-colors">
                  Insights
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D6B46A] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-3">
            <p className="font-display text-[14px] font-semibold text-white mb-4">Connect</p>
            <ul className="space-y-2.5 text-[14px] text-[#E9EDF3]/70">
              <li>
                <a
                  href={buildMailtoHref('PIPENEED Enquiry')}
                  className="hover:text-[#D6B46A] transition-colors break-all"
                >
                  {SITE_CONFIG.businessEmail}
                </a>
              </li>
              {whatsappHref && (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#13C2F3] transition-colors"
                  >
                    WhatsApp — {SITE_CONFIG.whatsappDisplay}
                  </a>
                </li>
              )}
              {calendlyHref && (
                <li>
                  <a
                    href={calendlyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D6B46A] transition-colors"
                  >
                    Book 30-Min Strategy Call
                  </a>
                </li>
              )}
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D6B46A] transition-colors"
                >
                  LinkedIn — PIPENEED
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D6B46A] transition-colors"
                >
                  Instagram — @pipeneed__b2b_growth
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.founderLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D6B46A] transition-colors"
                >
                  Bilal Iqbal (Co-Founder)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#E9EDF3]/52">
          <p>&copy; {year} PIPENEED. All rights reserved.</p>
          <p>Built with transparency — no fabricated testimonials or metrics.</p>
        </div>
      </div>
    </footer>
  );
}
