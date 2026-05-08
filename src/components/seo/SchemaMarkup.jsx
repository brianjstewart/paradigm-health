import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'MedicalOrganization'],
  name: 'Paradigm Health',
  legalName: 'Paradigm Health, PLLC',
  url: 'https://www.paradigmhealth.org',
  telephone: '+16154690703',
  email: 'team@paradigmhealth.org',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '520 Duke Dr Suite 200',
    addressLocality: 'Franklin',
    addressRegion: 'TN',
    postalCode: '37067',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '', // [confirm from Google Maps before launch]
    longitude: '', // [confirm from Google Maps before launch]
  },
  priceRange: '$$$',
};

const PHYSICIAN_SCHEMAS = [
  {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: 'Dr. David Edwards',
    honorificSuffix: 'MD, PhD',
    affiliation: {
      '@type': 'MedicalOrganization',
      name: 'Paradigm Health',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: 'Dr. Matt McEvoy',
    honorificSuffix: 'MD',
    affiliation: {
      '@type': 'MedicalOrganization',
      name: 'Paradigm Health',
    },
  },
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does Paradigm Health handle emergency care?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Paradigm Health is not an emergency room and should not be your first contact in a medical emergency. In any emergency, call 911 or go to your nearest emergency facility. What Paradigm does provide is continuity. Your HAM Plan, your biomarker history, and your physician relationship mean that when you do interact with the emergency system, Paradigm can provide context, coordinate with specialists, and ensure your care is informed by your full history.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I still keep my current primary care physician?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, and for Life Coach members, this is the expectation. Paradigm does not replace your primary care relationship unless you want it to — Life Team and Life Navigator members use Paradigm as their primary medical home, but Life Coach members work with Paradigm as a longevity specialist alongside their existing primary care relationship.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you work with specialists?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Paradigm physicians coordinate specialist referrals and, where appropriate, review specialist recommendations in the context of your HAM Plan. We do not operate as a gatekeeper — if you need a specialist, we help you access the right one and ensure they have the clinical context to understand your full picture.',
      },
    },
  ],
};

function getBreadcrumbs(pathname) {
  if (pathname === '/') return null;
  const pathNames = {
    '/how-it-works': 'How It Works',
    '/plans': 'Plans and Memberships',
    '/team': 'Our Team',
    '/a-la-carte': 'A La Carte',
    '/contact': 'Request a Consultation',
    '/articles': 'Articles',
    '/physical-therapy': 'Physical Therapy',
  };
  const label = pathNames[pathname] || 'Page';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.paradigmhealth.org/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: label,
        item: `https://www.paradigmhealth.org${pathname}`,
      },
    ],
  };
}

export default function SchemaMarkup() {
  const { pathname } = useLocation();
  const isTeamPage = pathname === '/team';
  const isHowItWorksPage = pathname === '/how-it-works';
  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(LOCAL_BUSINESS_SCHEMA)}
      </script>
      {isTeamPage && PHYSICIAN_SCHEMAS.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
      {isHowItWorksPage && (
        <script type="application/ld+json">
          {JSON.stringify(FAQ_SCHEMA)}
        </script>
      )}
      {breadcrumbs && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbs)}
        </script>
      )}
    </Helmet>
  );
}
