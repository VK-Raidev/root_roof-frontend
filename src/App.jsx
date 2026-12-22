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
  '/': 'AmritVanKunj | Your Rooftop, Your Green Paradise',
  '/about': 'About | AmritVanKunj',
  '/services': 'Services | AmritVanKunj',
  '/garden-types': 'Garden Types | AmritVanKunj',
  '/benefits': 'Benefits | AmritVanKunj',
  '/why-choose-us': 'Why Choose Us | AmritVanKunj',
  '/packages': 'Garden Packages | AmritVanKunj',
  '/gallery': 'Gallery | AmritVanKunj',
  '/journal': 'Garden Journal | AmritVanKunj',
  '/contact': 'Contact | AmritVanKunj',
};

function PageEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || 'Page not found | AmritVanKunj';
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
