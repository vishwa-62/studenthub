import { STORAGE_KEY, THEME_KEY } from './constants';

const REQUIRED_FIELDS = ['id', 'fullName', 'email', 'phone', 'department', 'academicYear', 'status'];

export function isValidStudent(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  return REQUIRED_FIELDS.every((f) => typeof obj[f] === 'string' && obj[f].trim().length > 0);
}

export function sanitizeStudent(obj) {
  return {
    id: String(obj.id).trim(),
    fullName: String(obj.fullName).trim(),
    email: String(obj.email).trim().toLowerCase(),
    phone: String(obj.phone).trim(),
    dob: obj.dob ? String(obj.dob) : '',
    gender: obj.gender ? String(obj.gender) : '',
    department: String(obj.department).trim(),
    academicYear: String(obj.academicYear).trim(),
    semester: obj.semester ? String(obj.semester) : '',
    enrollmentDate: obj.enrollmentDate ? String(obj.enrollmentDate) : '',
    address: obj.address ? String(obj.address).trim() : '',
    status: obj.status === 'Inactive' ? 'Inactive' : 'Active',
    createdAt: obj.createdAt && !Number.isNaN(new Date(obj.createdAt).getTime())
      ? obj.createdAt
      : new Date().toISOString(),
  };
}

export function loadStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    const clean = [];
    for (const item of parsed) {
      if (!isValidStudent(item)) continue;
      const s = sanitizeStudent(item);
      // de-duplicate by id
      if (seen.has(s.id.toLowerCase())) continue;
      seen.add(s.id.toLowerCase());
      clean.push(s);
    }
    return clean;
  } catch (err) {
    console.warn('EduTrack: failed to load students from storage, resetting.', err);
    return [];
  }
}

export function saveStudents(students) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (err) {
    console.warn('EduTrack: failed to save students.', err);
  }
}

export function loadTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'dark' || t === 'light') return t;
  } catch {
    /* ignore */
  }
  return 'light';
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* ignore */
  }
}
