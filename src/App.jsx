import { useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import HomePage from './Home.jsx';
import FloatingContact from './FloatingContact.jsx';

export default function App() {
  useEffect(() => {
    document.title = 'AmritVanKunj | Your Rooftop, Your Green Paradise';
    const frame = window.requestAnimationFrame(() => {
      const sectionId = window.location.hash.slice(1);
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <Header />
      <main>
        <HomePage />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
