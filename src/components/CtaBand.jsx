import { motion } from 'framer-motion';
import Container from './ui/Container.jsx';
import Button from './ui/Button.jsx';

const BG =
  'https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=1920&q=80';

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute inset-0">
        <img src={BG} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/85" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
        >
          <span className="eyebrow">
            <span className="h-px w-8 bg-gold" /> Reserve Your Evening
            <span className="h-px w-8 bg-gold" />
          </span>
          <h2 className="font-display text-3xl font-semibold leading-tight text-cream sm:text-5xl">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-cream/80">
            Tables fill quickly, especially on weekends. Secure yours and let us take
            care of the rest.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button to="/reservation" size="lg">
              Book a Table
            </Button>
            <Button href="tel:+12125550100" variant="outline" size="lg">
              Call +1 (212) 555-0100
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
