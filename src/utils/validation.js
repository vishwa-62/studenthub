import { isFutureDate, calculateAge } from './helpers';

export function validateStudent(values, existingStudents = [], editingId = null) {
  const errors = {};
  const name = (values.fullName || '').trim();
  const email = (values.email || '').trim().toLowerCase();
  const phone = (values.phone || '').trim();
  const dob = values.dob || '';
  const gender = values.gender || '';
  const department = values.department || '';
  const academicYear = values.academicYear || '';
  const semester = values.semester || '';
  const enrollmentDate = values.enrollmentDate || '';
  const address = (values.address || '').trim();
  const status = values.status || '';
  const id = (values.id || '').trim();

  if (!id) errors.id = 'Student ID is required.';
  else if (!/^STU-\d{4}-\d{3,}$/.test(id)) errors.id = 'Student ID must follow format STU-YYYY-001.';

  if (!name) errors.fullName = 'Full name is required.';
  else if (name.length < 3) errors.fullName = 'Full name must be at least 3 characters.';
  else if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(name)) errors.fullName = 'Name may contain letters, spaces, periods, apostrophes, and hyphens.';
  else if (name.replace(/[^A-Za-z]/g, '').length < 3) errors.fullName = 'Full name must contain at least 3 letters.';

  if (!email) errors.email = 'Email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';

  if (!phone) errors.phone = 'Phone number is required.';
  else if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';

  if (!dob) errors.dob = 'Date of birth is required.';
  else if (isFutureDate(dob)) errors.dob = 'Date of birth cannot be in the future.';
  else {
    const age = calculateAge(dob);
    if (age !== null && age < 15) errors.dob = 'Student must be at least 15 years old.';
    if (age !== null && age > 80) errors.dob = 'Please enter a valid date of birth.';
  }

  if (!gender) errors.gender = 'Please select a gender.';
  if (!department) errors.department = 'Please select a department.';
  if (!academicYear) errors.academicYear = 'Please select an academic year.';
  if (!semester) errors.semester = 'Please select a semester.';

  if (!enrollmentDate) errors.enrollmentDate = 'Enrollment date is required.';
  else {
    const enroll = new Date(enrollmentDate);
    if (Number.isNaN(enroll.getTime())) errors.enrollmentDate = 'Enter a valid enrollment date.';
  }

  if (!address) errors.address = 'Address is required.';
  else if (address.length < 10) errors.address = 'Address must be at least 10 characters.';

  if (!status) errors.status = 'Please select a status.';

  // Uniqueness checks (case-insensitive), excluding the record being edited
  const others = existingStudents.filter((s) => s.id !== editingId);
  if (id && others.some((s) => s.id.toLowerCase() === id.toLowerCase())) {
    errors.id = 'This Student ID already exists. Please use a unique ID.';
  }
  if (email && others.some((s) => (s.email || '').toLowerCase() === email)) {
    errors.email = 'This email address is already registered.';
  }
  if (phone && others.some((s) => (s.phone || '').trim() === phone)) {
    errors.phone = 'This phone number is already registered.';
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
