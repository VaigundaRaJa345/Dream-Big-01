import React from 'react';
import { Section } from '../components/Section';
import { SEO } from '../components/SEO';

export const Privacy: React.FC = () => {
    return (
        <div className="min-h-screen pt-32 bg-white">
            <SEO
                title="Privacy Policy | Dream Big Agency"
                description="Learn how Dream Big Agency collects, uses, and protects your personal information."
            />
            <Section>
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-brand-text uppercase italic tracking-tighter">
                        Privacy <span className="text-brand-accent">Policy</span>
                    </h1>
                    <p className="text-brand-muted mb-10 font-medium">Last Updated: {new Date().toLocaleDateString()}</p>

                    <div className="space-y-8 text-brand-muted leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-bold text-brand-text mb-4">1. Information We Collect</h2>
                            <p>
                                We collect information you provide directly to us, such as when you fill out our contact form. This may include your name, email address, phone number, and project details. We also collect anonymous usage data via Google Analytics (cookies) to improve our website experience.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-text mb-4">2. How We Use Your Information</h2>
                            <p>We use the information we collect to:</p>
                            <ul className="list-disc pl-6 mt-2 space-y-1">
                                <li>Respond to your inquiries and provide customer service.</li>
                                <li>Send you technical notices, updates, and administrative messages.</li>
                                <li>Monitor and analyze trends, usage, and activities in connection with our website.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-text mb-4">3. Data Security</h2>
                            <p>
                                We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-text mb-4">4. Third-Party Services</h2>
                            <p>
                                We use third-party services such as Google Analytics and Google Sheets to process data. These parties have their own privacy policies which we encourage you to review.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-brand-text mb-4">5. Contact Us</h2>
                            <p>
                                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:team@dbpro.digital" className="text-brand-accent font-semibold hover:underline">team@dbpro.digital</a>.
                            </p>
                        </section>
                    </div>
                </div>
            </Section>
        </div>
    );
};
