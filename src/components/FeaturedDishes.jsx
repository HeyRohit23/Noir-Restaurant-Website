import { featuredDishes } from '../data/dishes.js';
import Container from './ui/Container.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import Button from './ui/Button.jsx';
import MenuCard from './MenuCard.jsx';

export default function FeaturedDishes() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Chef's Selection"
          title="Featured Dishes"
          subtitle="A curated taste of our seasonal menu — crafted with the finest ingredients and an obsession for detail."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.slice(0, 6).map((dish, i) => (
            <MenuCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button to="/menu" variant="outline">
            Explore Full Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
