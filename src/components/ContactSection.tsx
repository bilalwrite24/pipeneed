import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Mail,
  Linkedin,
  Instagram,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import {
  INDUSTRY_OPTIONS,
  MONTHLY_GOAL_OPTIONS,
  SERVICES,
} from '../data/siteData';
import {
  buildMailtoHref,
  getValidCalendlyHref,
  getWhatsAppHref,
  SITE_CONFIG,
} from '../config/site';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from '../utils/contactValidation';

interface ContactSectionProps {
  preselectedService: string;
  onBookCall: () => void;
}

interface SubmissionResult {
  referenceId: string;
  message: string;
  forwardingConfigured: boolean;
  deliveryStatus: string;
  summary: ContactFormInput;
}

const INITIAL_FORM: ContactFormInput = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  website: '',
  industry: '',
  requiredService: '',
  monthlyGoal: '',
  projectDetails: '',
};

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Strategy Call / Discovery',
  'Custom GTM Project',
];

export function ContactSection({ preselectedService, onBookCall }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const calendlyHref = getValidCalendlyHref();
  const whatsappHref = getWhatsAppHref();

  useEffect(() => {
    if (!preselectedService) return;
    setForm((prev) => ({ ...prev, requiredService: preselectedService }));
    setErrors((prev) => ({ ...prev, requiredService: undefined }));
    setResult(null);
  }, [preselectedService]);

  const updateField = <K extends keyof ContactFormInput>(key: K, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateContactForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors(data.fieldErrors as ContactFormErrors);
        }
        setSubmitError(
          data?.error ||
            `We could not process your enquiry right now. Please email us directly at ${SITE_CONFIG.businessEmail}.`,
        );
        return;
      }

      setResult({
        referenceId: data.referenceId,
        message: data.message,
        forwardingConfigured: Boolean(data.forwardingConfigured),
        deliveryStatus: data.deliveryStatus || 'stored_locally',
        summary: validation.sanitized,
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(
        `Network error: your enquiry did not reach our server. Please check your connection or email ${SITE_CONFIG.businessEmail} directly.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-md border bg-[#091426] px-3.5 py-2.5 text-[14.5px] text-white placeholder:text-[#E9EDF3]/38 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400/80 focus:border-rose-400 focus:ring-rose-400/40'
        : 'border-white/15 focus:border-[#D6B46A] focus:ring-[#D6B46A]/35'
    }`;

  return (
    <>
      {/* Final Conversion CTA Band */}
      <section className="py-20 lg:py-24 bg-[#091426] border-t border-white/[0.07] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D6B46A]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[680px] rounded-full bg-[#D6B46A]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[900px] px-5 sm:px-6 lg:px-8 text-center">
          <p className="text-[13px] font-medium text-[#D6B46A] mb-3">
            {SITE_CONFIG.tagline}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
            Your Next Growth System Starts Here.
          </h2>
          <p className="mt-5 text-[16.5px] leading-[1.68] text-[#E9EDF3]/80 max-w-[54ch] mx-auto">
            Let&apos;s understand your business, identify your opportunities and build a smarter
            path to growth.
          </p>
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={onBookCall}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[14.5px] font-semibold text-[#091426] bg-gradient-to-r from-[#F0DDB0] via-[#D6B46A] to-[#C29B48] hover:brightness-105 rounded-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D097] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091426]"
            >
              Book Your Strategy Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Enquiry Section */}
      <section
        id="contact"
        className="py-20 lg:py-28 bg-[#101D35] border-t border-white/[0.07]"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Contact</p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                Start a Conversation With PIPENEED.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#E9EDF3]/76 max-w-[46ch]">
                Share your target market, current workflow, and what you want to build. We respond
                with practical thoughts on scope, research depth, and potential pilot options.
              </p>

              <div className="mt-9 space-y-5 border-t border-white/10 pt-7">
                <a
                  href={buildMailtoHref('PIPENEED Strategy Enquiry')}
                  className="flex items-start gap-3.5 group"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#091426] border border-white/10 text-[#D6B46A] shrink-0">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12.5px] text-[#E9EDF3]/58">Business Email</p>
                    <p className="text-[15px] font-medium text-white group-hover:text-[#D6B46A] transition-colors">
                      {SITE_CONFIG.businessEmail}
                    </p>
                  </div>
                </a>

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#091426] border border-white/10 text-[#13C2F3] shrink-0">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[12.5px] text-[#E9EDF3]/58">WhatsApp</p>
                      <p className="text-[15px] font-medium text-white group-hover:text-[#13C2F3] transition-colors inline-flex items-center gap-1">
                        {SITE_CONFIG.whatsappNumber === '923209635410'
                          ? SITE_CONFIG.whatsappDisplay
                          : SITE_CONFIG.whatsappNumber}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#091426] border border-white/10 text-[#E9EDF3]/45 shrink-0">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[12.5px] text-[#E9EDF3]/58">WhatsApp</p>
                      <p className="text-[14px] text-[#E9EDF3]/65">
                        Available upon request — reach out by email or LinkedIn first.
                      </p>
                    </div>
                  </div>
                )}

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#091426] border border-white/10 text-[#3B9DF5] shrink-0">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12.5px] text-[#E9EDF3]/58">LinkedIn</p>
                    <p className="text-[15px] font-medium text-white group-hover:text-[#3B9DF5] transition-colors inline-flex items-center gap-1">
                      linkedin.com/company/pipeneed
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#091426] border border-white/10 text-[#D6B46A] shrink-0">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12.5px] text-[#E9EDF3]/58">Instagram</p>
                    <p className="text-[15px] font-medium text-white group-hover:text-[#D6B46A] transition-colors inline-flex items-center gap-1">
                      @pipeneed__b2b_growth
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-[13px] leading-[1.6] text-[#E9EDF3]/60">
                {calendlyHref ? (
                  <a
                    href={calendlyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D6B46A] hover:text-[#F0DDB0] font-medium"
                  >
                    Open Calendly Booking Page
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p>
                    Strategy calls are scheduled directly following your enquiry. We respond with
                    proposed times aligned to your timezone.
                  </p>
                )}
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/12 bg-[#0B172C] p-6 sm:p-8">
                {result ? (
                  <div className="py-4" role="status" aria-live="polite" data-testid="contact-success">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-[24px] font-semibold text-white">
                      Enquiry Received
                    </h3>
                    <p className="mt-2 font-mono text-[13px] text-[#D6B46A]">
                      Reference ID: {result.referenceId}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.68] text-[#E9EDF3]/84">
                      {result.message}
                    </p>

                    <div className="mt-6 rounded-lg border border-white/10 bg-[#091426] p-4 text-[13.5px] space-y-1.5 text-[#E9EDF3]/78">
                      <p>
                        <span className="text-[#E9EDF3]/55">Company:</span>{' '}
                        {result.summary.companyName}
                      </p>
                      <p>
                        <span className="text-[#E9EDF3]/55">Service:</span>{' '}
                        {result.summary.requiredService}
                      </p>
                      <p>
                        <span className="text-[#E9EDF3]/55">Delivery status:</span>{' '}
                        {result.deliveryStatus.replace(/_/g, ' ')}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {result.deliveryStatus === 'stored_locally' && (
                        <a
                          href={buildMailtoHref(
                            `[PIPENEED ${result.referenceId}] ${result.summary.requiredService} — ${result.summary.companyName}`,
                            `Name: ${result.summary.fullName}\nEmail: ${result.summary.businessEmail}\nCompany: ${result.summary.companyName}\nWebsite: ${result.summary.website || 'N/A'}\nIndustry: ${result.summary.industry}\nService: ${result.summary.requiredService}\nGoal: ${result.summary.monthlyGoal || 'N/A'}\n\nDetails:\n${result.summary.projectDetails}`,
                          )}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-[#091426] bg-gradient-to-r from-[#F0DDB0] via-[#D6B46A] to-[#C29B48] rounded-md"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Send Copy via Email
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setResult(null)}
                        className="px-5 py-2.5 text-[14px] font-medium text-white border border-white/15 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-lg border border-rose-400/40 bg-rose-500/10 p-4 text-[14px] text-rose-100"
                      >
                        <AlertCircle className="h-5 w-5 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                        >
                          Full name *
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.fullName)}
                          className={inputBaseClass(Boolean(errors.fullName))}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-[12.5px] text-rose-300">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-businessEmail"
                          className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                        >
                          Business email *
                        </label>
                        <input
                          id="contact-businessEmail"
                          name="businessEmail"
                          type="email"
                          autoComplete="email"
                          value={form.businessEmail}
                          onChange={(e) => updateField('businessEmail', e.target.value)}
                          placeholder="you@company.com"
                          aria-invalid={Boolean(errors.businessEmail)}
                          className={inputBaseClass(Boolean(errors.businessEmail))}
                        />
                        {errors.businessEmail && (
                          <p className="mt-1.5 text-[12.5px] text-rose-300">
                            {errors.businessEmail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-companyName"
                          className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                        >
                          Company name *
                        </label>
                        <input
                          id="contact-companyName"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          value={form.companyName}
                          onChange={(e) => updateField('companyName', e.target.value)}
                          placeholder="Company Inc."
                          aria-invalid={Boolean(errors.companyName)}
                          className={inputBaseClass(Boolean(errors.companyName))}
                        />
                        {errors.companyName && (
                          <p className="mt-1.5 text-[12.5px] text-rose-300">
                            {errors.companyName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-website"
                          className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                        >
                          Website
                        </label>
                        <input
                          id="contact-website"
                          name="website"
                          type="url"
                          value={form.website}
                          onChange={(e) => updateField('website', e.target.value)}
                          placeholder="company.com"
                          aria-invalid={Boolean(errors.website)}
                          className={inputBaseClass(Boolean(errors.website))}
                        />
                        {errors.website && (
                          <p className="mt-1.5 text-[12.5px] text-rose-300">{errors.website}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-industry"
                          className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                        >
                          Industry *
                        </label>
                        <select
                          id="contact-industry"
                          name="industry"
                          value={form.industry}
                          onChange={(e) => updateField('industry', e.target.value)}
                          aria-invalid={Boolean(errors.industry)}
                          className={inputBaseClass(Boolean(errors.industry))}
                        >
                          <option value="">Select industry</option>
                          {INDUSTRY_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.industry && (
                          <p className="mt-1.5 text-[12.5px] text-rose-300">{errors.industry}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-requiredService"
                          className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                        >
                          Required service *
                        </label>
                        <select
                          id="contact-requiredService"
                          name="requiredService"
                          value={form.requiredService}
                          onChange={(e) => updateField('requiredService', e.target.value)}
                          aria-invalid={Boolean(errors.requiredService)}
                          className={inputBaseClass(Boolean(errors.requiredService))}
                        >
                          <option value="">Select service</option>
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.requiredService && (
                          <p className="mt-1.5 text-[12.5px] text-rose-300">
                            {errors.requiredService}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-monthlyGoal"
                        className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                      >
                        Monthly growth goals
                      </label>
                      <select
                        id="contact-monthlyGoal"
                        name="monthlyGoal"
                        value={form.monthlyGoal}
                        onChange={(e) => updateField('monthlyGoal', e.target.value)}
                        className={inputBaseClass(false)}
                      >
                        <option value="">Select primary goal (optional)</option>
                        {MONTHLY_GOAL_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-projectDetails"
                        className="block text-[13.5px] font-medium text-[#E9EDF3]/88 mb-1.5"
                      >
                        Project details *
                      </label>
                      <textarea
                        id="contact-projectDetails"
                        name="projectDetails"
                        rows={4}
                        value={form.projectDetails}
                        onChange={(e) => updateField('projectDetails', e.target.value)}
                        placeholder="Describe your target buyers, markets, current tools, or what you'd like to build."
                        aria-invalid={Boolean(errors.projectDetails)}
                        className={inputBaseClass(Boolean(errors.projectDetails))}
                      />
                      {errors.projectDetails && (
                        <p className="mt-1.5 text-[12.5px] text-rose-300">
                          {errors.projectDetails}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-semibold text-[#091426] bg-gradient-to-r from-[#F0DDB0] via-[#D6B46A] to-[#C29B48] hover:brightness-105 disabled:opacity-65 disabled:cursor-not-allowed rounded-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D097]"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Submitting Enquiry...
                          </>
                        ) : (
                          <>
                            Submit Enquiry
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <p className="text-[12.5px] text-[#E9EDF3]/55">
                        Direct enquiry · Server-validated submission
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
