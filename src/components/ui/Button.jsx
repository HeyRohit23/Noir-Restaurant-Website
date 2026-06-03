import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';

const VARIANTS = {
  primary:
    'bg-gold text-charcoal hover:bg-gold-soft shadow-gold hover:-translate-y-0.5',
  outline:
    'border border-gold/60 text-gold hover:bg-gold hover:text-charcoal',
  ghost: 'text-cream/80 hover:text-gold',
  dark: 'bg-surface-2 text-cream hover:bg-surface border border-white/10',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

/**
 * Polymorphic button. Renders a <button> by default, an internal <Link>
 * when `to` is passed, or an <a> when `href` is passed.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
