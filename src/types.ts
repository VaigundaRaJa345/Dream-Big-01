export interface NavItem {
  label: string;
  path: string;
}

export type ServiceIconKey =
  | 'globe'
  | 'layout'
  | 'megaphone'
  | 'share'
  | 'palette'
  | 'video'
  | 'search'
  | 'workflow';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  iconKey: ServiceIconKey;
  summary: string;
  headline: string;
  overview: string;
  problemsSolved: string[];
  approach: {
    step: string;
    title: string;
    description: string;
  }[];
  deliverables: string[];
  whyDbPro: string[];
  relatedClientSlugs: string[];
  faqs: ServiceFAQ[];
}

export interface ClientProfile {
  slug: string;
  name: string;
  industry: string;
  sectorCategory: string;
  tagline: string;
  summary: string;
  description: string;
  servicesProvided: string[];
  serviceSlugs: string[];
  projectSlug: string;
  mediaKey: 'future-fortune' | 'valli-enterprises' | 'abhivairavan';
}

export interface PortfolioProject {
  slug: string;
  title: string;
  clientName: string;
  clientSlug: string;
  category: string;
  industry: string;
  tagline: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  scopeDelivered: string[];
  serviceSlugs: string[];
  mediaKey: 'future-fortune' | 'valli-enterprises' | 'abhivairavan';
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  type: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}
