// Empty at launch. ArticleEmptyState renders when array is empty.
// Planned first articles (SEO priority order from conversion blueprint):
//   1. "Longevity doctor Nashville" pillar
//   2. "Concierge medicine Franklin TN"
//   3. "DEXA scan Nashville"
//   4. "VO2max testing Nashville/Franklin TN"
export const articles = [];

// Article shape when content arrives:
// {
//   slug: string,
//   title: string,
//   date: string,            // ISO 8601
//   excerpt: string,         // two sentences max
//   body: string,            // HTML string — sanitize before render
//   thumbnailSrc: string,    // optional — defaults to Asset 8
//   thumbnailAlt: string,
//   ctaType: 'consultation' | 'diagnostic',
//   metaTitle: string,
//   metaDescription: string,
// }
