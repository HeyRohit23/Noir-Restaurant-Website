import { AlertCircle, Inbox } from 'lucide-react';
import Spinner from '../ui/Spinner.jsx';
import Button from '../ui/Button.jsx';

/**
 * Wraps an async section: shows a spinner while loading, an error message with
 * retry, an empty state, or the children when data is present.
 */
export default function DataState({ loading, error, isEmpty, emptyLabel, onRetry, children }) {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <AlertCircle className="text-red-400" size={40} />
        <p className="text-muted">{error}</p>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center gap-3 py-20 text-center text-muted">
        <Inbox size={40} className="text-muted/60" />
        <p>{emptyLabel || 'Nothing here yet.'}</p>
      </div>
    );
  }

  return children;
}
