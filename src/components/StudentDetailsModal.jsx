import { X } from 'lucide-react';
import { formatDate, getInitials, avatarColor, calculateAge } from '../utils/helpers';

function Detail({ label, value, mono }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <div className={`detail-value ${mono ? 'mono' : ''}`}>{value || '—'}</div>
    </div>
  );
}

export default function StudentDetailsModal({ student, onClose, onEdit }) {
  if (!student) return null;
  const age = calculateAge(student.dob);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Student details" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-lg">
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Student Details</h3>
            <p className="modal-subtitle">Complete profile information for the selected student.</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close details">
            <X size={20} />
          </button>
        </div>

        <div className="student-profile-header">
          <div className="student-avatar" style={{ background: avatarColor(student.fullName) }}>
            {getInitials(student.fullName)}
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="student-profile-name">{student.fullName}</div>
            <div className="student-profile-meta">
              <span className="detail-value mono" style={{ fontSize: 13 }}>{student.id}</span>
              <span className={`badge ${student.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>
                <span className="badge-dot"></span>
                {student.status}
              </span>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            <div className="detail-section-title">Personal Information</div>
            <Detail label="Full Name" value={student.fullName} />
            <Detail label="Email Address" value={student.email} />
            <Detail label="Phone Number" value={student.phone} />
            <Detail label="Gender" value={student.gender} />
            <Detail label="Date of Birth" value={student.dob ? `${formatDate(student.dob)}${age !== null ? ` (${age} years)` : ''}` : '—'} />
            <Detail label="Address" value={student.address} />

            <div className="detail-section-title">Academic Information</div>
            <Detail label="Student ID" value={student.id} mono />
            <Detail label="Department" value={student.department} />
            <Detail label="Academic Year" value={student.academicYear} />
            <Detail label="Semester" value={student.semester} />
            <Detail label="Enrollment Date" value={formatDate(student.enrollmentDate)} />
            <Detail label="Registration Date" value={formatDate(student.createdAt)} />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={() => onEdit(student)}>Edit Student</button>
        </div>
      </div>
    </div>
  );
}
