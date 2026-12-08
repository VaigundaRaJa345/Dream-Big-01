import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PortableText } from '@portabletext/react';
import { ArrowLeft, Loader2, Share2, Check } from 'lucide-react';
import { client, urlFor } from '../sanity/client';
import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';

interface Post {
  title: string;
  publishedAt: string;
  mainImage: unknown;
  body: any[];
}

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share && post) {
      try {
        await navigator.share({ title: post.title, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Recently Published';
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return 'Recently Published';
    return parsed.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return;
      try {
        const query = `*[_type == "post" && slug.current == $slug][0]`;
        const data = await client.fetch(query, { slug });
        setPost(data);
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 animate-spin text-brand-accent" aria-hidden="true" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white text-brand-navy px-6 py-24 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Article not found</h1>
        <p className="text-brand-muted mb-6">
          This article may have been moved or is no longer available.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent hover:text-brand-secondary"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Insights
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-brand-text">
      <SEO
        title={`${post.title} | DB Pro Insights`}
        description={`Read "${post.title}" on the Dream Big – Digital Solutions (DB Pro) blog.`}
        type="article"
      />
      <article className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 mb-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-navy transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Insights
          </Link>

          <p className="text-xs font-medium text-brand-subtle mb-4">
            {formatDate(post.publishedAt)} · Team DB Pro
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy tracking-tight leading-[1.12]">
            {post.title}
          </h1>
        </div>

        {Boolean(post.mainImage) && (
          <div className="mx-auto max-w-4xl px-5 sm:px-6 mb-12">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100">
              <img
                src={urlFor(post.mainImage).width(1200).height(675).url()}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="text-brand-muted leading-relaxed">
            <PortableText
              value={post.body}
              components={{
                types: {
                  image: ({ value }: any) => {
                    if (!value?.asset?._ref) return null;
                    return (
                      <figure className="my-10">
                        <img
                          src={urlFor(value).width(900).fit('max').auto('format').url()}
                          alt={value.alt || ''}
                          referrerPolicy="no-referrer"
                          className="w-full rounded-xl border border-slate-200/90"
                        />
                        {value.caption && (
                          <figcaption className="text-center text-xs text-brand-subtle mt-3">
                            {value.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  },
                },
                block: {
                  normal: ({ children }) => (
                    <p className="mb-6 text-base sm:text-lg text-brand-muted leading-[1.75]">
                      {children}
                    </p>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl sm:text-3xl font-bold mt-12 mb-4 text-brand-navy tracking-tight">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold mt-10 mb-3 text-brand-navy tracking-tight">
                      {children}
                    </h3>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="rounded-xl border border-slate-200 bg-brand-surface px-7 py-6 my-8 text-lg font-medium text-brand-navy leading-relaxed">
                      {children}
                    </blockquote>
                  ),
                },
                list: {
                  bullet: ({ children }) => (
                    <ul className="list-disc pl-6 mb-6 space-y-2 text-base sm:text-lg text-brand-muted">
                      {children}
                    </ul>
                  ),
                  number: ({ children }) => (
                    <ol className="list-decimal pl-6 mb-6 space-y-2 text-base sm:text-lg text-brand-muted">
                      {children}
                    </ol>
                  ),
                },
              }}
            />
          </div>

          <div className="mt-14 pt-8 border-t border-slate-200 flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-brand-subtle">
              Share this article
            </span>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share this article"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-brand-navy hover:border-brand-accent hover:text-brand-accent transition-colors min-h-[42px]"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              ) : (
                <Share2 className="w-4 h-4" aria-hidden="true" />
              )}
              {copied ? 'Link Copied' : 'Share'}
            </button>
          </div>
        </div>
      </article>

      <CTASection />
    </div>
  );
};
