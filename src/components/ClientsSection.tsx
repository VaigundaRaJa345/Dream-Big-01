import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Section } from './Section';
import FutureFortuneLogo from '../assets/clients/future-fortune.png';
import AbhiVairavanLogo from '../assets/clients/abhivairavan.png';
import ValliEnterprisesLogo from '../assets/clients/valli-enterprises.png';

export interface ClientInfo {
  name: string;
  industry: string;
  tagline: string;
  description: string;
  services: string[];
  logo: string;
}

export const clients: ClientInfo[] = [
  {
    name: 'Future Fortune',
    industry: 'Education & Consulting',
    tagline: 'Ensuring Milestone For Your Education',
    description:
      'Guiding ambitious students toward global academic milestones through clear brand positioning, persuasive digital campaigns, and student-focused lead generation.',
    services: ['Brand Positioning', 'Digital Marketing', 'Lead Generation'],
    logo: FutureFortuneLogo,
  },
  {
    name: 'Valli Enterprises | Softyn',
    industry: 'Water Treatment Solutions',
    tagline: 'Complete Water Treatment Solutions',
    description:
      'Delivering end-to-end residential, commercial, and industrial water treatment systems under the Valli Enterprises & Softyn banner, backed by modern brand storytelling and digital growth.',
    services: ['Brand Strategy', 'Creative Content', 'Digital Visibility'],
    logo: ValliEnterprisesLogo,
  },
  {
    name: 'AbhiVairavan',
    industry: 'Bathfittings · Tiles · Plumbing',
    tagline: 'Bathfittings · Tiles · Plumbing Materials',
    description:
      'A trusted destination for contemporary bathfittings, designer tiles, and quality plumbing materials — elevated with cohesive visual branding and customer-centric regional marketing.',
    services: ['Visual Identity', 'Social Media', 'Local Growth'],
    logo: AbhiVairavanLogo,
  },
];

interface ClientsSectionProps {
  className?: string;
  showCta?: boolean;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  className = 'bg-white',
  showCta = true,
}) => {
  return (
    <Section id="clients" className={className}>
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-brand-accent text-xs font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          Trusted Partnerships
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-brand-text">
          Our <span className="text-brand-accent">Clients</span>
        </h2>
        <p className="text-brand-muted max-w-2xl mx-auto text-lg">
          Ambitious brands across education, water technology, and architectural retail that partner with Dream Big to sharpen their identity and accelerate growth.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {clients.map((client) => (
          <div
            key={client.name}
            className="group rounded-3xl border border-black/5 bg-white shadow-sm hover:shadow-2xl hover:shadow-brand-accent/10 hover:border-brand-accent/30 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
          >
            {/* Logo Showcase Stage */}
            <div className="bg-brand-navy/60 border-b border-black/5 px-8 py-8 flex items-center justify-center h-40">
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                className="max-h-20 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Client Details */}
            <div className="p-8 flex flex-col flex-grow">
              <span className="inline-block self-start mb-3 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-[11px] font-bold uppercase tracking-widest">
                {client.industry}
              </span>

              <h3 className="text-2xl font-extrabold text-brand-text mb-1 group-hover:text-brand-accent transition-colors">
                {client.name}
              </h3>

              <p className="text-xs font-semibold italic text-brand-secondary/80 mb-4">
                “{client.tagline}”
              </p>

              <p className="text-brand-muted text-sm leading-relaxed mb-6 flex-grow">
                {client.description}
              </p>

              {/* Services Focus Tags */}
              <div className="pt-4 border-t border-black/5 flex flex-wrap gap-2">
                {client.services.map((service) => (
                  <span
                    key={service}
                    className="px-3 py-1 rounded-full bg-brand-navy border border-black/5 text-xs font-semibold text-brand-text"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCta && (
        <div className="mt-14 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-accent hover:text-brand-secondary transition-colors group"
          >
            Want your brand featured here? Start a conversation
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}
    </Section>
  );
};
