import { cn } from '../../utils/cn.js';

export default function Spinner({ className }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold',
        className,
      )}
    />
  );
}
