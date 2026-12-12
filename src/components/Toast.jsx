import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(onClose, 3600);
    return () => window.clearTimeout(timer);
  }, [toast, onClose]);
  if (!toast) return null;
  const Icon = toast.type === 'error' ? XCircle : toast.type === 'info' ? Info : CheckCircle2;
  return <div className={`toast toast-${toast.type || 'success'}`} role="status" aria-live="polite">
    <Icon size={20} /><span>{toast.message}</span><button className="toast-close" onClick={onClose} aria-label="Dismiss notification"><X size={17} /></button>
  </div>;
}
