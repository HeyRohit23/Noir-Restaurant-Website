import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { menuService } from '../../services/menuService.js';
import { useFetch } from '../../hooks/useFetch.js';
import Button from '../ui/Button.jsx';
import DataState from './DataState.jsx';
import MenuItemModal from './MenuItemModal.jsx';

export default function MenuManager() {
  const fetcher = useCallback(() => menuService.getAll(), []);
  const { data, loading, error, refetch } = useFetch(fetcher);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const items = data || [];

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setModalOpen(true);
  };

  const handleSubmit = async (values) => {
    try {
      if (editing) {
        await menuService.update(editing._id || editing.id, values);
        toast.success('Dish updated');
      } else {
        await menuService.create(values);
        toast.success('Dish added');
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      toast.error(err.message || 'Could not save dish');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete “${item.name}”? This cannot be undone.`)) return;
    try {
      await menuService.remove(item._id || item.id);
      toast.success('Dish deleted');
      refetch();
    } catch (err) {
      toast.error(err.message || 'Could not delete dish');
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl text-cream">Menu Items</h2>
          <p className="text-sm text-muted">{items.length} dishes</p>
        </div>
        <Button size="sm" onClick={openCreate}>
          <Plus size={16} /> Add Dish
        </Button>
      </div>

      <DataState
        loading={loading}
        error={error}
        isEmpty={items.length === 0}
        emptyLabel="No menu items yet. Add your first dish."
        onRetry={refetch}
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-surface-2 text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-4">Dish</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Featured</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.map((item) => (
                <tr key={item._id || item.id} className="transition-colors hover:bg-surface-2/50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="font-medium text-cream">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted">{item.category}</td>
                  <td className="px-5 py-4 text-gold">${item.price}</td>
                  <td className="px-5 py-4">
                    {item.featured ? (
                      <Star size={16} className="fill-gold text-gold" />
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label={`Edit ${item.name}`}
                        className="rounded-lg border border-white/10 p-2 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        aria-label={`Delete ${item.name}`}
                        className="rounded-lg border border-white/10 p-2 text-cream/70 transition-colors hover:border-red-500 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>

      <MenuItemModal
        open={modalOpen}
        item={editing}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
