import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail, MapPin, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import type { NavItem } from '../types';
import { BRAND, SERVICES } from '../data/catalog';
import { SEO } from './SEO';
import { Button } from './Button';

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Work', path: '/portfolio' },
  { label: 'Clients', path: '/clients' },
  { label: 'Contact', path: '/contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActivePath = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-text overflow-x-clip selection:bg-brand-accent selection:text-white">
      <SEO
        title={`${BRAND.fullName} | ${BRAND.shortName}`}
        description="Dream Big – Digital Solutions (DB Pro) helps ambitious businesses build powerful digital experiences through strategic design, web development, branding, and growth solutions."
      />

      {/* Sticky 3-Zone Top Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-100'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Clean Single-Line Brand Lockup */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
            aria-label="DB Pro – Dream Big Digital Solutions Home"
          >
            <img
              src="/favicon.png"
              alt=""
              aria-hidden="true"
              className="w-8 h-8 rounded-md object-contain shrink-0"
            />
            <span className="font-display text-lg font-bold tracking-tight text-brand-navy">
              DB Pro
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const active = isActivePath(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-brand-navy'
                      : 'text-slate-600 hover:text-brand-navy'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brand-accent transition-transform duration-150 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <Button to="/contact" variant="primary" size="sm">
                Let&apos;s Talk
              </Button>
            </div>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-50 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-b border-slate-200 px-5 pt-4 pb-6 shadow-lg"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {navItems.map((item) => {
                const active = isActivePath(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`py-3.5 text-base font-medium transition-colors ${
                      active ? 'text-brand-accent' : 'text-brand-navy hover:text-brand-accent'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-5 pt-5 border-t border-slate-100 flex flex-col gap-3">
              <Button to="/contact" variant="primary" size="md" className="w-full">
                Let&apos;s Talk
              </Button>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-slate-200 text-sm font-medium text-brand-navy hover:bg-slate-50 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-brand-accent" aria-hidden="true" />
                WhatsApp: {BRAND.phoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16 md:pt-[72px]">{children}</main>

      {/* Executive Footer */}
      <footer className="bg-brand-navy text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-slate-800">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <img
                  src="/favicon.png"
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 rounded-md object-contain"
                />
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  {BRAND.fullName}
                </span>
              </Link>
              <p className="text-sm font-medium text-indigo-300">
                {BRAND.tagline}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                Strategic design, modern web engineering, creative branding, and digital growth solutions helping businesses build lasting trust online.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message DB Pro on WhatsApp"
                  className="w-10 h-10 rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:border-indigo-400 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label="Email DB Pro"
                  className="w-10 h-10 rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:border-indigo-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.phoneHref}
                  aria-label="Call DB Pro"
                  className="w-10 h-10 rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:border-indigo-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-5">Services</h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-indigo-300 hover:text-white font-medium transition-colors"
                  >
                    View All 8 Services
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white mb-5">Company</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                    About DB Pro
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="text-slate-400 hover:text-white transition-colors">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link to="/clients" className="text-slate-400 hover:text-white transition-colors">
                    Clients
                  </Link>
                </li>
                <li>
                  <Link to="/why-us" className="text-slate-400 hover:text-white transition-colors">
                    Why Choose Us
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-slate-400 hover:text-white transition-colors">
                    Insights &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white mb-5">Contact</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-slate-300">{BRAND.location}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-indigo-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <a
                      href={BRAND.phoneHref}
                      className="text-slate-300 hover:text-white transition-colors block"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                    <span className="text-xs text-slate-500">{BRAND.hours}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0 mt-1" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} {BRAND.fullName} ({BRAND.shortName}). All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
