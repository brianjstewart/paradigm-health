import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import FinalCTABlock from '../components/sections/FinalCTABlock';
import { articles } from '../data/articles';

function ArticleNotFound() {
  return (
    <section className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6 text-center">
        <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile mb-6">
          Article not found.
        </h1>
        <p className="font-body text-body text-body leading-[1.65] mb-8">
          The article you&rsquo;re looking for doesn&rsquo;t exist or may have been removed.
        </p>
        <Link to="/articles" className="text-blue font-body font-medium hover:underline">
          View all articles →
        </Link>
      </div>
    </section>
  );
}

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <>
        <Helmet>
          <title>Article Not Found — Paradigm Health</title>
        </Helmet>
        <ArticleNotFound />
      </>
    );
  }

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Helmet>
        <title>{article.metaTitle || `${article.title} — Paradigm Health`}</title>
        {article.metaDescription && (
          <meta name="description" content={article.metaDescription} />
        )}
        <link rel="canonical" href={`https://www.paradigmhealth.org/articles/${article.slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            datePublished: article.date,
            author: {
              '@type': 'Organization',
              name: 'Paradigm Health',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Paradigm Health',
              url: 'https://www.paradigmhealth.org',
            },
            image: article.thumbnailSrc || null,
          })}
        </script>
      </Helmet>

      {/* Article header */}
      <section className="bg-white pt-12 pb-8">
        <div className="max-w-reading mx-auto px-6">
          {/* Hero image */}
          {article.thumbnailSrc && (
            <div className="w-full bg-slate mb-8" style={{ aspectRatio: '16/9' }}>
              <img
                src={article.thumbnailSrc}
                alt={article.thumbnailAlt || article.title}
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          )}

          <p className="font-body text-steel text-[14px] mb-4">{formattedDate}</p>
          <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile leading-[1.15] tracking-[-0.02em] mb-8">
            {article.title}
          </h1>

          {/* Medical disclaimer */}
          <div className="bg-slate rounded-sm px-4 py-3 mb-8">
            <p className="font-body text-steel text-[13px] leading-relaxed">
              This article is for informational purposes only and does not constitute medical advice.
              Consult a physician regarding your personal health situation.
            </p>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="bg-white pb-16">
        <div className="max-w-reading mx-auto px-6">
          <div
            className="font-body text-body text-body leading-[1.65] article-body"
            dangerouslySetInnerHTML={{ __html: article.body }}
          />

          {/* In-article CTA rail */}
          <div className="my-12 p-6 bg-slate rounded-sm">
            {article.ctaType === 'diagnostic' ? (
              <p className="font-body text-body text-[15px] leading-relaxed">
                Interested in this diagnostic?{' '}
                <Link to="/a-la-carte" className="text-blue hover:underline">
                  Book a single assessment at Paradigm Health →
                </Link>
              </p>
            ) : (
              <p className="font-body text-body text-[15px] leading-relaxed">
                Ready to apply this to your own health?{' '}
                <Link to="/contact" className="text-blue hover:underline">
                  Request a consultation with Paradigm Health →
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      <FinalCTABlock
        headline="Ready to take action on what you've learned?"
        subheading="Request a consultation to discuss your longevity goals with a Paradigm physician."
      />
    </>
  );
}
