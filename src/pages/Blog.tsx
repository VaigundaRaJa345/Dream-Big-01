import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Loader2 } from 'lucide-react';
import { client, urlFor } from '../sanity/client';
import { SEO } from '../components/SEO';
import { Section } from '../components/Section';
import { CTASection } from '../components/CTASection';

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  mainImage: unknown;
  body: unknown[];
}

export const Blog = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const query = `*[_type == "post"] | order(publishedAt desc) {
          _id,
          title,
          slug,
          publishedAt,
          mainImage,
          body
        }`;
        const data = await client.fetch(query);
        setPosts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter(
    (post) =>
      post.slug?.current &&
      post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  return (
    <>
      <SEO
        title="Insights & Blog | DB Pro – Dream Big Digital Solutions"
        description="Articles, brand strategy insights, and practical digital growth perspectives from Dream Big – Digital Solutions (DB Pro)."
      />

      <section className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand-accent mb-4">
              Insights &amp; Articles
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-brand-navy tracking-tight leading-[1.1] mb-5">
              Practical perspectives on brand, web, and digital growth.
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-8">
              Ideas and breakdowns from the DB Pro team on building clearer brands, better websites, and effective digital channels.
            </p>

            {/* Search Input */}
            <div className="max-w-md relative">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white pl-11 pr-4 py-3 text-sm text-brand-text placeholder:text-slate-400 focus:border-brand-accent transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      <Section className="bg-brand-surface min-h-[420px]">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-brand-muted gap-3">
            <Loader2 className="w-7 h-7 animate-spin text-brand-accent" aria-hidden="true" />
            <span className="text-sm">Loading articles...</span>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <p className="text-lg font-semibold text-brand-navy mb-2">
              {searchQuery
                ? `No articles found matching "${searchQuery}"`
                : 'No articles published yet.'}
            </p>
            <p className="text-sm text-brand-muted">
              {searchQuery
                ? 'Try a different keyword or clear your search filter.'
                : 'Check back soon for insights from the DB Pro team.'}
            </p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {!searchQuery && filteredPosts.length > 0 && (
              <div className="mb-12">
                <Link
                  to={`/blog/${filteredPosts[0].slug.current}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:border-brand-accent/40 transition-colors"
                >
                  <div className="lg:col-span-6 bg-slate-100 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden">
                    {filteredPosts[0].mainImage ? (
                      <img
                        src={urlFor(filteredPosts[0].mainImage).width(900).height(600).url()}
                        alt={filteredPosts[0].title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-brand-subtle">
                        DB Pro Insights
                      </div>
                    )}
                  </div>
                  <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
                    <p className="text-xs font-medium text-brand-accent mb-3">
                      Featured · {formatDate(filteredPosts[0].publishedAt)}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight leading-tight mb-5 group-hover:text-brand-accent transition-colors">
                      {filteredPosts[0].title}
                    </h2>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy group-hover:text-brand-accent transition-colors">
                      Read Article
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            )}

            {/* Posts Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {(searchQuery ? filteredPosts : filteredPosts.slice(1)).map((post) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug.current}`}
                  className="group flex flex-col rounded-xl border border-slate-200/90 bg-white overflow-hidden hover:border-brand-accent/40 transition-colors"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    {post.mainImage ? (
                      <img
                        src={urlFor(post.mainImage).width(600).height(400).url()}
                        alt={post.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full bg-brand-surface" />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <p className="text-xs text-brand-subtle mb-3">
                        {formatDate(post.publishedAt)} · Team DB Pro
                      </p>
                      <h3 className="text-lg font-bold text-brand-navy tracking-tight leading-snug mb-4 group-hover:text-brand-accent transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-navy group-hover:text-brand-accent transition-colors">
                      Read More
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </Section>

      <CTASection />
    </>
  );
};
