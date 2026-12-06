import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface SEOProps {
    title: string;
    description: string;
    canonical?: string;
    type?: string;
    name?: string;
    image?: string;
    schema?: Record<string, any>;
}

export const SEO: React.FC<SEOProps> = ({
    title,
    description,
    canonical,
    type = 'website',
    name = 'Dream Big Agency (DB Pro)',
    image = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    schema
}) => {
    const location = useLocation();
    const hasBrand = /dream big|db pro/i.test(title);
    const fullTitle = hasBrand ? title : `${title} | Dream Big Agency`;

    const currentPath = location.pathname || '';
    const canonicalUrl = canonical || `https://www.dbpro.digital${currentPath === '/' ? '' : currentPath}`;

    // Organization Schema (JSON-LD)
    const orgSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Dream Big Agency (DB Pro)",
        "alternateName": ["DB Pro", "DBPRO", "Dream Big Digital Solutions"],
        "url": "https://www.dbpro.digital",
        "logo": "https://www.dbpro.digital/favicon.png",
        "email": "team@dbpro.digital",
        "telephone": "+91-8248976853",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Chennai",
            "addressCountry": "IN"
        }
    };

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content={name} />
            <meta property="og:url" content={canonicalUrl} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {/* Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(schema || orgSchema)}
            </script>
        </Helmet>
    );
};
