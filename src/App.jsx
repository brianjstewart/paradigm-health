import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import PlansPage from './pages/PlansPage';
import TeamPage from './pages/TeamPage';
import AlaCartePage from './pages/AlaCartePage';
import ContactPage from './pages/ContactPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import PhysicalTherapyPage from './pages/PhysicalTherapyPage';
import NotFoundPage from './pages/NotFoundPage';

// Legal pages inline
function PrivacyPage() {
  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-reading mx-auto">
          <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile mb-8">Privacy Policy</h1>
          <p className="font-body text-body text-body leading-[1.65]">[Privacy Policy — legal content production task. Must be reviewed and approved by counsel before launch.]</p>
        </div>
      </div>
    </section>
  );
}

function HipaaPage() {
  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-reading mx-auto">
          <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile mb-8">HIPAA Notice of Privacy Practices</h1>
          <p className="font-body text-body text-body leading-[1.65]">[HIPAA Notice of Privacy Practices — legal content production task. Required by law. Must be reviewed by legal counsel before launch.]</p>
        </div>
      </div>
    </section>
  );
}

function MedicalDisclaimerPage() {
  return (
    <section className="bg-white py-16 md:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-reading mx-auto">
          <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile mb-8">Medical Disclaimer</h1>
          <p className="font-body text-body text-body leading-[1.65]">This site does not provide medical advice. The content on this site is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
        </div>
      </div>
    </section>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'plans', element: <PlansPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'a-la-carte', element: <AlaCartePage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'articles', element: <ArticlesPage /> },
      { path: 'articles/:slug', element: <ArticleDetailPage /> },
      { path: 'physical-therapy', element: <PhysicalTherapyPage /> },
      { path: 'privacy-policy', element: <PrivacyPage /> },
      { path: 'hipaa-notice', element: <HipaaPage /> },
      { path: 'medical-disclaimer', element: <MedicalDisclaimerPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
