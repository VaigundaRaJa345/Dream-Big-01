import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { ErrorPage } from './ErrorPage';
import {
  PROJECTS,
  getProjectBySlug,
  getServicesBySlugs,
} from '../data/catalog';
import { CLIENT_LOGOS, PROJECT_IMAGES } from '../data/media';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <ErrorPage code={404} />;
  }

  const relatedServices = getServicesBySlugs(project.serviceSlugs);
  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <>
      <SEO
        title={`${project.clientName} Case Study | DB Pro`}
        description={project.summary}
      />

      {/* Project Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-14 md:py-20">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-navy transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Our Work
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-brand-accent mb-3">
                {project.category} · {project.industry}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-4">
                {project.clientName}
              </h1>
              <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl">
                {project.summary}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="rounded-xl border border-slate-200/90 bg-brand-surface px-8 py-5 flex items-center justify-center">
                <img
                  src={CLIENT_LOGOS[project.mediaKey]}
                  alt={`${project.clientName} official logo`}
                  referrerPolicy="no-referrer"
                  className="max-h-14 max-w-[200px] w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <MediaFrame
            src={PROJECT_IMAGES[project.mediaKey]}
            alt={`${project.clientName} visual project presentation`}
            priority
            className="rounded-2xl border border-slate-200/90 aspect-[16/9] max-h-[540px] w-full"
          />
        </div>
      </section>

      {/* Case Study Breakdown */}
      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-brand-navy tracking-tight mb-3">
                Project Overview
              </h2>
              <p className="text-base text-brand-muted leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-200/80">
              <h2 className="text-2xl font-bold text-brand-navy tracking-tight mb-3">
                The Challenge
              </h2>
              <p className="text-base text-brand-muted leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-200/80">
              <h2 className="text-2xl font-bold text-brand-navy tracking-tight mb-3">
                DB Pro Approach
              </h2>
              <p className="text-base text-brand-muted leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Structured Engagement Fact Sheet */}
          <aside className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-8 space-y-8">
            <div className="space-y-4 pb-6 border-b border-slate-100">
              <div>
                <p className="text-xs font-medium text-brand-subtle mb-1">Client</p>
                <p className="text-base font-semibold text-brand-navy">
                  {project.clientName}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-brand-subtle mb-1">Industry</p>
                <p className="text-sm font-medium text-brand-text">
                  {project.industry}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-brand-subtle mb-1">
                  Brand Positioning
                </p>
                <p className="text-sm text-brand-muted">“{project.tagline}”</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-brand-navy mb-4">
                Scope Delivered
              </h3>
              <ul className="space-y-3">
                {project.scopeDelivered.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-brand-muted">
                    <Check
                      className="w-4 h-4 text-brand-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedServices.length > 0 && (
              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-sm font-bold text-brand-navy mb-3">
                  Related Capabilities
                </h3>
                <ul className="space-y-2">
                  {relatedServices.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent hover:text-brand-secondary transition-colors"
                      >
                        {service.title}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4">
              <Button
                to={`/contact?service=${encodeURIComponent(relatedServices[0]?.title || project.category)}`}
                variant="primary"
                icon
                className="w-full"
              >
                Start a Similar Project
              </Button>
            </div>
          </aside>
        </div>
      </Section>

      {/* Other Verified Client Projects */}
      <Section className="bg-white">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-brand-navy tracking-tight">
            More Client Engagements
          </h2>
          <Link
            to="/portfolio"
            className="text-sm font-medium text-brand-accent hover:text-brand-secondary transition-colors"
          >
            All work
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((item) => (
            <Link
              key={item.slug}
              to={`/portfolio/${item.slug}`}
              className="group rounded-xl border border-slate-200/90 bg-brand-surface overflow-hidden hover:border-brand-accent/40 hover:bg-white transition-colors flex flex-col"
            >
              <MediaFrame
                src={PROJECT_IMAGES[item.mediaKey]}
                alt={`${item.clientName} project`}
                className="aspect-[16/10] w-full"
              />
              <div className="p-6">
                <p className="text-xs font-medium text-brand-accent mb-2">
                  {item.industry}
                </p>
                <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-accent transition-colors mb-2">
                  {item.clientName}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
};
