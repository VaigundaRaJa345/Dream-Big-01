import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ArrowLeft, RefreshCw } from 'lucide-react';
import { Button } from '../components/Button';
import { SEO } from '../components/SEO';

interface ErrorPageProps {
  code?: number;
  title?: string;
  message?: string;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({
  code = 404,
  title,
  message,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getErrorContent = (errorCode: number) => {
    switch (errorCode) {
      case 404:
        return {
          title: 'Page Not Found',
          message:
            'The page you are looking for may have been moved, renamed, or does not exist.',
        };
      case 500:
        return {
          title: 'Server Error',
          message:
            'Something went wrong while loading this page. Please try refreshing or return home.',
        };
      case 503:
        return {
          title: 'Service Unavailable',
          message:
            'We are performing brief maintenance. Please check back in a moment.',
        };
      default:
        return {
          title: 'Unexpected Error',
          message: 'Something unexpected occurred. Please try again shortly.',
        };
    }
  };

  const content = {
    ...getErrorContent(code),
    ...(title && { title }),
    ...(message && { message }),
  };

  useEffect(() => {
    if (code !== 404) {
      console.error(`Error ${code} occurred at ${location.pathname}`);
    }
  }, [code, location.pathname]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24 bg-white">
      <SEO title={`${code} – ${content.title}`} description={content.message} />
      <div className="text-center max-w-lg mx-auto">
        <p className="font-mono text-sm font-semibold text-brand-accent tabular-nums mb-4">
          Error {code}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight mb-4">
          {content.title}
        </h1>
        <p className="text-base text-brand-muted leading-relaxed mb-8">
          {content.message}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            type="button"
            variant="primary"
            onClick={() => navigate('/')}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go Back
          </Button>
          {code !== 404 && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Reload
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
