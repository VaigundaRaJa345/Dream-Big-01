import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { ClientsSection } from '../components/ClientsSection';
import { SEO } from '../components/SEO';
import {
  BRAND,
  DIFFERENTIATORS,
  PROCESS_STEPS,
  SERVICES,
} from '../data/catalog';
import { STUDIO_MEDIA } from '../data/media';

export const About: React.FC = () => {
  return (
    <>
      <SEO
        title="About DB Pro | Dream Big – Digital Solutions"
        description="Learn about Dream Big – Digital Solutions (DB Pro), our mission, philosophy, and how we help businesses build stronger digital foundations."
      />

      {/* About Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-brand-accent mb-4">
                About {BRAND.shortName}
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-6">
                Think Bigger. Build Smarter. Grow Digitally.
              </h1>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-6">
                Dream Big – Digital Solutions (DB Pro) is a creative and technology-driven digital agency based in Chennai, India. We partner with ambitious businesses to design clear brand identities, engineer reliable websites, run disciplined marketing campaigns, and connect lead workflows.
              </p>
              <p className="text-base text-brand-muted leading-relaxed">
                We believe businesses deserve more than surface-level templates or short-lived marketing hype. Our focus is building coherent digital systems that strengthen reputation, clarify value, and support long-term growth.
              </p>
            </div>
            <div className="lg:col-span-6">
              <MediaFrame
                src={STUDIO_MEDIA.strategySession}
                alt="DB Pro leadership and design specialists reviewing digital brand systems"
                priority
                className="rounded-2xl border border-slate-200/90 aspect-[4/3] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Philosophy */}
      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8">
            <p className="font-mono text-xs font-medium text-brand-accent tabular-nums mb-4">
              01 · Vision
            </p>
            <h2 className="text-xl font-bold text-brand-navy tracking-tight mb-3">
              Helping real businesses command digital credibility.
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              To be the long-term digital partner businesses trust when they want their online presence to match the real quality of their products, services, and ambition.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-8">
            <p className="font-mono text-xs font-medium text-brand-accent tabular-nums mb-4">
              02 · Mission
            </p>
            <h2 className="text-xl font-bold text-brand-navy tracking-tight mb-3">
              Uniting design craft, modern tech, and practical strategy.
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              To simplify digital transformation by combining brand clarity, responsive web engineering, performance marketing, and business automation under one accountable team.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-8">
            <p className="font-mono text-xs font-medium text-brand-accent tabular-nums mb-4">
              03 · Philosophy
            </p>
            <h2 className="text-xl font-bold text-brand-navy tracking-tight mb-3">
              Clarity beats noise in every market.
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              When a business explains what it does clearly, looks established across every touchpoint, and responds to inquiries smoothly, growth follows naturally and sustainably.
            </p>
          </div>
        </div>
      </Section>

      {/* What Makes Us Different */}
      <Section className="bg-white border-b border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-brand-accent mb-3">
              What Makes Us Different
            </p>
            <h2 className="text-3xl font-bold text-brand-navy tracking-tight leading-[1.15] mb-4">
              Built like an extension of your own business team.
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
              Instead of juggling separate freelancers for design, websites, ads, and CRM tools, DB Pro aligns every discipline around one clear roadmap.
            </p>
            <Button to="/why-us" variant="outline" size="sm" icon>
              Read More on Why DB Pro
            </Button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-slate-200/90 bg-brand-surface p-6"
              >
                <span className="font-mono text-xs font-medium text-brand-accent tabular-nums block mb-3">
                  {item.number}
                </span>
                <h3 className="text-base font-bold text-brand-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Our Approach to Digital Growth */}
      <Section className="bg-brand-navy text-white">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-indigo-300 mb-3">
            Our Approach to Digital Growth
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.15]">
            Five disciplined stages from discovery to measurable momentum.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <span className="font-mono text-xs text-indigo-300 tabular-nums block mb-3">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {step.summary}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services Overview Snapshot */}
      <Section className="bg-white border-b border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-brand-accent mb-2">
              Capabilities Overview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
              What we build and manage for clients
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors"
          >
            Explore All Services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group rounded-xl border border-slate-200/90 bg-brand-surface hover:bg-white hover:border-brand-accent/40 p-5 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs text-brand-subtle tabular-nums mb-2">
                  {service.index}
                </p>
                <h3 className="text-base font-bold text-brand-navy group-hover:text-brand-accent transition-colors mb-2">
                  {service.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted group-hover:text-brand-accent mt-4">
                <Check className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
                {service.category}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Verified Clients Strip */}
      <ClientsSection
        showMarquee={false}
        heading="Brands That Trust DB Pro"
        subheading="We are proud to partner with real organizations across education, water treatment, and architectural retail."
      />

      <CTASection />
    </>
  );
};