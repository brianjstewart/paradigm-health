import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import ArticleCard from '../components/cards/ArticleCard';
import ArticleEmptyState from '../components/blocks/ArticleEmptyState';
import { articles } from '../data/articles';

export default function ArticlesPage() {
  return (
    <>
      <Helmet>
        <title>Clinical Articles — Longevity Medicine and Diagnostics — Paradigm Health</title>
        <meta
          name="description"
          content="Clinical insights on longevity medicine, diagnostics, and the Paradigm approach — written by board-certified physicians."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/articles" />
      </Helmet>

      <PageHero
        headline="Clinical Insights on Longevity Medicine."
        subheading="Written by board-certified physicians. Evidence-based."
      />

      <section className="bg-white py-16 md:py-12 sm:py-8">
        <div className="max-w-layout mx-auto px-6">
          {articles.length === 0 ? (
            <ArticleEmptyState />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
