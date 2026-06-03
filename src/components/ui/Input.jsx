import { forwardRef } from 'react';
import { cn } from '../../utils/cn.js';

const baseField =
  'w-full rounded-lg border border-white/10 bg-surface-2/70 px-4 py-3 text-cream placeholder:text-muted/70 transition-colors focus:border-gold focus:outline-none';

/**
 * Form field wrapper that plays nicely with react-hook-form's `register`
 * (forwards the ref) and surfaces validation errors.
 */
const Field = forwardRef(function Field(
  { label, id, error, className, as = 'input', children, ...props },
  ref,
) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-cream/90">
          {label}
        </label>
      )}

      {as === 'select' ? (
        <select id={id} ref={ref} className={cn(baseField, error && 'border-red-500/70')} {...props}>
          {children}
        </select>
      ) : as === 'textarea' ? (
        <textarea
          id={id}
          ref={ref}
          className={cn(baseField, 'min-h-[120px] resize-y', error && 'border-red-500/70')}
          {...props}
        />
      ) : (
        <input
          id={id}
          ref={ref}
          className={cn(baseField, error && 'border-red-500/70')}
          {...props}
        />
      )}

      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
});

export default Field;
