import Hero from '../components/Hero';
import SevaHighlights from '../components/SevaHighlights';
import FestivalBanner from '../components/FestivalBanner';
import Testimonials from '../components/Testimonials';
import GalleryStrip from '../components/GalleryStrip';
import About from '../components/About';
import ContactBlock from '../components/ContactBlock';
import FeatherDivider from '../components/FeatherDivider';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeatherDivider color="#C79A3D" className="bg-sandal" />
      <SevaHighlights />
      <FestivalBanner />
      <FeatherDivider color="#16213E" className="bg-peacock" />
      <Testimonials />
      <FeatherDivider color="#C79A3D" className="bg-sandal" />
      <GalleryStrip />
      <About />
      <FeatherDivider color="#C79A3D" className="bg-peacock" />
      <ContactBlock />
    </main>
  );
}
