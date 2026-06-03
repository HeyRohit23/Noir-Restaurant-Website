import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/nav.js';
import { useScrollPosition } from '../hooks/useScrollPosition.js';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js';
import { cn } from '../utils/cn.js';
import Container from './ui/Container.jsx';
import Button from './ui/Button.jsx';

function Logo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center gap-2 font-display text-2xl font-bold tracking-wide text-cream"
    >
      <span className="text-gradient-gold">Noir</span>
      <span className="hidden text-xs font-body font-medium uppercase tracking-[0.3em] text-muted sm:inline">
        Fine Dining
      </span>
    </Link>
  );
}

const linkClass = ({ isActive }) =>
  cn(
    'relative text-sm font-medium uppercase tracking-wide transition-colors hover:text-gold',
    isActive ? 'text-gold' : 'text-cream/80',
  );

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollPosition(40);
  useLockBodyScroll(open);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-white/10 bg-charcoal/90 backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <Logo onClick={close} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/reservation" size="sm">
            Book a Table
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-cream lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-charcoal/98 lg:hidden"
            aria-label="Mobile"
          >
            <Container className="flex flex-col gap-1 py-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={close}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-4 py-3 text-base font-medium uppercase tracking-wide transition-colors',
                      isActive ? 'bg-surface-2 text-gold' : 'text-cream/80 hover:bg-surface-2',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Button to="/reservation" onClick={close} className="mt-4 w-full">
                Book a Table
              </Button>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
