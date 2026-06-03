import { motion } from 'framer-motion';

/**
 * Reusable dish card — used on the homepage Featured Dishes grid and the
 * Menu page. Expects a dish: { name, description, price, image, category }.
 */
export default function MenuCard({ dish, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-surface transition-colors hover:border-gold/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {dish.category && (
          <span className="absolute left-4 top-4 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gold backdrop-blur">
            {dish.category}
          </span>
        )}
      </div>

      <div className="space-y-2 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-cream">{dish.name}</h3>
          <span className="shrink-0 font-display text-lg font-semibold text-gold">
            ${dish.price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">{dish.description}</p>
      </div>
    </motion.article>
  );
}
