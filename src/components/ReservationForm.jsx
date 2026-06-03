import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { reservationService } from '../services/reservationService.js';
import Field from './ui/Input.jsx';
import Button from './ui/Button.jsx';

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];
const TODAY = new Date().toISOString().split('T')[0];

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { guests: 2 },
  });

  const onSubmit = async (data) => {
    try {
      await reservationService.create({ ...data, guests: Number(data.guests) });
      toast.success('Reservation request received!');
      setSubmitted(true);
      reset();
    } catch (err) {
      // Backend may be offline during frontend-only dev — still confirm UX.
      toast.error(err.message || 'Could not submit reservation.');
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 rounded-2xl border border-gold/30 bg-surface p-10 text-center"
      >
        <CheckCircle2 className="text-gold" size={56} />
        <h3 className="font-display text-2xl text-cream">Reservation Requested</h3>
        <p className="max-w-sm text-sm text-muted">
          Thank you. Our team will confirm your table by email shortly. We look
          forward to hosting you at Noir.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Make Another Reservation
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-5 rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Full Name"
          placeholder="Jane Doe"
          error={errors.name && 'Please enter your name'}
          {...register('name', { required: true })}
        />
        <Field
          id="email"
          type="email"
          label="Email"
          placeholder="jane@email.com"
          error={errors.email && 'Enter a valid email'}
          {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="phone"
          type="tel"
          label="Phone"
          placeholder="+1 (212) 555-0100"
          error={errors.phone && 'Please enter your phone number'}
          {...register('phone', { required: true, minLength: 7 })}
        />
        <Field
          id="guests"
          as="select"
          label="Guests"
          error={errors.guests && 'Select guest count'}
          {...register('guests', { required: true })}
        >
          {GUEST_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="date"
          type="date"
          label="Date"
          min={TODAY}
          error={errors.date && 'Pick a date'}
          {...register('date', { required: true })}
        />
        <Field
          id="time"
          type="time"
          label="Time"
          error={errors.time && 'Pick a time'}
          {...register('time', { required: true })}
        />
      </div>

      <Field
        id="notes"
        as="textarea"
        label="Special Requests (optional)"
        placeholder="Allergies, occasion, seating preference…"
        {...register('notes')}
      />

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting…' : 'Reserve Table'}
      </Button>
    </form>
  );
}
