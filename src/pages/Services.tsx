import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { ServiceIcon } from '../components/ServiceIcon';
import { PROCESS_STEPS, SERVICES } from '../data/catalog';
import { STUDIO_MEDIA } from '../data/media';

export const Services: React.FC = () => {
  return (
    <>
      <SEO
        title="Services | DB Pro – Dream Big Digital Solutions"
        description="Explore DB Pro's digital agency services: website design and development, landing pages, Meta & Google ads, social media, branding, video production, SEO, and CRM automation."
      />

      {/* Services Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-brand-accent mb-4">
                Services &amp; Capabilities
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-6 max-w-2xl">
                End-to-end digital solutions structured for real business growth.
              </h1>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl mb-8">
                From flagship websites and cohesive brand identities to paid acquisition, SEO, video production, and CRM automation—every service is designed to work as part of one clear digital strategy.
              </p>
              <div className="flex flex-wrap gap-3.5">
                <Button to="/contact" variant="primary" size="lg" icon>
                  Discuss Your Project
                </Button>
                <Button to="/portfolio" variant="outline" size="lg">
                  View Client Work
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={STUDIO_MEDIA.servicesCraft}
                alt="Structured digital design, architecture planning, and creative systems at DB Pro"
                priority
                className="rounded-2xl border border-slate-200/90 aspect-[16/10] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Service Directory */}
      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-brand-accent mb-3">
            Eight Core Disciplines
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15]">
            Explore each capability in detail.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="group rounded-2xl border border-slate-200/90 bg-white p-8 flex flex-col justify-between hover:border-brand-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center">
                    <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-brand-subtle tabular-nums">
                    {service.index} · {service.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-brand-navy tracking-tight mb-3 group-hover:text-brand-accent transition-colors">
                  <Link to={`/services/${service.slug}`}>{service.title}</Link>
                </h3>
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
                  {service.summary}
                </p>

                <div className="border-t border-slate-100 pt-5 mb-7">
                  <p className="text-xs font-semibold text-brand-navy mb-3">
                    Key Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-brand-muted"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-brand-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors"
                >
                  Explore Service
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="text-xs font-medium text-brand-subtle hover:text-brand-accent transition-colors"
                >
                  Inquire about {service.shortTitle}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Process Summary Band */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-brand-accent mb-3">
              How We Deliver
            </p>
            <h2 className="text-3xl font-bold text-brand-navy tracking-tight leading-[1.15] mb-4">
              Disciplined execution across every engagement.
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Whether you need a single focused sprint or a multi-channel digital foundation, every project moves through five clear stages.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
              >
                <span className="font-mono text-xs font-medium text-brand-accent tabular-nums shrink-0 w-10">
                  {step.number}
                </span>
                <h3 className="text-base font-bold text-brand-navy sm:w-36 shrink-0">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        headline="Not Sure Which Service Fits Best?"
        description="Tell us where your business stands today and what you want to improve. We will recommend a clear, practical scope without unnecessary extras."
      />
    </>
  );
};