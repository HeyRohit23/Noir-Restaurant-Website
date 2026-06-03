/**
 * Tiny classname joiner — filters out falsy values so conditional classes
 * read cleanly: cn('base', isActive && 'active', disabled && 'opacity-50').
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
