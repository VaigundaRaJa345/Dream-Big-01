import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { SEO } from '../components/SEO';
import { BRAND, BUDGET_OPTIONS, SERVICES } from '../data/catalog';
import {
  buildContactPayload,
  hasValidationErrors,
  validateContactForm,
} from '../utils/validation';
import type { ContactFormData, ContactValidationErrors } from '../types';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Multiple Services / Full Digital Retainer',
  'General Consultation',
];

function matchInitialService(param: string): string {
  if (!param) return '';
  const exact = SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase() === param.toLowerCase()
  );
  if (exact) return exact;
  const partial = SERVICE_OPTIONS.find((opt) =>
    opt.toLowerCase().includes(param.toLowerCase())
  );
  return partial || SERVICE_OPTIONS[0];
}

export const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: matchInitialService(initialServiceParam),
    budget: '',
    type: matchInitialService(initialServiceParam) || 'General Consultation',
    message: '',
  });

  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (initialServiceParam) {
      const matched = matchInitialService(initialServiceParam);
      setFormData((prev) => ({
        ...prev,
        service: matched,
        type: matched,
      }));
    }
  }, [initialServiceParam]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'service' ? { type: value } : {}),
    }));
    if (errors[name as keyof ContactValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');

    const validationErrors = validateContactForm(formData);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const payload = buildContactPayload(formData);

      // Preserve existing Google Apps Script integration (text/plain avoids CORS preflight)
      await fetch(BRAND.formEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      setSubmitStatus('success');
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        type: 'General Consultation',
        message: '',
      });
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Us | DB Pro – Dream Big Digital Solutions"
        description="Start a project with Dream Big – Digital Solutions (DB Pro). Reach our team in Chennai for websites, branding, digital marketing, SEO, and CRM automation."
      />

      {/* Contact Header */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-accent mb-4">
              Start a Conversation
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-5">
              Let&apos;s discuss your next digital project.
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Share a few details about your business and what you want to achieve. Our team reviews every inquiry personally and follows up with clear next steps.
            </p>
          </div>
        </div>
      </section>

      <Section className="bg-brand-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Official Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 space-y-7">
              <h2 className="text-xl font-bold text-brand-navy tracking-tight">
                Direct Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-brand-subtle mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-base font-semibold text-brand-navy hover:text-brand-accent transition-colors"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-brand-subtle mb-1">
                      Phone
                    </p>
                    <a
                      href={BRAND.phoneHref}
                      className="text-base font-semibold text-brand-navy hover:text-brand-accent transition-colors"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-brand-subtle mb-1">
                      Business Hours
                    </p>
                    <p className="text-sm font-medium text-brand-text">
                      {BRAND.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-brand-subtle mb-1">
                      Location
                    </p>
                    <p className="text-base font-semibold text-brand-navy">
                      {BRAND.location}
                    </p>
                    <p className="text-xs text-brand-muted mt-0.5">
                      Serving clients across India and international markets.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full min-h-[46px] px-5 py-3 rounded-lg bg-brand-navy text-white text-sm font-medium hover:bg-brand-accent transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-8">
              <h3 className="text-base font-bold text-brand-navy mb-3">
                What happens after you reach out?
              </h3>
              <ol className="space-y-3 text-sm text-brand-muted">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-brand-accent font-medium tabular-nums mt-0.5">
                    01
                  </span>
                  <span>We review your requirements and current digital presence.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-brand-accent font-medium tabular-nums mt-0.5">
                    02
                  </span>
                  <span>We schedule a brief discovery call to align on goals and priorities.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-brand-accent font-medium tabular-nums mt-0.5">
                    03
                  </span>
                  <span>You receive a clear scope, timeline, and transparent proposal.</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Project Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-10">
            {submitStatus === 'success' ? (
              <div
                className="py-12 text-center max-w-md mx-auto"
                role="status"
                aria-live="polite"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-brand-navy tracking-tight mb-3">
                  Inquiry received. Thank you.
                </h2>
                <p className="text-base text-brand-muted leading-relaxed mb-8">
                  We have received your project details. A member of the DB Pro team will review your message and get back to you shortly.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSubmitStatus('idle')}
                >
                  Submit Another Inquiry
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-brand-navy tracking-tight mb-2">
                    Project Enquiry Form
                  </h2>
                  <p className="text-sm text-brand-muted">
                    Fields marked with <span className="text-rose-600">*</span> are required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-brand-navy mb-2"
                      >
                        Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        value={formData.name}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        placeholder="Your full name"
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-brand-text bg-white transition-colors placeholder:text-slate-400 ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-slate-300 focus:border-brand-accent'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-brand-navy mb-2"
                      >
                        Business / Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        placeholder="Company or brand name"
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-brand-text bg-white focus:border-brand-accent transition-colors placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-brand-navy mb-2"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        value={formData.email}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        placeholder="you@company.com"
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-brand-text bg-white transition-colors placeholder:text-slate-400 ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-slate-300 focus:border-brand-accent'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-brand-navy mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        placeholder="+91 98765 43210"
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-brand-text bg-white transition-colors placeholder:text-slate-400 ${
                          errors.phone
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-slate-300 focus:border-brand-accent'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-brand-navy mb-2"
                      >
                        Service Required <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        value={formData.service}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className={`w-full rounded-lg border px-4 py-3 text-sm text-brand-text bg-white transition-colors ${
                          errors.service
                            ? 'border-rose-500 focus:border-rose-600'
                            : 'border-slate-300 focus:border-brand-accent'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="service-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-sm font-medium text-brand-navy mb-2"
                      >
                        Approximate Budget <span className="text-xs font-normal text-brand-subtle">(Optional)</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-brand-text bg-white focus:border-brand-accent transition-colors"
                      >
                        <option value="">Select an estimated range...</option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-brand-navy mb-2"
                    >
                      Project Requirements <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      value={formData.message}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="Tell us about your business, current website or channels, goals, and preferred timeline..."
                      className={`w-full rounded-lg border px-4 py-3 text-sm text-brand-text bg-white transition-colors resize-y placeholder:text-slate-400 ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-600'
                          : 'border-slate-300 focus:border-brand-accent'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitStatus === 'error' && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-800 flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
                      <span>
                        We could not send your inquiry right now. Please try again, or contact us directly at{' '}
                        <a href={`mailto:${BRAND.email}`} className="font-semibold underline">
                          {BRAND.email}
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                    icon={!isSubmitting}
                  >
                    {isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </Section>
    </>
  );
};