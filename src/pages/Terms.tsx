import React from 'react';
import { Section } from '../components/Section';
import { SEO } from '../components/SEO';
import { BRAND } from '../data/catalog';

export const Terms: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="Terms and Conditions | DB Pro – Dream Big Digital Solutions"
        description="Read the terms and conditions governing the use of Dream Big – Digital Solutions (DB Pro) website and digital services."
      />
      <Section>
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-medium text-brand-accent mb-3">Legal</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight mb-3">
            Terms and Conditions
          </h1>
          <p className="text-sm text-brand-subtle pb-8 mb-10 border-b border-slate-200">
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>

          <div className="space-y-8 text-base text-brand-muted leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using the website of {BRAND.fullName} (&quot;DB Pro,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you accept and agree to be bound by the terms and provisions of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                2. Services
              </h2>
              <p>
                We provide digital services including website design and development, landing page development, branding and creative design, digital advertising, social media management, video production, search engine optimization, and CRM automation. Specific project deliverables, fees, and timelines are governed by a separate written service agreement signed by both parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                3. Intellectual Property
              </h2>
              <p>
                All content on this website—including text, graphics, layout design, and code—is the property of {BRAND.fullName} (excluding third-party client logos owned by their respective organizations) and is protected by applicable copyright laws. You may not reproduce, distribute, or create derivative works without express written consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                4. Limitation of Liability
              </h2>
              <p>
                In no event shall {BRAND.fullName} be liable for any indirect or consequential damages (including loss of data, revenue, or business interruption) arising out of the use or inability to use materials on this website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                5. Governing Law
              </h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                6. Contact Us
              </h2>
              <p>
                If you have questions regarding these Terms and Conditions, please contact us at{' '}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-brand-accent font-medium hover:underline"
                >
                  {BRAND.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </Section>
    </div>
  );
};
