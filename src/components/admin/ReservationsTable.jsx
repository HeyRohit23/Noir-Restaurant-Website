import { useCallback } from 'react';
import { reservationService } from '../../services/reservationService.js';
import { useFetch } from '../../hooks/useFetch.js';
import DataState from './DataState.jsx';
import { cn } from '../../utils/cn.js';

const STATUS_STYLES = {
  pending: 'bg-amber-500/15 text-amber-300',
  confirmed: 'bg-emerald-500/15 text-emerald-300',
  cancelled: 'bg-red-500/15 text-red-300',
};

export default function ReservationsTable() {
  const fetcher = useCallback(() => reservationService.getAll(), []);
  const { data, loading, error, refetch } = useFetch(fetcher);
  const rows = data || [];

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl text-cream">Reservations</h2>
        <p className="text-sm text-muted">{rows.length} bookings</p>
      </div>

      <DataState
        loading={loading}
        error={error}
        isEmpty={rows.length === 0}
        emptyLabel="No reservations yet."
        onRetry={refetch}
      >
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-surface-2 text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-4">Guest</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Date / Time</th>
                <th className="px-5 py-4">Guests</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((r) => (
                <tr key={r._id || r.id} className="transition-colors hover:bg-surface-2/50">
                  <td className="px-5 py-4 font-medium text-cream">{r.name}</td>
                  <td className="px-5 py-4 text-muted">
                    <div>{r.email}</div>
                    <div className="text-xs">{r.phone}</div>
                  </td>
                  <td className="px-5 py-4 text-muted">
                    {r.date} · {r.time}
                  </td>
                  <td className="px-5 py-4 text-gold">{r.guests}</td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-medium capitalize',
                        STATUS_STYLES[r.status] || 'bg-white/10 text-cream',
                      )}
                    >
                      {r.status || 'pending'}
                    </span>
                  </td>
                  <td className="max-w-[200px] px-5 py-4 text-muted">
                    {r.notes || <span className="text-muted/50">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </div>
  );
}
