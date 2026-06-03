import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Container from './ui/Container.jsx';
import Button from './ui/Button.jsx';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image + overlays */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Elegant candlelit dining room at Noir"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal" />
      </div>

      <Container className="relative z-10 flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          <span className="h-px w-8 bg-gold" />
          Est. 2009 · Fine Dining
          <span className="h-px w-8 bg-gold" />
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
        >
          A Symphony of <span className="text-gradient-gold">Flavour</span> &amp; Elegance
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
        >
          Seasonal ingredients, masterful technique, and an atmosphere crafted for
          unforgettable evenings. Welcome to Noir.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Button to="/menu" size="lg">
            View Menu
          </Button>
          <Button to="/reservation" variant="outline" size="lg">
            Reserve a Table
          </Button>
        </motion.div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 z-10 text-gold"
        aria-hidden="true"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
