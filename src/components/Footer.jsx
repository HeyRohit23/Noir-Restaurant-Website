import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { navLinks } from '../data/nav.js';
import Container from './ui/Container.jsx';
import Button from './ui/Button.jsx';

const socials = [
  { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { Icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { Icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export default function Footer() {
  const { register, handleSubmit, reset, formState } = useForm();

  const onSubscribe = ({ email }) => {
    // Newsletter endpoint is out of scope this pass — confirm optimistically.
    toast.success(`Subscribed ${email} to the Noir newsletter.`);
    reset();
  };

  return (
    <footer className="border-t border-white/10 bg-surface">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="font-display text-3xl font-bold text-gradient-gold">
            Noir
          </Link>
          <p className="text-sm leading-relaxed text-muted">
            Premium fine dining where seasonal ingredients meet artful craft. An
            unforgettable experience in every detail.
          </p>
          <div className="flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick nav */}
        <nav aria-label="Footer">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
            Explore
          </h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
            Visit Us
          </h3>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-gold" />
              12 Lumière Avenue, Downtown, NY 10013
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-gold" />
              <a href="tel:+12125550100" className="hover:text-gold">
                +1 (212) 555-0100
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="shrink-0 text-gold" />
              <a href="mailto:hello@noir.dining" className="hover:text-gold">
                hello@noir.dining
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
            Newsletter
          </h3>
          <p className="mb-4 text-sm text-muted">
            Seasonal menus, events and exclusive offers — straight to your inbox.
          </p>
          <form onSubmit={handleSubmit(onSubscribe)} className="space-y-3">
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              className="w-full rounded-lg border border-white/10 bg-surface-2 px-4 py-3 text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
              {...register('email', {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              })}
            />
            <Button type="submit" size="sm" className="w-full" disabled={formState.isSubmitting}>
              Subscribe
            </Button>
          </form>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Noir Fine Dining. All rights reserved.</p>
          <p>Crafted with care for an exceptional table.</p>
        </Container>
      </div>
    </footer>
  );
}
