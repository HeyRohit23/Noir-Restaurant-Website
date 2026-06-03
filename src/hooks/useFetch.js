import { useState, useEffect, useCallback } from 'react';

/**
 * Runs an async fetcher on mount and exposes { data, loading, error, refetch }.
 * `refetch` re-runs the fetcher (e.g. after a create/update/delete).
 *
 * The fetcher should be stable (wrap in useCallback at the call site) so it
 * isn't recreated on every render.
 */
export function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetcher());
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}
