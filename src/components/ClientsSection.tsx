import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Section } from './Section';
import { CLIENTS } from '../data/catalog';
import { CLIENT_LOGOS } from '../data/media';

interface ClientsSectionProps {
  className?: string;
  heading?: string;
  subheading?: string;
  showMarquee?: boolean;
  showSpotlight?: boolean;
  showViewAllLink?: boolean;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  className = 'bg-brand-surface border-y border-slate-200/80',
  heading = 'Trusted by Brands. Built for Growth.',
  subheading = 'DB Pro partners with established businesses across education, water treatment technology, and architectural retail to strengthen their brand clarity and digital presence.',
  showMarquee = true,
  showSpotlight = true,
  showViewAllLink = true,
}) => {
  // Duplicate sequence cleanly for seamless marquee looping
  const marqueeClients = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <Section id="clients" className={className}>
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand-accent mb-3">
            Trusted by Businesses &amp; Brands
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-text tracking-tight leading-[1.15]">
            {heading}
          </h2>
        </div>
        <p className="text-base text-brand-muted max-w-xl leading-relaxed">
          {subheading}
        </p>
      </div>

      {/* Smooth Client Logo Marquee */}
      {showMarquee && (
        <div
          className="marquee-container relative overflow-hidden rounded-xl border border-slate-200/90 bg-white py-7 mb-10"
          aria-label="Client brand logos"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent z-10"
            aria-hidden="true"
          />

          <div className="marquee-track items-center">
            {marqueeClients.map((client, idx) => (
              <Link
                key={`${client.slug}-${idx}`}
                to={`/portfolio/${client.projectSlug}`}
                className="group flex items-center gap-5 px-10 py-1 border-r border-slate-200/80 shrink-0 transition-colors"
                aria-label={`View ${client.name} project`}
              >
                <div className="h-12 w-36 flex items-center justify-center shrink-0">
                  <img
                    src={CLIENT_LOGOS[client.mediaKey]}
                    alt={`${client.name} logo`}
                    referrerPolicy="no-referrer"
                    className="max-h-11 max-w-full w-auto object-contain opacity-85 grayscale-[30%] group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-brand-text whitespace-nowrap group-hover:text-brand-accent transition-colors">
                    {client.name}
                  </p>
                  <p className="text-xs text-brand-subtle whitespace-nowrap">
                    {client.industry}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Featured Client Spotlight Grid */}
      {showSpotlight && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENTS.map((client) => (
            <article
              key={client.slug}
              className="group flex flex-col rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 transition-colors overflow-hidden"
            >
              {/* Consistent, proportional Logo Stage */}
              <div className="h-36 px-8 py-6 bg-white border-b border-slate-100 flex items-center justify-center">
                <img
                  src={CLIENT_LOGOS[client.mediaKey]}
                  alt={`${client.name} official logo`}
                  referrerPolicy="no-referrer"
                  className="max-h-20 max-w-[220px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>

              {/* Client Information */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <p className="text-xs font-medium text-brand-accent mb-2">
                  {client.industry}
                </p>
                <h3 className="text-xl font-bold text-brand-text tracking-tight mb-1">
                  {client.name}
                </h3>
                <p className="text-xs text-brand-subtle mb-4">
                  “{client.tagline}”
                </p>
                <p className="text-sm text-brand-muted leading-relaxed mb-6 flex-grow">
                  {client.description}
                </p>

                {/* Services Provided as Clean Unboxed Text */}
                <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                  <p className="text-xs text-brand-subtle">
                    {client.servicesProvided.join(' · ')}
                  </p>
                  <Link
                    to={`/portfolio/${client.projectSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-text hover:text-brand-accent transition-colors w-fit"
                  >
                    View Project
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Client Trust Statement & Link */}
      {showViewAllLink && (
        <div className="mt-10 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-brand-muted max-w-2xl">
            Every partnership is built on direct communication, practical execution, and digital foundations designed to support real business growth.
          </p>
          <Link
            to="/clients"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors whitespace-nowrap shrink-0"
          >
            Explore Our Client Portfolio
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </Section>
  );
};
