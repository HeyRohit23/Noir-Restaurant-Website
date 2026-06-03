/**
 * Seeds the database with menu items and an admin user.
 * Run with: npm run seed   (from the server/ directory)
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import MenuItem from './models/MenuItem.js';
import User from './models/User.js';

const menuItems = [
  { name: 'Truffle Arancini', description: 'Crispy saffron risotto spheres, black truffle, aged parmesan.', price: 16, category: 'Starters', featured: true, image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Seared Scallops', description: 'Pan-seared scallops, cauliflower purée, brown butter, capers.', price: 22, category: 'Starters', featured: true, image: 'https://images.unsplash.com/photo-1599021456807-25db0f974333?auto=format&fit=crop&w=800&q=80' },
  { name: 'Wagyu Ribeye', description: 'A5 wagyu, confit garlic, charred shallot, red wine jus.', price: 68, category: 'Main Course', featured: true, image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80' },
  { name: 'Lobster Linguine', description: 'Hand-rolled linguine, butter-poached lobster, bisque, chili.', price: 42, category: 'Main Course', featured: true, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Duck Confit', description: 'Slow-cooked duck leg, dauphinoise potato, cherry gastrique.', price: 38, category: 'Main Course', image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=80' },
  { name: 'Dark Chocolate Fondant', description: 'Molten 70% chocolate, salted caramel, vanilla bean ice cream.', price: 14, category: 'Desserts', featured: true, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80' },
  { name: 'Vanilla Crème Brûlée', description: 'Tahitian vanilla custard, caramelised sugar, fresh berries.', price: 12, category: 'Desserts', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=800&q=80' },
  { name: 'Noir Old Fashioned', description: 'Barrel-aged bourbon, smoked maple, aromatic bitters, orange.', price: 18, category: 'Drinks', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80' },
];

async function seed() {
  try {
    await connectDB(process.env.MONGO_URI);

    await MenuItem.deleteMany();
    await MenuItem.insertMany(menuItems);
    console.log(`✅ Seeded ${menuItems.length} menu items`);

    const email = (process.env.ADMIN_EMAIL || 'admin@noir.dining').toLowerCase();
    const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
    await User.deleteOne({ email });
    await User.create({ email, password }); // hashed by the model pre-save hook
    console.log(`✅ Seeded admin user: ${email}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
