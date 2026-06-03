import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { categories } from '../../data/dishes.js';
import Field from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: categories[0],
  image: '',
  featured: false,
};

/**
 * Create/edit modal for a menu item. When `item` is provided the form is
 * pre-filled for editing; otherwise it creates a new item. Calls
 * onSubmit(values) and lets the parent persist + close.
 */
export default function MenuItemModal({ open, item, onClose, onSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: EMPTY });

  // Re-sync the form whenever the modal opens for a different item.
  useEffect(() => {
    if (open) reset(item ? { ...EMPTY, ...item } : EMPTY);
  }, [open, item, reset]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const submit = (values) => onSubmit({ ...values, price: Number(values.price) });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item ? 'Edit menu item' : 'Add menu item'}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl text-cream">
                {item ? 'Edit Dish' : 'Add Dish'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="text-cream/70 transition-colors hover:text-gold"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit(submit)} className="grid gap-5" noValidate>
              <Field
                id="name"
                label="Name"
                placeholder="Truffle Arancini"
                error={errors.name && 'Name is required'}
                {...register('name', { required: true })}
              />
              <Field
                id="description"
                as="textarea"
                label="Description"
                placeholder="Short, mouth-watering description…"
                error={errors.description && 'Description is required'}
                {...register('description', { required: true })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="price"
                  type="number"
                  step="0.01"
                  label="Price ($)"
                  placeholder="16"
                  error={errors.price && 'Enter a valid price'}
                  {...register('price', { required: true, min: 0 })}
                />
                <Field
                  id="category"
                  as="select"
                  label="Category"
                  {...register('category', { required: true })}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Field>
              </div>
              <Field
                id="image"
                label="Image URL"
                placeholder="https://…"
                error={errors.image && 'Image URL is required'}
                {...register('image', { required: true })}
              />
              <label className="flex items-center gap-3 text-sm text-cream/90">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[var(--color-gold)]"
                  {...register('featured')}
                />
                Feature on homepage
              </label>

              <div className="mt-2 flex gap-3">
                <Button type="submit" className="flex-1" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving…' : item ? 'Save Changes' : 'Add Dish'}
                </Button>
                <Button type="button" variant="dark" onClick={onClose}>
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
