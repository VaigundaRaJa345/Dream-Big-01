import React from 'react';
import { Section } from './Section';
import FutureFortuneLogo from '../assets/clients/future-fortune.png';
import AbhiVairavanLogo from '../assets/clients/abhivairavan.png';
import ValliEnterprisesLogo from '../assets/clients/valli-enterprises.png';

export const clients = [
  {
    name: 'Future Fortune',
    tagline: 'Ensuring Milestone For Your Education',
    logo: FutureFortuneLogo,
  },
  {
    name: 'Valli Enterprises | Softyn',
    tagline: 'Complete Water Treatment Solutions',
    logo: ValliEnterprisesLogo,
  },
  {
    name: 'AbhiVairavan',
    tagline: 'Bathfittings · Tiles · Plumbing Materials',
    logo: AbhiVairavanLogo,
  },
];

interface ClientsSectionProps {
  className?: string;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({ className = 'bg-white' }) => {
  return (
    <Section className={className}>
      <div className="text-center mb-16">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-brand-accent text-xs font-bold tracking-widest uppercase">
          Trusted Partnerships
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-brand-text">
          Our <span className="text-brand-accent">Clients</span>
        </h2>
        <p className="text-brand-muted max-w-2xl mx-auto text-lg">
          Brands that trust us to shape their identity and accelerate their market growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {clients.map((client) => (
          <div
            key={client.name}
            className="group rounded-2xl border border-black/5 bg-white p-8 md:p-10 shadow-sm hover:shadow-xl hover:border-brand-accent/30 transition-all duration-300 flex flex-col items-center justify-center min-h-[180px]"
          >
            <div className="w-full h-24 flex items-center justify-center">
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-20 max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-muted group-hover:text-brand-accent transition-colors">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
};
