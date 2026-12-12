import Hero from '../components/hero/Hero';
import SignatureCollection from '../components/cakes/SignatureCollection';
import Story from '../components/story/Story';
import Occasions from '../components/occasions/Occasions';
import Reviews from '../components/reviews/Reviews';
import Contact from '../components/contact/Contact';
import Footer from '../components/footer/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-eclat-cream">
      <Hero />
      <SignatureCollection />
      <Story />
      <Occasions />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}