export function generateStudentId(existingIds = []) {
  const year = new Date().getFullYear();
  let maxNum = 0;
  const prefix = `STU-${year}-`;
  existingIds.forEach((id) => {
    if (typeof id === 'string' && id.startsWith(prefix)) {
      const num = parseInt(id.slice(prefix.length), 10);
      if (!Number.isNaN(num) && num > maxNum) maxNum = num;
    }
  });
  // also consider any STU-YYYY-NNN pattern to keep numbers moving forward
  if (maxNum === 0) {
    existingIds.forEach((id) => {
      const match = typeof id === 'string' && id.match(/^STU-\d{4}-(\d+)$/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
      }
    });
  }
  const next = String(maxNum + 1).padStart(3, '0');
  return `${prefix}${next}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function isFutureDate(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return d > today;
}

export function calculateAge(dateStr) {
  if (!dateStr) return null;
  const dob = new Date(dateStr);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

export function toCSV(rows) {
  if (!rows || rows.length === 0) return '';
  const headers = ['Student ID', 'Full Name', 'Email', 'Phone', 'Date of Birth', 'Gender', 'Department', 'Academic Year', 'Semester', 'Enrollment Date', 'Address', 'Status', 'Registered At'];
  const escape = (val) => {
    const s = val === null || val === undefined ? '' : String(val);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [headers.join(',')];
  rows.forEach((r) => {
    lines.push([
      r.id, r.fullName, r.email, r.phone, r.dob, r.gender, r.department,
      r.academicYear, r.semester, r.enrollmentDate, r.address, r.status, r.createdAt,
    ].map(escape).join(','));
  });
  return lines.join('\n');
}

export function downloadFile(content, filename, type = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getInitials(name) {
  if (!name) return 'S';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function avatarColor(name) {
  const colors = ['#2563eb', '#0f766e', '#7c3aed', '#c2410c', '#0891b2', '#4f46e5', '#be185d', '#059669'];
  let hash = 0;
  const s = name || 'S';
  for (let i = 0; i < s.length; i++) hash = s.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export function monthLabel(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

export function sortMonthLabels(labels) {
  // labels like "Jan 26" - sort by parsing
  return labels.slice().sort((a, b) => {
    const da = new Date(`01 ${a}`);
    const db = new Date(`01 ${b}`);
    return da - db;
  });
}
