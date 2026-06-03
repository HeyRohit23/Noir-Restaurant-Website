import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials.js';
import Container from './ui/Container.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

function Stars({ count }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < count ? 'fill-gold text-gold' : 'text-muted/40'}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-surface py-24">
      <Container>
        <SectionHeading
          eyebrow="Guest Stories"
          title="What Our Guests Say"
          subtitle="We are honoured to be part of so many memorable evenings."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col gap-5 rounded-2xl border border-white/10 bg-charcoal p-8"
            >
              <Quote className="absolute right-6 top-6 text-gold/20" size={40} />
              <Stars count={t.rating} />
              <blockquote className="text-sm leading-relaxed text-cream/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full border border-gold/40 object-cover"
                />
                <div>
                  <p className="font-medium text-cream">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
