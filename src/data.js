const today = new Date();
const dateOffset = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

export const DEPARTMENTS = ['Computer Science', 'Business', 'Engineering', 'Design', 'Science'];
export const ACADEMIC_YEARS = ['First Year', 'Second Year', 'Third Year', 'Fourth Year'];

export const SAMPLE_STUDENTS = [
  { id: 'STU-2025-001', fullName: 'Aarav Mehta', email: 'aarav.mehta@example.com', mobile: '9876543210', dob: '2005-04-12', gender: 'Male', department: 'Computer Science', academicYear: 'Third Year', registrationDate: dateOffset(1), status: 'Active' },
  { id: 'STU-2025-002', fullName: 'Ananya Rao', email: 'ananya.rao@example.com', mobile: '9876543211', dob: '2004-11-28', gender: 'Female', department: 'Design', academicYear: 'Fourth Year', registrationDate: dateOffset(3), status: 'Active' },
  { id: 'STU-2025-003', fullName: 'Ishaan Kapoor', email: 'ishaan.k@example.com', mobile: '9876543212', dob: '2006-02-05', gender: 'Male', department: 'Engineering', academicYear: 'Second Year', registrationDate: dateOffset(7), status: 'Inactive' },
  { id: 'STU-2025-004', fullName: 'Diya Nair', email: 'diya.nair@example.com', mobile: '9876543213', dob: '2007-08-19', gender: 'Female', department: 'Business', academicYear: 'First Year', registrationDate: dateOffset(12), status: 'Active' },
  { id: 'STU-2025-005', fullName: 'Kabir Shah', email: 'kabir.shah@example.com', mobile: '9876543214', dob: '2005-06-03', gender: 'Male', department: 'Science', academicYear: 'Third Year', registrationDate: dateOffset(18), status: 'Active' },
  { id: 'STU-2025-006', fullName: 'Mira Iyer', email: 'mira.iyer@example.com', mobile: '9876543215', dob: '2006-09-14', gender: 'Female', department: 'Computer Science', academicYear: 'Second Year', registrationDate: dateOffset(23), status: 'Inactive' },
  { id: 'STU-2025-007', fullName: 'Reyansh Patel', email: 'reyansh.p@example.com', mobile: '9876543216', dob: '2007-01-21', gender: 'Male', department: 'Engineering', academicYear: 'First Year', registrationDate: dateOffset(31), status: 'Active' },
  { id: 'STU-2025-008', fullName: 'Sana Fernandes', email: 'sana.f@example.com', mobile: '9876543217', dob: '2004-12-09', gender: 'Female', department: 'Business', academicYear: 'Fourth Year', registrationDate: dateOffset(40), status: 'Active' },
];
