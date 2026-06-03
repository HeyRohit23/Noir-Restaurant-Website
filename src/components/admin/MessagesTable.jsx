import { useCallback } from 'react';
import { contactService } from '../../services/contactService.js';
import { useFetch } from '../../hooks/useFetch.js';
import DataState from './DataState.jsx';

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString();
}

export default function MessagesTable() {
  const fetcher = useCallback(() => contactService.getAll(), []);
  const { data, loading, error, refetch } = useFetch(fetcher);
  const rows = data || [];

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl text-cream">Messages</h2>
        <p className="text-sm text-muted">{rows.length} enquiries</p>
      </div>

      <DataState
        loading={loading}
        error={error}
        isEmpty={rows.length === 0}
        emptyLabel="No messages yet."
        onRetry={refetch}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map((m) => (
            <article
              key={m._id || m.id}
              className="rounded-2xl border border-white/10 bg-surface p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-medium text-cream">{m.subject}</h3>
                  <p className="text-xs text-muted">
                    {m.name} · {m.email}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted">{formatDate(m.createdAt)}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{m.message}</p>
            </article>
          ))}
        </div>
      </DataState>
    </div>
  );
}
