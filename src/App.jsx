import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import HomePage from './Home.jsx';
import FloatingContact from './FloatingContact.jsx';

const sectionPaths = {
  '/about': 'about',
  '/services': 'services',
  '/garden-types': 'types',
  '/benefits': 'benefits',
  '/why-choose-us': 'why',
  '/packages': 'packages',
  '/gallery': 'gallery',
  '/journal': 'journal',
  '/contact': 'contact',
};

function PageEffects() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'AmritVanKunj | Your Rooftop, Your Green Paradise';
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return null;
}

function SectionRedirect() {
  const { pathname } = useLocation();
  const section = sectionPaths[pathname];
  return <Navigate to={section ? `/#${section}` : '/'} replace />;
}

export default function App() {
  return (
    <>
      <PageEffects />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<SectionRedirect />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
