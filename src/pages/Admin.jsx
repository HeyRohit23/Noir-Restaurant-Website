import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import {
  Lock,
  LogOut,
  LayoutDashboard,
  CalendarCheck,
  MessageSquare,
  UtensilsCrossed,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { authService } from '../services/authService.js';
import Container from '../components/ui/Container.jsx';
import Field from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import MenuManager from '../components/admin/MenuManager.jsx';
import ReservationsTable from '../components/admin/ReservationsTable.jsx';
import MessagesTable from '../components/admin/MessagesTable.jsx';
import { cn } from '../utils/cn.js';

const TABS = [
  { id: 'menu', label: 'Menu', Icon: UtensilsCrossed, Component: MenuManager },
  { id: 'reservations', label: 'Reservations', Icon: CalendarCheck, Component: ReservationsTable },
  { id: 'messages', label: 'Messages', Icon: MessageSquare, Component: MessagesTable },
];

function LoginForm() {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await authService.login(data);
      login(res.token);
      toast.success('Welcome back, admin.');
    } catch (err) {
      toast.error(err.message || 'Login failed.');
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center pt-20">
      <Container className="max-w-md">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-2xl border border-white/10 bg-surface p-8"
          noValidate
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
              <Lock size={22} />
            </span>
            <h1 className="font-display text-2xl text-cream">Admin Login</h1>
            <p className="text-sm text-muted">Restricted area — staff access only.</p>
          </div>

          <Field
            id="email"
            type="email"
            label="Email"
            placeholder="admin@noir.dining"
            error={errors.email && 'Enter your email'}
            {...register('email', { required: true })}
          />
          <Field
            id="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            error={errors.password && 'Enter your password'}
            {...register('password', { required: true })}
          />
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>
      </Container>
    </div>
  );
}

function Dashboard() {
  const { logout } = useAuth();
  const [active, setActive] = useState('menu');
  const ActivePanel = TABS.find((t) => t.id === active).Component;

  return (
    <section className="min-h-screen pt-28 pb-20">
      <Container>
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="text-gold" size={28} />
            <h1 className="font-display text-3xl text-cream">Dashboard</h1>
          </div>
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut size={16} /> Sign Out
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          {/* Sidebar tabs */}
          <nav className="flex gap-2 lg:flex-col" aria-label="Dashboard sections">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                aria-current={active === id ? 'page' : undefined}
                className={cn(
                  'flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors lg:flex-none',
                  active === id
                    ? 'bg-gold text-charcoal'
                    : 'border border-white/10 text-cream/70 hover:border-gold/40 hover:text-gold',
                )}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Active panel */}
          <div className="min-w-0 rounded-2xl border border-white/10 bg-charcoal p-6 sm:p-8">
            <ActivePanel />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Admin() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Dashboard /> : <LoginForm />;
}
