import { useNavigate } from 'react-router-dom';
import { Info } from 'lucide-react';
import StudentForm from '../components/StudentForm.jsx';
import { useStudents } from '../context/StudentContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function RegisterStudent() {
  const { students, addStudent, nextId } = useStudents();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (student) => {
    addStudent(student);
    showToast(`Student "${student.fullName}" was registered successfully.`, 'success');
    navigate('/students');
  };

  return (
    <div className="container-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Register Student</h1>
          <p className="page-subtitle">Add a new student record to EduTrack. All fields marked with * are required.</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 1100 }}>
        <div className="card-header">
          <div>
            <h3 className="card-title">Student Registration Form</h3>
            <p className="card-subtitle">Fill in the details below to create a new student record.</p>
          </div>
        </div>
        <div className="card-body">
          <div className="info-banner">
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Before you submit</strong>
              Make sure the email and phone number are unique. The student ID is auto-generated to prevent duplicates, and you can review or edit the record later from Manage Students.
            </div>
          </div>

          <StudentForm
            mode="create"
            existingStudents={students}
            nextId={nextId}
            onSubmit={handleSubmit}
            submitLabel="Register Student"
          />
        </div>
      </div>
    </div>
  );
}
