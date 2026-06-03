// Static seed data used until the menu API is wired in. Shapes mirror the
// backend MenuItem model so swapping to live data is a drop-in change.

export const categories = ['Starters', 'Main Course', 'Desserts', 'Drinks'];

export const dishes = [
  {
    id: 'truffle-arancini',
    name: 'Truffle Arancini',
    description: 'Crispy saffron risotto spheres, black truffle, aged parmesan.',
    price: 16,
    category: 'Starters',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'seared-scallops',
    name: 'Seared Scallops',
    description: 'Pan-seared scallops, cauliflower purée, brown butter, capers.',
    price: 22,
    category: 'Starters',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1599021456807-25db0f974333?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'wagyu-ribeye',
    name: 'Wagyu Ribeye',
    description: 'A5 wagyu, confit garlic, charred shallot, red wine jus.',
    price: 68,
    category: 'Main Course',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'lobster-linguine',
    name: 'Lobster Linguine',
    description: 'Hand-rolled linguine, butter-poached lobster, bisque, chili.',
    price: 42,
    category: 'Main Course',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'duck-confit',
    name: 'Duck Confit',
    description: 'Slow-cooked duck leg, dauphinoise potato, cherry gastrique.',
    price: 38,
    category: 'Main Course',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'dark-chocolate-fondant',
    name: 'Dark Chocolate Fondant',
    description: 'Molten 70% chocolate, salted caramel, vanilla bean ice cream.',
    price: 14,
    category: 'Desserts',
    featured: true,
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'creme-brulee',
    name: 'Vanilla Crème Brûlée',
    description: 'Tahitian vanilla custard, caramelised sugar, fresh berries.',
    price: 12,
    category: 'Desserts',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'noir-old-fashioned',
    name: 'Noir Old Fashioned',
    description: 'Barrel-aged bourbon, smoked maple, aromatic bitters, orange.',
    price: 18,
    category: 'Drinks',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
  },
];

export const featuredDishes = dishes.filter((d) => d.featured);
