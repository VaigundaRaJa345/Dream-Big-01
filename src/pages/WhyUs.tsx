import React from 'react';
import { Check } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { ClientsSection } from '../components/ClientsSection';
import { SEO } from '../components/SEO';
import { DIFFERENTIATORS } from '../data/catalog';

export const WhyUs: React.FC = () => {
  return (
    <>
      <SEO
        title="Why Choose DB Pro | Dream Big – Digital Solutions"
        description="Discover why growing organizations partner with Dream Big – Digital Solutions (DB Pro) for strategy, design, web engineering, and transparent execution."
      />

      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-accent mb-4">
              Why Choose DB Pro
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-6">
              A digital agency built on business clarity, craft, and direct accountability.
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-8">
              Choosing a digital partner is a decision built on trust. Here is how DB Pro works differently so your investment produces lasting, dependable assets.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Button to="/contact" variant="primary" size="lg" icon>
                Start a Conversation
              </Button>
              <Button to="/portfolio" variant="outline" size="lg">
                Inspect Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFERENTIATORS.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-slate-200/90 bg-white p-8 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-medium text-brand-accent tabular-nums block mb-4">
                  {item.number}
                </span>
                <h2 className="text-xl font-bold text-brand-navy tracking-tight mb-3">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Operating Commitments */}
      <Section className="bg-white border-b border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-brand-accent mb-3">
              Client-First Standards
            </p>
            <h2 className="text-3xl font-bold text-brand-navy tracking-tight leading-[1.15]">
              Clear standards you can hold us to from day one.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              '100% client ownership of domains, codebases, creative files, and ad accounts',
              'Direct communication with the people designing and building your project',
              'Honest timelines, realistic recommendations, and zero manufactured guarantees',
              'Integrated execution across branding, web development, marketing, and automation',
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200/90 bg-brand-surface p-6 flex items-start gap-3"
              >
                <Check className="w-4 h-4 text-brand-accent shrink-0 mt-1" aria-hidden="true" />
                <p className="text-sm font-medium text-brand-text leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <ClientsSection showMarquee={false} />

      <CTASection />
    </>
  );
};