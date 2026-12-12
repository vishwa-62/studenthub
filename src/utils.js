export const STORAGE_KEY = 'studenthub.students.v1';
export const THEME_KEY = 'studenthub.theme.v1';

export function readStudents() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) return null;
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return null;
    const fields = ['id', 'fullName', 'email', 'mobile', 'dob', 'gender', 'department', 'academicYear', 'registrationDate', 'status'];
    return parsed.filter((student) => student && typeof student === 'object' && fields.every((field) => typeof student[field] === 'string'));
  } catch {
    return null;
  }
}

export function writeStudents(students) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    return true;
  } catch {
    return false;
  }
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function createStudentId(students) {
  const year = new Date().getFullYear();
  const prefix = `STU-${year}-`;
  const numbers = students
    .map((student) => student.id.match(/^STU-\d{4}-(\d+)$/i))
    .filter(Boolean)
    .map((match) => Number(match[1]));
  let next = Math.max(0, ...numbers) + 1;
  let id = `${prefix}${String(next).padStart(3, '0')}`;
  while (students.some((student) => student.id.toLowerCase() === id.toLowerCase())) {
    next += 1;
    id = `${prefix}${String(next).padStart(3, '0')}`;
  }
  return id;
}

export function validateStudent(values, students, editingId = null) {
  const errors = {};
  const required = ['id', 'fullName', 'email', 'mobile', 'dob', 'gender', 'department', 'academicYear', 'registrationDate', 'status'];
  required.forEach((field) => {
    if (!String(values[field] || '').trim()) errors[field] = 'This field is required.';
  });

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (values.mobile && !/^\d{10}$/.test(values.mobile)) errors.mobile = 'Enter a valid 10-digit mobile number.';
  if (values.dob) {
    const dob = new Date(`${values.dob}T00:00:00`);
    if (!isValidDate(values.dob) || dob >= new Date(new Date().setHours(0, 0, 0, 0))) {
      errors.dob = 'Date of birth must be a valid date in the past.';
    }
  }
  if (values.registrationDate) {
    const registrationDate = new Date(`${values.registrationDate}T00:00:00`);
    if (!isValidDate(values.registrationDate)) errors.registrationDate = 'Enter a valid registration date.';
    else if (registrationDate > new Date(new Date().setHours(23, 59, 59, 999))) errors.registrationDate = 'Registration date cannot be in the future.';
  }
  if (values.id && students.some((student) => student.id.toLowerCase() === values.id.trim().toLowerCase() && student.id !== editingId)) {
    errors.id = 'This student ID is already registered.';
  }
  if (values.email && students.some((student) => student.email.toLowerCase() === values.email.trim().toLowerCase() && student.id !== editingId)) {
    errors.email = 'This email address is already registered.';
  }
  return errors;
}

export function exportStudentsCsv(students) {
  const columns = [
    ['Student ID', 'id'], ['Full Name', 'fullName'], ['Email', 'email'], ['Mobile', 'mobile'],
    ['Date of Birth', 'dob'], ['Gender', 'gender'], ['Department', 'department'],
    ['Academic Year', 'academicYear'], ['Registration Date', 'registrationDate'], ['Status', 'status'],
  ];
  const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = [columns.map(([label]) => escape(label)).join(','), ...students.map((student) => columns.map(([, key]) => escape(student[key])).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `studenthub-students-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
