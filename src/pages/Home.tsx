import React, { useState } from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import {
  Palette,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Zap,
  Shield,
  Users,
  ChevronDown,
  Search,
  Compass,
  Rocket,
  BarChart3,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceBranding from '../assets/service-branding.png';
import ServiceGrowth from '../assets/service-growth.png';
import TeamStrategy from '../assets/team-strategy.png';
import { ClientsSection, clients } from '../components/ClientsSection';
import { SEO } from '../components/SEO';

const stats = [
  { value: '98%', label: 'Client Retention' },
  { value: '250+', label: 'Projects Launched' },
  { value: '10x', label: 'Average ROI' },
  { value: '24/7', label: 'Support System' },
];

const processSteps = [
  {
    step: '01',
    icon: Search,
    title: 'Discover & Audit',
    desc: 'We study your brand, audience psychology, competitors, and conversion bottlenecks to uncover untapped market advantages.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'Strategy & Identity',
    desc: 'We craft a distinctive brand narrative, visual language, and channel roadmap tailored to your business goals.',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Create & Launch',
    desc: 'Our creative and performance teams produce high-impact assets and roll out targeted omnichannel campaigns.',
  },
  {
    step: '04',
    icon: BarChart3,
    title: 'Optimize & Scale',
    desc: 'We track real conversion data, refine messaging and creatives weekly, and compound your return on investment.',
  },
];

const faqs = [
  {
    q: 'What types of businesses does Dream Big work with?',
    a: 'We partner with ambitious startups, regional market leaders, and established businesses across education, water technology, retail, real estate, and SaaS — anyone ready to elevate their brand and scale demand.',
  },
  {
    q: 'How quickly can we see results after starting?',
    a: 'Brand identity refreshes typically wrap in 2–4 weeks, while performance marketing and lead-generation campaigns begin delivering measurable inquiries and insights within the first 14–30 days.',
  },
  {
    q: 'Do you offer both one-time branding projects and monthly marketing retainers?',
    a: 'Yes. You can engage us for a focused brand identity and launch sprint, or partner with us on an ongoing growth retainer covering content, paid media, SEO, and social media management.',
  },
  {
    q: 'How do we get started?',
    a: 'Reach out via our Contact page or message us directly on WhatsApp. We will schedule a complimentary 30-minute brand & growth discovery call and follow up with a clear, tailored proposal.',
  },
];

export const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SEO
        title="Dream Big | Branding & Marketing Agency"
        description="Dream Big (DB Pro) is a creative branding and marketing agency helping businesses build unique identities and achieve sustainable growth through digital strategy."
      />
      {/* Hero Section */}
      <div className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-white">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-20 -left-10 w-96 h-96 bg-brand-accent/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 -right-10 w-96 h-96 bg-brand-glow/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-40 w-96 h-96 bg-brand-secondary/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-6 relative z-10 text-center md:text-left">
          <div className="max-w-4xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-brand-accent text-xs md:text-sm font-bold tracking-widest uppercase">
              DREAM BIG: CREATIVE BRANDING & MARKETING AGENCY
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-brand-text leading-[1.08] mb-8 tracking-tight">
              Elevate Your <br />
              <span className="text-gradient">Brand Identity.</span> <br />
              Master the Market.
            </h1>
            <p className="text-lg md:text-xl text-brand-muted mb-10 max-w-2xl leading-relaxed">
              We craft compelling brand stories and execute high-performance marketing campaigns that turn vision into reality. Your success, redefined by our creativity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
              <Button to="/contact" icon>Start Your Transformation</Button>
              <Button to="/services" variant="outline">Explore Services</Button>
            </div>

            {/* Trust Strip */}
            <div className="mt-14 pt-8 border-t border-black/5 flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-muted shrink-0">
                Trusted by growing brands:
              </span>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                {clients.map((c) => (
                  <a
                    key={c.name}
                    href="#clients"
                    className="px-3.5 py-1.5 rounded-full bg-brand-navy border border-black/5 text-xs font-bold text-brand-text hover:border-brand-accent/40 hover:text-brand-accent transition-colors"
                  >
                    {c.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <Section className="bg-brand-navy relative overflow-hidden">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-text">
            Creative <span className="text-brand-accent">Marketing Solutions</span>
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg">
            We don't just promote brands; we create legacies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: Palette,
              title: 'Brand Strategy',
              desc: 'Defining your unique value proposition and building a cohesive visual & verbal identity that stands out.',
              image: ServiceBranding,
            },
            {
              icon: TrendingUp,
              title: 'Digital Marketing',
              desc: 'Omnichannel performance campaigns that capture attention, drive engagement, and convert leads into loyal fans.',
              image: ServiceGrowth,
            },
            {
              icon: Sparkles,
              title: 'Content Creation',
              desc: 'High-impact visuals, video narratives, and storytelling engineered to resonate with your target audience.',
              image: TeamStrategy,
            },
          ].map((service, idx) => (
            <div
              key={idx}
              className="group rounded-2xl glass-panel hover:bg-white transition-all duration-500 transform hover:-translate-y-2 overflow-hidden flex flex-col shadow-sm hover:shadow-2xl"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-accent/15 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-10 relative z-20 flex flex-col flex-grow">
                <div className="w-16 h-16 rounded-2xl bg-brand-accent text-white flex items-center justify-center mb-8 -mt-20 relative z-30 shadow-xl shadow-brand-accent/30">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-brand-text group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-brand-muted mb-8 leading-relaxed flex-grow">{service.desc}</p>
                <Link
                  to="/services"
                  className="flex items-center text-brand-accent text-sm font-bold uppercase tracking-widest hover:text-brand-secondary transition-colors group/link"
                >
                  Learn More{' '}
                  <ArrowRight className="w-5 h-5 ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us - Snippet */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-brand-text">
              Why Visionaries <br />
              <span className="text-brand-accent">Choose DREAM BIG</span>
            </h2>
            <p className="text-brand-muted mb-10 text-lg leading-relaxed">
              In a crowded digital landscape, we stand out by focusing on emotional resonance and data-driven results.
              Our creative process is deep, our execution is flawless, and our results are undeniable.
            </p>
            <ul className="space-y-8">
              {[
                { icon: Zap, text: 'Disruptive Creative Thinking' },
                { icon: Shield, text: 'Strategic Brand Integrity' },
                { icon: Users, text: 'Growth-Focused Partnerships' },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-xl text-brand-text">{item.text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Button to="/why-us" variant="secondary">The Dream Big Edge</Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-brand-accent/10 rounded-full blur-[100px] pointer-events-none"></div>
            <img
              src={TeamStrategy}
              alt="Team Strategy"
              className="relative rounded-3xl shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </Section>

      {/* How We Work */}
      <Section className="bg-brand-navy border-t border-black/5">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-brand-accent text-xs font-bold tracking-widest uppercase">
            Our Proven Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-brand-text">
            How We Build <span className="text-brand-accent">Market Leaders</span>
          </h2>
          <p className="text-brand-muted max-w-2xl mx-auto text-lg">
            A transparent, four-stage framework designed to turn brand potential into measurable revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-8 border border-black/5 shadow-sm hover:shadow-xl hover:border-brand-accent/30 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 text-brand-accent flex items-center justify-center">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black text-brand-accent/20">{item.step}</span>
              </div>
              <h3 className="text-xl font-bold text-brand-text mb-3">{item.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Metrics / Social Proof */}
      <Section className="bg-white border-y border-black/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl md:text-6xl font-extrabold text-brand-text mb-3">{stat.value}</div>
              <div className="text-brand-accent uppercase tracking-[0.2em] text-xs md:text-sm font-black">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Our Clients */}
      <ClientsSection className="bg-brand-navy/60" />

      {/* FAQ Section */}
      <Section className="bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/5 text-brand-accent text-xs font-bold tracking-widest uppercase">
              Common Questions
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-text">
              Frequently Asked <span className="text-brand-accent">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-black/5 bg-brand-navy/50 overflow-hidden transition-colors hover:border-brand-accent/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-lg text-brand-text"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-accent shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-brand-muted leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* CTA Banner */}
      <Section className="text-center bg-white pt-8">
        <div className="max-w-5xl mx-auto bg-brand-text p-12 md:p-24 rounded-[3rem] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 blur-[120px] rounded-full -mr-20 -mt-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/20 blur-[100px] rounded-full -ml-20 -mb-20 pointer-events-none"></div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white relative z-10 leading-tight">
            Ready to Become a <br />
            <span className="text-brand-accent">Market Leader?</span>
          </h2>
          <p className="text-slate-300 mb-12 max-w-2xl mx-auto relative z-10 text-lg">
            Stop following trends and start setting them. Our team is ready to redefine your brand's future.
          </p>
          <Button to="/contact" className="relative z-10" variant="primary" icon>
            Launch Your Brand
          </Button>
        </div>
      </Section>
    </>
  );
};
