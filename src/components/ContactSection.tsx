import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  getWhatsappUrl,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
} from '../config/contactLinks';
import { SocialLinks } from './SocialLinks';

interface FieldErrors {
  fullName?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  'Software Development',
  'AI Solutions & Automation',
  'Mobile Application Development',
  'UI/UX Design',
  'Brand Identity',
  'General Inquiry',
] as const;

const BUDGET_OPTIONS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
] as const;

const inputBaseClass =
  'w-full min-h-[46px] rounded-lg border px-4 py-2.5 text-sm text-nj-text placeholder:text-nj-muted bg-nj-bg transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-nj-accent/25';

export const ContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [showDirectFallback, setShowDirectFallback] = useState(false);

  const hasEmail = Boolean(OFFICIAL_EMAIL.trim());
  const directWhatsappUrl = getWhatsappUrl(
    'Hi NOVJAX, I would like to discuss a project.',
  );

  const buildPrefilledWhatsappHref = () =>
    getWhatsappUrl(
      [
        'Hi NOVJAX,',
        `Name: ${fullName.trim() || '-'}`,
        `Work Email: ${email.trim() || '-'}`,
        company.trim() ? `Company: ${company.trim()}` : null,
        service ? `Service: ${service}` : null,
        budget ? `Budget: ${budget}` : null,
        '',
        'Project Details:',
        message.trim() || 'I would like to discuss a project.',
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    );

  const buildPrefilledMailtoHref = () => {
    const subject = `Project Inquiry — ${fullName.trim() || 'NOVJAX Website'}${service ? ` (${service})` : ''}`;
    const body = [
      `Name: ${fullName.trim() || '-'}`,
      `Work Email: ${email.trim() || '-'}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      service ? `Service: ${service}` : null,
      budget ? `Budget: ${budget}` : null,
      '',
      'Project Details:',
      message.trim() || '',
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
    return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const clearError = (field: keyof FieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (fullName.trim().length < 2 || fullName.trim().length > 100) {
      errs.fullName = 'Please enter your full name (2 to 100 characters).';
    }
    const trimmedEmail = email.trim();
    if (
      trimmedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)
    ) {
      errs.email = 'Please enter a valid work email address.';
    }
    if (company.trim().length > 120) {
      errs.company = 'Company name must be 120 characters or fewer.';
    }
    if (!service) {
      errs.service = 'Please select a service.';
    }
    if (message.trim().length < 10 || message.trim().length > 4000) {
      errs.message =
        'Please share details about your project (at least 10 characters).';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');
    setShowDirectFallback(false);

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setStatus('error');
      setFeedback('Please check the highlighted fields and try again.');
      return;
    }

    setFieldErrors({});
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          company: company.trim() || undefined,
          service: service || undefined,
          budget: budget || undefined,
          message: message.trim(),
          website: websiteHoneypot,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors);
        }
        setStatus('error');
        setShowDirectFallback(true);
        setFeedback(
          data?.message ||
            'Could not send automatically right now. You can send your inquiry directly via WhatsApp below.',
        );
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ||
          'Thank you for reaching out. We have received your inquiry and will follow up shortly.',
      );
      setFullName('');
      setEmail('');
      setCompany('');
      setService('');
      setBudget('');
      setMessage('');
      setWebsiteHoneypot('');
    } catch {
      setStatus('error');
      setShowDirectFallback(true);
      setFeedback(
        'Network error while submitting. You can send your inquiry directly via WhatsApp below.',
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-nj-surface-soft py-20 sm:py-28 border-b border-nj-border transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-nj-accent-text">
                GET IN TOUCH
              </p>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-nj-text leading-[1.12] text-balance"
              >
                Let&rsquo;s build something meaningful.
              </h2>
              <p className="text-base text-nj-secondary leading-relaxed max-w-md">
                Share your goals, timeline, or technical challenge. Whether you
                are launching a new product or automating workflows, we would
                gladly discuss how NOVJAX can help.
              </p>
            </div>

            <div className="space-y-3 border-t border-nj-border pt-7">
              {hasEmail && (
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-nj-border bg-nj-surface px-4 py-3.5 hover:border-nj-accent-border transition-colors duration-150"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-nj-accent-soft text-nj-accent-text flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-nj-muted">Email</p>
                      <p className="text-sm font-semibold text-nj-text truncate">
                        {OFFICIAL_EMAIL}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-nj-muted group-hover:text-nj-accent-text group-hover:translate-x-0.5 transition-[color,transform] duration-150 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              )}

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-nj-border bg-nj-surface px-4 py-3.5 hover:border-nj-accent-border transition-colors duration-150"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#16A34A]/10 text-[#16A34A] dark:text-[#4ADE80] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-nj-muted">
                      WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-nj-text tabular-nums truncate">
                      {OFFICIAL_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-nj-muted group-hover:text-nj-accent-text group-hover:translate-x-0.5 transition-[color,transform] duration-150 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="space-y-3 pt-1">
              <p className="text-xs font-semibold text-nj-muted">
                Follow NOVJAX
              </p>
              <SocialLinks
                hideUnconfigured
                ariaLabel="Verified NOVJAX social media profiles"
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-nj-border bg-nj-surface p-6 sm:p-8 lg:p-9 transition-colors">
              {status === 'success' ? (
                <div
                  className="py-8 space-y-5"
                  role="status"
                  aria-live="polite"
                >
                  <div className="w-11 h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-nj-text">
                      Inquiry Received
                    </h3>
                    <p className="text-sm sm:text-base text-nj-secondary leading-relaxed max-w-md">
                      {feedback}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={directWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 px-5 rounded-lg bg-nj-accent hover:bg-nj-accent-hover text-nj-accent-ink text-sm font-semibold transition-colors duration-150"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setFeedback('');
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center px-5 rounded-lg border border-nj-border-strong bg-nj-bg hover:border-nj-accent-border text-nj-text text-sm font-semibold transition-colors duration-150 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteHoneypot}
                      onChange={(e) => setWebsiteHoneypot(e.target.value)}
                    />
                  </div>

                  {status === 'error' && feedback && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="rounded-lg border border-red-500/35 bg-red-500/10 px-4 py-3.5 space-y-3 text-sm text-nj-text"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="w-4 h-4 mt-0.5 text-red-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feedback}</span>
                      </div>
                      {showDirectFallback && (
                        <div className="flex flex-wrap gap-2.5 pl-6">
                          {hasEmail && (
                            <a
                              href={buildPrefilledMailtoHref()}
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-nj-border-strong bg-nj-surface hover:border-nj-accent-border px-4 text-xs font-semibold text-nj-text transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                              Send via Email
                            </a>
                          )}
                          <a
                            href={buildPrefilledWhatsappHref()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] px-4 text-xs font-semibold text-white transition-colors"
                          >
                            <MessageCircle
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            Send via WhatsApp
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-nj-text mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Jane Doe"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearError('fullName');
                        }}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? 'err-name' : undefined
                        }
                        className={`${inputBaseClass} ${
                          fieldErrors.fullName
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-nj-border-strong focus:border-nj-accent'
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p id="err-name" className="mt-1.5 text-xs text-red-500">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-nj-text mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jane@company.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearError('email');
                        }}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? 'err-email' : undefined
                        }
                        className={`${inputBaseClass} ${
                          fieldErrors.email
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-nj-border-strong focus:border-nj-accent'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="err-email" className="mt-1.5 text-xs text-red-500">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="flex items-baseline justify-between text-sm font-medium text-nj-text mb-1.5"
                    >
                      <span>Company / Organization</span>
                      <span className="text-xs font-normal text-nj-muted">
                        Optional
                      </span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      maxLength={120}
                      placeholder="Your company or startup"
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        clearError('company');
                      }}
                      aria-invalid={Boolean(fieldErrors.company)}
                      aria-describedby={
                        fieldErrors.company ? 'err-company' : undefined
                      }
                      className={`${inputBaseClass} ${
                        fieldErrors.company
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-nj-border-strong focus:border-nj-accent'
                      }`}
                    />
                    {fieldErrors.company && (
                      <p id="err-company" className="mt-1.5 text-xs text-red-500">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-nj-text mb-1.5"
                      >
                        Service Interested In
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          clearError('service');
                        }}
                        aria-invalid={Boolean(fieldErrors.service)}
                        aria-describedby={
                          fieldErrors.service ? 'err-service' : undefined
                        }
                        className={`${inputBaseClass} ${
                          service ? 'text-nj-text' : 'text-nj-muted'
                        } ${
                          fieldErrors.service
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-nj-border-strong focus:border-nj-accent'
                        }`}
                      >
                        <option
                          value=""
                          className="bg-nj-surface text-nj-secondary"
                        >
                          Select a service
                        </option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-nj-surface text-nj-text"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.service && (
                        <p
                          id="err-service"
                          className="mt-1.5 text-xs text-red-500"
                        >
                          {fieldErrors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="flex items-baseline justify-between text-sm font-medium text-nj-text mb-1.5"
                      >
                        <span>Project Budget</span>
                        <span className="text-xs font-normal text-nj-muted">
                          Optional
                        </span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={budget}
                        onChange={(e) => {
                          setBudget(e.target.value);
                          clearError('budget');
                        }}
                        aria-invalid={Boolean(fieldErrors.budget)}
                        aria-describedby={
                          fieldErrors.budget ? 'err-budget' : undefined
                        }
                        className={`${inputBaseClass} tabular-nums ${
                          budget ? 'text-nj-text' : 'text-nj-muted'
                        } ${
                          fieldErrors.budget
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-nj-border-strong focus:border-nj-accent'
                        }`}
                      >
                        <option
                          value=""
                          className="bg-nj-surface text-nj-secondary"
                        >
                          Select budget range (USD)
                        </option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-nj-surface text-nj-text"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.budget && (
                        <p
                          id="err-budget"
                          className="mt-1.5 text-xs text-red-500"
                        >
                          {fieldErrors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-sm font-medium text-nj-text mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-details"
                      name="message"
                      required
                      rows={4}
                      maxLength={4000}
                      placeholder="Briefly describe what you are looking to build, key goals, and preferred timeline."
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearError('message');
                      }}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? 'err-details' : undefined
                      }
                      className={`w-full rounded-lg border px-4 py-3 text-sm text-nj-text placeholder:text-nj-muted bg-nj-bg transition-colors duration-150 resize-y focus:outline-none focus:ring-2 focus:ring-nj-accent/25 ${
                        fieldErrors.message
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-nj-border-strong focus:border-nj-accent'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p
                        id="err-details"
                        className="mt-1.5 text-xs text-red-500"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-nj-accent hover:bg-nj-accent-hover disabled:opacity-60 px-6 py-3 text-sm sm:text-base font-semibold text-nj-accent-ink transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nj-accent"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        Submit Inquiry
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
