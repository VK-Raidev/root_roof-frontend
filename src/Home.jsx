import CallToAction from './CallToAction.jsx';
import About from './About.jsx';
import Benefits from './Benefits.jsx';
import Contact from './Contact.jsx';
import FeatureStrip from './FeatureStrip.jsx';
import Gallery from './Gallery.jsx';
import GardenTypes from './GardenTypes.jsx';
import Hero from './Hero.jsx';
import Journal from './Journal.jsx';
import Packages from './Packages.jsx';
import Services from './Services.jsx';
import WhyChooseUs from './WhyChooseUs.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <About />
      <Services />
      <GardenTypes />
      <Benefits />
      <WhyChooseUs />
      <Packages />
      <Gallery />
      <Journal />
      <CallToAction />
      <Contact />
    </>
  );
}
