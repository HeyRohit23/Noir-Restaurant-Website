import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { dishes, categories } from '../data/dishes.js';
import PageHeader from '../components/PageHeader.jsx';
import Container from '../components/ui/Container.jsx';
import MenuCard from '../components/MenuCard.jsx';
import { cn } from '../utils/cn.js';

const FILTERS = ['All', ...categories];

export default function Menu() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dishes.filter((dish) => {
      const matchCategory = active === 'All' || dish.category === active;
      const matchQuery =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [active, query]);

  return (
    <>
      <PageHeader
        eyebrow="Seasonal Selection"
        title="Our Menu"
        subtitle="A curated journey through starters, mains, desserts and drinks."
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="py-20">
        <Container>
          {/* Controls */}
          <div className="mb-12 flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex flex-wrap justify-center gap-2">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  className={cn(
                    'rounded-full px-5 py-2 text-sm font-medium uppercase tracking-wide transition-colors',
                    active === cat
                      ? 'bg-gold text-charcoal'
                      : 'border border-white/10 text-cream/70 hover:border-gold/50 hover:text-gold',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full max-w-xs">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes…"
                aria-label="Search dishes"
                className="w-full rounded-full border border-white/10 bg-surface-2 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((dish, i) => (
                <MenuCard key={dish.id} dish={dish} index={i} />
              ))}
            </div>
          ) : (
            <p className="py-20 text-center text-muted">
              No dishes match your search. Try a different term or category.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
