import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';

const legalContent = {
  'privacy-policy': {
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy — Paradigm Health',
    body: '[Privacy Policy — legal content production task. Must be reviewed and approved by counsel before launch.]',
  },
  'hipaa-notice': {
    title: 'HIPAA Notice of Privacy Practices',
    metaTitle: 'HIPAA Notice — Paradigm Health',
    body: '[HIPAA Notice of Privacy Practices — legal content production task. Required by law. Must be reviewed by legal counsel before launch.]',
  },
  'medical-disclaimer': {
    title: 'Medical Disclaimer',
    metaTitle: 'Medical Disclaimer — Paradigm Health',
    body: 'This site does not provide medical advice. The content on this site is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.',
  },
};

export default function LegalPage() {
  const { page } = useParams();
  const content = legalContent[page];

  if (!content) {
    return (
      <section className="bg-white py-24">
        <div className="max-w-layout mx-auto px-6">
          <h1 className="font-heading text-navy text-h1-desktop">Page not found.</h1>
        </div>
      </section>
    );
  }

  return (
    <>
      <Helmet>
        <title>{content.metaTitle}</title>
      </Helmet>
      <section className="bg-white py-16 md:py-12">
        <div className="max-w-layout mx-auto px-6">
          <div className="max-w-reading mx-auto">
            <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile mb-8">
              {content.title}
            </h1>
            <p className="font-body text-body text-body leading-[1.65]">{content.body}</p>
          </div>
        </div>
      </section>
    </>
  );
}
