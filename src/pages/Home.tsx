import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ClientsSection } from '../components/ClientsSection';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { ServiceIcon } from '../components/ServiceIcon';
import { SEO } from '../components/SEO';
import {
  BRAND,
  CLIENTS,
  DIFFERENTIATORS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
} from '../data/catalog';
import { CLIENT_LOGOS, PROJECT_IMAGES, STUDIO_MEDIA } from '../data/media';

export const Home: React.FC = () => {
  const [activeProcessIndex, setActiveProcessIndex] = useState<number>(0);

  const featuredServices = SERVICES.slice(0, 2);
  const coreServices = SERVICES.slice(2);

  return (
    <>
      <SEO
        title={`${BRAND.fullName} | ${BRAND.shortName} – Digital Agency`}
        description="Think Bigger. Build Smarter. Grow Digitally. DB Pro helps ambitious businesses build powerful digital experiences through strategic design, technology, and growth-focused solutions."
      />

      {/* Section 2: Hero Section */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-brand-accent mb-5">
                  {BRAND.fullName} · {BRAND.location}
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] font-bold text-brand-navy tracking-tight leading-[1.08] mb-6 max-w-xl">
                  Think Bigger. Build Smarter. Grow Digitally.
                </h1>

                <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-xl mb-9">
                  We help ambitious businesses build powerful digital experiences through strategic design, technology, and growth-focused solutions.
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <Button to="/services" variant="primary" size="lg" icon>
                    Explore Our Services
                  </Button>
                  <Button to="/contact" variant="outline" size="lg">
                    Start a Project
                  </Button>
                </div>
              </div>

              {/* Immediate Quiet Client Trust Line */}
              <div className="mt-12 pt-7 border-t border-slate-200/80">
                <p className="text-xs font-medium text-brand-subtle mb-3">
                  Partnering with established businesses
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-brand-text">
                  {CLIENTS.map((client, idx) => (
                    <React.Fragment key={client.slug}>
                      <Link
                        to={`/portfolio/${client.projectSlug}`}
                        className="hover:text-brand-accent transition-colors whitespace-nowrap"
                      >
                        {client.name}
                      </Link>
                      {idx < CLIENTS.length - 1 && (
                        <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Dominant Visual Anchor */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-grow flex flex-col rounded-2xl border border-slate-200/90 bg-brand-surface overflow-hidden">
                <MediaFrame
                  src={STUDIO_MEDIA.heroWorkspace}
                  alt="Dream Big Digital Solutions studio workspace designing modern digital interfaces"
                  priority
                  className="aspect-[16/10] lg:aspect-auto lg:flex-grow w-full"
                  imgClassName="w-full h-full object-cover object-[45%_center]"
                />
                <div className="px-6 py-4 bg-white border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-brand-muted">
                    Strategy · Web Engineering · Brand Systems · Growth
                  </span>
                  <Link
                    to="/portfolio"
                    className="text-xs font-semibold text-brand-navy hover:text-brand-accent transition-colors whitespace-nowrap shrink-0"
                  >
                    See Our Work
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Client Trust Showcase (Prominent immediately below Hero) */}
      <ClientsSection
        heading="Trusted by Brands. Built for Growth."
        subheading="We work directly with growing organizations across education, water treatment technology, and architectural retail to build clearer identities and reliable digital channels."
      />

      {/* Section 4: About DB Pro */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <MediaFrame
              src={STUDIO_MEDIA.strategySession}
              alt="DB Pro brand strategists and designers reviewing typography and digital layouts"
              className="rounded-2xl border border-slate-200/90 aspect-[4/3] w-full"
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-sm font-medium text-brand-accent mb-3">
              About DB Pro
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15] mb-6">
              A digital solutions partner built for businesses ready to scale with clarity.
            </h2>
            <p className="text-base text-brand-muted leading-relaxed mb-5">
              Dream Big – Digital Solutions (DB Pro) brings strategy, brand design, web development, digital marketing, and workflow automation under one roof. Based in Chennai and serving clients across markets, we work closely with founders and business teams to replace fragmented efforts with a coherent digital foundation.
            </p>
            <p className="text-base text-brand-muted leading-relaxed mb-8">
              We focus on substance over noise: clear positioning, fast and trustworthy websites, thoughtful creative execution, and accountable marketing pipelines designed to serve your customers and support sustainable business growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-slate-200/80 mb-8">
              {[
                'Strategy aligned with business outcomes',
                'Design, engineering & growth under one team',
                'Direct access to people building your project',
                'Transparent scope, timelines & ownership',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-brand-accent shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-brand-text">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <Button to="/about" variant="outline" icon>
              Discover DB Pro
            </Button>
          </div>
        </div>
      </Section>

      {/* Section 5: Services Overview (Asymmetric Bento + Editorial Grid for all 8 Services) */}
      <Section className="bg-brand-surface border-y border-slate-200/80">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand-accent mb-3">
              Capabilities &amp; Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15]">
              Integrated digital capabilities designed to work together.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors whitespace-nowrap shrink-0"
          >
            Explore All Services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Marquee Tier: Top 2 Flagship Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featuredServices.map((service) => (
            <div
              key={service.slug}
              className="group rounded-xl border border-slate-200/90 bg-white p-8 sm:p-10 flex flex-col justify-between hover:border-brand-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-lg bg-brand-accent-soft text-brand-accent flex items-center justify-center">
                    <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-medium text-brand-subtle tabular-nums">
                    {service.index} · {service.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-brand-navy tracking-tight mb-3 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-base text-brand-muted leading-relaxed mb-6">
                  {service.summary}
                </p>
                <p className="text-xs text-brand-subtle mb-8">
                  {service.deliverables.slice(0, 3).join(' · ')}
                </p>
              </div>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors w-fit"
              >
                Explore Service
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        {/* Remaining 6 Services in Clean 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreServices.map((service) => (
            <div
              key={service.slug}
              className="group rounded-xl border border-slate-200/90 bg-white p-7 flex flex-col justify-between hover:border-brand-accent/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-brand-navy group-hover:bg-brand-accent-soft group-hover:text-brand-accent flex items-center justify-center transition-colors">
                    <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-brand-subtle tabular-nums">
                    {service.index}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-brand-navy tracking-tight mb-2.5 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed mb-6">
                  {service.summary}
                </p>
              </div>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-navy hover:text-brand-accent transition-colors w-fit"
              >
                Explore Service
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 6: Why Choose DB Pro? (High-Contrast Deep Navy Editorial Section) */}
      <Section className="bg-brand-navy text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-indigo-300 mb-3">
              Why Choose DB Pro
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.15]">
              Built for organizations that value clarity, craft, and reliability.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Button to="/why-us" variant="inverse-outline" icon>
              Why Businesses Choose Us
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-slate-800 pt-12">
          {DIFFERENTIATORS.map((item) => (
            <div key={item.number} className="space-y-3">
              <span className="font-mono text-xs font-medium text-indigo-300 tabular-nums block">
                {item.number}
              </span>
              <h3 className="text-lg font-semibold text-white tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 7: Our Work / Portfolio (Real Verified Client Projects Only) */}
      <Section className="bg-white">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand-accent mb-3">
              Selected Client Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15]">
              Real engagements built for real organizations.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors whitespace-nowrap shrink-0"
          >
            View All Work
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Layout: Lead Showcase + 2 Paired Cards */}
        <div className="space-y-8">
          {/* Lead Project */}
          {PROJECTS[0] && (
            <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200/90 bg-brand-surface overflow-hidden hover:border-slate-300 transition-colors">
              <div className="lg:col-span-7">
                <MediaFrame
                  src={PROJECT_IMAGES[PROJECTS[0].mediaKey]}
                  alt={`${PROJECTS[0].clientName} — ${PROJECTS[0].category}`}
                  className="aspect-[16/10] lg:aspect-auto lg:h-full w-full"
                />
              </div>
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="text-xs font-medium text-brand-accent">
                      {PROJECTS[0].category}
                    </span>
                    <img
                      src={CLIENT_LOGOS[PROJECTS[0].mediaKey]}
                      alt={`${PROJECTS[0].clientName} logo`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-navy tracking-tight mb-3 group-hover:text-brand-accent transition-colors">
                    {PROJECTS[0].clientName}
                  </h3>
                  <p className="text-xs text-brand-subtle mb-4">
                    {PROJECTS[0].industry} · “{PROJECTS[0].tagline}”
                  </p>
                  <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
                    {PROJECTS[0].summary}
                  </p>
                  <ul className="space-y-2 border-t border-slate-100 pt-5 mb-8">
                    {PROJECTS[0].scopeDelivered.slice(0, 3).map((item) => (
                      <li key={item} className="text-xs text-brand-text flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-brand-accent shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/portfolio/${PROJECTS[0].slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors w-fit"
                >
                  View Project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          {/* Secondary Two Verified Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.slice(1).map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:border-slate-300 transition-colors"
              >
                <MediaFrame
                  src={PROJECT_IMAGES[project.mediaKey]}
                  alt={`${project.clientName} — ${project.category}`}
                  className="aspect-[16/10] w-full"
                />
                <div className="p-7 sm:p-8 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="text-xs font-medium text-brand-accent">
                        {project.category}
                      </span>
                      <img
                        src={CLIENT_LOGOS[project.mediaKey]}
                        alt={`${project.clientName} logo`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-brand-navy tracking-tight mb-2 group-hover:text-brand-accent transition-colors">
                      {project.clientName}
                    </h3>
                    <p className="text-xs text-brand-subtle mb-4">
                      {project.industry}
                    </p>
                    <p className="text-sm text-brand-muted leading-relaxed mb-6">
                      {project.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors"
                    >
                      View Project
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <span className="text-xs text-brand-subtle">
                      {project.scopeDelivered.length} deliverables
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 8: Our Process (01 – Discover through 05 – Launch & Grow) */}
      <Section className="bg-brand-surface border-y border-slate-200/80">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-brand-accent mb-3">
            Our Process
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15] mb-4">
            A structured five-step journey from strategy to launch.
          </h2>
          <p className="text-base text-brand-muted leading-relaxed">
            Clear milestones, transparent reviews, and zero guesswork from your first discovery call through ongoing growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step, index) => {
            const isSelected = activeProcessIndex === index;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveProcessIndex(index)}
                aria-pressed={isSelected}
                className={`text-left rounded-xl p-6 border transition-all duration-150 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'bg-white text-brand-text border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <div>
                  <span
                    className={`font-mono text-xs font-medium tabular-nums block mb-4 ${
                      isSelected ? 'text-indigo-300' : 'text-brand-accent'
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight mb-2.5">
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-brand-muted'
                    }`}
                  >
                    {step.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Focused Active Step Detail Rail */}
        <div className="mt-6 rounded-xl border border-slate-200/90 bg-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-brand-accent mb-1.5 tabular-nums">
              Stage {PROCESS_STEPS[activeProcessIndex].number} — {PROCESS_STEPS[activeProcessIndex].title}
            </p>
            <p className="text-base text-brand-text leading-relaxed">
              {PROCESS_STEPS[activeProcessIndex].details}
            </p>
          </div>
          <Button to="/contact" variant="outline" size="sm" icon>
            Start With Discovery
          </Button>
        </div>
      </Section>

      {/* Section 9: Authentic Trust & Partnership Standards (No Fabricated Testimonials) */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-brand-accent mb-3">
              Built on Real Accountability
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight leading-[1.15] mb-5">
              Trusted by organizations that expect direct, reliable execution.
            </h2>
            <p className="text-base text-brand-muted leading-relaxed mb-6">
              We let our real client partnerships and delivered work speak for themselves—without inflated vanity metrics or manufactured claims.
            </p>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors"
            >
              See All Client Partnerships
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {CLIENTS.map((client) => (
              <Link
                key={client.slug}
                to={`/portfolio/${client.projectSlug}`}
                className="group rounded-xl border border-slate-200/90 bg-brand-surface p-6 flex flex-col justify-between hover:border-brand-accent/40 hover:bg-white transition-colors"
              >
                <div className="h-16 flex items-center justify-start mb-5">
                  <img
                    src={CLIENT_LOGOS[client.mediaKey]}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-12 max-w-[150px] w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-navy group-hover:text-brand-accent transition-colors mb-1">
                    {client.name}
                  </p>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {client.servicesProvided.join(' · ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 10: Strong CTA */}
      <CTASection />
    </>
  );
};
