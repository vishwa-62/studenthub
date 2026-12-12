import { AlertTriangle, X } from 'lucide-react';
import { useEffect } from 'react';

export default function DeleteConfirmation({ student, onCancel, onConfirm }) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKey = (event) => { if (event.key === 'Escape') onCancel(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [student, onCancel]);
  if (!student) return null;
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
    <section className="modal-card confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description">
      <button className="icon-button confirm-close" onClick={onCancel} aria-label="Close confirmation"><X size={18} /></button>
      <div className="warning-icon"><AlertTriangle size={23} /></div><h2 id="delete-title">Delete this student?</h2>
      <p id="delete-description">You’re about to permanently remove <strong>{student.fullName}</strong> and their student record. This action can’t be undone.</p>
      <div className="confirm-actions"><button className="button button-outline" onClick={onCancel}>Keep student</button><button className="button button-danger" onClick={onConfirm}>Delete student</button></div>
    </section>
  </div>;
}
