import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { CLIENTS, getServicesBySlugs } from '../data/catalog';
import { CLIENT_LOGOS, PROJECT_IMAGES } from '../data/media';

export const Clients: React.FC = () => {
  return (
    <>
      <SEO
        title="Clients | DB Pro – Dream Big Digital Solutions"
        description="Discover the businesses and brands that partner with Dream Big – Digital Solutions (DB Pro) including Future Fortune, Valli Enterprises | Softyn, and AbhiVairavan."
      />

      {/* Clients Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-accent mb-4">
              Client Portfolio &amp; Partnerships
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-6">
              Trusted by real businesses building stronger digital presence.
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              We collaborate with ambitious organizations across education consulting, water treatment solutions, and architectural retail—helping them communicate clearly, stand out credibly, and connect with their audiences.
            </p>
          </div>
        </div>
      </section>

      {/* Equal-Importance Client Logo Wall */}
      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-brand-accent mb-2">
              Verified Client Brands
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
              Organizations we partner with
            </h2>
          </div>
          <p className="text-sm text-brand-muted max-w-md">
            Every logo represents an active or completed brand, marketing, and digital engagement delivered by DB Pro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENTS.map((client) => (
            <Link
              key={client.slug}
              to={`/portfolio/${client.projectSlug}`}
              className="group rounded-xl border border-slate-200/90 bg-white p-8 flex flex-col items-center justify-center text-center hover:border-brand-accent/40 transition-colors"
            >
              <div className="h-24 w-full flex items-center justify-center mb-5">
                <img
                  src={CLIENT_LOGOS[client.mediaKey]}
                  alt={`${client.name} official logo`}
                  referrerPolicy="no-referrer"
                  className="max-h-20 max-w-[230px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>
              <p className="text-base font-bold text-brand-navy group-hover:text-brand-accent transition-colors">
                {client.name}
              </p>
              <p className="text-xs text-brand-subtle mt-1">
                {client.sectorCategory} · {client.industry}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Detailed Featured Client Showcases */}
      <Section className="bg-white border-b border-slate-100">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-brand-accent mb-3">
            Featured Client Spotlights
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15]">
            How we support each client across sectors.
          </h2>
        </div>

        <div className="space-y-12">
          {CLIENTS.map((client) => {
            const linkedServices = getServicesBySlugs(client.serviceSlugs);
            return (
              <article
                key={client.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 rounded-2xl border border-slate-200/90 bg-brand-surface p-6 sm:p-8 lg:p-10 items-center"
              >
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-xl border border-slate-200/80 bg-white px-6 py-5 flex items-center justify-center h-28">
                    <img
                      src={CLIENT_LOGOS[client.mediaKey]}
                      alt={`${client.name} logo`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="max-h-16 max-w-[210px] w-auto object-contain"
                    />
                  </div>
                  <MediaFrame
                    src={PROJECT_IMAGES[client.mediaKey]}
                    alt={`${client.name} visual engagement`}
                    className="rounded-xl border border-slate-200/80 aspect-[16/10] w-full"
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-brand-accent mb-2">
                      {client.sectorCategory} · {client.industry}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight mb-2">
                      {client.name}
                    </h3>
                    <p className="text-sm text-brand-subtle mb-5">
                      “{client.tagline}”
                    </p>
                    <p className="text-base text-brand-muted leading-relaxed mb-6">
                      {client.description}
                    </p>

                    <div className="border-t border-slate-200/80 pt-5 mb-7">
                      <p className="text-xs font-semibold text-brand-navy mb-3">
                        Engagement Focus
                      </p>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-text">
                        {client.servicesProvided.map((item) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            <Check
                              className="w-4 h-4 text-brand-accent shrink-0"
                              aria-hidden="true"
                            />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {linkedServices.length > 0 && (
                      <div className="mb-8">
                        <p className="text-xs font-medium text-brand-subtle mb-2">
                          Related DB Pro Services
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                          {linkedServices.map((service, idx) => (
                            <React.Fragment key={service.slug}>
                              <Link
                                to={`/services/${service.slug}`}
                                className="font-medium text-brand-navy hover:text-brand-accent transition-colors"
                              >
                                {service.title}
                              </Link>
                              {idx < linkedServices.length - 1 && (
                                <span className="text-slate-300" aria-hidden="true">
                                  /
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      to={`/portfolio/${client.projectSlug}`}
                      variant="primary"
                      size="sm"
                      icon
                    >
                      View Case Study
                    </Button>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-sm font-medium text-brand-navy hover:text-brand-accent transition-colors"
                    >
                      Discuss a similar engagement
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Partnership Standards (Honest Trust Commitment without fake testimonials) */}
      <Section className="bg-brand-navy text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-300 mb-3">
              How We Work With Clients
            </p>
            <h2 className="text-3xl font-bold text-white tracking-tight leading-[1.15]">
              What every DB Pro client can count on.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: 'Direct Senior Access',
                text: 'Work directly with the designers, strategists, and engineers executing your project.',
              },
              {
                title: 'Full Ownership',
                text: 'You retain 100% ownership of your domain, website codebase, creative files, and ad accounts.',
              },
              {
                title: 'Honest Scope & Reporting',
                text: 'Clear deliverables, realistic timelines, and transparent reporting without inflated vanity claims.',
              },
              {
                title: 'Long-Term Continuity',
                text: 'We build modular systems so your website and brand can grow cleanly as your business expands.',
              },
            ].map((commitment) => (
              <div
                key={commitment.title}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <h3 className="text-base font-semibold text-white mb-2">
                  {commitment.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {commitment.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        headline="Ready to Partner With DB Pro?"
        description="Whether you are launching a new venture or elevating an established brand, let's build a clear, trustworthy digital presence together."
      />
    </>
  );
};
