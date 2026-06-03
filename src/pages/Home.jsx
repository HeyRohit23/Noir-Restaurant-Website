import Hero from '../components/Hero.jsx';
import FeaturedDishes from '../components/FeaturedDishes.jsx';
import Highlights from '../components/Highlights.jsx';
import Testimonials from '../components/Testimonials.jsx';
import CtaBand from '../components/CtaBand.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <Highlights />
      <Testimonials />
      <CtaBand />
    </>
  );
}
