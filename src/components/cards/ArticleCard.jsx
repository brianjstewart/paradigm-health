import { Link } from 'react-router-dom';

export default function ArticleCard({ article }) {
  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group flex flex-col border border-border-light rounded-sm overflow-hidden hover:border-blue transition-colors duration-200"
    >
      {/* Thumbnail */}
      <div
        className="w-full bg-slate"
        style={{ aspectRatio: '16/9' }}
      >
        {article.thumbnailSrc && (
          <img
            src={article.thumbnailSrc}
            alt={article.thumbnailAlt || article.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <p className="font-body text-steel text-[13px] mb-3">{formattedDate}</p>
        <h3 className="font-heading text-navy text-h3 mb-3 group-hover:text-blue transition-colors duration-150">
          {article.title}
        </h3>
        <p className="font-body text-body text-[15px] leading-relaxed flex-1">
          {article.excerpt}
        </p>
        <span className="mt-4 font-body font-medium text-blue text-[14px] inline-flex items-center gap-1">
          Read article
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
