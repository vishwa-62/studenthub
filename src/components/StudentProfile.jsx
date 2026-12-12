import { CalendarDays, GraduationCap, Mail, Phone, UserRound, X } from 'lucide-react';
import { useEffect } from 'react';

export default function StudentProfile({ student, onClose, onEdit }) {
  useEffect(() => {
    if (!student) return undefined;
    const close = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [student, onClose]);
  if (!student) return null;
  const details = [
    [Mail, 'Email address', student.email], [Phone, 'Mobile number', student.mobile],
    [UserRound, 'Gender', student.gender], [CalendarDays, 'Date of birth', student.dob],
    [GraduationCap, 'Department', student.department], [CalendarDays, 'Academic year', student.academicYear],
  ];
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal-card profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title">
      <header className="modal-header profile-modal-header"><div><span className="modal-kicker">STUDENT PROFILE</span><h2 id="profile-title">Student details</h2></div><button className="icon-button" onClick={onClose} aria-label="Close profile"><X size={19} /></button></header>
      <div className="profile-hero"><span className="avatar profile-avatar">{student.fullName.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span><div><h3>{student.fullName}</h3><span>{student.id}</span></div><span className={`status-pill ${student.status === 'Active' ? 'status-active' : 'status-inactive'}`}><i />{student.status}</span></div>
      <div className="profile-details">{details.map(([Icon, label, value]) => <div className="profile-detail" key={label}><span className="profile-detail-icon"><Icon size={16} /></span><span><small>{label}</small><strong>{value || '—'}</strong></span></div>)}</div>
      <div className="profile-registration"><span>Registration date</span><strong>{student.registrationDate ? new Date(`${student.registrationDate}T00:00:00`).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}</strong></div>
      <div className="profile-actions"><button className="button button-outline" onClick={onClose}>Close</button><button className="button button-primary" onClick={() => onEdit(student)}>Edit profile</button></div>
    </section>
  </div>;
}
