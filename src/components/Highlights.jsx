import { motion } from 'framer-motion';
import { Award, Leaf, ChefHat, Wine } from 'lucide-react';
import Container from './ui/Container.jsx';
import Button from './ui/Button.jsx';

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '4', label: 'Culinary Awards' },
  { value: '50k+', label: 'Guests Served' },
];

const pillars = [
  { Icon: Leaf, title: 'Seasonal & Local', text: 'Ingredients sourced daily from trusted local farms.' },
  { Icon: ChefHat, title: 'Master Chef', text: 'Led by award-winning Chef Antoine Laurent.' },
  { Icon: Award, title: 'Award Winning', text: 'Recognised among the city’s finest dining rooms.' },
  { Icon: Wine, title: 'Curated Cellar', text: 'A hand-picked selection of rare vintages.' },
];

export default function Highlights() {
  return (
    <section className="py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        {/* Image + floating stat */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
            alt="Chef plating a dish at Noir"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl object-cover"
          />
          <div className="absolute -bottom-6 -right-2 rounded-2xl border border-gold/30 bg-charcoal/95 px-8 py-6 text-center shadow-gold sm:right-6">
            <p className="font-display text-4xl font-bold text-gold">15+</p>
            <p className="text-xs uppercase tracking-widest text-muted">Years of Craft</p>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <span className="eyebrow">
              <span className="h-px w-8 bg-gold" /> Our Story
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl">
              Where Passion Meets the Plate
            </h2>
            <p className="leading-relaxed text-muted">
              For over a decade, Noir has been a destination for those who seek more
              than a meal. Every dish tells a story of craftsmanship, every evening an
              occasion worth remembering.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {pillars.map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 text-gold">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-medium text-cream">{title}</h3>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-10 border-t border-white/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold text-gold">{s.value}</p>
                <p className="text-xs uppercase tracking-widest text-muted">{s.label}</p>
              </div>
            ))}
          </div>

          <Button to="/about" variant="outline" size="sm">
            More About Us
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
