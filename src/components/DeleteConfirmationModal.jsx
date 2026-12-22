import { AlertTriangle, X } from 'lucide-react';

export default function DeleteConfirmationModal({ student, onCancel, onConfirm }) {
  if (!student) return null;
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Confirm delete" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal modal-sm">
        <div className="modal-header">
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <AlertTriangle size={22} />
            </div>
            <div>
              <h3 className="modal-title">Delete Student Record</h3>
              <p className="modal-subtitle">This action cannot be undone.</p>
            </div>
          </div>
          <button className="icon-btn" onClick={onCancel} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <p className="confirm-message">
            Are you sure you want to delete the record for <strong>{student.fullName}</strong> (<span style={{ fontFamily: 'ui-monospace, monospace' }}>{student.id}</span>)?
          </p>
          <div className="confirm-warning">
            The student's information will be permanently removed from the system and local storage.
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={() => onConfirm(student)}>Delete Student</button>
        </div>
      </div>
    </div>
  );
}
