import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { ServiceIcon } from '../components/ServiceIcon';
import { ErrorPage } from './ErrorPage';
import {
  SERVICES,
  getRelatedProjectsForService,
  getServiceBySlug,
} from '../data/catalog';
import { CLIENT_LOGOS, PROJECT_IMAGES } from '../data/media';

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <ErrorPage code={404} />;
  }

  const relatedProjects = getRelatedProjectsForService(service.slug);
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SEO
        title={`${service.title} | DB Pro Services`}
        description={service.summary}
      />

      {/* 1. Premium Service Hero */}
      <section className="bg-brand-navy text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 text-sm text-indigo-300 font-medium mb-4">
                <span className="font-mono tabular-nums">{service.index}</span>
                <span aria-hidden="true">/</span>
                <span>{service.category}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                {service.title}
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                {service.headline}
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Button
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="inverse"
                size="lg"
                icon
              >
                Inquire About This Service
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clear Service Explanation & 3. Problems We Solve */}
      <Section className="bg-white border-b border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <div className="w-11 h-11 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center mb-6">
              <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight mb-5">
              What this service covers
            </h2>
            <p className="text-base text-brand-muted leading-relaxed mb-6">
              {service.overview}
            </p>
            <p className="text-sm text-brand-subtle leading-relaxed">
              Every engagement is scoped cleanly around your actual business stage, existing assets, and commercial goals—never padded with unnecessary complexity.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-brand-surface p-8">
            <h2 className="text-xl font-bold text-brand-navy tracking-tight mb-5">
              Problems we solve
            </h2>
            <ul className="space-y-4">
              {service.problemsSolved.map((problem) => (
                <li key={problem} className="flex items-start gap-3">
                  <AlertCircle
                    className="w-4 h-4 text-brand-accent shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base text-brand-muted leading-relaxed">
                    {problem}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 4. Our Approach */}
      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand-accent mb-3">
            Our Approach
          </p>
          <h2 className="text-3xl font-bold text-brand-navy tracking-tight leading-[1.15]">
            How we plan and execute {service.shortTitle.toLowerCase()}.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.approach.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200/90 bg-white p-6 flex flex-col"
            >
              <span className="font-mono text-xs font-medium text-brand-accent tabular-nums mb-4">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-brand-navy tracking-tight mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Key Deliverables & 6. Why Choose DB Pro */}
      <Section className="bg-white border-b border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-brand-accent mb-3">
              Key Deliverables
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight mb-8">
              What you receive with this engagement
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.deliverables.map((deliverable) => (
                <div
                  key={deliverable}
                  className="rounded-lg border border-slate-200/90 bg-brand-surface px-5 py-4 flex items-start gap-3"
                >
                  <Check
                    className="w-4 h-4 text-brand-accent shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-brand-text">
                    {deliverable}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-brand-navy text-white p-8 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-indigo-300 mb-3">
                Why Choose DB Pro
              </p>
              <h2 className="text-2xl font-bold text-white tracking-tight mb-6">
                Built for long-term clarity and reliability.
              </h2>
              <ul className="space-y-4">
                {service.whyDbPro.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                    <Check
                      className="w-4 h-4 text-indigo-300 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800">
              <Button
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="inverse"
                size="md"
                icon
                className="w-full"
              >
                Request a Scope &amp; Proposal
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. Relevant Existing Work */}
      {relatedProjects.length > 0 && (
        <Section className="bg-brand-surface border-b border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-brand-accent mb-2">
                Relevant Client Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
                Real partnerships involving {service.shortTitle.toLowerCase()}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors"
            >
              All Projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/portfolio/${project.slug}`}
                className="group rounded-xl border border-slate-200/90 bg-white overflow-hidden hover:border-brand-accent/40 transition-colors flex flex-col"
              >
                <MediaFrame
                  src={PROJECT_IMAGES[project.mediaKey]}
                  alt={`${project.clientName} project showcase`}
                  className="aspect-[16/10] w-full"
                />
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-medium text-brand-accent">
                        {project.industry}
                      </span>
                      <img
                        src={CLIENT_LOGOS[project.mediaKey]}
                        alt={`${project.clientName} logo`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-accent transition-colors mb-2">
                      {project.clientName}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed mb-4">
                      {project.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy group-hover:text-brand-accent transition-colors">
                    View Project
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* 8. FAQ Section */}
      <Section className="bg-white border-b border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-brand-accent mb-3">
              Common Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight mb-4">
              Frequently asked about {service.shortTitle.toLowerCase()}
            </h2>
            <p className="text-sm text-brand-muted leading-relaxed">
              Have a specific requirement not covered here? Reach out directly and we will give you a straightforward answer.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-semibold text-base text-brand-navy hover:text-brand-accent transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-subtle shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-brand-accent' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base text-brand-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Explore Related Services */}
      <Section className="bg-brand-surface">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-xl font-bold text-brand-navy tracking-tight">
            Other DB Pro Services
          </h2>
          <Link
            to="/services"
            className="text-sm font-medium text-brand-accent hover:text-brand-secondary transition-colors"
          >
            View all services
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherServices.map((item) => (
            <Link
              key={item.slug}
              to={`/services/${item.slug}`}
              className="group rounded-xl border border-slate-200/90 bg-white p-6 hover:border-brand-accent/40 transition-colors"
            >
              <p className="font-mono text-xs text-brand-subtle tabular-nums mb-2">
                {item.index} · {item.category}
              </p>
              <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-accent transition-colors mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-brand-muted leading-relaxed">
                {item.summary}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* 9. Strong CTA */}
      <CTASection
        headline={`Ready to Plan Your ${service.shortTitle} Project?`}
        description="Share your current goals and timeline with our team. We will prepare a structured, practical plan tailored to your business."
        primaryTo={`/contact?service=${encodeURIComponent(service.title)}`}
        primaryLabel={`Discuss ${service.shortTitle}`}
      />
    </>
  );
};
