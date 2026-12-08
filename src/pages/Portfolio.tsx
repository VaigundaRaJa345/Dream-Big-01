import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../components/Section';
import { CTASection } from '../components/CTASection';
import { MediaFrame } from '../components/MediaFrame';
import { SEO } from '../components/SEO';
import {
  PORTFOLIO_CATEGORIES,
  filterProjectsByCategory,
} from '../data/catalog';
import { CLIENT_LOGOS, PROJECT_IMAGES } from '../data/media';

export const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const visibleProjects = filterProjectsByCategory(selectedCategory);

  return (
    <>
      <SEO
        title="Our Work | DB Pro – Dream Big Digital Solutions"
        description="Explore verified client work by Dream Big – Digital Solutions (DB Pro) across education consulting, water treatment technology, and architectural retail."
      />

      {/* Header & Interactive Filter Controls */}
      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-accent mb-4">
              Our Work &amp; Case Studies
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-6">
              Real digital engagements built for real businesses.
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-10">
              Every project shown here represents an actual DB Pro client partnership—focused on sharper positioning, cohesive visual craft, and dependable digital visibility.
            </p>

            {/* Interactive Category Filter Bar */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-brand-surface border border-slate-200/90"
              role="group"
              aria-label="Filter projects by category"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors min-h-[40px] ${
                      isActive
                        ? 'bg-brand-navy text-white shadow-xs'
                        : 'text-slate-600 hover:text-brand-navy hover:bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <Section className="bg-brand-surface border-b border-slate-200/80">
        <div className="flex items-center justify-between gap-4 mb-10">
          <p className="text-sm text-brand-muted tabular-nums">
            Showing <span className="font-semibold text-brand-navy">{visibleProjects.length}</span>{' '}
            {visibleProjects.length === 1 ? 'verified client project' : 'verified client projects'}
          </p>
          <Link
            to="/clients"
            className="text-sm font-medium text-brand-accent hover:text-brand-secondary transition-colors"
          >
            View Client Directory
          </Link>
        </div>

        <div className="space-y-8">
          {visibleProjects.map((project, index) => (
            <article
              key={project.slug}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:border-slate-300 transition-colors"
            >
              <div
                className={`lg:col-span-6 ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <MediaFrame
                  src={PROJECT_IMAGES[project.mediaKey]}
                  alt={`${project.clientName} — ${project.category}`}
                  className="aspect-[16/10] lg:aspect-auto lg:h-full w-full"
                />
              </div>

              <div
                className={`lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <span className="text-xs font-medium text-brand-accent">
                      {project.category} · {project.industry}
                    </span>
                    <img
                      src={CLIENT_LOGOS[project.mediaKey]}
                      alt={`${project.clientName} official logo`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-8 w-auto object-contain"
                    />
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight mb-2 group-hover:text-brand-accent transition-colors">
                    <Link to={`/portfolio/${project.slug}`}>
                      {project.clientName}
                    </Link>
                  </h2>
                  <p className="text-xs text-brand-subtle mb-5">
                    “{project.tagline}”
                  </p>
                  <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  <div className="border-t border-slate-100 pt-5 mb-8">
                    <p className="text-xs font-semibold text-brand-navy mb-2.5">
                      Scope Delivered
                    </p>
                    <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                      {project.scopeDelivered.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy hover:text-brand-accent transition-colors"
                  >
                    View Project Details
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(project.category)}`}
                    className="text-xs font-medium text-brand-subtle hover:text-brand-accent transition-colors"
                  >
                    Start Similar Project
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CTASection
        headline="Want to Discuss a Project for Your Brand?"
        description="Tell us about your business goals, timeline, and the digital touchpoints you want to strengthen."
      />
    </>
  );
};
