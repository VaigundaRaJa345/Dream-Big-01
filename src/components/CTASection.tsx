import React from 'react';
import { Section } from './Section';
import { Button } from './Button';
import { BRAND } from '../data/catalog';

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  headline = 'Ready to Build Something Bigger?',
  description = "Let's turn your ideas into meaningful digital experiences. Share your goals with our team and receive a clear, practical roadmap.",
  primaryLabel = 'Start Your Project',
  primaryTo = '/contact',
  secondaryLabel = 'Chat on WhatsApp',
  secondaryHref = BRAND.whatsappHref,
}) => {
  return (
    <Section className="bg-white pt-10 pb-24">
      <div className="rounded-2xl bg-brand-navy px-8 py-16 md:px-16 md:py-20 border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-indigo-300 mb-3">
              {BRAND.fullName} · {BRAND.location}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.12] mb-5">
              {headline}
            </h2>
            <p className="text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <Button to={primaryTo} variant="inverse" size="lg" icon>
              {primaryLabel}
            </Button>
            {secondaryHref && (
              <Button href={secondaryHref} variant="inverse-outline" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};
