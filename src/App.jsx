import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import HomePage from './Home.jsx';
import AboutPage from './About.jsx';
import ServicesPage from './Services.jsx';
import GardenTypesPage from './GardenTypes.jsx';
import BenefitsPage from './Benefits.jsx';
import WhyChooseUsPage from './WhyChooseUs.jsx';
import PackagesPage from './Packages.jsx';
import GalleryPage from './Gallery.jsx';
import JournalPage from './Journal.jsx';
import ContactPage from './Contact.jsx';
import NotFoundPage from './NotFound.jsx';
import FloatingContact from './FloatingContact.jsx';

const pageTitles = {
  '/': 'ROOT & ROOF | Your Rooftop, Your Green Paradise',
  '/about': 'About | ROOT & ROOF',
  '/services': 'Services | ROOT & ROOF',
  '/garden-types': 'Garden Types | ROOT & ROOF',
  '/benefits': 'Benefits | ROOT & ROOF',
  '/why-choose-us': 'Why Choose Us | ROOT & ROOF',
  '/packages': 'Garden Packages | ROOT & ROOF',
  '/gallery': 'Gallery | ROOT & ROOF',
  '/journal': 'Garden Journal | ROOT & ROOF',
  '/contact': 'Contact | ROOT & ROOF',
};

function PageEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || 'Page not found | ROOT & ROOF';
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <PageEffects />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/garden-types" element={<GardenTypesPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
