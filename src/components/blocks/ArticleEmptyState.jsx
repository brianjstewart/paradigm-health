import { Link } from 'react-router-dom';

export default function ArticleEmptyState() {
  return (
    <div className="py-24 flex flex-col items-center text-center max-w-[540px] mx-auto px-6">
      <p className="font-body text-body text-[17px] leading-[1.65]">
        We&rsquo;re working on our first articles. Check back soon, or sign up for updates by{' '}
        <Link to="/contact" className="text-blue hover:underline">
          requesting a consultation
        </Link>
        .
      </p>
    </div>
  );
}
