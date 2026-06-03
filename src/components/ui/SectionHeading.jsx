import { motion } from 'framer-motion';
import { cn } from '../../utils/cn.js';

/**
 * Animated section heading: small gold eyebrow, display title, optional subtitle.
 * Fades/rises into view on scroll.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn('flex max-w-2xl flex-col gap-4', alignment, align === 'center' && 'mx-auto', className)}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-8 bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-semibold leading-tight text-cream sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="text-base leading-relaxed text-muted">{subtitle}</p>}
    </motion.div>
  );
}
