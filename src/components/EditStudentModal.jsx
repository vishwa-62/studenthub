import { X } from 'lucide-react';
import { useEffect } from 'react';
import StudentForm from './StudentForm.jsx';

export default function EditStudentModal({ student, students, onClose, onSave }) {
  useEffect(() => {
    if (!student) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', closeOnEscape); document.body.classList.remove('modal-open'); };
  }, [student, onClose]);
  if (!student) return null;
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal-card edit-modal" role="dialog" aria-modal="true" aria-labelledby="edit-title">
      <header className="modal-header"><div><span className="modal-kicker">STUDENT PROFILE</span><h2 id="edit-title">Edit student</h2><p>Update information for {student.fullName}.</p></div><button className="icon-button" onClick={onClose} aria-label="Close edit dialog"><X size={19} /></button></header>
      <StudentForm students={students} editingStudent={student} onSaveEdit={onSave} />
    </section>
  </div>;
}
