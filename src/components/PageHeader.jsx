import { motion } from 'framer-motion';
import Container from './ui/Container.jsx';

/**
 * Consistent hero banner for inner pages (About, Menu, Contact, …).
 */
export default function PageHeader({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative flex min-h-[42vh] items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        {image && <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 to-charcoal" />
      </div>

      <Container className="relative z-10 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-4"
        >
          {eyebrow && (
            <span className="eyebrow">
              <span className="h-px w-8 bg-gold" /> {eyebrow}
            </span>
          )}
          <h1 className="font-display text-4xl font-bold text-cream sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && <p className="text-base leading-relaxed text-muted">{subtitle}</p>}
        </motion.div>
      </Container>
    </section>
  );
}
