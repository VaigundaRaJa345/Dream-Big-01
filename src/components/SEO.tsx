import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { BRAND } from '../data/catalog';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  type?: string;
  name?: string;
  image?: string;
  schema?: Record<string, unknown>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonical,
  type = 'website',
  name = `${BRAND.fullName} (${BRAND.shortName})`,
  image = `${BRAND.website}/favicon.png`,
  schema,
}) => {
  const location = useLocation();
  const hasBrand = /dream big|db pro/i.test(title);
  const fullTitle = hasBrand ? title : `${title} | ${BRAND.shortName} – ${BRAND.fullName}`;

  const currentPath = location.pathname || '';
  const canonicalUrl =
    canonical || `${BRAND.website}${currentPath === '/' ? '' : currentPath}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${BRAND.fullName} (${BRAND.shortName})`,
    alternateName: ['DB Pro', 'DBPRO', 'Dream Big Digital Solutions', 'Dream Big Agency'],
    url: BRAND.website,
    logo: `${BRAND.website}/favicon.png`,
    email: BRAND.email,
    telephone: '+91-8248976853',
    slogan: BRAND.tagline,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressCountry: 'IN',
    },
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={name} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <script type="application/ld+json">
        {JSON.stringify(schema || orgSchema)}
      </script>
    </Helmet>
  );
};
