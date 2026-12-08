import React from 'react';
import { Section } from '../components/Section';
import { SEO } from '../components/SEO';
import { BRAND } from '../data/catalog';

export const Privacy: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="Privacy Policy | DB Pro – Dream Big Digital Solutions"
        description="Learn how Dream Big – Digital Solutions (DB Pro) collects, uses, and protects your personal information."
      />
      <Section>
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-medium text-brand-accent mb-3">Legal</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-brand-subtle pb-8 mb-10 border-b border-slate-200">
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>

          <div className="space-y-8 text-base text-brand-muted leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                1. Information We Collect
              </h2>
              <p>
                We collect information you provide directly to us, such as when you submit our project enquiry form. This may include your name, business or organization name, email address, phone number, selected service, approximate budget, and project requirements. We also collect anonymous usage analytics via Google Analytics to improve our website experience.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                2. How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-1.5">
                <li>Respond to your project inquiries and provide requested information.</li>
                <li>Communicate scope details, updates, and project correspondence.</li>
                <li>Monitor and improve website usability, performance, and content clarity.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                3. Data Security
              </h2>
              <p>
                We take reasonable administrative and technical measures to protect the information you share with us from unauthorized access, misuse, disclosure, alteration, or loss.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                4. Third-Party Services
              </h2>
              <p>
                We use third-party services such as Google Analytics and Google Sheets to process analytics and contact submissions. These services operate under their own privacy policies, which we encourage you to review.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-brand-navy mb-3">
                5. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at{' '}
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
