import { X } from 'lucide-react';
import StudentForm from './StudentForm.jsx';

export default function EditStudentModal({ student, onClose, onSave, existingStudents }) {
  if (!student) return null;
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Edit student" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-lg">
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Edit Student</h3>
            <p className="modal-subtitle">Update information for {student.fullName} ({student.id}).</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close edit form">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <StudentForm
            initialValues={student}
            mode="edit"
            existingStudents={existingStudents}
            onSubmit={onSave}
            onCancel={onClose}
            submitLabel="Save Changes"
          />
        </div>
      </div>
    </div>
  );
}
