import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Paradigm Health</title>
      </Helmet>
      <section className="bg-white py-24 md:py-16 sm:py-12">
        <div className="max-w-layout mx-auto px-6 text-center">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-4">
            404
          </p>
          <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile mb-6">
            Page not found.
          </h1>
          <p className="font-body text-body text-body leading-[1.65] mb-8 max-w-[480px] mx-auto">
            The page you&rsquo;re looking for doesn&rsquo;t exist. Use the links below to find what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center h-12 px-6 bg-blue hover:bg-blue-hover text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
            >
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-12 px-6 border border-blue text-blue font-body font-medium text-button rounded-sm hover:bg-blue hover:text-white transition-colors duration-150"
            >
              Request a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
