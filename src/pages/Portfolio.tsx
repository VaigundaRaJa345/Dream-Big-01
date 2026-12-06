import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Section } from '../components/Section';
import { ClientsSection } from '../components/ClientsSection';
import { SEO } from '../components/SEO';
import { Project } from '../types';
import TeamStrategy from '../assets/team-strategy.png';

const projects: Project[] = [
  {
    id: '1',
    title: 'Aura Skincare',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=2070&auto=format&fit=crop',
    description: 'Reimagining luxury through minimalist design and sustainable storytelling.',
    result: 'Market Leader in 6 Months',
  },
  {
    id: '2',
    title: 'Nexus Tech',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
    description: 'Scaling a SaaS unicorn with data-driven omnichannel performance campaigns.',
    result: '400% Revenue Growth',
  },
  {
    id: '3',
    title: 'Pulse Energy',
    category: 'Creative Content',
    image: TeamStrategy,
    description: 'Dynamic campaign direction, video storytelling, and motion systems for a high-energy lifestyle brand.',
    result: '20M+ Social Engagement',
  },
  {
    id: '4',
    title: 'Vanguard Realty',
    category: 'Public Relations',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    description: 'Managing the reputation and media presence for elite real estate developers.',
    result: 'Top-Tier Media Coverage',
  },
];

const categories = ['All', 'Brand Identity', 'Digital Marketing', 'Creative Content', 'Public Relations'];

export const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SEO
        title="Portfolio | Dream Big Agency"
        description="Explore our case studies and the brands that trust Dream Big Agency to elevate their identity and market growth."
      />
      <div className="pt-40 pb-20 text-center bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-brand-text uppercase italic tracking-tighter">
            Iconic <span className="text-brand-accent">Case Studies</span>
          </h1>
          <p className="text-xl md:text-2xl text-brand-muted max-w-2xl mx-auto font-medium">
            Witness the transformation of vision into market dominance.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    isActive
                      ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/25'
                      : 'bg-brand-navy text-brand-text border border-black/5 hover:border-brand-accent/30 hover:text-brand-accent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Our Clients Section prominently showcased */}
      <ClientsSection className="bg-brand-navy/60 border-t border-black/5" showCta={false} />

      <Section className="bg-white border-t border-black/5">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text">
            Featured <span className="text-brand-accent">Work</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-[2.5rem] overflow-hidden bg-white border border-black/5 shadow-sm hover:shadow-2xl hover:shadow-brand-accent/15 transition-all duration-500 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-5 left-5">
                  <span className="px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-brand-accent font-black uppercase tracking-widest text-[11px] shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <h3 className="text-3xl font-black text-brand-text mb-3 uppercase italic tracking-tighter group-hover:text-brand-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-brand-muted text-base leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="pt-5 border-t border-black/5 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/10 text-brand-accent font-bold text-xs uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4" />
                    {project.result}
                  </div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(project.category)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-brand-text hover:text-brand-accent transition-colors group/link"
                  >
                    Start Similar Project
                    <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};
